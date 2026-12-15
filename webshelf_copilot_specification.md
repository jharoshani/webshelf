# WebShelf — Product & Technical Specification

## 1. Project Overview
**WebShelf** is a fast, responsive, zero-login web hub showcasing custom-built browser games and practical web utilities. The site includes an app-like minimalist interface, smooth animations, instant search and filtering, and one-click redirects to external projects. Its current catalogue includes Single Clash, Tic-Tac-Toe Duo, Room20 Group Chat, and House Ledger Calculator. Ratings are deferred.

### Core Constraints & Principles
* **Website Only (No App Packaging):** Pure responsive web experience optimized for both mobile viewports (`360px+`) and desktop displays (`1440px+`). Do **not** include PWA install banners, service workers, or native app wrappers.
* **Zero Authentication:** Visitors never sign up or log in. The initial site has no authentication or rating session tracking.
* **100% Free Stack:**
  * **Frontend:** Semantic HTML5, Modern CSS3 (Custom Properties, Grid, Flexbox, `@keyframes`), and Vanilla ES6+ JavaScript (no external frameworks or paid libraries).
  * **Fonts & Icons:** Google Fonts (`Plus Jakarta Sans` + `Inter`) and lightweight inline SVGs.
  * **Hosting:** The source is in the public GitHub repository; deploy it as a static site on Render when ready.
  * **Ratings Backend:** Ratings and the Cloudflare Worker are deferred entirely from the initial build. Revisit them after real projects are added and the Worker is configured manually.
  * **App Backend:** WebShelf only redirects users to external game and utility websites. It does not authenticate users or run application functionality.

---

## 2. File Structure
Generate the project using the following clean, modular structure:

```text
webshelf/
├── index.html
├── README.md
├── apps.json
├── assets/
│   ├── webshelf-logo.webp
│   ├── single-clash.jpg
│   ├── tic-tac-toe-duo.jpg
│   ├── room20.jpg
│   └── house-ledger-calculator.jpg
├── css/
│   ├── tokens.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── responsive.css
└── js/
    ├── main.js
    ├── app-data.js
    ├── app-icons.js
    ├── app-renderer.js
    ├── app-filters.js
    └── wake-app.js
```

---

## 3. Aesthetic & Visual Design System

### 3.1 Color Palette & Theme Tokens (`style.css`)
Use a sleek, low-glare dark-slate minimalist theme with soft glassmorphism and subtle accent highlights:
```css
:root {
  --bg-base: #0b0d12;
  --bg-surface: rgba(22, 26, 35, 0.72);
  --bg-surface-hover: rgba(30, 36, 48, 0.88);
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-hover: rgba(255, 255, 255, 0.18);
  --text-primary: #f3f4f6;
  --text-secondary: #9ca3af;
  --text-muted: #6b7280;
  --accent-primary: #6366f1;      /* Soft Indigo */
  --accent-secondary: #14b8a6;    /* Muted Teal */
  --radius-card: 18px;
  --radius-pill: 9999px;
  --transition-smooth: cubic-bezier(0.22, 1, 0.36, 1);
}
```

### 3.2 Ambient Background & Layout Rules
* **Viewport Sizing:** Use `min-height: 100dvh` on `body` so mobile browser address bars never cause awkward layout jumps.
* **Animated Ambient Background:** Render 2–3 large, blurred radial gradient orbs (`filter: blur(90px)`, low opacity `0.12–0.18`) behind the UI using pure CSS `transform: translate3d(...)` and `scale(...)` keyframe animations (`20s ease-in-out infinite alternate`) for 60fps performance without draining mobile batteries.
* **Typography:**
  * Headings & Card Titles: `'Plus Jakarta Sans', sans-serif`
  * Body, Search & Metadata: `'Inter', sans-serif`
  * Use `clamp()` for fluid headings (`clamp(1.75rem, 4vw, 2.5rem)`).

---

## 4. UI Components & Interaction Flow

