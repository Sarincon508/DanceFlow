# Pose analysis design

## Overview

Wrap `navigator.mediaDevices` and MediaPipe Tasks Vision behind adapters. Drive setup and analysis through an explicit state machine so permission, model, confidence, and cleanup behavior remain testable.

## Proposed structure

```text
src/features/pose/domain/
src/features/pose/services/
src/features/pose/ui/
src/platform/camera/
```

## State model

Use a discriminated union: `idle`, `explaining`, `requesting-camera`, `loading-model`, `ready`, `analyzing`, `paused`, `unavailable`, `failed`, `stopped`. Events include consent, permission result, model result, frame result, visibility change, retry, and stop. Invalid transitions are ignored or reported in development.

## Interfaces

- `CameraAdapter.acquire(constraints): Promise<Result<CameraSession, CameraError>>`
- `CameraSession.stop(): void` is idempotent.
- `PoseEstimator.load(): Promise<Result<void, ModelError>>`
- `PoseEstimator.estimate(frame, timestamp): PoseObservation`
- `PoseEstimator.close(): void`
- Pure `evaluateObservation` converts confidence-qualified landmarks into documented measures and coaching signals.

## Performance and lifecycle

Use `requestVideoFrameCallback` when supported, with a controlled fallback. Permit only one inference at a time and drop stale frames. Measure before moving inference to a worker. Stop callbacks, model resources, and tracks on route exit, hidden-page policy, or failure.

## Confidence and feedback

Define thresholds in named configuration and test boundary values. Aggregate only eligible observations. Expose reasons for suppression (`no-person`, `low-confidence`, `not-ready`) separately from scores.

## Errors and privacy

Normalize denied, dismissed, missing-device, insecure-context, model-fetch, unsupported, and inference errors. Frames stay in memory and are never persisted or logged. Offer analysis-free practice for all setup failures.

## Testing

Use fake media streams, tracks, clocks, frames, and estimator outputs. Test state transitions, idempotent cleanup, confidence boundaries, dropped-frame behavior, permission outcomes, and Spanish accessible status. A manual real-device matrix remains necessary after automated checks.

## Traceability

Requirements 1–3 map to the camera adapter, state machine, estimator lifecycle, and pure evaluation tests.