# Agent Hub UI

An interactive catalog of **33 mobile-first (`412×915`) UI prototypes** exploring radically different visual languages, navigation paradigms, and living-presence concepts for monitoring and chatting with multiple concurrent AI agents.

**Live gallery:** <https://enguicode.github.io/agent-hub-ui/>

## What's Inside

Open `index.html` to browse all 33 self-contained prototypes with category filters, keyboard navigation (`←` `→` / `↑` `↓`), and viewport fit scaling:

- **Living Presence Orbs (`26`, `26A`, `26B`, `26C`, `27–30`):** Swirling liquid-plasma presence orbs with touch/drag physics, orbiting satellite droplets, ferrofluid liquid-mercury sculptures, multi-orb sanctuaries, 24-filament silk irises, and daylight watercolor cloud orbs.
- **Non-Orb Mobile Paradigms (`21–25`):** Full-screen decision triage deck, interactive architectural floorplan, native two-screen messenger with status rings, asymmetric Bento widgets, and a chronological vertical activity river.
- **Distinct Visual Universes (`16–20`):** Warm editorial paper & ink (light serif), Dieter Rams / industrial hardware with tactile keycaps & OLED screens, obsidian & champagne gold, retro CRT phosphor terminal, and Nordic porcelain & Klein cobalt.
- **Spatial & Orbital Explorations (`01–15`):** Particle-sphere spatial decks, Swiss editorial grids, liquid spatial bubbles, tactical CAD HUDs, expanding Kanban swimlanes, and messaging-first layouts.

## Centralized Mock API (`mock-data.js`)

All 33 prototypes read from a single file (`mock-data.js`) modeled after a real polling agent-session API (`now`, `recent`, `usage`, and per-agent `steps` with `ask` / `step` / `say`, `images`, `files`, and `queued` flags). Editing `mock-data.js` updates every prototype simultaneously — works both over HTTP and direct `file://` opens without CORS issues.

## Usage

No build step or dependencies required.

1. Open `index.html` directly in your browser, **or**
2. Serve locally:
   ```sh
   python3 -m http.server 8080
   ```
   and visit `http://localhost:8080`.

## License

[MIT](LICENSE)
