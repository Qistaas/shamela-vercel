# Shamela Extended — Vercel Viewer

Cloud-ready Shamela Extended Viewer connected directly to a private Hugging Face Bucket (`mirmohmmadluqman/Database-bucket`) or Dataset (`alsuhaibadulaziz/Database`).

## Folder Structure
- `api/index.py` — Zero-dependency Python serverless backend (fetches `master.db` and per-book files on demand from Hugging Face into `/tmp/`).
- `api/book_index.json.gz` — Compact pre-built `book_id -> folder_path` index (`30,434` books, `~853 KB`).
- `api/_catalog_43.json` — Category 43 manifest (opt-in only).
- `public/` — Static frontend (`index.html`, `app.js`, `style.css`, `cloud-adapter.js`).
  - Bookmarks, research groups, notes, and settings persist in browser `localStorage`.
  - Translated pages persist in browser `IndexedDB` cache (instant reload with zero repeat API calls).
  - **Settings → Backup & Restore User Data (.ZIP)** exports/imports everything (`bookmarks.json`, `settings.json`, `translations_cache.json`, optional API keys, plus readable Markdown copies under `notes/` and `translations/`). Supports both **Merge** and **Replace** import modes.
- `vercel.json` — Routes `/api/*` to `api/index.py` and serves `public/` on Vercel CDN.

## Deploy to Vercel (Step-by-Step)
1. Upload the contents of this folder to a **private GitHub repository** (note: `.env` is ignored by `.gitignore` — never commit secrets to GitHub!).
2. Go to **Vercel → Add New Project** → import that repository.
3. Under **Environment Variables**, add:
   - `HF_SOURCE_TYPE` = `bucket` *(or `dataset`)*
   - `HF_BUCKET_ID` = `mirmohmmadluqman/Database-bucket`
   - `HF_TOKEN` = your Hugging Face **Read** token from `mirmohmmadluqman`
   - `VIEWER_ACCESS_PASS` = optional password so only you & your friends can open it
   - `ALLOW_CAT43` = `1` *(or `0` to disable Category 43 completely on this deployment)*
4. Click **Deploy**.
