# Lobby Seven

A responsive, zero-build LAN weekend picker for the Steam Summer Sale 2026.

## Run locally

From this folder:

```powershell
python -m http.server 4173
```

Then open `http://127.0.0.1:4173`.

## Data notes

- US Steam prices, discounts, artwork, release data, and aggregate review sentiment were checked against Steam's store endpoints on June 27, 2026.
- The sale window is June 25–July 9, 2026. The UI shows the Phoenix-local close time (10:00 AM MST).
- Player limits are based on official Steam descriptions or supported server settings. Mode-specific and configuration-dependent limits are marked with an asterisk in the UI.
- “LAN fit” is an editorial score, not a Steam metric. It weighs seven-player coverage, setup friction, session flexibility, review sentiment, and current value.
- Seven-copy totals exclude tax, bundles, already-owned copies, and Steam Families eligibility.

## Files

- `index.html` — app shell, planner, shortlist, research dialog
- `styles.css` — responsive visual system
- `app.js` — researched game data, filtering, sorting, shortlist persistence, totals

No framework or package install is required.

## GitHub Pages

The included `.github/workflows/pages.yml` deploys the site whenever `main` is updated. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions** once; subsequent pushes deploy automatically.
