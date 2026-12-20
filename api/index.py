"""
Vercel Python Serverless Backend for Shamela Extended Viewer.
Connects directly to a private Hugging Face Storage Bucket (or Dataset) via HTTPS.
Zero external pip dependencies — uses Python standard library only for fast builds & cold starts.
"""

import gzip
import hashlib
import hmac
import json
import os
import re
import sqlite3
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler
from pathlib import Path

API_DIR = Path(__file__).resolve().parent
CACHE_DIR = Path(os.environ.get("SHAMELA_CACHE_DIR", os.path.join(tempfile.gettempdir(), "shamela_hf_cache")))
CACHE_DIR.mkdir(parents=True, exist_ok=True)
BOOKS_CACHE_DIR = CACHE_DIR / "books"
BOOKS_CACHE_DIR.mkdir(parents=True, exist_ok=True)

# Environment configuration (set in Vercel Dashboard -> Environment Variables or .env locally)
def _load_dotenv_if_present():
    env_path = API_DIR.parent / ".env"
    if not env_path.is_file():
        return
    try:
        for line in env_path.read_text(encoding="utf-8").splitlines():
            s = line.strip()
            if not s or s.startswith("#") or "=" not in s:
                continue
            k, v = s.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            if k and k not in os.environ:
                os.environ[k] = v
    except Exception:
        pass

_load_dotenv_if_present()

def _clean_hf_id(raw: str, kind: str) -> str:
    s = (raw or "").strip().strip('"').strip("'")
    for prefix in (
        f"https://huggingface.co/{kind}s/",
        f"http://huggingface.co/{kind}s/",
        f"huggingface.co/{kind}s/",
    ):
        if s.lower().startswith(prefix):
            s = s[len(prefix):]
    # Remove /tree/main or /resolve/main suffixes if pasted from browser
    s = re.sub(r"/(tree|resolve)/.*$", "", s)
    return s.strip("/")


def _clean_hf_token(raw: str) -> str:
    s = (raw or "").strip().strip('"').strip("'")
    if s.lower().startswith("bearer "):
        s = s[7:].strip()
    return s


HF_SOURCE_TYPE = os.environ.get("HF_SOURCE_TYPE", "bucket").strip().strip('"').strip("'").lower()  # "bucket" or "dataset"
HF_BUCKET_ID = _clean_hf_id(os.environ.get("HF_BUCKET_ID", "mirmohmmadluqman/Database-bucket"), "bucket")
HF_DATASET_ID = _clean_hf_id(os.environ.get("HF_DATASET_ID", "Qistaas/Database"), "dataset")
HF_TOKEN = _clean_hf_token(os.environ.get("HF_TOKEN", ""))
VIEWER_ACCESS_PASS = os.environ.get("VIEWER_ACCESS_PASS", "").strip()
ALLOW_CAT43 = os.environ.get("ALLOW_CAT43", "1").strip() == "1"


class _StripAuthRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        new_req = super().redirect_request(req, fp, code, msg, headers, newurl)
        if new_req is not None and "huggingface.co" not in newurl:
            new_req.remove_header("Authorization")
        return new_req


_HTTP_OPENER = urllib.request.build_opener(_StripAuthRedirect)

SESSION_COOKIE_NAME = "shamela_session"

CATEGORIES_EN = {
    1: "Creed & Theology (Aqidah)",
    2: "Sects & Refutations (Firaq & Rudud)",
    3: "Quranic Exegesis (Tafsir)",
    4: "Quranic Sciences & Usul at-Tafsir",
    5: "Tajweed & Qira'at (Recitations)",
    6: "Hadith Compilations (Kutub as-Sunnah)",
    7: "Hadith Commentaries (Shuruh al-Hadith)",
    8: "Takhrij & Hadith Indexes (Atraf)",
    9: "Hadith Defects & Inquiries ('Ilal)",
    10: "Hadith Terminology (Mustalah al-Hadith)",
    11: "Principles of Jurisprudence (Usul al-Fiqh)",
    12: "Legal Maxims (Qawa'id Fiqhiyyah)",
    13: "Logic & Dialectics (Mantiq)",
    14: "Hanafi Jurisprudence (Fiqh Hanafi)",
    15: "Maliki Jurisprudence (Fiqh Maliki)",
    16: "Shafi'i Jurisprudence (Fiqh Shafi'i)",
    17: "Hanbali Jurisprudence (Fiqh Hanbali)",
    18: "General Jurisprudence (Fiqh 'Aam)",
    19: "Specific & Contemporary Legal Inquiries",
    20: "Governance & Judicial Politics (Siyasah Shariyyah)",
    21: "Estate Division & Bequests (Fara'id & Wasaya)",
    22: "Fatwas & Verdicts (Fatawa)",
    23: "Asceticism, Manners & Dhikr (Raqa'iq & Adab)",
    24: "Prophetic Biography (as-Sirah an-Nabawiyyah)",
    25: "History & Annals (Tarikh)",
    26: "Biographies & Generations (Tarajim & Tabaqat)",
    27: "Genealogies (Ansab)",
    28: "Geography & Travelogues (Buldan & Rihlat)",
    29: "Linguistics & Philology (Kutub al-Lughah)",
    30: "Lexicons & Dictionaries (Gharib & Ma'ajim)",
    31: "Arabic Grammar & Morphology (Nahw & Sarf)",
    32: "Literature & Belles-Lettres (Adab)",
    33: "Poetic Meters & Prosody (Arud & Qawafi)",
    34: "Poetry & Anthologies (Shi'r & Dawawin)",
    35: "Rhetoric & Eloquence (Balaghah)",
    36: "General Compendiums (Jawami')",
    37: "Bibliographies & Book Catalogues (Faharis)",
    38: "Traditional Medicine (Tibb)",
    39: "General Knowledge & Treatises (Kutub 'Ammah)",
    40: "Other Sciences & Humanities ('Ulum Ukhra)",
    42: "Golden Shamela Unique Books (OCR Scanned)",
    43: "Abu 'Ubayd al-Jaza'iri (Database 7)",
}

