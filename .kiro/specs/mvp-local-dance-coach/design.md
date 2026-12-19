# MVP local dance coach design

## Overview

The current vertical slice runs entirely in the browser. React owns learner interaction, Dexie owns durable local records, MediaPipe Tasks Vision owns pose inference, and pure functions own normalization and sequence comparison. This spec records the implemented architecture and separates verified behavior from pending acceptance work.

## Runtime boundaries

```text
React routes and views (`src/App.tsx`)
  ├─ local persistence (`src/core/storage/database.ts` → IndexedDB)
  ├─ pose lifecycle (`src/features/camera/CameraPanel.tsx`)
  ├─ MediaPipe adapter (`src/core/computer-vision/poseDetector.ts`)
  └─ pure comparison (`src/core/motion-engine/motion.ts`)
```

The PWA configuration in `vite.config.ts` precaches application assets, the local `.task` model, and MediaPipe WASM. No product path calls an application server.

## Data flow

1. A learner imports a `video/*` Blob after declared type and size checks.
2. Dexie stores the Blob and routine metadata in `BailandoConLaTia`.
3. Practice creates a short-lived object URL and samples reference poses for at most 60 seconds at 0.4-second intervals.
4. Camera activation follows an explicit button action. MediaPipe observations stay in memory.
5. `compareSequences` normalizes poses around the hip center and shoulder width, compares six joint angles and selected normalized points, and aligns frames with DTW.
6. Reliability requires at least three frames per sequence and at least 70 percent visible landmarks in the learner sequence.
7. Only reliable derived scores, duration, routine identity/name snapshot, and timestamp enter `PracticeSession`.

## Error and lifecycle policy

- Unsupported and oversized declared files are rejected before persistence. Decode, quota, and corrupt-record handling remain pending in the detailed library spec.
- Missing or low-visibility poses produce guidance instead of a score.
- Camera teardown stops tracks, cancels the animation loop, clears the video source, and clears the overlay.
- Object URLs are revoked by the practice effect cleanup.
- Expected failures should move toward typed states. Current generic catches are documented technical debt rather than hidden completion.

## Performance policy

- Reference analysis is bounded to 60 seconds and 2.5 samples per second.
- Live inference runs once per distinct video time and never queues explicit parallel calls.
- The current main-thread loop is acceptable only until real-device measurements show dropped interaction frames. A worker is a measured follow-up, not an assumed improvement.
- The known production JavaScript chunk warning remains visible in validation records.

## Verification strategy

- Vitest covers angle calculation, normalization, DTW identity, matching-pose score, and unreliable empty input.
- Playwright covers application load, primary navigation, empty states, training entry, and settings controls in Chromium.
- TypeScript, ESLint, unit tests, build, and E2E commands form the automated gate.
- Real camera/video, offline reload, accessibility, quota, and cross-browser behavior require manual or expanded automated evidence.

## Traceability

| Requirement | Implementation evidence | Automated evidence | State |
|---|---|---|---|
| MVP-REQ-1.1 | `src/App.tsx` route/navigation table | `e2e/app.spec.ts` | Implemented and smoke-tested |
| MVP-REQ-1.2 | Responsive rules in `src/index.css` | None at 320 px | Implemented, validation pending |
| MVP-REQ-1.3 | Catch-all route in `src/App.tsx` | None | Partial: no working return action |
| MVP-REQ-2.1, MVP-REQ-2.2 | `Library`, `DanceDatabase` | None | Implemented, integration tests pending |
| MVP-REQ-2.3 | `Practice` object URL effect | None | Implemented, lifecycle test pending |
| MVP-REQ-2.4 | Global deletion confirmation | Playwright exposes control only | Partial: individual deletion is immediate |
| MVP-REQ-3.1, MVP-REQ-3.2, MVP-REQ-3.3 | `getPoseDetector`, `Practice.analyze` | Build verifies packaged assets | Implemented, real-video validation pending |
| MVP-REQ-4.1, MVP-REQ-4.2, MVP-REQ-4.3, MVP-REQ-4.4 | `CameraPanel` | None | Implemented, media lifecycle tests pending |
| MVP-REQ-5.1, MVP-REQ-5.2, MVP-REQ-5.3 | `motion.ts`, practice result UI | `motion.test.ts` | Implemented and partly unit-tested |
| MVP-REQ-5.4 | Dexie session write and live queries | None | Implemented, persistence test pending |
| MVP-REQ-6.1 | package scripts and validation docs | Commands recorded in audit | Verified at audit time |
| MVP-REQ-6.2 | `vite.config.ts`, local assets | Production build | Verified build output, offline use pending |
| MVP-REQ-6.3 | Repository dependency/code inspection | No network interception test | Implemented by inspection |

## Detailed specs

- `app-shell`: accessibility and recovery backlog.
- `local-library`: storage validation and transactional error backlog.
- `pose-analysis`: camera/model lifecycle and confidence backlog.
- `practice-flow`: complete session controller backlog.
