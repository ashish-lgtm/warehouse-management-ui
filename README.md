# Warehouse Management System — UI

React 19 + TypeScript + Tailwind CSS v4 single-page app for a 5×5 automated
storage rack: live warehouse map, pallet load/unload, shuttle status, auditor
dashboard and user administration. It talks to the Django REST API described
in `../API_CONTRACT.md`.

## Hosted demo

| | URL |
| --- | --- |
| UI | https://warehouse-management-ui-rosy.vercel.app |
| API | https://wms-api-m33h.onrender.com |
| Health | https://wms-api-m33h.onrender.com/health/ |

Demo accounts are supplied on the Google Form only (not stored in this repo).
The free Render API may cold-start after idle (~1 minute).

## Requirements

- **Node.js 20 or newer** (see `.nvmrc`; tested on Node 20 and 24)
- npm 10+
- A running backend (default `http://127.0.0.1:8000`)

## Setup

```bash
cd ui
npm install
cp .env.example .env        # Windows: copy .env.example .env
```

### Environment variables

| Variable | Purpose | Default |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Backend base URL (no trailing slash) | `http://127.0.0.1:8000` |
| `REACT_APP_API_BASE_URL` / `API_BASE_URL` | Accepted aliases for the above | — |
| `HOST` | Dev/preview server host | `127.0.0.1` |
| `PORT` | Dev/preview server port | `5173` |

The API URL is read at build/dev-server start time, so restart `npm start`
after changing it.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the Vite dev server (honours `HOST` / `PORT`) |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | Run oxlint |
| `npm test` | Run Playwright e2e tests (non-interactive) |
| `npm run test:install` | Download the Playwright Chromium browser |

## Running

```bash
# Terminal 1 — backend (see ../api)
# Terminal 2 — UI
VITE_API_BASE_URL=http://127.0.0.1:8000 npm start
# open http://127.0.0.1:5173
```

PowerShell:

```powershell
$env:VITE_API_BASE_URL = "http://127.0.0.1:8000"; npm start
```

## End-to-end tests

Playwright does **not** start the app; start the UI (and backend) first, then:

```bash
npm run test:install                      # first time only
UI_BASE_URL=http://127.0.0.1:5173 \
EVAL_TECHNICIAN_USERNAME=<user> \
EVAL_TECHNICIAN_PASSWORD=<password> \
npm test
```

- `UI_BASE_URL` (or `BASE_URL`) sets the target; default `http://127.0.0.1:5173`.
- Results print to the console and are written to `playwright-report.json`
  (override with `PLAYWRIGHT_JSON_OUTPUT_FILE`).
- Credential-dependent tests are skipped when the `EVAL_*` variables are unset.
  No credentials are stored in the repo.

## Roles and features

| Feature | Technician | Auditor | Admin |
| --- | :-: | :-: | :-: |
| Warehouse map (live, 5 s polling) and pallet details | ✓ | ✓ | ✓ |
| Load / unload pallets | ✓ | | ✓ |
| Shuttle status | ✓ | ✓ | ✓ |
| Dashboard (stats, 7-day chart, pallet list) | | ✓ | ✓ |
| User management | | | ✓ |

After login, auditors land on the Dashboard; technicians and admins land on
the Warehouse Map. Routes the role can't access redirect to an "access denied" page.

## Project structure

```
ui/
├── e2e/                      Playwright specs
├── public/                   Static assets (favicon)
├── src/
│   ├── api/                  Typed API layer (apiClient + one module per resource)
│   ├── components/           Presentational components, one per file
│   ├── contexts/             Auth + notification contexts and providers
│   ├── hooks/                useAuth, useResource, useWarehousePolling, …
│   ├── pages/                Route-level container components
│   ├── types/                TypeScript types mirroring the API contract
│   ├── utils/                Pure helpers (permissions, formatting, locations, env)
│   ├── App.tsx               Providers + routes
│   ├── main.tsx              Entry point
│   └── index.css             Tailwind import + design tokens (CSS variables)
├── playwright.config.ts
├── vite.config.ts
├── DESIGN.md                 Architecture and UX decisions
└── AI_USAGE.md               How AI tools were used
```