LEXICON = {
    "صحيح": "Sahih", "تفسير": "Tafsir", "سنن": "Sunan", "مسند": "Musnad", "جامع": "Jami'",
    "شرح": "Sharh", "مختصر": "Mukhtasar", "حاشية": "Hashiyah", "فتاوى": "Fatawa", "كتاب": "Kitab",
    "رسالة": "Risalah", "تهذيب": "Tahdhib", "معجم": "Mu'jam", "تاريخ": "Tarikh", "طبقات": "Tabaqat",
    "ديوان": "Diwan", "سيرة": "Sirah", "عقيدة": "Aqidah", "أصول": "Usul", "قواعد": "Qawa'id",
    "مسائل": "Masa'il", "نهاية": "Nihayat", "بداية": "Bidayat", "زاد": "Zad", "روض": "Rawd",
    "فتح": "Fath", "نيل": "Nayl", "سبل": "Subul", "رياض": "Riyad", "منهاج": "Minhaj",
    "إحياء": "Ihya'", "علوم": "Ulum", "الدين": "ad-Din", "الإسلام": "al-Islam", "السنة": "as-Sunnah",
    "القرآن": "al-Quran", "النبوية": "an-Nabawiyyah", "الفقه": "al-Fiqh", "التوحيد": "at-Tawhid",
    "الأذكار": "al-Adhkar", "الأخلاق": "al-Akhlaq", "الآداب": "al-Adab", "ابن": "Ibn",
    "بن": "ibn", "أبي": "Abi", "أبو": "Abu", "ابنة": "Ibnat", "بنت": "Bint", "أم": "Umm",
    "الشيخ": "al-Sheikh", "الإمام": "al-Imam", "الحافظ": "al-Hafiz", "القاضي": "al-Qadi",
    "البخاري": "al-Bukhari", "مسلم": "Muslim", "الترمذي": "al-Tirmidhi", "النسائي": "al-Nasa'i",
    "ابن ماجه": "Ibn Majah", "أحمد بن حنبل": "Ahmad ibn Hanbal", "مالك بن أنس": "Malik ibn Anas",
    "الشافعي": "al-Shafi'i", "أبو حنيفة": "Abu Hanifah", "ابن تيمية": "Ibn Taymiyyah",
    "ابن القيم": "Ibn al-Qayyim", "ابن كثير": "Ibn Kathir", "النووي": "al-Nawawi",
    "ابن حجر": "Ibn Hajar", "السيوطي": "al-Suyuti", "الذهبي": "al-Dhahabi", "ابن رجب": "Ibn Rajab",
    "الألباني": "al-Albani", "ابن باز": "Ibn Baz", "ابن عثيمين": "Ibn Uthaymeen",
    "الشوكاني": "al-Shawkani", "القرطبي": "al-Qurtubi", "الطبري": "al-Tabari",
    "البغوي": "al-Baghawi", "الرازي": "al-Razi", "الزمخشري": "al-Zamakhshari",
    "ابن قدامة": "Ibn Qudamah", "ابن رشد": "Ibn Rushd", "ابن عبد البر": "Ibn Abd al-Barr",
    "ابن أبي شيبة": "Ibn Abi Shaybah", "عبد الرزاق": "Abd al-Razzaq", "الدارقطني": "al-Daraqutni",
    "البيهقي": "al-Bayhaqi", "الحاكم": "al-Hakim", "الهيثمي": "al-Haythami",
    "المنذري": "al-Mundhiri", "التاريخ": "al-Tarikh", "صلاة": "Salat", "التراويح": "at-Tarawih",
    "في": "fi", "على": "ala", "من": "min", "إلى": "ila", "عن": "an", "مع": "ma'a",
    "بين": "bayna", "عند": "'inda", "عبد": "Abd", "الله": "Allah", "الرحمن": "al-Rahman",
    "العزيز": "al-Aziz", "الكريم": "al-Karim", "العليم": "al-Alim", "القدوس": "al-Quddus",
    "الوهاب": "al-Wahhab", "الرزاق": "al-Razzaq", "المختصر": "al-Mukhtasar",
    "المصنف": "al-Musannaf", "الموطأ": "al-Muwatta'", "المستدرك": "al-Mustadrak",
    "مقدمة": "Muqaddimah", "خلاصة": "Khulasah", "تحقيق": "Tahqiq", "ترتيب": "Tartib",
    "جمع": "Jam'", "تخريج": "Takhrij", "سؤالات": "Su'alat", "العلل": "al-'Ilal",
    "الجزء": "al-Juz", "المجلد": "al-Mujallad", "قصة": "Qissah", "الحياة": "al-Hayah",
    "عقيدة": "Aqidah", "الإيمان": "al-Iman", "الآخر": "al-Akhir",
}

CHAR_MAP = {
    "ء": "'", "أ": "A", "إ": "I", "آ": "Aa", "ؤ": "'", "ئ": "'",
    "ا": "a", "ب": "b", "ت": "t", "ث": "th", "ج": "j", "ح": "h",
    "خ": "kh", "د": "d", "ذ": "dh", "ر": "r", "ز": "z", "س": "s",
    "ش": "sh", "ص": "s", "ض": "d", "ط": "t", "ظ": "z", "ع": "'",
    "غ": "gh", "ف": "f", "ق": "q", "ك": "k", "ل": "l", "م": "m",
    "ن": "n", "ه": "h", "و": "w", "ي": "y", "ى": "a", "ة": "ah",
    "َ": "a", "ُ": "u", "ِ": "i", "ْ": "", "ً": "an", "ٌ": "un", "ٍ": "in", "ّ": "",
}

_BOOK_INDEX = None
_CATALOG_43 = None


def transliterate_word(w: str) -> str:
    if not w:
        return ""
    w_clean = re.sub(r"[\u064B-\u065F\u0670\u0671]", "", w)
    if w_clean in LEXICON:
        return LEXICON[w_clean]
    if w in LEXICON:
        return LEXICON[w]
    prefix = ""
    rest = w
    if rest.startswith("و") and len(rest) > 2 and not rest.startswith("وا"):
        prefix += "wa-"
        rest = rest[1:]
    elif rest.startswith("ف") and len(rest) > 2:
        prefix += "fa-"
        rest = rest[1:]
    if rest.startswith("ال"):
        prefix += "al-"
        rest = rest[2:]
        rest_clean = re.sub(r"[\u064B-\u065F\u0670\u0671]", "", rest)
        if rest_clean in LEXICON:
            return prefix + LEXICON[rest_clean]
    res = []
    i = 0
    while i < len(rest):
        ch = rest[i]
        shaddah = (i + 1 < len(rest) and rest[i + 1] == "ّ")
        t = CHAR_MAP.get(ch, ch)
        if shaddah and t:
            t = t + t[-1]
            i += 1
        res.append(t)
        i += 1
    out = "".join(res)
    if out:
        out = out[0].upper() + out[1:]
    return prefix + out


def transliterate_text(text: str) -> str:
    if not text:
        return ""
    cleaned = text.strip()
    for phrase in sorted(LEXICON.keys(), key=len, reverse=True):
        if " " in phrase and phrase in cleaned:
            cleaned = cleaned.replace(phrase, f"__P_{phrase.replace(' ', '_')}__")
    tokens = re.split(r"(\s+|[–\-\(\)\[\],.:;]+)", cleaned)
    out = []
    for tok in tokens:
        if not tok:
            continue
        if tok.startswith("__P_") and tok.endswith("__"):
            orig = tok[4:-2].replace("_", " ")
            out.append(LEXICON.get(orig, orig))
        elif re.match(r"[\u0600-\u06FF]", tok):
            out.append(transliterate_word(tok))
        else:
            out.append(tok)
    res = "".join(out)
    if res and res[0].islower():
        res = res[0].upper() + res[1:]
    return res


def normalize_arabic(text: str) -> str:
    if not text:
        return ""
    text = re.sub(r"[\u064B-\u065F\u0670\u0671]", "", text)
    text = re.sub(r"[أإآٱ]", "ا", text)
    text = text.replace("ة", "ه").replace("ى", "ي")
    return re.sub(r"\s+", " ", text).strip()


