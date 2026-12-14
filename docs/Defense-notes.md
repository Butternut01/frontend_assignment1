# Oral defense notes (5–7 minutes)

**1. Problem (30 s)** – Project-management app with auth, tasks, dashboard, notifications, settings. Goal: modules developed independently, minimal coupling.

**2. Architecture (90 s)** – Show docs/architecture.png. Four layers: app (composition root), features (5 vertical slices), shared, core (ApiClient + mock). Rules: public `index.ts` only; core/shared never import features; components never call the API.

**3. Patterns (90 s)**
- Container/Presenter: `TaskBoard`/`TaskCard` are pure; `useTaskBoard` + `TasksPage` hold logic.
- Redux Toolkit: slices, entity adapter for tasks, memoised selectors for dashboard.
- DI: `createAppStore(api)` → thunk `extra.api`; tests inject fake/failing APIs.

**4. Live demo (90 s)** – Log in → dashboard → Tasks → move a card (optimistic) → bell shows notification → Settings → enable "Simulate API failures" → move a card: rollback + error notification → Retry.

**5. Async and communication (60 s)** – idle/loading/succeeded/failed in every slice. Listener middleware: tasks never import notifications, yet completing a task notifies.

**6. Evaluation (60 s)** – Risks: boundaries by convention (add ESLint boundary rule), single store coupling, event tracing, hand-written server-state (use RTK Query), mock auth/localStorage token. Alternative: Angular standalone + DI (enforced structure, steeper) or Context + TanStack Query (less boilerplate, no cross-module events).

**Likely questions**
- *Why Redux over Context?* Many consumers, derived data, middleware/listeners, DevTools.
- *Why not call the API from components?* Testability, replaceability, one place for error handling.
- *How would you scale it?* Lint-enforced boundaries, dynamic reducer injection, RTK Query, real auth with httpOnly cookies.
- *How do you know it works?* 8 automated tests, strict TypeScript, production build passes.
