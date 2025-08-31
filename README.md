# NOVA Integrated Intro (Autoplay + Start Fallback)

This package includes your provided audio as **assets/intro.m4a** and code that:
- Attempts to autoplay on load (supported on many desktop and Android browsers, and iOS when allowed).
- Gracefully falls back to a visible **Start** button if autoplay is blocked.
- Keeps the audio inline (`playsinline`) for iOS Safari.

## Files
- `index.html` – Intro page wired for autoplay with fallback.
- `styles.css` – Minimal styling.
- `script.js` – Playback logic with robust fallbacks.
- `assets/intro.m4a` – Your audio (renamed for consistent referencing).

## How to Deploy (GitHub → Vercel)
1. Drag-and-drop these files into your repo (replace prior intro page assets if prompted).
2. Commit & push. Vercel will redeploy automatically.
3. Open the new deployment URL (use a hard refresh: **Cmd+Shift+R** on macOS, **Ctrl+Shift+R** on Windows).

## Notes
- If you want this page to advance automatically after the audio finishes, edit `script.js` where marked:
  ```js
  // window.location.href = 'traits.html';
  ```
- If your project already has other pages, you can drop these files in your existing root and link to this intro as the landing page.