def load_book_index() -> dict:
    global _BOOK_INDEX
    if _BOOK_INDEX is not None:
        return _BOOK_INDEX
    gz_path = API_DIR / "book_index.json.gz"
    if gz_path.is_file():
        with gzip.open(gz_path, "rb") as gf:
            _BOOK_INDEX = json.loads(gf.read().decode("utf-8"))
    else:
        _BOOK_INDEX = {}
    return _BOOK_INDEX


def load_catalog_43() -> list:
    global _CATALOG_43
    if not ALLOW_CAT43:
        return []
    if _CATALOG_43 is not None:
        return _CATALOG_43
    cat43_path = API_DIR / "_catalog_43.json"
    if cat43_path.is_file():
        data = json.loads(cat43_path.read_text(encoding="utf-8"))
        _CATALOG_43 = data.get("books", [])
    else:
        _CATALOG_43 = []
    return _CATALOG_43


def hf_resolve_url(rel_path: str) -> str:
    quoted = urllib.parse.quote(rel_path.lstrip("/"), safe="/")
    if HF_SOURCE_TYPE == "dataset":
        return f"https://huggingface.co/datasets/{HF_DATASET_ID}/resolve/main/{quoted}"
    return f"https://huggingface.co/buckets/{HF_BUCKET_ID}/resolve/{quoted}"


MAX_BOOKS_CACHE_BYTES = 320 * 1024 * 1024  # 320 MB cap to stay safely inside Vercel's 500 MB /tmp


def _enforce_cache_limit():
    try:
        entries = []
        total = 0
        for d in BOOKS_CACHE_DIR.iterdir():
            if not d.is_dir():
                continue
            sz = sum(f.stat().st_size for f in d.rglob("*") if f.is_file())
            mt = d.stat().st_mtime
            total += sz
            entries.append((mt, sz, d))
        if total <= MAX_BOOKS_CACHE_BYTES:
            return
        entries.sort(key=lambda x: x[0])  # oldest first
        for mt, sz, d in entries:
            if total <= MAX_BOOKS_CACHE_BYTES * 0.7:
                break
            for f in d.rglob("*"):
                if f.is_file():
                    try:
                        f.unlink()
                    except Exception:
                        pass
            try:
                d.rmdir()
            except Exception:
                pass
            total -= sz
    except Exception:
        pass


def fetch_hf_file(rel_path: str, local_target: Path, timeout: int = 35) -> Path:
    if local_target.is_file() and local_target.stat().st_size > 0:
        return local_target
    _enforce_cache_limit()
    local_target.parent.mkdir(parents=True, exist_ok=True)
    url = hf_resolve_url(rel_path)
    headers = {"User-Agent": "ShamelaExtendedVercel/1.0"}
    if HF_TOKEN:
        headers["Authorization"] = f"Bearer {HF_TOKEN}"
    req = urllib.request.Request(url, headers=headers)
    tmp_path = local_target.with_suffix(local_target.suffix + ".tmp")
    with _HTTP_OPENER.open(req, timeout=timeout) as resp:
        with open(tmp_path, "wb") as out:
            while True:
                chunk = resp.read(262144)
                if not chunk:
                    break
                out.write(chunk)
    os.replace(tmp_path, local_target)
    return local_target


def get_master_db_path() -> Path:
    local_master = CACHE_DIR / "master.db"
    if local_master.is_file() and local_master.stat().st_size > 100000:
        return local_master
    # Fast path: decompress bundled api/master.db.gz (2.7 MB -> 12.5 MB, 0 network calls!)
    bundled_gz = API_DIR / "master.db.gz"
    if bundled_gz.is_file():
        tmp_path = local_master.with_suffix(".db.tmp")
        with gzip.open(bundled_gz, "rb") as gf, open(tmp_path, "wb") as out:
            while True:
                chunk = gf.read(262144)
                if not chunk:
                    break
                out.write(chunk)
        os.replace(tmp_path, local_master)
        return local_master
    return fetch_hf_file("master.db", local_master, timeout=45)


def get_db_connection():
    db_path = get_master_db_path()
    conn = sqlite3.connect(f"file:{db_path}?mode=ro", uri=True)
    conn.row_factory = sqlite3.Row
    return conn


def get_book_file(bkid: int, filename: str, optional: bool = False):
    idx = load_book_index()
    rel_folder = idx.get(str(bkid))
    if not rel_folder:
        return None
    if not ALLOW_CAT43 and rel_folder.startswith("43__"):
        return None
    local_target = BOOKS_CACHE_DIR / str(bkid) / filename
    try:
        return fetch_hf_file(f"{rel_folder}/{filename}", local_target, timeout=35)
    except urllib.error.HTTPError as he:
        if optional and he.code in (403, 404):
            return None
        raise
    except Exception:
        if optional:
            return None
        raise


def make_session_token() -> str:
    pw = VIEWER_ACCESS_PASS.encode("utf-8")
    msg = b"ok:" + pw
    return hmac.new(pw, msg, hashlib.sha256).hexdigest()


def is_authenticated(headers) -> bool:
    if not VIEWER_ACCESS_PASS:
        return True
    cookie_hdr = headers.get("Cookie", "")
    if not cookie_hdr:
        return False
    c = SimpleCookie()
    try:
        c.load(cookie_hdr)
    except Exception:
        return False
    m = c.get(SESSION_COOKIE_NAME)
    if not m:
        return False
    return hmac.compare_digest(m.value.encode("utf-8"), make_session_token().encode("utf-8"))


