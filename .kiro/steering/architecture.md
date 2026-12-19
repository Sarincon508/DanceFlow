---
inclusion: always
---

# Architecture

## Current baseline

- React 19, strict TypeScript, Vite, React Router, and Tailwind CSS provide the client application.
- Dexie is the IndexedDB gateway for local routines and derived sessions.
- MediaPipe Tasks Vision runs from repository-local model and WASM assets.
- Pure motion functions own normalization, angles, DTW, reliability, and scoring.
- `vite-plugin-pwa` builds the manifest and service worker. There is no backend, account, analytics, telemetry, or cloud inference.

## Current boundaries

```text
src/App.tsx                            route composition and current feature UI
src/features/camera/CameraPanel.tsx   camera lifecycle and live observation loop
src/core/computer-vision/             MediaPipe adapter and Canvas drawing
src/core/motion-engine/               browser-independent motion mathematics
src/core/storage/                     Dexie schema and local data operations
src/types/                            shared domain types
```

The current `App.tsx` is larger than the intended steady-state boundary. New work should extract feature components and services incrementally; do not perform a broad refactor unrelated to an acceptance criterion.

## Intended evolution

- `app`: providers, routes, layout, and error boundaries.
- `features/library`: validated local reference lifecycle.
- `features/pose`: permission, model, inference, and quality state.
- `features/practice`: typed session controller, cues, and summary.
- `shared`: accessible UI primitives, utilities, and domain contracts.
- `platform`: IndexedDB, media devices, storage estimates, and service worker adapters.

## Data and control flow

- React renders state and dispatches learner intent.
- Feature services coordinate narrow browser adapters and pure domain functions.
- Dexie owns durable user data; transient frame sequences stay in memory.
- Large media Blobs remain local and are not copied unnecessarily.
- Browser resources have one clear owner and idempotent cleanup.
- Move inference to a worker only after measurements show main-thread interaction loss.

## Constraints

- No backend, remote logging, third-party embeds, account, telemetry, or cloud upload in v1.
- Validate IndexedDB records, URL values, media metadata, and model output at their boundaries.
- Direct routes need recoverable Spanish states.
- Offline caching never proves that permission, a local reference, or a usable camera exists.
- Add dependencies only for a documented requirement and prefer platform APIs already available.
