# AI usage

## Tools

- **Cursor agent (Claude Opus)** wrote the UI codebase: project configuration,
  the typed API layer, hooks, components, pages, the Playwright setup and
  these docs. A Grok attempt was cancelled early; only Claude-authored UI
  remains.
- A parallel **Cursor agent (Claude Opus)** built the Django API in
  `../api`. Shared shapes live in `../API_CONTRACT.md`.
- When this UI pass started, only the default Vite template was present; it
  was replaced completely so the codebase is consistent.

## Process

1. **Contract first.** The agent read `../API_CONTRACT.md` and turned it into
   TypeScript types (`src/types`) before writing any UI, so requests and
   responses are type-checked against the agreed shapes.
2. **Layered build.** Config, then types and utils, then the API client, then
   contexts and hooks, then presentational components, then pages and routing.
   Each layer only depends on the layers below it.
3. **Requirements as constraints.** The brief's rules (4-space indent, one
   component per file, a comment above every function, Tailwind only, an
   accessible occupancy display, role guards, 5 s polling, the Playwright
   reporter/baseURL/no-webServer settings, no hard-coded credentials) were
   applied while writing each file and then checked again.
4. **Verification.**
   - `npm run build` (`tsc -b` + Vite) and `oxlint` pass.
   - A temporary local mock of the API contract was used to render every page
     in headless Chromium at desktop (1366 px) and phone (390 px) widths, and
     the screenshots were reviewed by eye. This found a label overflow in
     mobile grid cells, which was fixed.
   - The Playwright suite (`npm test`) was run against that mock with
     throwaway `EVAL_*` values and all tests passed. The mock and its files
     were deleted afterwards and are not part of the deliverable.

## Follow-up verification (integration)

- Seeded the real API with `EVAL_*` demo credentials and ran Playwright
  against live UI (`http://127.0.0.1:5173`) + API (`http://127.0.0.1:8000`).
- Result: **3/3 Playwright tests passed** (technician login + map, occupancy
  text labels, unauthenticated redirect).
- Confirmed backend accepts `PATCH {is_active: false}` for deactivation
  (and also soft-deletes via `DELETE`); the UI uses PATCH so activate and
  deactivate share one path.

## Known assumptions

- User deactivation uses `PATCH /api/users/<id>/ {is_active: false}`.
  `DELETE` soft-deactivates on the API and is available as
  `usersApi.deleteUser` but unused by the Users page.
- `GET /api/users/` may return a plain array or a paginated `{results}`
  envelope; both are handled.
- Shuttle `status` is free text; known keywords (idle, moving, charging,
  error, …) get matching badge tones, and anything else shows as neutral text.
