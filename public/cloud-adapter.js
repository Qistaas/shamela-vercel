/**
 * Cloud Adapter for Shamela Extended Viewer (Vercel deployment).
 * 1. Persists Bookmarks, Research Groups, Group Notes/Photos, Standalone Notes/Uploads,
 *    Settings, and API Keys in browser localStorage.
 * 2. Persists Translated Pages in IndexedDB (large capacity, instant offline cache).
 * 3. Full pure-JS Export/Import Backup (.zip) — bookmarks, group notes, group photos,
 *    standalone notes/uploads, settings, optional API keys, and cached translations.
 * 4. Full single-group ZIP export (live page text + notes + binary photos).
 * 5. Injects saved API keys on /api/translate/page requests & handles VIEWER_ACCESS_PASS login gate.
 * 6. Adds "Test HF Connection" diagnostics inside Settings to verify HF bucket/token permissions.
 */
(function () {
  const LS_BOOKMARKS = "shamela_cloud_bookmarks_v1";
  const LS_SETTINGS = "shamela_cloud_settings_v1";
  const LS_NOTES = "shamela_cloud_notes_v1";
  const IDB_NAME = "shamela_cloud_cache_v1";
  const IDB_STORE_TRANS = "translations";
  const DEFAULT_GROUP = "Default / عام";

  const DEFAULT_BOOKMARKS = {
    groups: [DEFAULT_GROUP],
    groups_data: {
      [DEFAULT_GROUP]: { created_at: new Date().toISOString().slice(0, 10), notes: [], photos: [] }
    },
    bookmarks: []
  };

  const DEFAULT_SETTINGS = {
    api_keys: [],
    preferences: { theme: "light", language: "en" },
    default_translation: { provider: "gemini", model: "gemini-3.1-flash-lite", lang: "en" }
  };

  const DEFAULT_NOTES = {
    notes: [],
    uploads: []
  };

  // ---------- localStorage Helpers ----------
  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch (_) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (err) {
      console.error("localStorage write failed:", err);
      return false;
    }
  }

  function readBookmarksNormalized() {
    const bm = readJson(LS_BOOKMARKS, DEFAULT_BOOKMARKS);
    if (!Array.isArray(bm.groups)) bm.groups = [DEFAULT_GROUP];
    if (!bm.groups.includes(DEFAULT_GROUP)) bm.groups.unshift(DEFAULT_GROUP);
    if (!bm.groups_data || typeof bm.groups_data !== "object") bm.groups_data = {};
    for (const g of bm.groups) {
      if (!bm.groups_data[g] || typeof bm.groups_data[g] !== "object") {
        bm.groups_data[g] = { created_at: new Date().toISOString().slice(0, 10), notes: [], photos: [] };
      } else {
        if (!Array.isArray(bm.groups_data[g].notes)) bm.groups_data[g].notes = [];
        if (!Array.isArray(bm.groups_data[g].photos)) bm.groups_data[g].photos = [];
      }
    }
    if (!Array.isArray(bm.bookmarks)) bm.bookmarks = [];
    return bm;
  }

  function readSettingsNormalized() {
    const s = readJson(LS_SETTINGS, DEFAULT_SETTINGS);
    if (!Array.isArray(s.api_keys)) s.api_keys = [];
    if (!s.preferences || typeof s.preferences !== "object") {
      s.preferences = { theme: "light", language: "en" };
    }
    if (!s.default_translation || typeof s.default_translation !== "object") {
      s.default_translation = s.quick_translate
        ? Object.assign({}, DEFAULT_SETTINGS.default_translation, s.quick_translate)
        : Object.assign({}, DEFAULT_SETTINGS.default_translation);
    }
    return s;
  }

  function maskKey(k) {
    const s = String(k || "");
    if (!s) return "••••••••";
    if (s.length <= 10) return "••••" + s.slice(-3);
    return s.slice(0, 5) + "••••" + s.slice(-4);
  }

  function buildSettingsResponse(s) {
    const safeKeys = (s.api_keys || []).map((k) => ({
      id: k.id,
      name: k.name || k.provider || "API Key",
      provider: (k.provider || "gemini").toLowerCase(),
      key_masked: maskKey(k.key)
    }));
    return {
      ok: true,
      success: true,
      api_keys: s.api_keys || [],
      api_keys_safe: safeKeys,
      default_translation: s.default_translation,
      quick_translate: s.default_translation,
      preferences: s.preferences
    };
  }

  function readNotesNormalized() {
    const store = readJson(LS_NOTES, DEFAULT_NOTES);
    if (!Array.isArray(store.notes)) store.notes = [];
    if (!Array.isArray(store.uploads)) store.uploads = [];
    return store;
  }

  function jsonResp(obj, status = 200) {
    return new Response(JSON.stringify(obj), {
      status,
      headers: { "Content-Type": "application/json; charset=utf-8" }
    });
  }

  function parseBody(init) {
    if (!init || !init.body) return {};
    try { return JSON.parse(init.body); } catch (_) { return {}; }
  }

  function todayStamp() {
    return new Date().toISOString().slice(0, 10);
  }

  function utf8ByteLength(str) {
    try { return new TextEncoder().encode(String(str || "")).length; } catch (_) { return String(str || "").length; }
  }

  function dataUrlToBytes(dataUrl) {
    try {
      const str = String(dataUrl || "");
      const idx = str.indexOf(",");
      const b64 = idx >= 0 ? str.slice(idx + 1) : str;
      const bin = atob(b64);
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    } catch (_) {
      return new Uint8Array(0);
    }
  }

  // ---------- IndexedDB Translation Cache ----------
  let idbPromise = null;
  const transMemCache = new Map();

  function openIdb() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise((resolve) => {
      if (!window.indexedDB) return resolve(null);
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = (ev) => {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE_TRANS)) {
            db.createObjectStore(IDB_STORE_TRANS, { keyPath: "cache_key" });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return idbPromise;
  }

  function makeTransKey(bkid, seqOrPage, lang) {
    return `${String(bkid)}:${String(seqOrPage || 1)}:${String(lang || "en").toLowerCase()}`;
  }

  async function idbGetTrans(key) {
    if (transMemCache.has(key)) return transMemCache.get(key);
    const db = await openIdb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE_TRANS, "readonly");
        const req = tx.objectStore(IDB_STORE_TRANS).get(key);
        req.onsuccess = () => {
          const res = req.result || null;
          if (res) transMemCache.set(key, res);
          resolve(res);
        };
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  async function idbPutTrans(record) {
    if (!record || record.bkid === undefined || String(record.bkid) === "custom") return false;
    const lang = (record.target_lang || "en").toLowerCase();
    const primaryKey = makeTransKey(record.bkid, record.seq || record.page_num || 1, lang);
    const entry = Object.assign({}, record, { cache_key: primaryKey });
    transMemCache.set(primaryKey, entry);
    const db = await openIdb();
    if (!db) return true;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE_TRANS, "readwrite");
        tx.objectStore(IDB_STORE_TRANS).put(entry);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  async function idbGetAllTrans() {
    const db = await openIdb();
    if (!db) return Array.from(transMemCache.values());
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE_TRANS, "readonly");
        const req = tx.objectStore(IDB_STORE_TRANS).getAll();
        req.onsuccess = () => {
          const rows = req.result || [];
          rows.forEach((r) => { if (r && r.cache_key) transMemCache.set(r.cache_key, r); });
          resolve(rows);
        };
        req.onerror = () => resolve(Array.from(transMemCache.values()));
      } catch (_) {
        resolve(Array.from(transMemCache.values()));
      }
    });
  }

  async function idbDeleteTrans(bkid, seqOrPage, lang) {
    const key = makeTransKey(bkid, seqOrPage, lang);
    transMemCache.delete(key);
    const db = await openIdb();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE_TRANS, "readwrite");
        tx.objectStore(IDB_STORE_TRANS).delete(key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  async function idbClearAllTrans() {
    transMemCache.clear();
    const db = await openIdb();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE_TRANS, "readwrite");
        tx.objectStore(IDB_STORE_TRANS).clear();
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  async function findCachedTrans(bkid, seq, pageNum, lang) {
    if (!bkid || String(bkid) === "custom") return null;
    const l = (lang || "en").toLowerCase();
    if (seq) {
      const bySeq = await idbGetTrans(makeTransKey(bkid, seq, l));
      if (bySeq) return bySeq;
    }
    if (pageNum) {
      const byPage = await idbGetTrans(makeTransKey(bkid, pageNum, l));
      if (byPage) return byPage;
    }
    return null;
  }

  // ---------- Pure-JS ZIP Builder & Reader (zero external dependencies) ----------
  const CRC_TABLE = (() => {
    const tbl = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let j = 0; j < 8; j++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      tbl[i] = c >>> 0;
    }
    return tbl;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function buildZipBlob(files) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const f of files) {
      const nameBytes = enc.encode(f.name.replace(/\\/g, "/"));
      const dataBytes = typeof f.data === "string" ? enc.encode(f.data) : f.data;
      const crc = crc32(dataBytes);
      const size = dataBytes.length;

      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);

      localParts.push(lh, dataBytes);

      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);
      centralParts.push(ch);

      offset += lh.length + dataBytes.length;
    }

    const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], { type: "application/zip" });
  }

  async function readZipFile(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const view = new DataView(arrayBuffer);
    const dec = new TextDecoder("utf-8");

    let eocdPos = -1;
    const minPos = Math.max(0, bytes.length - 65557);
    for (let i = bytes.length - 22; i >= minPos; i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        eocdPos = i;
        break;
      }
    }
    if (eocdPos < 0) throw new Error("Invalid ZIP file (missing EOCD header).");

    const totalEntries = view.getUint16(eocdPos + 10, true);
    let cdOffset = view.getUint32(eocdPos + 16, true);
    const out = {};

    for (let i = 0; i < totalEntries; i++) {
      if (view.getUint32(cdOffset, true) !== 0x02014b50) break;
      const method = view.getUint16(cdOffset + 10, true);
      const compSize = view.getUint32(cdOffset + 20, true);
      const nameLen = view.getUint16(cdOffset + 28, true);
      const extraLen = view.getUint16(cdOffset + 30, true);
      const commentLen = view.getUint16(cdOffset + 32, true);
      const localHeaderOffset = view.getUint32(cdOffset + 42, true);

      const name = dec.decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen));
      cdOffset += 46 + nameLen + extraLen + commentLen;

      if (name.endsWith("/")) continue;

      const lhNameLen = view.getUint16(localHeaderOffset + 26, true);
      const lhExtraLen = view.getUint16(localHeaderOffset + 28, true);
      const dataStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
      const compData = bytes.subarray(dataStart, dataStart + compSize);

      if (method === 0) {
        out[name] = compData.slice();
      } else if (method === 8) {
        if (typeof DecompressionStream === "undefined") {
          throw new Error("Browser does not support DecompressionStream for deflated ZIP files.");
        }
        const ds = new DecompressionStream("deflate-raw");
        const stream = new Blob([compData]).stream().pipeThrough(ds);
        const buf = await new Response(stream).arrayBuffer();
        out[name] = new Uint8Array(buf);
      }
    }
    return out;
  }

  function safeFilename(s, maxLen = 60) {
    return String(s || "item")
      .replace(/[\\/:*?"<>|\r\n\t]+/g, "_")
      .replace(/\s+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, maxLen) || "item";
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1000);
  }

  // ---------- Single-Group ZIP Export (Pages + Notes + Binary Photos) ----------
  async function exportGroupZip(grpName, incPages = true, incNotes = true, incPhotos = true) {
    const grp = grpName || DEFAULT_GROUP;
    const bm = readBookmarksNormalized();
    const gdata = bm.groups_data[grp] || { notes: [], photos: [] };
    const grpBms = (bm.bookmarks || []).filter((b) => b.group === grp);
    const grpNotes = gdata.notes || [];
    const grpPhotos = gdata.photos || [];

    const files = [
      {
        name: "group_manifest.json",
        data: JSON.stringify({
          group: grp,
          exported_at: new Date().toISOString(),
          bookmarks_count: grpBms.length,
          notes_count: grpNotes.length,
          photos_count: grpPhotos.length
        }, null, 2)
      }
    ];

    if (incPages) {
      for (let i = 0; i < grpBms.length; i++) {
        const b = grpBms[i];
        let bodyText = b.snippet || "";
        let footnotes = "";
        try {
          const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
          const timer = ctrl ? setTimeout(() => ctrl.abort(), 5000) : null;
          const r = await origFetch(`/api/book/${encodeURIComponent(b.bkid)}/page?seq=${encodeURIComponent(b.seq || 1)}`, ctrl ? { signal: ctrl.signal } : {});
          if (timer) clearTimeout(timer);
          if (r.ok) {
            const d = await r.json();
            if (d && d.page && d.page.body) {
              bodyText = d.page.body;
              footnotes = d.page.footnotes || "";
            }
          }
        } catch (_) {}
        const token = b.part ? `[${b.bkid}:${b.part}:${b.page_num || b.seq || 1}]` : `[${b.bkid}:${b.page_num || b.seq || 1}]`;
        let md = `# ${b.title || b.book_name || ("Book " + b.bkid)}\n\n` +
          `- **Book:** ${b.book_name || ""}${b.book_name_en ? " (" + b.book_name_en + ")" : ""}\n` +
          `- **Citation Token:** \`${token}\`\n` +
          `- **Volume / Part:** ${b.part || 1} · **Page:** ${b.page_num || b.seq || 1}\n` +
          `- **Saved:** ${b.created_at || ""}\n`;
        if (b.note) md += `- **Personal Note:** ${b.note}\n`;
        md += `\n---\n\n${bodyText}\n`;
        if (footnotes) md += `\n---\n**Footnotes:**\n${footnotes}\n`;
        files.push({
          name: `pages/${String(i + 1).padStart(2, "0")}_${safeFilename(b.book_name || b.bkid, 35)}_p${b.page_num || b.seq || 1}.md`,
          data: md
        });
      }
      files.push({ name: "bookmarks.json", data: JSON.stringify(grpBms, null, 2) });
    }

    if (incNotes) {
      for (let i = 0; i < grpNotes.length; i++) {
        const n = grpNotes[i];
        const ext = n.type === "text" ? "txt" : "md";
        files.push({
          name: `notes/${String(i + 1).padStart(2, "0")}_${safeFilename(n.title || n.id || "note", 45)}.${ext}`,
          data: n.content || ""
        });
      }
    }

    if (incPhotos) {
      for (let i = 0; i < grpPhotos.length; i++) {
        const ph = grpPhotos[i];
        const bytes = dataUrlToBytes(ph.url || ph.file_data_base64 || "");
        if (bytes.length > 0) {
          files.push({
            name: `photos/${String(i + 1).padStart(2, "0")}_${safeFilename(ph.filename || ph.title || "photo.png", 50)}`,
            data: bytes
          });
        }
      }
    }

    const blob = buildZipBlob(files);
    triggerDownload(blob, `${safeFilename(grp, 40)}_Archive.zip`);
    return { pages: incPages ? grpBms.length : 0, notes: incNotes ? grpNotes.length : 0, photos: incPhotos ? grpPhotos.length : 0 };
  }

  // ---------- Full User Data Backup & Restore ----------
  async function exportAllUserDataZip(includeApiKeys = false) {
    const bm = readBookmarksNormalized();
    const settings = readSettingsNormalized();
    const notesStore = readNotesNormalized();
    const exportSettings = JSON.parse(JSON.stringify(settings));
    if (!includeApiKeys) {
      exportSettings.api_keys = [];
    }
    const translations = await idbGetAllTrans();

    const files = [];
    const groupNotesCount = Object.values(bm.groups_data || {}).reduce((s, g) => s + ((g && g.notes) ? g.notes.length : 0), 0);
    const groupPhotosCount = Object.values(bm.groups_data || {}).reduce((s, g) => s + ((g && g.photos) ? g.photos.length : 0), 0);

    const manifest = {
      format: "shamela_extended_cloud_backup",
      version: 2,
      exported_at: new Date().toISOString(),
      include_api_keys: includeApiKeys,
      counts: {
        groups: (bm.groups || []).length,
        bookmarks: (bm.bookmarks || []).length,
        notes: groupNotesCount,
        photos: groupPhotosCount,
        standalone_notes: notesStore.notes.length + notesStore.uploads.length,
        translations: translations.length
      }
    };

    files.push({ name: "manifest.json", data: JSON.stringify(manifest, null, 2) });
    files.push({ name: "bookmarks.json", data: JSON.stringify(bm, null, 2) });
    files.push({ name: "settings.json", data: JSON.stringify(exportSettings, null, 2) });
    files.push({ name: "standalone_notes.json", data: JSON.stringify(notesStore, null, 2) });
    files.push({ name: "translations_cache.json", data: JSON.stringify(translations, null, 2) });

    // Human-readable Markdown copies of all group research notes + binary group photos
    for (const [grp, gdata] of Object.entries(bm.groups_data || {})) {
      const sGrp = safeFilename(grp, 40);
      for (const n of (gdata && gdata.notes) || []) {
        const ext = n.type === "text" ? "txt" : "md";
        const sTitle = safeFilename(n.title || n.id || "note", 50);
        files.push({ name: `notes/${sGrp}/${sTitle}.${ext}`, data: n.content || "" });
      }
      for (const ph of (gdata && gdata.photos) || []) {
        const bytes = dataUrlToBytes(ph.url || ph.file_data_base64 || "");
        if (bytes.length > 0) {
          files.push({ name: `photos/${sGrp}/${safeFilename(ph.filename || ph.id || "photo.png", 50)}`, data: bytes });
        }
      }
    }

    // Human-readable copies of standalone notes & uploads
    for (const n of notesStore.notes) {
      files.push({ name: `standalone_notes/${safeFilename(n.name, 60)}`, data: n.content || "" });
    }
    for (const u of notesStore.uploads) {
      const bytes = dataUrlToBytes(u.url || "");
      if (bytes.length > 0) {
        files.push({ name: `standalone_uploads/${safeFilename(u.name, 60)}`, data: bytes });
      }
    }

    // Human-readable Markdown copies of all cached translations
    for (const tr of translations) {
      const fname = `translations/${safeFilename(tr.bkid)}_s${tr.seq || 0}_p${tr.page_num || 0}_${safeFilename(tr.target_lang || "en")}.md`;
      const md = `# Book ${tr.bkid} — Page ${tr.page_num || tr.seq}\n\n` +
        `- **Provider:** ${tr.provider || ""} (${tr.model || ""})\n` +
        `- **Language:** ${tr.target_lang || "en"}\n` +
        `- **Translated At:** ${tr.translated_at || ""}\n\n---\n\n` +
        `${tr.translated_english || ""}\n`;
      files.push({ name: fname, data: md });
    }

    const zipBlob = buildZipBlob(files);
    triggerDownload(zipBlob, `shamela_user_backup_${todayStamp()}.zip`);
    return manifest.counts;
  }

  async function importAllUserDataZip(file, mode = "merge") {
    const buf = await file.arrayBuffer();
    const entries = await readZipFile(buf);
    const dec = new TextDecoder("utf-8");

    const stats = { groups: 0, bookmarks: 0, notes: 0, photos: 0, standalone_notes: 0, translations: 0 };

    // 1. bookmarks.json (groups, bookmarks, group notes, group photos)
    if (entries["bookmarks.json"]) {
      const incoming = JSON.parse(dec.decode(entries["bookmarks.json"]));
      let target = mode === "replace" ? JSON.parse(JSON.stringify(DEFAULT_BOOKMARKS)) : readBookmarksNormalized();
      if (mode === "replace") {
        target = {
          groups: Array.isArray(incoming.groups) && incoming.groups.length ? incoming.groups : [DEFAULT_GROUP],
          groups_data: incoming.groups_data || {},
          bookmarks: Array.isArray(incoming.bookmarks) ? incoming.bookmarks : []
        };
        if (!target.groups.includes(DEFAULT_GROUP)) target.groups.unshift(DEFAULT_GROUP);
        stats.groups = target.groups.length;
        stats.bookmarks = target.bookmarks.length;
        stats.notes = Object.values(target.groups_data).reduce((s, g) => s + ((g && g.notes) ? g.notes.length : 0), 0);
        stats.photos = Object.values(target.groups_data).reduce((s, g) => s + ((g && g.photos) ? g.photos.length : 0), 0);
      } else {
        for (const g of incoming.groups || []) {
          if (!target.groups.includes(g)) {
            target.groups.push(g);
            stats.groups++;
          }
        }
        const existingBmKeys = new Set((target.bookmarks || []).map((b) => `${b.group}:${b.bkid}:${b.page_num || b.seq || 1}`));
        for (const b of incoming.bookmarks || []) {
          const k = `${b.group}:${b.bkid}:${b.page_num || b.seq || 1}`;
          if (!existingBmKeys.has(k)) {
            target.bookmarks.push(b);
            existingBmKeys.add(k);
            stats.bookmarks++;
          }
        }
        for (const [grp, gdata] of Object.entries(incoming.groups_data || {})) {
          if (!target.groups_data[grp]) {
            target.groups_data[grp] = { created_at: (gdata && gdata.created_at) || todayStamp(), notes: [], photos: [] };
          }
          const curNotes = target.groups_data[grp].notes || [];
          const existingNoteIds = new Set(curNotes.map((n) => n.id));
          for (const n of (gdata && gdata.notes) || []) {
            if (!existingNoteIds.has(n.id)) {
              curNotes.push(n);
              existingNoteIds.add(n.id);
              stats.notes++;
            }
          }
          target.groups_data[grp].notes = curNotes;

          const curPhotos = target.groups_data[grp].photos || [];
          const existingPhotoIds = new Set(curPhotos.map((p) => p.id));
          for (const p of (gdata && gdata.photos) || []) {
            if (!existingPhotoIds.has(p.id)) {
              curPhotos.push(p);
              existingPhotoIds.add(p.id);
              stats.photos++;
            }
          }
          target.groups_data[grp].photos = curPhotos;
        }
      }
      writeJson(LS_BOOKMARKS, target);
    }

    // 2. settings.json
    if (entries["settings.json"]) {
      const incomingS = JSON.parse(dec.decode(entries["settings.json"]));
      const curS = mode === "replace" ? JSON.parse(JSON.stringify(DEFAULT_SETTINGS)) : readSettingsNormalized();
      if (incomingS.preferences) curS.preferences = Object.assign({}, curS.preferences, incomingS.preferences);
      if (incomingS.default_translation) {
        curS.default_translation = Object.assign({}, curS.default_translation, incomingS.default_translation);
      } else if (incomingS.quick_translate) {
        curS.default_translation = Object.assign({}, curS.default_translation, incomingS.quick_translate);
      }
      if (Array.isArray(incomingS.api_keys) && incomingS.api_keys.length > 0) {
        if (mode === "replace") {
          curS.api_keys = incomingS.api_keys;
        } else {
          const existingKeyVals = new Set((curS.api_keys || []).map((k) => k.key));
          for (const k of incomingS.api_keys) {
            if (k && k.key && !existingKeyVals.has(k.key)) {
              curS.api_keys.push(k);
              existingKeyVals.add(k.key);
            }
          }
        }
      }
      writeJson(LS_SETTINGS, curS);
    }

    // 3. standalone_notes.json
    if (entries["standalone_notes.json"]) {
      const incomingN = JSON.parse(dec.decode(entries["standalone_notes.json"]));
      const targetN = mode === "replace" ? { notes: [], uploads: [] } : readNotesNormalized();
      const noteNames = new Set(targetN.notes.map((n) => n.name));
      for (const n of incomingN.notes || []) {
        if (n && n.name && !noteNames.has(n.name)) {
          targetN.notes.push(n);
          noteNames.add(n.name);
          stats.standalone_notes++;
        }
      }
      const uploadNames = new Set(targetN.uploads.map((u) => u.name));
      for (const u of incomingN.uploads || []) {
        if (u && u.name && !uploadNames.has(u.name)) {
          targetN.uploads.push(u);
          uploadNames.add(u.name);
          stats.standalone_notes++;
        }
      }
      writeJson(LS_NOTES, targetN);
    }

    // 4. translations_cache.json
    if (entries["translations_cache.json"]) {
      const incomingT = JSON.parse(dec.decode(entries["translations_cache.json"]));
      if (mode === "replace") {
        await idbClearAllTrans();
      }
      for (const tr of Array.isArray(incomingT) ? incomingT : []) {
        if (tr && tr.bkid !== undefined && tr.translated_english) {
          await idbPutTrans(tr);
          stats.translations++;
        }
      }
    }

    return stats;
  }

  // ---------- Inject Backup/Restore + HF Connection Check UI inside Settings Modal ----------
  async function refreshBackupStats() {
    const el = document.getElementById("cloud-backup-stats");
    if (!el) return;
    const bm = readBookmarksNormalized();
    const notesStore = readNotesNormalized();
    const notesCount = Object.values(bm.groups_data || {}).reduce((s, g) => s + ((g && g.notes) ? g.notes.length : 0), 0);
    const photosCount = Object.values(bm.groups_data || {}).reduce((s, g) => s + ((g && g.photos) ? g.photos.length : 0), 0);
    const trans = await idbGetAllTrans();
    el.textContent = `${bm.groups.length} Groups · ${bm.bookmarks.length} Bookmarks · ${notesCount} Notes · ${photosCount} Photos · ${notesStore.notes.length + notesStore.uploads.length} Studio Files · ${trans.length} Cached Translations`;
  }

  function injectBackupPanelInSettings() {
    if (document.getElementById("cloud-backup-section")) return;
    const modalBody = document.querySelector("#modal-settings .modal-body");
    if (!modalBody) return;

    const section = document.createElement("div");
    section.id = "cloud-backup-section";
    section.style.cssText = "margin-top:16px;padding:14px;border:1px solid var(--border-color,#cbd5e1);border-radius:10px;background:var(--bg-main,#f8fafc);";
    section.innerHTML = `
      <div style="font-weight:700;font-size:0.95rem;margin-bottom:4px;">Cloud Backup, Restore &amp; Diagnostics</div>
      <div id="cloud-backup-stats" style="font-size:0.82rem;color:var(--text-muted,#64748b);margin-bottom:10px;">Loading cache counts...</div>
      <label style="display:flex;align-items:center;gap:6px;font-size:0.82rem;margin-bottom:10px;cursor:pointer;">
        <input type="checkbox" id="cloud-export-include-keys"> Include saved API keys in exported ZIP
      </label>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
        <button type="button" class="btn-primary btn-sm" id="cloud-btn-export-zip">Export All Data (.zip)</button>
        <select id="cloud-import-mode" style="padding:5px 8px;border-radius:6px;border:1px solid var(--border-color,#cbd5e1);font-size:0.82rem;">
          <option value="merge">Import Mode: Merge</option>
          <option value="replace">Import Mode: Replace</option>
        </select>
        <button type="button" class="btn-secondary btn-sm" id="cloud-btn-import-zip">Import Backup (.zip)</button>
        <input type="file" id="cloud-input-import-zip" accept=".zip" style="display:none;">
        <button type="button" class="btn-secondary btn-sm" id="cloud-btn-clear-trans">Clear Translation Cache</button>
        <button type="button" class="btn-secondary btn-sm" id="cloud-btn-hf-check">Test HF Connection</button>
      </div>
      <div id="cloud-backup-msg" style="font-size:0.82rem;margin-top:8px;color:#0f766e;white-space:pre-wrap;"></div>
    `;
    modalBody.appendChild(section);

    const msgEl = document.getElementById("cloud-backup-msg");
    document.getElementById("cloud-btn-export-zip").addEventListener("click", async () => {
      try {
        const incKeys = document.getElementById("cloud-export-include-keys").checked;
        const counts = await exportAllUserDataZip(incKeys);
        msgEl.style.color = "#0f766e";
        msgEl.textContent = `Exported ZIP: ${counts.groups} groups, ${counts.bookmarks} bookmarks, ${counts.notes} notes, ${counts.photos} photos, ${counts.standalone_notes} studio files, ${counts.translations} translations.`;
      } catch (err) {
        msgEl.style.color = "#dc2626";
        msgEl.textContent = "Export error: " + err.message;
      }
    });

    const fileInput = document.getElementById("cloud-input-import-zip");
    document.getElementById("cloud-btn-import-zip").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", async (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      try {
        const mode = document.getElementById("cloud-import-mode").value;
        const stats = await importAllUserDataZip(f, mode);
        msgEl.style.color = "#0f766e";
        msgEl.textContent = `Imported (${mode}): ${stats.groups} groups, ${stats.bookmarks} bookmarks, ${stats.notes} notes, ${stats.photos} photos, ${stats.standalone_notes} studio files, ${stats.translations} translations. Reloading...`;
        await refreshBackupStats();
        setTimeout(() => window.location.reload(), 900);
      } catch (err) {
        msgEl.style.color = "#dc2626";
        msgEl.textContent = "Import error: " + err.message;
      } finally {
        fileInput.value = "";
      }
    });

    document.getElementById("cloud-btn-clear-trans").addEventListener("click", async () => {
      await idbClearAllTrans();
      await refreshBackupStats();
      msgEl.style.color = "#0f766e";
      msgEl.textContent = "Translation cache cleared.";
    });

    document.getElementById("cloud-btn-hf-check").addEventListener("click", async () => {
      msgEl.style.color = "#475569";
      msgEl.textContent = "Testing Hugging Face connection for Official, Golden & Category 43...";
      try {
        const r = await origFetch("/api/hf-check");
        const d = await r.json();
        const lines = [`Target: ${d.source_type || "?"}:${d.target || "?"} (has_hf_token=${d.has_hf_token})`];
        if (d.token_info) {
          const ti = d.token_info;
          lines.push(`Token format hf_*: ${ti.starts_with_hf_ ? "YES" : "NO (len=" + ti.token_len + ")"} · Account: ${ti.account || ti.whoami_error || "unknown"}${ti.role ? " (" + ti.role + ")" : ""}`);
        }
        if (d.checks) {
          for (const [label, res] of Object.entries(d.checks)) {
            lines.push(`• ${label}: ${res.ok ? "OK (HTTP " + res.http_status + ")" : "FAIL (" + (res.error || ("HTTP " + res.http_status)) + ")"}`);
          }
        }
        if (d.error) lines.push(`Note: ${d.error}`);
        msgEl.style.color = d.ok ? "#0f766e" : "#dc2626";
        msgEl.textContent = lines.join("\n");
      } catch (err) {
        msgEl.style.color = "#dc2626";
        msgEl.textContent = "HF check failed: " + err.message;
      }
    });

    refreshBackupStats();
  }

  // ---------- Optional Login Overlay ----------
  function showLoginGate() {
    if (document.getElementById("cloud-login-overlay")) return;
    const ov = document.createElement("div");
    ov.id = "cloud-login-overlay";
    ov.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.92);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,sans-serif;";
    ov.innerHTML = `
      <div dir="ltr" style="background:#fff;color:#111;border-radius:14px;padding:28px;max-width:380px;width:100%;box-shadow:0 20px 50px rgba(0,0,0,0.4);text-align:left;">
        <h2 style="margin:0 0 8px;font-size:1.25rem;">Shamela Extended</h2>
        <p style="margin:0 0 16px;font-size:0.9rem;color:#475569;">Enter the access password to open the library.</p>
        <input id="cloud-pw-input" type="password" placeholder="Access password" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px;font-size:0.95rem;margin-bottom:10px;">
        <div id="cloud-pw-err" style="color:#dc2626;font-size:0.82rem;min-height:18px;margin-bottom:8px;"></div>
        <button id="cloud-pw-btn" style="width:100%;padding:10px;border:none;border-radius:8px;background:#1e3a5f;color:#fff;font-weight:600;cursor:pointer;">Unlock Library</button>
      </div>
    `;
    document.body.appendChild(ov);
    const input = document.getElementById("cloud-pw-input");
    const errEl = document.getElementById("cloud-pw-err");
    const btn = document.getElementById("cloud-pw-btn");
    const submit = async () => {
      errEl.textContent = "";
      const r = await origFetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: input.value })
      });
      if (r.ok) {
        ov.remove();
        window.location.reload();
      } else {
        let msg = "Wrong password.";
        try {
          const d = await r.json();
          if (d && d.error) msg = d.error;
        } catch (_) {}
        errEl.textContent = msg;
      }
    };
    btn.addEventListener("click", submit);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
    input.focus();
  }

  // ---------- Fetch Interceptor ----------
  const origFetch = window.fetch.bind(window);
  window.fetch = async function (input, init = {}) {
    const urlStr = typeof input === "string" ? input : (input && input.url) || "";
    const parsed = new URL(urlStr, window.location.origin);
    const path = parsed.pathname;
    const method = (init.method || "GET").toUpperCase();

    // 1. Translation Cache Status
    if (path === "/api/translate/status" && method === "GET") {
      const bkid = parsed.searchParams.get("bkid");
      const page = parsed.searchParams.get("page");
      const seq = parsed.searchParams.get("seq");
      const lang = parsed.searchParams.get("target_lang") || parsed.searchParams.get("lang") || "en";
      const cached = await findCachedTrans(bkid, seq, page, lang);
      if (cached) {
        return jsonResp({
          has_cache: true,
          provider: cached.provider,
          model: cached.model,
          target_lang: cached.target_lang,
          translated_at: cached.translated_at
        });
      }
      return jsonResp({ has_cache: false });
    }

    // 2. Delete single cached translation
    if (path === "/api/translate/cache" && method === "DELETE") {
      const bkid = parsed.searchParams.get("bkid");
      const seq = parsed.searchParams.get("seq") || parsed.searchParams.get("page") || "1";
      const lang = parsed.searchParams.get("target_lang") || parsed.searchParams.get("lang") || "en";
      await idbDeleteTrans(bkid, seq, lang);
      return jsonResp({ ok: true, success: true });
    }

    // 3. Cached + Live Translation Execution
    if (path === "/api/translate/page" && method === "POST" && init.body) {
      const body = parseBody(init);
      const lang = (body.target_lang || "en").toLowerCase();
      const isRealBook = body.bkid !== undefined && body.bkid !== null && String(body.bkid) !== "" && String(body.bkid) !== "custom";

      if (!body.force && isRealBook) {
        const cached = await findCachedTrans(body.bkid, body.seq, body.page_num, lang);
        if (cached) {
          return jsonResp({ ok: true, success: true, cached: true, translation: cached });
        }
        // Cache-only probe (app.js sends no text when opening modal)
        if (!body.text) {
          return jsonResp({ ok: true, success: false, cached: false, translation: null });
        }
      } else if (!body.text) {
        return jsonResp({ ok: true, success: false, cached: false, translation: null });
      }

      // Inject saved API key from browser settings
      const prov = String(body.provider || "").trim().toLowerCase();
      if (!body.api_key && (prov === "gemini" || prov === "groq")) {
        const settings = readSettingsNormalized();
        const match = (settings.api_keys || []).find(
          (k) => String(k.provider || "").trim().toLowerCase() === prov
        );
        if (match && match.key) {
          body.api_key = match.key;
        }
      }
      init = Object.assign({}, init, { body: JSON.stringify(body) });
      const resp = await origFetch(input, init);
      if (resp.ok) {
        try {
          const data = await resp.clone().json();
          if (data && data.translation && data.translation.translated_english) {
            if (body.book_title && !data.translation.book_title) {
              data.translation.book_title = body.book_title;
            }
            if (isRealBook) {
              await idbPutTrans(data.translation);
              refreshBackupStats();
            }
          }
        } catch (_) {}
      }
      return resp;
    }

    // 4. Single-Group ZIP export (in case invoked via fetch)
    if (path === "/api/user/groups/export-zip") {
      try {
        const body = method === "POST" ? parseBody(init) : {};
        const grp = body.group || parsed.searchParams.get("group") || DEFAULT_GROUP;
        const incPages = parsed.searchParams.get("pages") !== "0";
        const incNotes = parsed.searchParams.get("notes") !== "0";
        const incPhotos = parsed.searchParams.get("photos") !== "0";
        const counts = await exportGroupZip(grp, incPages, incNotes, incPhotos);
        return jsonResp({ ok: true, success: true, counts });
      } catch (err) {
        return jsonResp({ ok: false, success: false, error: err.message }, 500);
      }
    }

    // 5. Cloud-mode graceful no-ops for desktop-only endpoints
    if (path === "/api/settings/network" || path === "/api/settings/path") {
      return jsonResp({ ok: true, success: true, cloud_mode: true, message: "Managed via Vercel environment variables in cloud mode." });
    }
    if (path === "/api/markdown/file") {
      return jsonResp({ error: "Direct local disk Markdown paths are unavailable in cloud mode. Drag & drop the .md file or use Research Notes Studio." }, 404);
    }

    // 6. User Info & Folder Init
    if (path === "/api/user/info" || path === "/api/user/folder/init") {
      const bm = readBookmarksNormalized();
      const trans = await idbGetAllTrans();
      const notesCount = Object.values(bm.groups_data || {}).reduce((s, g) => s + ((g && g.notes) ? g.notes.length : 0), 0);
      return jsonResp({
        ok: true,
        success: true,
        exists: true,
        user_folder: "Browser Local Storage + IndexedDB Cache (Cloud Mode)",
        total_bookmarks: bm.bookmarks.length,
        total_exports_md: 0,
        total_exports_pdf: 0,
        notes_count: notesCount,
        bookmarks_count: bm.bookmarks.length,
        translations_cached: trans.length
      });
    }

    // 7. API Keys CRUD
    if (path === "/api/user/api-keys") {
      const settings = readSettingsNormalized();
      if (method === "GET") {
        return jsonResp(buildSettingsResponse(settings));
      }
      if (method === "POST") {
        const body = parseBody(init);
        const keyVal = String(body.key || "").trim();
        if (!keyVal) return jsonResp({ ok: false, success: false, error: "API key cannot be empty" }, 400);
        const prov = String(body.provider || "gemini").trim().toLowerCase();
        const id = "key_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
        settings.api_keys.push({
          id,
          name: (body.name || prov.toUpperCase() + " Key").trim(),
          provider: prov,
          key: keyVal
        });
        if (!writeJson(LS_SETTINGS, settings)) {
          return jsonResp({ ok: false, success: false, error: "Browser storage limit reached." }, 507);
        }
        return jsonResp(Object.assign(buildSettingsResponse(settings), { id }));
      }
      if (method === "DELETE") {
        const id = parsed.searchParams.get("id");
        settings.api_keys = settings.api_keys.filter((k) => String(k.id) !== String(id));
        writeJson(LS_SETTINGS, settings);
        return jsonResp(buildSettingsResponse(settings));
      }
    }

    // 8. User Settings (default_translation + preferences + safe keys)
    if (path === "/api/user/settings") {
      const settings = readSettingsNormalized();
      if (method === "GET") return jsonResp(buildSettingsResponse(settings));
      if (method === "POST") {
        const body = parseBody(init);
        if (body.default_translation && typeof body.default_translation === "object") {
          settings.default_translation = Object.assign({}, settings.default_translation, body.default_translation);
          settings.quick_translate = settings.default_translation;
        }
        if (body.quick_translate && typeof body.quick_translate === "object") {
          settings.default_translation = Object.assign({}, settings.default_translation, body.quick_translate);
          settings.quick_translate = settings.default_translation;
        }
        if (body.preferences && typeof body.preferences === "object") {
          settings.preferences = Object.assign({}, settings.preferences, body.preferences);
        }
        writeJson(LS_SETTINGS, settings);
        return jsonResp(buildSettingsResponse(settings));
      }
    }

    // 9. Bookmarks CRUD (GET / POST / PUT rename / DELETE)
    if (path === "/api/user/bookmarks") {
      const bm = readBookmarksNormalized();
      if (method === "GET") return jsonResp(bm);
      if (method === "POST") {
        const body = parseBody(init);
        const grp = (body.group || DEFAULT_GROUP).trim() || DEFAULT_GROUP;
        if (!bm.groups.includes(grp)) {
          bm.groups.push(grp);
          bm.groups_data[grp] = { created_at: todayStamp(), notes: [], photos: [] };
        }
        const entry = Object.assign(
          { id: "bm_" + Date.now() + "_" + Math.floor(Math.random() * 1000), created_at: todayStamp() },
          body,
          { group: grp }
        );
        bm.bookmarks.push(entry);
        if (!writeJson(LS_BOOKMARKS, bm)) {
          return jsonResp({ ok: false, success: false, error: "Browser storage limit reached." }, 507);
        }
        refreshBackupStats();
        return jsonResp({ ok: true, success: true, bookmark: entry, bookmarks: bm });
      }
      if (method === "PUT") {
        const body = parseBody(init);
        const target = bm.bookmarks.find((b) => String(b.id) === String(body.id));
        if (!target) return jsonResp({ ok: false, success: false, error: "Bookmark not found" }, 404);
        if (body.title !== undefined) target.title = String(body.title).trim() || target.title;
        if (body.note !== undefined) target.note = String(body.note);
        writeJson(LS_BOOKMARKS, bm);
        return jsonResp({ ok: true, success: true, bookmark: target, bookmarks: bm });
      }
      if (method === "DELETE") {
        const id = parsed.searchParams.get("id");
        bm.bookmarks = bm.bookmarks.filter((b) => String(b.id) !== String(id));
        writeJson(LS_BOOKMARKS, bm);
        refreshBackupStats();
        return jsonResp({ ok: true, success: true, bookmarks: bm });
      }
    }

    // 10. Bookmark Groups CRUD
    if (path === "/api/user/groups") {
      const bm = readBookmarksNormalized();
      if (method === "POST") {
        const body = parseBody(init);
        const name = String(body.name || "").trim();
        if (!name) return jsonResp({ ok: false, success: false, error: "Group name cannot be empty" }, 400);
        if (!bm.groups.includes(name)) {
          bm.groups.push(name);
          bm.groups_data[name] = { created_at: todayStamp(), notes: [], photos: [] };
          writeJson(LS_BOOKMARKS, bm);
        }
        refreshBackupStats();
        return jsonResp({ ok: true, success: true, groups: bm.groups, groups_data: bm.groups_data });
      }
      if (method === "DELETE") {
        const grp = parsed.searchParams.get("group") || parsed.searchParams.get("name") || "";
        if (!grp || grp === DEFAULT_GROUP) {
          return jsonResp({ ok: false, success: false, error: "Cannot delete default group" }, 400);
        }
        bm.groups = bm.groups.filter((g) => g !== grp);
        if (!bm.groups.includes(DEFAULT_GROUP)) bm.groups.unshift(DEFAULT_GROUP);
        delete bm.groups_data[grp];
        // Safely migrate bookmarks to Default group (matching local server.py behavior)
        bm.bookmarks.forEach((b) => { if (b.group === grp) b.group = DEFAULT_GROUP; });
        writeJson(LS_BOOKMARKS, bm);
        refreshBackupStats();
        return jsonResp({ ok: true, success: true, groups: bm.groups });
      }
    }

    if (path === "/api/user/groups/reorder" && method === "POST") {
      const bm = readBookmarksNormalized();
      const body = parseBody(init);
      if (Array.isArray(body.groups)) {
        const next = body.groups.filter((g) => bm.groups.includes(g));
        for (const g of bm.groups) {
          if (!next.includes(g)) next.push(g);
        }
        bm.groups = next;
        writeJson(LS_BOOKMARKS, bm);
      }
      return jsonResp({ ok: true, success: true, groups: bm.groups });
    }

    if (path === "/api/user/groups/rename" && (method === "PUT" || method === "POST")) {
      const bm = readBookmarksNormalized();
      const body = parseBody(init);
      const oldN = String(body.old_name || "").trim();
      const newN = String(body.new_name || "").trim();
      if (!oldN || !newN) return jsonResp({ ok: false, success: false, error: "Invalid group name" }, 400);
      if (oldN !== newN && bm.groups.includes(newN)) {
        return jsonResp({ ok: false, success: false, error: "A group with that name already exists" }, 409);
      }
      if (bm.groups.includes(oldN)) {
        bm.groups = bm.groups.map((g) => (g === oldN ? newN : g));
        bm.groups_data[newN] = bm.groups_data[oldN] || { created_at: todayStamp(), notes: [], photos: [] };
        if (oldN !== newN) delete bm.groups_data[oldN];
        bm.bookmarks.forEach((b) => { if (b.group === oldN) b.group = newN; });
        writeJson(LS_BOOKMARKS, bm);
      }
      return jsonResp({ ok: true, success: true, groups: bm.groups });
    }

    // 11. Group Research Notes CRUD (with duplicate check support)
    if (path === "/api/user/groups/notes") {
      const bm = readBookmarksNormalized();
      if (method === "POST") {
        const body = parseBody(init);
        const grp = (body.group || DEFAULT_GROUP).trim() || DEFAULT_GROUP;
        if (!bm.groups.includes(grp)) bm.groups.push(grp);
        if (!bm.groups_data[grp]) bm.groups_data[grp] = { created_at: todayStamp(), notes: [], photos: [] };
        const notes = bm.groups_data[grp].notes;
        const existing = body.id ? notes.find((n) => String(n.id) === String(body.id)) : null;

        if (!existing && body.check_duplicate) {
          const dup = notes.find((n) =>
            (body.source_note_id && n.source_note_id && n.source_note_id === body.source_note_id) ||
            ((n.title || "").trim() === (body.title || "").trim() && (n.content || "").trim() === (body.content || "").trim())
          );
          if (dup) {
            return jsonResp({ ok: false, success: false, already_exists: true, error: "Note already exists in this group" }, 409);
          }
        }

        if (existing) {
          existing.title = body.title || existing.title;
          existing.content = body.content !== undefined ? body.content : existing.content;
          existing.type = body.type || existing.type;
          existing.updated_at = todayStamp();
        } else {
          notes.push({
            id: "note_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
            title: body.title || "Research Note",
            type: body.type || "markdown",
            content: body.content || "",
            source_note_id: body.source_note_id || "",
            created_at: todayStamp(),
            updated_at: todayStamp()
          });
        }
        bm.groups_data[grp].notes = notes;
        if (!writeJson(LS_BOOKMARKS, bm)) {
          return jsonResp({ ok: false, success: false, error: "Browser storage limit reached." }, 507);
        }
        refreshBackupStats();
        return jsonResp({ ok: true, success: true, notes });
      }
      if (method === "DELETE") {
        const grp = parsed.searchParams.get("group");
        const id = parsed.searchParams.get("id");
        if (bm.groups_data[grp]) {
          bm.groups_data[grp].notes = (bm.groups_data[grp].notes || []).filter((n) => String(n.id) !== String(id));
          writeJson(LS_BOOKMARKS, bm);
          refreshBackupStats();
        }
        return jsonResp({ ok: true, success: true });
      }
    }

    // 12. Group Photos / Manuscripts / PDFs CRUD
    if (path === "/api/user/groups/photos") {
      const bm = readBookmarksNormalized();
      if (method === "POST") {
        const body = parseBody(init);
        const grp = (body.group || DEFAULT_GROUP).trim() || DEFAULT_GROUP;
        if (!bm.groups.includes(grp)) bm.groups.push(grp);
        if (!bm.groups_data[grp]) bm.groups_data[grp] = { created_at: todayStamp(), notes: [], photos: [] };
        const dataUrl = String(body.file_data_base64 || "");
        if (!dataUrl) return jsonResp({ ok: false, success: false, error: "Empty file data" }, 400);
        const photo = {
          id: "ph_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
          title: (body.title || body.filename || "Manuscript").trim(),
          filename: (body.filename || "photo.png").trim(),
          url: dataUrl,
          file_data_base64: dataUrl,
          created_at: todayStamp()
        };
        bm.groups_data[grp].photos.push(photo);
        if (!writeJson(LS_BOOKMARKS, bm)) {
          return jsonResp({ ok: false, success: false, error: "Browser storage limit reached (~5 MB). Export backup ZIP or remove large images." }, 507);
        }
        refreshBackupStats();
        return jsonResp({ ok: true, success: true, photo, photos: bm.groups_data[grp].photos });
      }
      if (method === "DELETE") {
        const grp = parsed.searchParams.get("group");
        const id = parsed.searchParams.get("id");
        if (bm.groups_data[grp]) {
          bm.groups_data[grp].photos = (bm.groups_data[grp].photos || []).filter((p) => String(p.id) !== String(id));
          writeJson(LS_BOOKMARKS, bm);
          refreshBackupStats();
        }
        return jsonResp({ ok: true, success: true });
      }
    }

    // 13. Standalone Research Notes & Assets Studio
    if (path === "/api/user/notes" && method === "GET") {
      const store = readNotesNormalized();
      return jsonResp({
        ok: true,
        success: true,
        notes: store.notes.map(({ content, ...meta }) => meta),
        uploads: store.uploads
      });
    }

    if (path === "/api/user/notes/file") {
      const store = readNotesNormalized();
      if (method === "GET") {
        const name = parsed.searchParams.get("name") || "";
        const found = store.notes.find((n) => n.name === name);
        if (!found) return jsonResp({ error: "Note file not found" }, 404);
        return jsonResp({ ok: true, success: true, name: found.name, type: found.type, content: found.content || "", size: found.size || 0, mtime: found.mtime || "" });
      }
      if (method === "POST") {
        const body = parseBody(init);
        const name = String(body.name || "").trim();
        if (!name) return jsonResp({ ok: false, success: false, error: "Filename required" }, 400);
        const content = body.content !== undefined ? String(body.content) : "";
        const ftype = body.type || (name.toLowerCase().endsWith(".txt") ? "text" : "markdown");
        const size = utf8ByteLength(content);
        const mtime = todayStamp();
        const existing = store.notes.find((n) => n.name === name);
        if (existing) {
          existing.content = content;
          existing.type = ftype;
          existing.size = size;
          existing.mtime = mtime;
        } else {
          store.notes.unshift({ name, type: ftype, content, size, mtime });
        }
        if (!writeJson(LS_NOTES, store)) {
          return jsonResp({ ok: false, success: false, error: "Browser storage limit reached." }, 507);
        }
        refreshBackupStats();
        return jsonResp({ ok: true, success: true, name, type: ftype, size, mtime });
      }
      if (method === "DELETE") {
        const name = parsed.searchParams.get("name") || "";
        store.notes = store.notes.filter((n) => n.name !== name);
        store.uploads = store.uploads.filter((u) => u.name !== name);
        writeJson(LS_NOTES, store);
        refreshBackupStats();
        return jsonResp({ ok: true, success: true });
      }
    }

    if (path === "/api/user/notes/rename" && (method === "PUT" || method === "POST")) {
      const store = readNotesNormalized();
      const body = parseBody(init);
      const oldN = String(body.old_name || "").trim();
      const newN = String(body.new_name || "").trim();
      if (!oldN || !newN) return jsonResp({ ok: false, success: false, error: "Invalid filename" }, 400);
      const noteHit = store.notes.find((n) => n.name === oldN);
      const upHit = store.uploads.find((u) => u.name === oldN);
      if (!noteHit && !upHit) return jsonResp({ ok: false, success: false, error: "File not found" }, 404);
      if (oldN !== newN && (store.notes.some((n) => n.name === newN) || store.uploads.some((u) => u.name === newN))) {
        return jsonResp({ ok: false, success: false, error: "A file with that name already exists" }, 409);
      }
      if (noteHit) {
        noteHit.name = newN;
        noteHit.mtime = todayStamp();
      }
      if (upHit) {
        upHit.name = newN;
        upHit.mtime = todayStamp();
      }
      writeJson(LS_NOTES, store);
      return jsonResp({ ok: true, success: true, new_name: newN });
    }

    if (path === "/api/user/notes/upload" && method === "POST") {
      const store = readNotesNormalized();
      const body = parseBody(init);
      const name = String(body.filename || ("upload_" + Date.now() + ".png")).trim();
      const dataUrl = String(body.file_data_base64 || "");
      if (!dataUrl) return jsonResp({ ok: false, success: false, error: "Empty file data" }, 400);
      const bytes = dataUrlToBytes(dataUrl);
      const entry = {
        name,
        type: "image",
        size: bytes.length,
        mtime: todayStamp(),
        url: dataUrl
      };
      store.uploads = store.uploads.filter((u) => u.name !== name);
      store.uploads.unshift(entry);
      if (!writeJson(LS_NOTES, store)) {
        return jsonResp({ ok: false, success: false, error: "Browser storage limit reached (~5 MB). Export backup ZIP or remove large images." }, 507);
      }
      refreshBackupStats();
      return jsonResp({ ok: true, success: true, file: entry });
    }

    const resp = await origFetch(input, init);
    if (resp.status === 401 && path !== "/api/auth/login") {
      showLoginGate();
    }
    return resp;
  };

  // Expose helper for app.js hooks & programmatic debugging
  window.ShamelaCloudBackup = {
    exportAllUserDataZip,
    importAllUserDataZip,
    exportGroupZip,
    refreshBackupStats
  };

  document.addEventListener("DOMContentLoaded", async () => {
    injectBackupPanelInSettings();
    const settingsBtn = document.getElementById("btn-settings-toggle");
    if (settingsBtn) {
      settingsBtn.addEventListener("click", () => {
        setTimeout(() => { injectBackupPanelInSettings(); refreshBackupStats(); }, 60);
      });
    }

    try {
      const r = await origFetch("/api/auth/status");
      if (r.ok) {
        const st = await r.json();
        if (st.auth_required && !st.authenticated) {
          showLoginGate();
        }
      }
    } catch (_) {}
  });
})();
