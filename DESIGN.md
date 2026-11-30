# Design notes

## Goals

1. Operators can see rack state at a glance and act on it safely.
2. Access matches the three roles (admin, auditor, technician).
3. The codebase stays small, typed and easy to extend.

## Architecture

```
pages/        containers: fetch data via hooks, own page state, handle actions
  └─ components/   presentational: props in, events out, no API calls*
hooks/        data fetching + polling (useResource and thin wrappers)
api/          typed functions over a single fetch-based apiClient
contexts/     cross-cutting state: auth session, toast notifications
utils/        pure functions (permissions, location maths, formatting, validation)
types/        API shapes taken from API_CONTRACT.md
```

\* Form dialogs (`LoadPalletForm`, `CreateUserDialog`, `ResetPasswordDialog`)
submit their own requests. That keeps validation and field-error mapping next
to the form, and the parent only gets a success callback.

### API layer

- `apiClient.apiRequest<T>()` is the only place that calls `fetch`. It adds
  `Authorization: Bearer <access>`, parses JSON and turns non-2xx responses
  into `ApiError` (status, message, per-field errors parsed from DRF's
  `{detail}` / `{field: [...]}` formats).
- On a 401 it calls `/api/auth/refresh/` once (concurrent callers share one
  refresh request) and retries. If refreshing fails it clears tokens and
  emits an auth-failure event; `AuthProvider` listens and signs the user out.
- Each resource module (`authApi`, `warehouseApi`, `shuttleApi`,
  `dashboardApi`, `usersApi`, `healthApi`) exposes small typed functions.
  Components never build URLs.
- The base URL comes from `VITE_API_BASE_URL`, `REACT_APP_API_BASE_URL` or
  `API_BASE_URL`. `vite.config.ts` adds `REACT_APP_` to `envPrefix` and injects
  a resolved `__API_BASE_URL__` constant.

### Data fetching and polling

`useResource(fetcher, { intervalMs })` is the one generic hook:

- fetches on mount, then on an interval when one is given;
- **pauses while the tab is hidden** and refreshes as soon as it is visible
  again, so polling only happens while the page is active;
- aborts in-flight requests on unmount or when a newer request starts;
- keeps the last good data when a refresh fails, so the map doesn't blank on
  a network blip, and shows an "Offline" indicator plus an error banner.

Domain hooks wrap it: `useWarehousePolling` (5 s), `useShuttleStatus` (5 s),
`useDashboardData` (30 s; stats, history and locations fetched in parallel),
and `useUsers` (load once, reload after changes).

### Auth and route guards

- Tokens live in `localStorage` (`wms.access`, `wms.refresh`) as required.
- `AuthProvider` restores the session with `/api/auth/me/` on load. While that
  runs, the status is `checking` and guards show a loader instead of
  redirecting too early.
- `ProtectedRoute` accepts an optional `roles` list. Anonymous users go to
  `/login` (the target page is remembered). Users without the right role go to
  `/forbidden`.
- The navigation items in `utils/navigation.ts` are the single source for menu
  visibility, and the router uses the same role constants from
  `utils/permissions.ts`.
- Login redirect: go back to the originally requested page if the role may see
  it; otherwise auditors go to `/dashboard` and everyone else to `/warehouse`.
- Hiding UI is only for convenience. The backend still enforces permissions,
  and its 403 messages appear as error toasts.

## UX and visual design

### Aesthetic

Industrial and clean: a graphite sidebar, a cool grey canvas, steel-blue
primary actions and a **safety-amber** accent (brand mark, active nav marker,
transfer point). Location codes, pallet numbers and metrics use monospace
type. All colours are CSS variables in `index.css` (`--wms-*`), mapped into
Tailwind through `@theme inline`, so the palette can change in one place.

### Warehouse map

- A 5×5 CSS grid with axis labels (columns A–E across, rows 1–5 down).
- Each cell shows its status in **four redundant ways**, so colour is never
  the only cue:
  1. colour (green free / red occupied / amber transfer),
  2. pattern (plain / diagonal hatching / hazard stripes with a dashed border),
  3. a text label (**Free / Occupied / Transfer**),
  4. an icon plus the pallet number on occupied cells (from `sm` up).
- Cells are real `<button>`s with descriptive `aria-label`s (for example
  "Location B2, occupied, pallet P-1001") and `aria-pressed` for the selection.
- Selecting a cell fills the details panel (sticky beside the map on desktop;
  below it on mobile, with an automatic scroll into view):
  - occupied: pallet details and an **Unload** action (operators only, with a
    confirmation step);
  - free: a **Load pallet here** shortcut that pre-selects the destination;
  - transfer point: explains A1's role.
- A live indicator shows Live/Offline as text, the last update time and a
  manual refresh button.
- A utilisation bar (`role="meter"`) gives the occupied/free counts as text.

### Load flow

`LoadPalletForm` is used both in a modal on the map and on the dedicated
`/load` page. The destination `<select>` lists **only free storage slots**, and
because the parent keeps polling, a slot that fills up disappears from the
list. Client-side validation mirrors the backend rules (all fields required,
quantity must be a whole number ≥ 1, destination must still be free). Backend
field errors are mapped back onto the matching inputs.

### Feedback

- Toasts (`NotificationProvider` + `ToastViewport`) confirm every change.
  Success toasts auto-dismiss; errors stay until closed.
- Inline `Alert`s show page-level load errors and form errors.
  Errors use `role="alert"`; everything else uses `role="status"`.

### Accessibility checklist

- Semantic landmarks, a "Skip to content" link and `aria-current` on the
  active nav link.
- Native `<dialog>` modals give focus trapping, Escape to close and an inert
  background.
- Every input has a `<label>`; errors are linked with `aria-describedby` and
  `aria-invalid`.
- Visible `:focus-visible` outlines.
- The chart has a visually hidden data table and caption for screen readers.
- Battery level appears as a number plus Good/Low/Critical text, not just
  bar colour.

### Responsive behaviour

- `< lg`: a top bar with a hamburger menu that expands the navigation; the
  details panel stacks under the map.
- Grid cells stay square and scale down to a 390 px phone width, with smaller
  type.
- Tables scroll horizontally inside their cards; modals become bottom sheets.

## Coding conventions

- 4-space indentation everywhere.
- One React component per file (default export); hooks and utils use named
  exports.
- A comment block above every function and component describing its purpose.
- TypeScript `strict` with `erasableSyntaxOnly` (no enums or parameter
  properties).
- The Dashboard route is lazy-loaded so Recharts is split out of the main
  bundle.
