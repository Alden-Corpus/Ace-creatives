# ACE Creatives — AI Ad Portfolio

**Live site:** https://alden-corpus.github.io/Ace-creatives/

A static portfolio site (HTML + CSS + JS, no build step) hosted free on **GitHub Pages**.
The videos play straight from Google Drive, so the repo stays small.

## Files

| File | What it is |
|---|---|
| `index.html` | Page layout and copy |
| `css/style.css` | All styling (colors and fonts are at the top in `:root`) |
| `js/data.js` | **Edit this one**: your name, email, WhatsApp, stats and every video |
| `js/main.js` | Builds the cards, video player, filters |
| `assets/logo.webp` | ACE Creatives logo (nav + footer) |
| `assets/logo-mark.png` | Browser-tab icon |
| `assets/profile.webp` | Your photo in the About section |

## Add or change a video

1. In Google Drive, right-click the video → **Share** → set to **Anyone with the link · Viewer**.
2. Copy the link. The ID is the part between `/d/` and `/view`.
3. On GitHub, open `js/data.js` → click the ✏️ pencil → add a line to the right category:
   ```js
   ["PASTE_FILE_ID", "Brand — Ad Title"],
   ```
4. Click **Commit changes**. The live site updates in about a minute.

## Preview locally

```powershell
python -m http.server 5173
```
Then open http://localhost:5173