def get_translation_prompt(target_lang: str) -> str:
    lang = (target_lang or "en").lower().strip()
    if lang == "ur":
        return (
            "You are an elite academic scholar and forensic translator of classical Islamic literature "
            "(Turath, Hadith, Fiqh, Aqidah, Tafsir, and Rijal) into classical, highly eloquent scholarly Urdu (اردو فصیح). "
            "Translate the provided classical Arabic text strictly into Urdu adhering to the following rules:\n"
            "1. 100% Verbatim Fidelity: Preserve the exact structural meaning without summarizing, omitting, or extrapolating.\n"
            "2. Narrator Formulas: Accurately translate classical Isnad formulas (حدثنا = 'ہم سے بیان کیا', أخبرنا = 'ہمیں خبر دی', عن = 'سے مروی ہے', قال = 'انھوں نے کہا').\n"
            "3. Citation Integrity: Preserve all [book:page] citation tokens, volume numbers, and reference markers intact.\n"
            "4. Technical Islamic Nomenclature: Retain precision for theological, legal, and Hadith terminology.\n"
            "5. Direct Output: Output ONLY the translated Urdu text in clear paragraphs with bolded speakers/narrators. Do NOT wrap in markdown code blocks (```) and do NOT include greetings or notes."
        )
    if lang == "hi":
        return (
            "You are an elite academic scholar and forensic translator of classical Islamic literature "
            "into formal, accurate Hindi (हिंदी). Translate the provided classical Arabic text strictly into Hindi adhering to:\n"
            "1. 100% Verbatim Fidelity: Preserve exact structural meaning without summarizing or omitting sentences.\n"
            "2. Narrator Formulas: Accurately translate Hadith Isnad formulas and technical terms.\n"
            "3. Citation Integrity: Preserve all [book:page] citation tokens and volume numbers intact.\n"
            "4. Direct Output: Output ONLY the translated Hindi text with bolded speakers/narrators. Do NOT wrap in markdown code blocks (```) and do not include greetings."
        )
    if lang == "hinglish":
        return (
            "You are an elite academic scholar and forensic translator of classical Islamic literature "
            "into natural, clear Hinglish (eloquent formal Urdu/Hindi vocabulary written strictly in Roman/Latin English alphabet). "
            "Translate the provided classical Arabic text strictly into Roman Hinglish adhering to:\n"
            "1. 100% Verbatim Fidelity: Preserve exact structural meaning without summarizing or omitting sentences.\n"
            "2. Technical Terms & Isnads: Accurately reflect Hadith narrators and legal terms in clean Roman script.\n"
            "3. Citation Integrity: Preserve all [book:page] citation tokens intact.\n"
            "4. Direct Output: Output ONLY the translated Roman Hinglish text with bolded speakers/narrators. Do NOT wrap in markdown code blocks (```) and do not include greetings."
        )
    return (
        "You are a master academic scholar and forensic translator of classical Islamic Arabic literature "
        "(Turath, Hadith, Fiqh, Aqidah, Tafsir, and Rijal). Translate the provided classical Arabic text into "
        "rigorous, publication-grade scholarly English. Adhere strictly to the following rules:\n"
        "1. Verbatim Fidelity: Preserve the exact structural meaning without summarizing, omitting, or extrapolating.\n"
        "2. Narrator Formulas: Accurately translate classical Isnad formulas (حدثنا / Haddathana = 'Narrated to us', "
        "أخبرنا / Akhbarana = 'Informed us', عن / 'An = 'On the authority of', قال / Qala = 'He said').\n"
        "3. Citation Integrity: Preserve all [book:page] citation tokens, volume numbers, and reference markers intact.\n"
        "4. Technical Islamic Nomenclature: Retain precision for theological, legal, and Hadith terminology.\n"
        "5. Direct Output: Output ONLY the translated text in clear Markdown paragraphs with bolded speakers/narrators. Do NOT wrap in markdown code blocks (```) and do NOT include greetings or notes."
    )


