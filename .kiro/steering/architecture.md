---
inclusion: always
---

# Architecture

## Current baseline

- React 19, TypeScript, and Vite provide the scaffold.
- The default scaffold remains in `src/`; no product modules are verified.
- Installed dependencies suggest React Router, Dexie, Zustand, MediaPipe Tasks Vision, Recharts, Framer Motion, Tailwind CSS, Vitest, Testing Library, Playwright, and PWA support. Installation does not mean integration.

## Intended boundaries

Organize future source by feature, with shared platform adapters:

- `app`: providers, routes, layout, error boundaries.
- `features/library`: local reference metadata and media lifecycle.
- `features/pose`: camera, model loading, landmarks, scoring.
- `features/practice`: session state machine, cues, summary.
- `shared`: accessible UI primitives, utilities, domain types.
- `platform`: IndexedDB, media devices, storage estimates, service worker.

Keep domain logic independent from React and browser APIs. Put browser APIs behind narrow adapters so tests can substitute deterministic fakes.

## Data flow

- React components render state and dispatch user intent.
- Feature services coordinate browser adapters and pure domain functions.
- Dexie is the intended IndexedDB access layer; Zustand is only for transient client state.
- Large media blobs remain local and must not be copied unnecessarily.
- MediaPipe inference runs in-browser. Prefer a worker or throttled loop if main-thread measurements show dropped interaction frames.

## Constraints

- No backend, account, telemetry, or cloud upload in v1 unless a later approved spec changes scope.
- Routes must support direct loading and recoverable errors.
- Offline caching must never imply that camera permission, a model, or a reference is available.
- Add dependencies only for a documented need; use existing platform capabilities first.