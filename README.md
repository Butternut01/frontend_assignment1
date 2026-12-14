# TaskFlow – Modular Frontend Architecture (Assignment 1)

A project-management and analytics SPA built with **React 19 + TypeScript + Redux Toolkit + Vite**.
It demonstrates a feature-based architecture, Container/Presenter components, dependency injection,
asynchronous state management and decoupled cross-module communication.

## Features
- **Auth** – login, session restore, protected routes, profile editing
- **Projects / Tasks** – Kanban board: create, move (optimistic update + rollback), delete, filter by project
- **Dashboard** – statistics and SVG bar charts derived from task state
- **Notifications** – feed with unread badge, triggered by events from other modules
- **Settings** – theme, notification switch, "simulate API failures" switch

Demo login: `demo@taskflow.dev` / `password123`

## Requirements
Node.js 20+ and npm.

## Install and run
```bash
npm install
npm run dev        # http://localhost:5173
```
Other commands:
```bash
npm test           # unit + integration tests (Vitest)
npm run build      # type-check and production build into dist/
npm run preview    # serve the production build
```

## Architecture in brief
```
src/
  app/        composition root: store (DI), router, layout, typed hooks
  core/       ApiClient interface, mock API, storage service, domain types
  shared/     reusable UI components and hooks
  features/   auth, projects, dashboard, notifications, settings (each with index.ts public API)
tests/        Vitest + Testing Library
```
Rules: features import each other only via `index.ts`; `core/` and `shared/` never import features;
components never call the API (only thunks, through the injected `ApiClient`).

- Diagram: `docs/architecture.png` (source: `docs/architecture.mmd`)
- Technical report: `docs/Technical-report.docx`
- Screenshots: `docs/screenshots/`

## Key design points
- **DI:** `createAppStore(api)` passes the `ApiClient` as the thunk `extraArgument`; `main.tsx` is the only place choosing the mock.
- **Async state:** every resource follows `idle → loading → succeeded | failed`; the UI shows spinner / error with Retry / data.
- **Communication:** `notifications` subscribes to task and auth actions via listener middleware; the tasks feature never imports it.
- **Replacing the backend:** implement `ApiClient` with `fetch` and pass it in `main.tsx`.
- Turn on *Settings → Simulate API failures* to see error handling and rollback.