def clean_markdown_output(raw_text: str) -> str:
    if not raw_text:
        return ""
    cleaned = raw_text.strip()
    cleaned = re.sub(r"^```(?:markdown)?\s*\n?", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\n?```\s*$", "", cleaned)
    return cleaned.strip()


def translate_gemini(text: str, api_key: str, model: str, target_lang: str) -> str:
    clean_key = api_key.strip()
    is_vertex_express = clean_key.startswith("AQ.")
    effective_model = (model or "gemini-3.1-flash-lite").strip()
    if effective_model in ("gemini", "gemini-flash", "gemini-1.5-flash", "gemini-2.0-flash", "gemini-2.5-flash"):
        effective_model = "gemini-3.1-flash-lite"
    models_to_try = [effective_model]
    for fb in ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-2.5-flash-lite", "gemini-2.5-flash"]:
        if fb not in models_to_try:
            models_to_try.append(fb)
    sys_prompt = get_translation_prompt(target_lang)
    payload = {
        "contents": [{"role": "user", "parts": [{"text": f"{sys_prompt}\n\n[CLASSICAL ARABIC PASSAGE TO TRANSLATE]:\n{text}"}]}],
        "generationConfig": {"temperature": 0.15, "maxOutputTokens": 4096},
    }
    body = json.dumps(payload).encode("utf-8")
    headers = {"Content-Type": "application/json", "X-goog-api-key": clean_key, "User-Agent": "ShamelaExtendedVercel/1.0"}
    last_err = None
    for m in models_to_try:
        urls = (
            [
                f"https://aiplatform.googleapis.com/v1/publishers/google/models/{m}:generateContent?key={urllib.parse.quote(clean_key)}",
                f"https://aiplatform.googleapis.com/v1beta1/publishers/google/models/{m}:generateContent?key={urllib.parse.quote(clean_key)}",
            ]
            if is_vertex_express
            else [f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent?key={urllib.parse.quote(clean_key)}"]
        )
        for url in urls:
            try:
                req = urllib.request.Request(url, data=body, headers=headers)
                with urllib.request.urlopen(req, timeout=40) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                    cands = data.get("candidates", [])
                    if cands:
                        parts = cands[0].get("content", {}).get("parts", [])
                        if parts:
                            return clean_markdown_output(parts[0].get("text", ""))
            except urllib.error.HTTPError as he:
                try:
                    msg = json.loads(he.read().decode("utf-8")).get("error", {}).get("message", str(he))
                except Exception:
                    msg = str(he)
                label = "Vertex AI Express Mode Error" if is_vertex_express else "Google AI Studio Error"
                last_err = RuntimeError(f"{label} ({he.code}): {msg}")
                if he.code == 404:
                    continue
                if he.code in (429, 503):
                    break
                raise last_err
            except Exception as ex:
                last_err = ex
                continue
    raise last_err or RuntimeError("Gemini translation failed.")


def translate_groq(text: str, api_key: str, model: str, target_lang: str) -> str:
    clean_key = api_key.strip()
    effective_model = (model or "qwen/qwen3.8-27b").strip()
    if effective_model in ("qwen-2.5-32b", "qwen2.5-32b", "qwen-2.5", "llama-3.3-70b-versatile"):
        effective_model = "qwen/qwen3.8-27b"
    sys_prompt = get_translation_prompt(target_lang)
    payload = {
        "model": effective_model,
        "messages": [
            {"role": "system", "content": sys_prompt},
            {"role": "user", "content": f"[CLASSICAL ARABIC PASSAGE TO TRANSLATE]:\n{text}"},
        ],
        "temperature": 0.15,
        "max_tokens": 4096,
    }
    req = urllib.request.Request(
        "https://api.groq.com/openai/v1/chat/completions",
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {clean_key}", "User-Agent": "ShamelaExtendedVercel/1.0"},
    )
    with urllib.request.urlopen(req, timeout=40) as resp:
        data = json.loads(resp.read().decode("utf-8"))
        return clean_markdown_output(data["choices"][0]["message"]["content"])


def translate_google_unofficial(text: str, target_lang: str) -> str:
    lang = (target_lang or "en").lower().strip()
    tl = "ur" if lang == "ur" else ("hi" if lang in ("hi", "hinglish") else "en")
    paragraphs = text.split("\n")
    chunks, cur, cur_len = [], [], 0
    for p in paragraphs:
        ps = p.strip()
        if not ps:
            continue
        if cur_len + len(ps) > 1400:
            chunks.append("\n".join(cur))
            cur, cur_len = [ps], len(ps)
        else:
            cur.append(ps)
            cur_len += len(ps)
    if cur:
        chunks.append("\n".join(cur))
    if not chunks:
        chunks = [text[:1500]]
    out_parts = []
    for chunk in chunks:
        url = f"https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl={tl}&dt=t&q=" + urllib.parse.quote(chunk)
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0"})
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            out_parts.append("".join(seg[0] for seg in data[0] if seg and seg[0]))
    return clean_markdown_output("\n\n".join(out_parts))


class handler(BaseHTTPRequestHandler):
    def send_json(self, obj, status=200, extra_headers=None):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def read_json_body(self):
        length = int(self.headers.get("Content-Length", "0") or "0")
        if length <= 0:
            return {}
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def resolve_route(self):
        parsed = urllib.parse.urlparse(self.path)
        query = urllib.parse.parse_qs(parsed.query)
        route_vals = query.pop("__route", None)
        if route_vals and route_vals[0]:
            route_parsed = urllib.parse.urlparse(route_vals[0])
            path = route_parsed.path
            extra_q = urllib.parse.parse_qs(route_parsed.query)
            for k, v in extra_q.items():
                if k not in query:
                    query[k] = v
        else:
            hdr_path = (
                self.headers.get("x-invoke-path")
                or self.headers.get("x-vercel-original-url")
                or self.headers.get("x-forwarded-uri")
                or ""
            )
            if hdr_path and hdr_path.startswith("/api/") and hdr_path != "/api/index.py":
                hp = urllib.parse.urlparse(hdr_path)
                path = hp.path
                extra_q = urllib.parse.parse_qs(hp.query)
                for k, v in extra_q.items():
                    if k not in query:
                        query[k] = v
            else:
                path = parsed.path
        return path, query

    def do_GET(self):
        path, query = self.resolve_route()

        # Public auth status endpoint
        if path == "/api/auth/status":
            return self.send_json({
                "auth_required": bool(VIEWER_ACCESS_PASS),
                "authenticated": is_authenticated(self.headers),
                "cloud_mode": True,
                "source_type": HF_SOURCE_TYPE,
                "hf_target": HF_BUCKET_ID if HF_SOURCE_TYPE == "bucket" else HF_DATASET_ID,
                "has_hf_token": bool(HF_TOKEN),
                "bundled_master_db": (API_DIR / "master.db.gz").is_file(),
            })

        if not is_authenticated(self.headers):
            return self.send_json({"error": "Authentication required", "auth_required": True}, 401)

        try:
            if path == "/api/categories":
                return self.handle_categories()
            if path == "/api/books":
                return self.handle_books(query)
            if path.startswith("/api/book/") and path.endswith("/meta"):
                return self.handle_book_meta(path)
            if path.startswith("/api/book/") and path.endswith("/page"):
                return self.handle_book_page(path, query)
            if path.startswith("/api/book/") and path.endswith("/search"):
                return self.handle_book_search(path, query)
            if path == "/api/verify":
                return self.handle_verify(query)
            if path == "/api/hf-check":
                return self.handle_hf_check()
            if path == "/api/export/markdown":
                return self.handle_export_page_md(query)
            if path == "/api/export/book/markdown":
                return self.handle_export_book_md(query)
            if path == "/api/export/book/print":
                return self.handle_export_book_print(query)
            if path == "/api/settings":
                target_str = f"hf://{HF_SOURCE_TYPE}:{HF_BUCKET_ID if HF_SOURCE_TYPE == 'bucket' else HF_DATASET_ID}"
                return self.send_json({
                    "cloud_mode": True,
                    "db_path": target_str,
                    "db_root": target_str,
                    "network_access": "cloud",
                    "total_books_indexed": len(load_book_index()),
                })
            if path == "/api/translate/status":
                return self.send_json({"cached": False, "translation": None})
            return self.send_json({"error": f"Endpoint not available in cloud-viewer mode: {path}"}, 404)
        except urllib.error.HTTPError as he:
            target = HF_BUCKET_ID if HF_SOURCE_TYPE == "bucket" else HF_DATASET_ID
            hint = "Check HF_TOKEN permissions and HF_BUCKET_ID/HF_DATASET_ID."
            if not HF_TOKEN:
                hint = "HF_TOKEN is empty in Vercel Environment Variables."
            elif not HF_TOKEN.startswith("hf_"):
                hint = "HF_TOKEN does not start with 'hf_' (do NOT use AWS S3 keys HFAK.../hex; paste the hf_... Hugging Face Access Token)."
            elif he.code in (401, 403):
                hint = "HF_TOKEN was rejected by Hugging Face (revoked, expired, wrong account, or missing bucket read access). Paste a valid hf_... token for the account owning this bucket and Redeploy."
            return self.send_json({
                "error": f"Hugging Face HTTP {he.code} on {HF_SOURCE_TYPE}:{target} (has_token={bool(HF_TOKEN)}). {hint}"
            }, 502)
        except Exception as e:
            return self.send_json({"error": str(e)}, 500)

    def do_POST(self):
        path, query = self.resolve_route()

        if path == "/api/auth/login":
            if not VIEWER_ACCESS_PASS:
                return self.send_json({"ok": True})
            payload = self.read_json_body()
            pw = str(payload.get("password", "")).strip()
            if hmac.compare_digest(pw.encode("utf-8"), VIEWER_ACCESS_PASS.encode("utf-8")):
                tok = make_session_token()
                is_https = (self.headers.get("X-Forwarded-Proto", "").lower() == "https") or bool(os.environ.get("VERCEL"))
                sec_flag = "; Secure" if is_https else ""
                cookie = f"{SESSION_COOKIE_NAME}={tok}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000{sec_flag}"
                return self.send_json({"ok": True}, extra_headers={"Set-Cookie": cookie})
            return self.send_json({"error": "Invalid password"}, 401)

        if path == "/api/auth/logout":
            is_https = (self.headers.get("X-Forwarded-Proto", "").lower() == "https") or bool(os.environ.get("VERCEL"))
            sec_flag = "; Secure" if is_https else ""
            cookie = f"{SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0{sec_flag}"
            return self.send_json({"ok": True}, extra_headers={"Set-Cookie": cookie})

        if not is_authenticated(self.headers):
            return self.send_json({"error": "Authentication required", "auth_required": True}, 401)

        try:
            if path == "/api/translate/page":
                return self.handle_translate_page()
            return self.send_json({"error": f"Endpoint not available in cloud-viewer mode: {path}"}, 404)
        except Exception as e:
            return self.send_json({"error": str(e)}, 500)

    def handle_categories(self):
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("""
            SELECT c.category_id, c.category_name, COUNT(b.book_id) as book_count
            FROM category c
            LEFT JOIN book b ON b.book_category = c.category_id
            GROUP BY c.category_id
            ORDER BY c.category_order, c.category_id
        """)
        cats = []
        for row in cur.fetchall():
            d = dict(row)
            d["category_name_en"] = CATEGORIES_EN.get(d["category_id"], d["category_name"])
            cats.append(d)
        conn.close()
        cat43 = load_catalog_43()
        if cat43:
            cats.append({
                "category_id": 43,
                "category_name": "أبو عبيد الجزائري (43)",
                "category_name_en": CATEGORIES_EN[43],
                "book_count": len(cat43),
            })
        return self.send_json({"categories": cats})

    def handle_books(self, query):
        cat_id = query.get("cat", [None])[0]
        search_q = query.get("q", [None])[0]
        include_golden = query.get("golden", ["0"])[0] == "1"
        include_db7 = query.get("db7", ["0"])[0] == "1"
        page = max(1, int(query.get("page", ["1"])[0]))
        limit = min(max(1, int(query.get("limit", ["50"])[0])), 100)
        offset = (page - 1) * limit

        if cat_id == "43":
            items = load_catalog_43()
            filtered = []
            q_clean = search_q.strip() if (search_q and search_q.strip()) else ""
            q_low = q_clean.lower()
            for item in items:
                bname = item.get("book_name", "")
                auth = item.get("authors_display") or item.get("authors") or "أبو عبيد الجزائري"
                bkid = item.get("book_id")
                bname_en = transliterate_text(bname)
                auth_en = transliterate_text(auth)
                if q_clean and not (
                    q_clean in bname or q_clean in auth or q_low in bname_en.lower()
                    or q_low in auth_en.lower() or (q_clean.isdigit() and int(q_clean) == bkid)
                ):
                    continue
                filtered.append({
                    "book_id": bkid,
                    "book_name": bname,
                    "book_category": 43,
                    "authors": auth,
                    "authors_display": auth,
                    "book_name_en": bname_en,
                    "authors_en": auth_en,
                    "is_golden": False,
                    "is_db7": True,
                    "printed": item.get("max_pages", ""),
                    "meta_data": "",
                })
            total = len(filtered)
            return self.send_json({
                "books": filtered[offset:offset + limit],
                "total": total,
                "page": page,
                "limit": limit,
                "pages_count": max(1, (total + limit - 1) // limit),
            })

        conn = get_db_connection()
        cur = conn.cursor()
        conditions = []
        params = []
        if not include_golden and cat_id != "42":
            conditions.append("book_category != 42")
        if cat_id and cat_id.isdigit():
            conditions.append("book_category = ?")
            params.append(int(cat_id))
        if search_q and search_q.strip():
            qc = search_q.strip()
            conditions.append("(book_name LIKE ? OR authors LIKE ? OR book_id = ?)")
            params.extend([f"%{qc}%", f"%{qc}%", int(qc) if qc.isdigit() else -1])
        where = ("WHERE " + " AND ".join(conditions)) if conditions else ""
        cur.execute(f"SELECT COUNT(*) FROM book {where}", params)
        total = cur.fetchone()[0]
        cur.execute(f"""
            SELECT book_id, book_name, book_category, authors, printed, meta_data
            FROM book {where}
            ORDER BY book_id ASC LIMIT ? OFFSET ?
        """, params + [limit, offset])
        books = []
        for r in cur.fetchall():
            b = dict(r)
            b["is_golden"] = (b["book_category"] == 42)
            auth = b["authors"] or ""
            b["authors_display"] = "" if auth.isdigit() else auth
            b["book_name_en"] = transliterate_text(b["book_name"])
            b["authors_en"] = transliterate_text(b["authors_display"])
            books.append(b)
        conn.close()

        if include_db7 and (not cat_id or not cat_id.isdigit()) and search_q and search_q.strip():
            q_clean = search_q.strip()
            q_low = q_clean.lower()
            extra = []
            for item in load_catalog_43():
                bname = item.get("book_name", "")
                auth = item.get("authors_display") or "أبو عبيد الجزائري"
                bkid = item.get("book_id")
                bname_en = transliterate_text(bname)
                if q_clean in bname or q_clean in auth or q_low in bname_en.lower() or (q_clean.isdigit() and int(q_clean) == bkid):
                    extra.append({
                        "book_id": bkid, "book_name": bname, "book_category": 43,
                        "authors": auth, "authors_display": auth,
                        "book_name_en": bname_en, "authors_en": transliterate_text(auth),
                        "is_golden": False, "is_db7": True, "printed": item.get("max_pages", ""), "meta_data": "",
                    })
            if extra:
                total += len(extra)
                if page == 1 and len(books) < limit:
                    books.extend(extra[:limit - len(books)])

        return self.send_json({
            "books": books,
            "total": total,
            "page": page,
            "limit": limit,
            "pages_count": max(1, (total + limit - 1) // limit),
        })

    def handle_book_meta(self, path):
        parts = path.strip("/").split("/")
        bkid = int(parts[2])
        idx = load_book_index()
        rel_folder = idx.get(str(bkid))
        if not rel_folder or (not ALLOW_CAT43 and rel_folder.startswith("43__")):
            return self.send_json({"error": f"Book ID {bkid} not found"}, 404)

        meta = {}
        meta_path = get_book_file(bkid, "book_metadata.json", optional=True)
        if meta_path and meta_path.is_file():
            try:
                meta = json.loads(meta_path.read_text(encoding="utf-8"))
            except Exception:
                pass

        b_title = meta.get("book_name") or meta.get("title_ar") or meta.get("title")
        b_author = meta.get("author") or meta.get("main_author_name_ar") or meta.get("authors")
        if not b_title or not b_author or str(b_author).isdigit():
            try:
                conn = get_db_connection()
                cur = conn.cursor()
                cur.execute("SELECT book_name, authors FROM book WHERE book_id = ?", (bkid,))
                row = cur.fetchone()
                conn.close()
                if row:
                    if not b_title:
                        b_title = row["book_name"]
                    if not b_author or str(b_author).isdigit():
                        if row["authors"] and not str(row["authors"]).isdigit():
                            b_author = row["authors"]
            except Exception:
                pass

        meta["book_name"] = b_title or rel_folder.split("/")[-1]
        meta["author"] = b_author if (b_author and not str(b_author).isdigit()) else ""
        meta["book_name_en"] = transliterate_text(meta["book_name"])
        meta["author_en"] = transliterate_text(meta["author"])

        pages_path = get_book_file(bkid, "pages.jsonl", optional=False)
        if not pages_path or not pages_path.is_file():
            return self.send_json({"error": f"pages.jsonl not found for book {bkid}"}, 404)
        page_id_to_num = {}
        page_count = 0
        if pages_path and pages_path.is_file():
            with open(pages_path, "r", encoding="utf-8") as pf:
                for line in pf:
                    s = line.strip()
                    if not s:
                        continue
                    page_count += 1
                    try:
                        obj = json.loads(s)
                        pid = obj.get("page_id")
                        pnum = obj.get("page_num")
                        if pid is not None:
                            page_id_to_num[pid] = pnum if pnum is not None else page_count
                    except Exception:
                        pass

        toc_entries = []
        toc_path = get_book_file(bkid, "toc.jsonl", optional=True)
        if toc_path and toc_path.is_file():
            with open(toc_path, "r", encoding="utf-8") as tf:
                for line in tf:
                    s = line.strip()
                    if not s:
                        continue
                    try:
                        item = json.loads(s)
                        pid = item.get("page_id")
                        item["page_num"] = page_id_to_num.get(pid, item.get("page_num") or pid)
                        item["title_text_en"] = transliterate_text(item.get("title_text", ""))
                        toc_entries.append(item)
                    except Exception:
                        pass

        return self.send_json({
            "book_id": bkid,
            "metadata": meta,
            "total_pages": page_count,
            "toc": toc_entries,
            "folder": rel_folder.split("/")[0],
        })

    def handle_book_page(self, path, query):
        parts = path.strip("/").split("/")
        bkid = int(parts[2])
        pages_path = get_book_file(bkid, "pages.jsonl", optional=False)
        if not pages_path or not pages_path.is_file():
            return self.send_json({"error": "pages.jsonl not found"}, 404)

        seq_param = query.get("seq", [None])[0]
        page_param = query.get("page", [None])[0]
        part_param = query.get("part", [None])[0] or query.get("vol", [None])[0]
        target_seq = int(seq_param) if seq_param and seq_param.isdigit() else None
        target_page = int(page_param) if page_param and page_param.isdigit() else None
        target_part = str(part_param).strip() if part_param is not None and str(part_param).strip() else None

        result_page = None
        fallback_page = None
        fallback_seq = 1
        matched_seq = 1
        current_seq = 0

        with open(pages_path, "r", encoding="utf-8") as pf:
            for line in pf:
                s = line.strip()
                if not s:
                    continue
                current_seq += 1
                obj = json.loads(s)
                if target_seq is not None and current_seq == target_seq:
                    result_page = obj
                    matched_seq = current_seq
                    break
                if target_page is not None and obj.get("page_num") == target_page:
                    if fallback_page is None:
                        fallback_page = obj
                        fallback_seq = current_seq
                    if target_part is not None:
                        op = str(obj.get("part") or obj.get("vol_num") or obj.get("part_num") or "").strip()
                        if op == target_part or (op.isdigit() and target_part.isdigit() and int(op) == int(target_part)):
                            result_page = obj
                            matched_seq = current_seq
                            break
                    elif result_page is None:
                        result_page = obj
                        matched_seq = current_seq

        if result_page is None and fallback_page is not None:
            result_page = fallback_page
            matched_seq = fallback_seq

        if result_page is None and target_seq is None and target_page is None:
            with open(pages_path, "r", encoding="utf-8") as pf:
                first = pf.readline().strip()
                if first:
                    result_page = json.loads(first)
                    matched_seq = 1

        if result_page is None:
            return self.send_json({"error": "Requested page not found", "total_pages": current_seq}, 404)

        return self.send_json({
            "book_id": bkid,
            "page": result_page,
            "current_seq": matched_seq,
            "total_pages": current_seq,
        })

    def handle_book_search(self, path, query):
        parts = path.strip("/").split("/")
        bkid = int(parts[2])
        search_q = query.get("q", [""])[0].strip()
        if not search_q:
            return self.send_json({"error": "Empty search query"}, 400)
        pages_path = get_book_file(bkid, "pages.jsonl", optional=False)
        if not pages_path or not pages_path.is_file():
            return self.send_json({"error": "pages.jsonl not found"}, 404)
        has_harakat = bool(re.search(r"[\u064B-\u065F\u0670\u0671]", search_q))
        norm_q = search_q if has_harakat else normalize_arabic(search_q)
        matches = []
        cur_seq = 0
        with open(pages_path, "r", encoding="utf-8") as pf:
            for line in pf:
                s = line.strip()
                if not s:
                    continue
                cur_seq += 1
                obj = json.loads(s)
                body = obj.get("body", "")
                if (search_q in body) if has_harakat else (norm_q in normalize_arabic(body)):
                    matches.append({
                        "sequence_num": obj.get("sequence_num") or cur_seq,
                        "page_num": obj.get("page_num"),
                        "part": obj.get("part"),
                        "preview": body[:200],
                    })
                    if len(matches) >= 30:
                        break
        return self.send_json({
            "book_id": bkid,
            "query": search_q,
            "mode": "exact" if has_harakat else "flexible",
            "matches": matches,
            "count": len(matches),
        })

    def handle_verify(self, query):
        ref = query.get("ref", [""])[0].strip()
        if not ref:
            return self.send_json({"error": "Empty reference"}, 400)
        idx = load_book_index()
        m3 = re.search(r"(\d+)\s*[:/,\-]\s*(\d+)\s*[:/p,\-]\s*(\d+)", ref, re.IGNORECASE)
        if m3 and m3.group(1) in idx:
            return self.send_json({"found": True, "book_id": int(m3.group(1)), "part": int(m3.group(2)), "page_num": int(m3.group(3))})
        m2 = re.search(r"(\d+)\s*[:/p,\-]\s*(\d+)", ref, re.IGNORECASE)
        if m2 and m2.group(1) in idx:
            return self.send_json({"found": True, "book_id": int(m2.group(1)), "page_num": int(m2.group(2))})
        if ref.isdigit() and ref in idx:
            return self.send_json({"found": True, "book_id": int(ref), "page_num": 1})
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("SELECT book_id, book_name, authors FROM book WHERE book_name LIKE ? ORDER BY LENGTH(book_name) ASC LIMIT 5", (f"%{ref}%",))
        rows = [dict(r) for r in cur.fetchall()]
        conn.close()
        if rows:
            return self.send_json({"found": True, "book_id": rows[0]["book_id"], "page_num": 1, "matches": rows})
        return self.send_json({"found": False})

    def handle_translate_page(self):
        payload = self.read_json_body()
        provider = str(payload.get("provider", "gemini")).strip().lower()
        model = str(payload.get("model", "")).strip()
        target_lang = str(payload.get("target_lang", "en")).strip().lower()
        text = str(payload.get("text", "")).strip()
        api_key = str(payload.get("api_key", "")).strip()
        if not text:
            return self.send_json({"error": "No text provided to translate."}, 400)
        if provider == "google_unofficial":
            translated = translate_google_unofficial(text, target_lang)
            used_model = "Google-Translate-Free"
        elif provider == "gemini":
            key = api_key or os.environ.get("GEMINI_API_KEY", "")
            if not key:
                return self.send_json({"error": "Please save a Gemini API key in Settings."}, 400)
            used_model = model or "gemini-3.1-flash-lite"
            translated = translate_gemini(text, key, used_model, target_lang)
        elif provider == "groq":
            key = api_key or os.environ.get("GROQ_API_KEY", "")
            if not key:
                return self.send_json({"error": "Please save a Groq API key in Settings."}, 400)
            used_model = model or "qwen/qwen3.8-27b"
            translated = translate_groq(text, key, used_model, target_lang)
        else:
            return self.send_json({"error": f"Unsupported provider: {provider}"}, 400)
        record = {
            "bkid": payload.get("bkid"),
            "page_num": payload.get("page_num"),
            "seq": payload.get("seq"),
            "provider": provider,
            "model": used_model,
            "target_lang": target_lang,
            "translated_at": time.strftime("%Y-%m-%d %H:%M:%S"),
            "original_arabic": text,
            "translated_english": translated,
        }
        return self.send_json({"success": True, "cached": False, "translation": record})

    def handle_hf_check(self):
        target = HF_BUCKET_ID if HF_SOURCE_TYPE == "bucket" else HF_DATASET_ID
        idx = load_book_index()
        samples = {}
        # Pick official (01__-40__), golden (42__), and cat43 (43__) dynamically from book_index
        for key, label in [("1", "official"), ("200005", "golden"), ("430001", "cat43")]:
            rel = idx.get(key)
            if rel:
                samples[label] = f"{rel}/book_metadata.json"
        if "official" not in samples:
            for k, v in idx.items():
                if not v.startswith(("42__", "43__")):
                    samples["official"] = f"{v}/book_metadata.json"
                    break
        if "golden" not in samples:
            for k, v in idx.items():
                if v.startswith("42__"):
                    samples["golden"] = f"{v}/book_metadata.json"
                    break
        if "cat43" not in samples and ALLOW_CAT43:
            for k, v in idx.items():
                if v.startswith("43__"):
                    samples["cat43"] = f"{v}/book_metadata.json"
                    break

        headers = {"User-Agent": "ShamelaExtendedVercel/1.0"}
        if HF_TOKEN:
            headers["Authorization"] = f"Bearer {HF_TOKEN}"

        checks = {}
        all_ok = True
        for label, sample in samples.items():
            url = hf_resolve_url(sample)
            req = urllib.request.Request(url, headers=headers)
            try:
                with _HTTP_OPENER.open(req, timeout=15) as resp:
                    data = resp.read(256)
                    checks[label] = {"ok": True, "http_status": resp.status, "sample": sample, "bytes": len(data)}
            except urllib.error.HTTPError as he:
                all_ok = False
                checks[label] = {"ok": False, "http_status": he.code, "sample": sample, "error": f"HTTP {he.code}"}
            except Exception as ex:
                all_ok = False
                checks[label] = {"ok": False, "sample": sample, "error": str(ex)}

        token_info = {
            "has_hf_token": bool(HF_TOKEN),
            "starts_with_hf_": HF_TOKEN.startswith("hf_") if HF_TOKEN else False,
            "token_len": len(HF_TOKEN) if HF_TOKEN else 0,
            "account": None,
            "role": None,
            "whoami_error": None,
        }
        if HF_TOKEN and HF_TOKEN.startswith("hf_"):
            try:
                wreq = urllib.request.Request(
                    "https://huggingface.co/api/whoami-v2",
                    headers={"Authorization": f"Bearer {HF_TOKEN}", "User-Agent": "ShamelaExtendedVercel/1.0"},
                )
                with urllib.request.urlopen(wreq, timeout=10) as wr:
                    wd = json.loads(wr.read().decode("utf-8"))
                    token_info["account"] = wd.get("name")
                    token_info["role"] = wd.get("auth", {}).get("accessToken", {}).get("role")
            except urllib.error.HTTPError as whe:
                token_info["whoami_error"] = f"HTTP {whe.code}"
            except Exception as wex:
                token_info["whoami_error"] = str(wex)

        status_code = 200 if all_ok else 502
        return self.send_json({
            "ok": all_ok,
            "source_type": HF_SOURCE_TYPE,
            "target": target,
            "has_hf_token": bool(HF_TOKEN),
            "token_info": token_info,
            "checks": checks,
            "error": None if all_ok else f"One or more HF checks failed on {HF_SOURCE_TYPE}:{target}. Verify HF_TOKEN is an active hf_... token from the owner account.",
        }, status_code)

    def handle_export_page_md(self, query):
        bkid = int(query.get("bkid", ["0"])[0] or "0")
        seq = int(query.get("seq", ["1"])[0] or "1")
        pages_path = get_book_file(bkid, "pages.jsonl", optional=False)
        if not pages_path:
            return self.send_json({"error": "Book not found"}, 404)
        page_obj = None
        cur_seq = 0
        with open(pages_path, "r", encoding="utf-8") as pf:
            for line in pf:
                s = line.strip()
                if not s:
                    continue
                cur_seq += 1
                if cur_seq == seq:
                    page_obj = json.loads(s)
                    break
        if not page_obj:
            return self.send_json({"error": "Page not found"}, 404)
        md = f"# Book {bkid} — Part {page_obj.get('part', 1)}, Page {page_obj.get('page_num', seq)}\n\n{page_obj.get('body', '')}\n"
        if page_obj.get("footnotes"):
            md += f"\n---\n**Footnotes:**\n{page_obj['footnotes']}\n"
        raw = md.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/markdown; charset=utf-8")
        self.send_header("Content-Disposition", f'attachment; filename="book_{bkid}_p{page_obj.get("page_num", seq)}.md"')
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def handle_export_book_md(self, query):
        bkid = int(query.get("bkid", ["0"])[0] or "0")
        pages_path = get_book_file(bkid, "pages.jsonl", optional=False)
        if not pages_path:
            return self.send_json({"error": "Book not found"}, 404)
        chunks = [f"# Book {bkid}\n"]
        with open(pages_path, "r", encoding="utf-8") as pf:
            for line in pf:
                s = line.strip()
                if not s:
                    continue
                obj = json.loads(s)
                chunks.append(f"\n---\n### Part {obj.get('part', 1)} · Page {obj.get('page_num', '')}\n\n{obj.get('body', '')}\n")
                if obj.get("footnotes"):
                    chunks.append(f"\n> **Footnotes:** {obj['footnotes']}\n")
        raw = "\n".join(chunks).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/markdown; charset=utf-8")
        self.send_header("Content-Disposition", f'attachment; filename="book_{bkid}_full.md"')
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def handle_export_book_print(self, query):
        import html as _html
        bkid = int(query.get("bkid", ["0"])[0] or "0")
        pages_path = get_book_file(bkid, "pages.jsonl", optional=False)
        if not pages_path:
            return self.send_json({"error": "Book not found"}, 404)
        parts = [f"<!doctype html><html dir='rtl' lang='ar'><head><meta charset='utf-8'><title>Book {bkid}</title><style>body{{font-family:Amiri,Georgia,serif;max-width:800px;margin:20px auto;line-height:2;font-size:18px}}.pg{{page-break-after:always;border-bottom:1px solid #ccc;padding-bottom:20px;margin-bottom:20px}}.hdr{{font-size:13px;color:#666;margin-bottom:8px}}</style></head><body>"]
        with open(pages_path, "r", encoding="utf-8") as pf:
            for line in pf:
                s = line.strip()
                if not s:
                    continue
                obj = json.loads(s)
                body = _html.escape(obj.get("body", "")).replace("\n", "<br>")
                parts.append(f"<div class='pg'><div class='hdr'>Part {obj.get('part',1)} — Page {obj.get('page_num','')}</div><div>{body}</div></div>")
        parts.append("<script>window.print()</script></body></html>")
        raw = "\n".join(parts).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)
