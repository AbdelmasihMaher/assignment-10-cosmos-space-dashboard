# COSMOS — Space Explorer Dashboard

A responsive single-page web app inspired by the screenshots supplied with the task.

## Run
1. Extract the ZIP.
2. Open the `cosmos_space_explorer` folder in VS Code.
3. Run `index.html` with the VS Code Live Server extension (recommended), or use any local static web server.
4. Internet access is required for live API requests.

## API connections
- **NASA APOD:** `https://science.nasa.gov/wp-json/wp/v2/apod-basic/` (uses `DEMO_KEY`; replace with your own NASA API key in `app.js` for higher limits).
- **Launch Library 2 / SpaceDevs:** `https://ll.thespacedevs.com/2.3.0/launches/upcoming/` (unauthenticated requests are rate-limited; refresh later if rate-limited).
- **Solar System OpenData:** `https://api.le-systeme-solaire.net/rest/bodies/`. This API requires a free Bearer token. In the Planets section, use **API Settings** to paste your token. The app stores it in this browser's localStorage. Without a token, the app displays built-in reference values so the interface remains usable.

## Notes
- The dashboard has Today in Space, Launches, and Planets sections.
- Launch details open in a modal.
- Planet selector, quick facts, orbital facts, and comparison table are interactive.
- All planet reference values are approximate display values. Live API data is used when the token is configured.
- NASA and SpaceDevs may occasionally be rate-limited or temporarily unavailable.
