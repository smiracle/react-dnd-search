# Steven's Dungeons & Dragons Web App

React + TypeScript reference app for browsing static D&D 5e-style data and generating simple NPCs. Built for personal / portfolio use — not for commercial distribution of game content.

<img width="1874" height="899" alt="image" src="https://github.com/user-attachments/assets/42d3f492-d8a7-4ad3-a4b3-1b2f00527474" />

**Live demo:** [https://react-dungeons-and-dragons.netlify.app/](https://react-dungeons-and-dragons.netlify.app/)

Repo: [smiracle/react-dnd-search](https://github.com/smiracle/react-dnd-search)

## What it does

- **Spells** — search and browse spell entries from local JSON
- **Items** — search and browse equipment / magic items
- **Bestiary** — search and browse monsters
- **NPC Gen** — generate NPCs from archetypes, traits, weapons, names, and challenge-rating tables
- Responsive nav (including mobile sidebar) with client-side routing

All catalog data is bundled as static JSON under `src/data/` — no backend or external API at runtime.

## Stack

| Layer | Technology |
| --- | --- |
| UI | React 18, React Bootstrap / Bootstrap 5 |
| Language | TypeScript |
| Routing | React Router v6 |
| Data | Local JSON (spells, items, monsters, NPC tables, name lists) |
| Tooling | Create React App (`react-scripts`) |
| Hosting | Netlify (static `build/` output) |

## How to run locally

### Prerequisites

- Node.js 18+ (or current LTS)
- npm

### Install and start

```bash
npm install
npm start
```

Opens the CRA dev server (typically `http://localhost:3000`).

### Production build

```bash
npm run build
```

Output is in `build/`, which Netlify (or any static host) can publish.

### Tests

```bash
npm test
```

## Project layout

- `src/components/App.tsx` — routes and data loading into state
- `src/components/Spells/`, `Items/`, `Monsters/` — list/detail UIs
- `src/components/NpcGenerator/` — NPC generation logic and UI
- `src/components/Navbar.tsx` — primary navigation
- `src/data/` — JSON datasets (spells, items, monsters, NPC/name tables)
- `Procfile` — legacy Heroku-style `serve -s build` (optional; Netlify uses the static build)

## Deploy notes (Netlify)

- Build command: `npm run build`
- Publish directory: `build`
- No required environment variables
- SPA routing: ensure a redirect of `/*` → `/index.html` (Netlify’s usual SPA setup) so deep links like `/spells` work on refresh