### 4.1 Sticky Frosted Header & Controls
* **Top Bar:** Minimalist **WebShelf** wordmark on the left and a subtle item counter pill (e.g., `0 Apps`) on the right.
* Display `assets/webshelf-logo.webp` in the header, with an accessible text alternative and responsive sizing.
* **Search & Filter Bar:**
  * **Live Search Input:** Rounded pill input (`min-height: 46px`) with a magnifying glass icon, clear (`×`) button when non-empty, and placeholder `"Search games & tools..."`. Pressing `/` on desktop focuses the input automatically.
  * **Category Filter Pills:** Horizontal pill selector right next to or below the search bar:
    * `All` (default active)
    * `Games`
    * `Tools`
  * Search and category filters must combine seamlessly (e.g., searching `"tic"` while `Games` is active filters matching games in real time).

### 4.2 Responsive App Card Grid
* **Grid Layout:** `display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 1.25rem; max-width: 1160px; margin: 0 auto;`
* **Card Anatomy (16:10 Visual Header + Minimal Info Footer):**
  1. Overlay a frosted-glass `Game` or `Tool` badge in the image's top-left corner.
  2. Use a screenshot of the real project UI from its live website, cropped to fill the visual banner.
  3. Show only the project title and a compact `Details →` action on the card.
  4. Clicking a card opens an accessible details dialog with the project screenshot and description, a close (`×`) button at the top-right, and an `Open project` action at the bottom-right.
  5. The `Open project` action opens the external destination in a new tab with safe `noopener noreferrer` link attributes.

### 4.3 Animations & Micro-Interactions
* **Staggered Entrance:** Cards fade and slide upward (`opacity: 0; transform: translateY(14px)` → `opacity: 1; transform: translateY(0)`) on initial load and filter updates using a lightweight CSS `--stagger-index` custom property.
* **Hover & Mobile Tap States:**
  * Desktop `@media (hover: hover)`: Smooth `translateY(-4px)` elevation, subtle border glow, and a gentle scale-up on the screenshot image.
  * Mobile `:active`: Tactile `scale(0.98)` press feedback with minimum `44px × 44px` touch targets everywhere.
* **Empty State:** If search/filter returns 0 results, display a clean centered message (`"No games or tools match your search"`) with a one-click **`Reset Filters`** button.

### 4.4 Cold-Start Server Wake-Up Optimization
* Free-tier hosted multiplayer games may sleep when inactive.
* Include an optional `wakeUrl` field in `apps.json`. On card `pointerenter` or keyboard focus, fire a silent, non-blocking `fetch(app.wakeUrl, { mode: 'no-cors' })` so sleeping servers begin waking before the user opens a project.

### 4.5 Social Footer
* Replace the creator credit with social profile links.
* Link to the supplied GitHub and LinkedIn profiles.

---

## 5. `apps.json` Schema
Store all games and tools in `apps.json` so adding a new project requires zero HTML/JS edits. Each entry includes a concise `description` for its details dialog and a local screenshot path in `image`. The current four screenshots are stored in `assets/`.

---

## 6. Deferred Features
Ratings are not part of the current website. Do not add a rating prompt, vote storage, return-to-rate triggers, rating API requests, or a Cloudflare Worker.

The site remains a static directory that redirects visitors to external projects. The user plans to create the Worker manually if ratings are revisited. Confirm the requirements and update this specification before implementing any future rating or backend work.

---

## 7. Implementation Checklist for Copilot
1. Build `index.html` with semantic landmarks (`<header>`, `<main>`, `<footer>`), metadata, a concise heading, search/filter controls, and `<section id="app-grid">`.
2. Organize CSS into focused files for tokens, base styles, layout, components, and responsive behavior. Include the ambient background, `100dvh` mobile-safe layout, card animations, and responsive breakpoints.
3. Keep the four confirmed project entries and their local screenshots in `apps.json`/`assets/`.
4. Implement JavaScript as focused ES modules with:
   * Async loading and validation of `apps.json`.
   * Real-time combined search (`title`, `tagline`, `description`, `tags`) + category pill filtering (`All`, `Games`, `Tools`) + `/` keyboard shortcut.
   * Clicking a card opens its details dialog; its Open project action launches in a new tab.
   * Pointer-hover `wakeUrl` pre-pinging.
   * When `apps.json` is empty, render a clean grid empty state rather than invented projects.
5. Do not include ratings or a Worker in the initial build.