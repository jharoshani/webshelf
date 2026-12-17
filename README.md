# WebShelf

A lightweight, responsive home for games and tools. WebShelf is built with semantic HTML, CSS, and vanilla JavaScript modules; projects are listed in `apps.json`, with details shown before they open in a new tab.

## Run locally

Because the page loads `apps.json` with `fetch`, serve the folder over HTTP instead of opening `index.html` directly.

From this folder, run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in a modern browser. Stop the local server with `Ctrl+C`.

## Add a project

Add an object to the JSON array in `apps.json`:

```json
{
  "id": "my-game",
  "title": "My Game",
  "category": "game",
  "tagline": "A short description of the project.",
  "description": "More detail shown when a visitor opens the project details dialog.",
  "tags": ["Solo", "Puzzle"],
  "url": "https://example.com/my-game",
  "image": "./assets/my-game.jpg",
  "wakeUrl": "",
  "accent": "#6366f1",
  "icon": "gamepad"
}
```

Use a unique lowercase, hyphenated `id`; `category` must be `game` or `tool`; provide a concise `description`; save each preview image in `assets/` and use a `./assets/...` path. `url` and a non-empty `wakeUrl` must use HTTP or HTTPS. Supported fallback icon keys are `grid`, `gamepad`, `calculator`, `shirt`, `sparkles`, `puzzle`, `globe`, and `layers`. Keep the JSON valid, including commas between entries.

## Current scope

- `apps.json` contains four real projects: Single Clash, Tic-Tac-Toe Duo, Room20 Group Chat, and House Ledger Calculator.
- The game filter includes Single Clash and Tic-Tac-Toe Duo; the tools filter includes Room20 Group Chat and House Ledger Calculator.
- Search, category filters, keyboard shortcut, responsive cards, and optional wake-up pings are implemented.
- Selecting a card opens a details dialog with its screenshot and description. Open project launches the destination in a new tab, while Rate this project opens the optional rating card.
- Projects can be rated from 1 to 5 stars. Ratings appear on cards and in project details and reset when the page refreshes.
- The footer links to the GitHub and LinkedIn profiles.
- The Cloudflare Worker is intentionally deferred.
- The supplied logo is displayed from `assets/webshelf-logo.webp`.
