# IPL auction room

A mobile-friendly IPL auction simulator: 250 players from the 10 IPL 2026 squads, seven auction sets, a retention step, customizable team purses, an 8-overseas-player rule and per-team squads.

## Files

- `index.html` - page structure
- `style.css` - styles (light and dark theme)
- `script.js` - all app logic and player data
- `assets/favicon.svg` - favicon
- `.nojekyll` - tells GitHub Pages to serve the files as they are

## Run locally

Open `index.html` in a browser. No build step and no dependencies.

## Deploy on GitHub Pages

1. Create a new GitHub repository and upload the contents of this folder to the repository root (so `index.html` sits at the top level).
2. Open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and the `/ (root)` folder, then save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

## Notes

- **Solo mode** works fully on GitHub Pages: everything runs in the browser.
- **Host and join rooms** (shared auctions with a room code) need the shared database that only exists when the app runs as a published Claude artifact. On GitHub Pages those buttons are disabled and the app shows a note. Running rooms on your own hosting would need a backend such as Firebase.
- The page loads the Barlow Condensed font from Google Fonts. If the font cannot load, a fallback font is used.
- Base prices, retention prices and player roles are approximate, not official.
