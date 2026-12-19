/**
 * Cloud Adapter for Shamela Extended Viewer (Vercel deployment).
 * 1. Persists Bookmarks, Research Groups, Notes, Settings, and API Keys in localStorage.
 * 2. Persists Translated Pages in IndexedDB (large capacity, instant offline cache).
 * 3. Full pure-JS Export/Import Backup (.zip) — bookmarks, notes, settings, optional API keys, and cached translations.
 * 4. Injects saved API keys on /api/translate/page requests & handles optional VIEWER_ACCESS_PASS login gate.
 */
(function () {
  const LS_BOOKMARKS = "shamela_cloud_bookmarks_v1";
  const LS_SETTINGS = "shamela_cloud_settings_v1";
  const IDB_NAME = "shamela_cloud_cache_v1";
  const IDB_STORE_TRANS = "translations";

  const DEFAULT_BOOKMARKS = {
    groups: ["Default / عام"],
    groups_data: {
      "Default / عام": { created_at: new Date().toISOString().slice(0, 10), notes: [], photos: [] }
    },
    bookmarks: []
  };

  const DEFAULT_SETTINGS = {
    api_keys: [],
    preferences: { theme: "light", language: "en" },
    quick_translate: { provider: "gemini", model: "gemini-3.1-flash-lite", lang: "en" }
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
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }
  function jsonResp(obj, status = 200) {
    return new Response(JSON.stringify(obj), {
      status,
      headers: { "Content-Type": "application/json; charset=utf-8" }
    });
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
    if (!record) return;
    const lang = (record.target_lang || "en").toLowerCase();
    const primaryKey = makeTransKey(record.bkid, record.seq || record.page_num || 1, lang);
    const entry = Object.assign({}, record, { cache_key: primaryKey });
    transMemCache.set(primaryKey, entry);
    const db = await openIdb();
    if (!db) return;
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
    // files: Array<{ name: string, data: Uint8Array | string }>
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const f of files) {
      const nameBytes = enc.encode(f.name.replace(/\\/g, "/"));
      const dataBytes = typeof f.data === "string" ? enc.encode(f.data) : f.data;
      const crc = crc32(dataBytes);
      const size = dataBytes.length;

      // Local File Header (30 bytes + name + data)
      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);        // version needed
      lv.setUint16(6, 0x0800, true);    // UTF-8 flag
      lv.setUint16(8, 0, true);         // method = STORE (0)
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);

      localParts.push(lh, dataBytes);

      // Central Directory Header (46 bytes + name)
      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);    // UTF-8 flag
      cv.setUint16(10, 0, true);        // method = STORE (0)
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
    // Supports STORE (0) and DEFLATE (8 via native DecompressionStream)
    const bytes = new Uint8Array(arrayBuffer);
    const view = new DataView(arrayBuffer);
    const dec = new TextDecoder("utf-8");

    // Locate End of Central Directory (EOCD)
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

  // ---------- Full User Data Backup & Restore ----------
  async function exportAllUserDataZip(includeApiKeys = false) {
    const bm = readJson(LS_BOOKMARKS, DEFAULT_BOOKMARKS);
    const settings = readJson(LS_SETTINGS, DEFAULT_SETTINGS);
    const exportSettings = JSON.parse(JSON.stringify(settings));
    if (!includeApiKeys) {
      exportSettings.api_keys = [];
    }
    const translations = await idbGetAllTrans();

    const files = [];
    const manifest = {
      format: "shamela_extended_cloud_backup",
      version: 1,
      exported_at: new Date().toISOString(),
      include_api_keys: includeApiKeys,
      counts: {
        groups: (bm.groups || []).length,
        bookmarks: (bm.bookmarks || []).length,
        notes: Object.values(bm.groups_data || {}).reduce((s, g) => s + ((g && g.notes) ? g.notes.length : 0), 0),
        translations: translations.length
      }
    };

    files.push({ name: "manifest.json", data: JSON.stringify(manifest, null, 2) });
    files.push({ name: "bookmarks.json", data: JSON.stringify(bm, null, 2) });
    files.push({ name: "settings.json", data: JSON.stringify(exportSettings, null, 2) });
    files.push({ name: "translations_cache.json", data: JSON.stringify(translations, null, 2) });

    // Human-readable Markdown copies of all research notes
    for (const [grp, gdata] of Object.entries(bm.groups_data || {})) {
      const sGrp = safeFilename(grp, 40);
      for (const n of (gdata && gdata.notes) || []) {
        const ext = n.type === "text" ? "txt" : "md";
        const sTitle = safeFilename(n.title || n.id || "note", 50);
        files.push({ name: `notes/${sGrp}/${sTitle}.${ext}`, data: n.content || "" });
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
    const stamp = new Date().toISOString().slice(0, 10);
    triggerDownload(zipBlob, `shamela_user_backup_${stamp}.zip`);
    return manifest.counts;
  }

  async function importAllUserDataZip(file, mode = "merge") {
    const buf = await file.arrayBuffer();
    const entries = await readZipFile(buf);
    const dec = new TextDecoder("utf-8");

    const stats = { groups: 0, bookmarks: 0, notes: 0, translations: 0 };

    // 1. bookmarks.json
    if (entries["bookmarks.json"]) {
      const incoming = JSON.parse(dec.decode(entries["bookmarks.json"]));
      let target = mode === "replace" ? JSON.parse(JSON.stringify(DEFAULT_BOOKMARKS)) : readJson(LS_BOOKMARKS, DEFAULT_BOOKMARKS);
      if (mode === "replace") {
        target = {
          groups: Array.isArray(incoming.groups) ? incoming.groups : ["Default / عام"],
          groups_data: incoming.groups_data || {},
          bookmarks: Array.isArray(incoming.bookmarks) ? incoming.bookmarks : []
        };
        stats.groups = target.groups.length;
        stats.bookmarks = target.bookmarks.length;
        stats.notes = Object.values(target.groups_data).reduce((s, g) => s + ((g && g.notes) ? g.notes.length : 0), 0);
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
            target.groups_data[grp] = { created_at: (gdata && gdata.created_at) || new Date().toISOString().slice(0, 10), notes: [], photos: [] };
          }
          const curNotes = target.groups_data[grp].notes || [];
          const existingIds = new Set(curNotes.map((n) => n.id));
          for (const n of (gdata && gdata.notes) || []) {
            if (!existingIds.has(n.id)) {
              curNotes.push(n);
              existingIds.add(n.id);
              stats.notes++;
            }
          }
          target.groups_data[grp].notes = curNotes;
        }
      }
      writeJson(LS_BOOKMARKS, target);
    }

    // 2. settings.json
    if (entries["settings.json"]) {
      const incomingS = JSON.parse(dec.decode(entries["settings.json"]));
      const curS = mode === "replace" ? JSON.parse(JSON.stringify(DEFAULT_SETTINGS)) : readJson(LS_SETTINGS, DEFAULT_SETTINGS);
      if (incomingS.preferences) curS.preferences = Object.assign({}, curS.preferences, incomingS.preferences);
      if (incomingS.quick_translate) curS.quick_translate = Object.assign({}, curS.quick_translate, incomingS.quick_translate);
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

    // 3. translations_cache.json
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

  // ---------- Inject Backup/Restore UI inside Settings Modal ----------
  async function refreshBackupStats() {
    const el = document.getElementById("cloud-backup-stats");
    if (!el) return;
    const bm = readJson(LS_BOOKMARKS, DEFAULT_BOOKMARKS);
    const notesCount = Object.values(bm.groups_data || {}).reduce((s, g) => s + ((g && g.notes) ? g.notes.length : 0), 0);
    const trans = await idbGetAllTrans();
    el.textContent = `${(bm.groups || []).length} Groups · ${(bm.bookmarks || []).length} Bookmarks · ${notesCount} Notes · ${trans.length} Cached Translations`;
  }

  function injectBackupPanelInSettings() {
    if (document.getElementById("cloud-backup-section")) return;
    const modalBody = document.querySelector("#modal-settings .modal-body");
    if (!modalBody) return;

    const section = document.createElement("div");
    section.id = "cloud-backup-section";
    section.style.cssText = "margin-top:16px;padding:14px;border:1px solid var(--border-color,#cbd5e1);border-radius:10px;background:var(--bg-main,#f8fafc);";
    section.innerHTML = `
      <div style="font-weight:700;font-size:0.95rem;margin-bottom:4px;">Backup &amp; Restore User Data (.ZIP)</div>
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
      </div>
      <div id="cloud-backup-msg" style="font-size:0.82rem;margin-top:8px;color:#0f766e;"></div>
    `;
    modalBody.appendChild(section);

    const msgEl = document.getElementById("cloud-backup-msg");
    document.getElementById("cloud-btn-export-zip").addEventListener("click", async () => {
      try {
        const incKeys = document.getElementById("cloud-export-include-keys").checked;
        const counts = await exportAllUserDataZip(incKeys);
        msgEl.style.color = "#0f766e";
        msgEl.textContent = `Exported ZIP: ${counts.groups} groups, ${counts.bookmarks} bookmarks, ${counts.notes} notes, ${counts.translations} translations.`;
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
        msgEl.textContent = `Imported (${mode}): ${stats.groups} groups, ${stats.bookmarks} bookmarks, ${stats.notes} notes, ${stats.translations} translations. Reloading...`;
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
      return jsonResp({ ok: true });
    }

    // 3. Cached + Live Translation Execution
    if (path === "/api/translate/page" && method === "POST" && init.body) {
      let body = {};
      try { body = JSON.parse(init.body); } catch (_) {}
      const lang = (body.target_lang || "en").toLowerCase();

      if (!body.force && body.bkid) {
        const cached = await findCachedTrans(body.bkid, body.seq, body.page_num, lang);
        if (cached) {
          return jsonResp({ cached: true, translation: cached });
        }
        // Cache-only probe (app.js sends no text when just checking)
        if (!body.text) {
          return jsonResp({ cached: false, translation: null });
        }
      }

      // Inject saved API key from browser settings
      if (!body.api_key && (body.provider === "gemini" || body.provider === "groq")) {
        const settings = readJson(LS_SETTINGS, DEFAULT_SETTINGS);
        const match = (settings.api_keys || []).find(
          (k) => (k.provider || "").toLowerCase() === body.provider.toLowerCase()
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
            await idbPutTrans(data.translation);
            refreshBackupStats();
          }
        } catch (_) {}
      }
      return resp;
    }

    // 4. Single-Group ZIP export
    if (path === "/api/user/groups/export-zip" && method === "POST") {
      try {
        const body = JSON.parse(init.body || "{}");
        const grp = body.group || "Default / عام";
        const bm = readJson(LS_BOOKMARKS, DEFAULT_BOOKMARKS);
        const grpBms = (bm.bookmarks || []).filter((b) => b.group === grp);
        const grpNotes = (bm.groups_data[grp] && bm.groups_data[grp].notes) || [];
        const files = [
          { name: "bookmarks.json", data: JSON.stringify({ group: grp, bookmarks: grpBms, notes: grpNotes }, null, 2) }
        ];
        for (const n of grpNotes) {
          const ext = n.type === "text" ? "txt" : "md";
          files.push({ name: `notes/${safeFilename(n.title || n.id)}.${ext}`, data: n.content || "" });
        }
        const blob = buildZipBlob(files);
        triggerDownload(blob, `${safeFilename(grp, 40)}_export.zip`);
        return jsonResp({ ok: true });
      } catch (err) {
        return jsonResp({ error: err.message }, 500);
      }
    }

    // 5. Local User Storage APIs -> localStorage
    if (path === "/api/user/info" || path === "/api/user/folder/init") {
      const bm = readJson(LS_BOOKMARKS, DEFAULT_BOOKMARKS);
      const trans = await idbGetAllTrans();
      return jsonResp({
        ok: true,
        user_folder: "Browser Local Storage + IndexedDB Cache (Cloud Mode)",
        notes_count: Object.values(bm.groups_data || {}).reduce((s, g) => s + ((g && g.notes) ? g.notes.length : 0), 0),
        bookmarks_count: (bm.bookmarks || []).length,
        translations_cached: trans.length
      });
    }

    if (path === "/api/user/api-keys") {
      const settings = readJson(LS_SETTINGS, DEFAULT_SETTINGS);
      if (method === "GET") return jsonResp({ api_keys: settings.api_keys || [] });
      if (method === "POST") {
        const body = JSON.parse(init.body || "{}");
        const list = settings.api_keys || [];
        const id = "key_" + Date.now();
        list.push({ id, name: body.name || body.provider, provider: body.provider || "gemini", key: (body.key || "").trim() });
        settings.api_keys = list;
        writeJson(LS_SETTINGS, settings);
        return jsonResp({ ok: true, id, api_keys: list });
      }
      if (method === "DELETE") {
        const id = parsed.searchParams.get("id");
        settings.api_keys = (settings.api_keys || []).filter((k) => k.id !== id);
        writeJson(LS_SETTINGS, settings);
        return jsonResp({ ok: true, api_keys: settings.api_keys });
      }
    }

    if (path === "/api/user/settings") {
      const settings = readJson(LS_SETTINGS, DEFAULT_SETTINGS);
      if (method === "GET") return jsonResp(settings);
      if (method === "POST") {
        const body = JSON.parse(init.body || "{}");
        Object.assign(settings, body);
        writeJson(LS_SETTINGS, settings);
        return jsonResp({ ok: true, settings });
      }
    }

    if (path === "/api/user/bookmarks") {
      const bm = readJson(LS_BOOKMARKS, DEFAULT_BOOKMARKS);
      if (method === "GET") return jsonResp(bm);
      if (method === "POST") {
        const body = JSON.parse(init.body || "{}");
        const grp = body.group || "Default / عام";
        if (!bm.groups.includes(grp)) {
          bm.groups.push(grp);
          bm.groups_data[grp] = { created_at: new Date().toISOString().slice(0, 10), notes: [], photos: [] };
        }
        const entry = Object.assign({ id: "bm_" + Date.now(), created_at: new Date().toISOString().slice(0, 10) }, body, { group: grp });
        bm.bookmarks.push(entry);
        writeJson(LS_BOOKMARKS, bm);
        refreshBackupStats();
        return jsonResp({ ok: true, bookmark: entry, bookmarks: bm });
      }
      if (method === "DELETE") {
        const id = parsed.searchParams.get("id");
        bm.bookmarks = (bm.bookmarks || []).filter((b) => String(b.id) !== String(id));
        writeJson(LS_BOOKMARKS, bm);
        refreshBackupStats();
        return jsonResp({ ok: true, bookmarks: bm });
      }
    }

    if (path === "/api/user/groups") {
      const bm = readJson(LS_BOOKMARKS, DEFAULT_BOOKMARKS);
      if (method === "POST") {
        const body = JSON.parse(init.body || "{}");
        const name = (body.name || "").trim();
        if (name && !bm.groups.includes(name)) {
          bm.groups.push(name);
          bm.groups_data[name] = { created_at: new Date().toISOString().slice(0, 10), notes: [], photos: [] };
          writeJson(LS_BOOKMARKS, bm);
        }
        refreshBackupStats();
        return jsonResp({ ok: true, groups: bm.groups, groups_data: bm.groups_data });
      }
      if (method === "DELETE") {
        const name = parsed.searchParams.get("name");
        bm.groups = (bm.groups || []).filter((g) => g !== name);
        delete bm.groups_data[name];
        bm.bookmarks = (bm.bookmarks || []).filter((b) => b.group !== name);
        writeJson(LS_BOOKMARKS, bm);
        refreshBackupStats();
        return jsonResp({ ok: true, groups: bm.groups });
      }
    }

    if (path === "/api/user/groups/reorder" && method === "POST") {
      const bm = readJson(LS_BOOKMARKS, DEFAULT_BOOKMARKS);
      const body = JSON.parse(init.body || "{}");
      if (Array.isArray(body.groups)) {
        bm.groups = body.groups.filter((g) => bm.groups.includes(g));
        writeJson(LS_BOOKMARKS, bm);
      }
      return jsonResp({ ok: true, groups: bm.groups });
    }

    if (path === "/api/user/groups/rename" && method === "POST") {
      const bm = readJson(LS_BOOKMARKS, DEFAULT_BOOKMARKS);
      const body = JSON.parse(init.body || "{}");
      const oldN = body.old_name, newN = (body.new_name || "").trim();
      if (oldN && newN && bm.groups.includes(oldN)) {
        bm.groups = bm.groups.map((g) => (g === oldN ? newN : g));
        bm.groups_data[newN] = bm.groups_data[oldN] || { created_at: new Date().toISOString().slice(0, 10), notes: [], photos: [] };
        delete bm.groups_data[oldN];
        bm.bookmarks.forEach((b) => { if (b.group === oldN) b.group = newN; });
        writeJson(LS_BOOKMARKS, bm);
      }
      return jsonResp({ ok: true, groups: bm.groups });
    }

    if (path === "/api/user/groups/notes") {
      const bm = readJson(LS_BOOKMARKS, DEFAULT_BOOKMARKS);
      if (method === "POST") {
        const body = JSON.parse(init.body || "{}");
        const grp = body.group || "Default / عام";
        if (!bm.groups_data[grp]) bm.groups_data[grp] = { created_at: new Date().toISOString().slice(0, 10), notes: [], photos: [] };
        const notes = bm.groups_data[grp].notes || [];
        const existing = body.id ? notes.find((n) => n.id === body.id) : null;
        if (existing) {
          existing.title = body.title || existing.title;
          existing.content = body.content !== undefined ? body.content : existing.content;
          existing.type = body.type || existing.type;
          existing.updated_at = new Date().toISOString().slice(0, 10);
        } else {
          notes.push({
            id: "note_" + Date.now(),
            title: body.title || "Research Note",
            type: body.type || "markdown",
            content: body.content || "",
            created_at: new Date().toISOString().slice(0, 10),
            updated_at: new Date().toISOString().slice(0, 10)
          });
        }
        bm.groups_data[grp].notes = notes;
        writeJson(LS_BOOKMARKS, bm);
        refreshBackupStats();
        return jsonResp({ ok: true, notes });
      }
      if (method === "DELETE") {
        const grp = parsed.searchParams.get("group");
        const id = parsed.searchParams.get("id");
        if (bm.groups_data[grp]) {
          bm.groups_data[grp].notes = (bm.groups_data[grp].notes || []).filter((n) => n.id !== id);
          writeJson(LS_BOOKMARKS, bm);
          refreshBackupStats();
        }
        return jsonResp({ ok: true });
      }
    }

    if (path === "/api/user/notes") {
      return jsonResp({ notes: [] });
    }

    const resp = await origFetch(input, init);
    if (resp.status === 401 && path !== "/api/auth/login") {
      showLoginGate();
    }
    return resp;
  };

  // Expose helper for programmatic use/debugging
  window.ShamelaCloudBackup = { exportAllUserDataZip, importAllUserDataZip, refreshBackupStats };

  document.addEventListener("DOMContentLoaded", async () => {
    // Inject Backup & Restore ZIP panel inside Settings modal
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
