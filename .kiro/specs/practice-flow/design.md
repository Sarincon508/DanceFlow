# Practice flow design

## Overview

Coordinate reference playback, optional pose observations, timers, and cleanup with a practice state machine. Keep scoring pure and separate from the session controller.

## Proposed structure

```text
src/features/practice/domain/
src/features/practice/services/
src/features/practice/ui/
```

## State model

States: `configuring`, `ready`, `countdown`, `active`, `paused`, `completing`, `summary`, `aborted`, `failed`. Events carry explicit timestamps. One controller owns media playback, analysis subscription, visibility handling, and teardown.

## Session model

`PracticeConfig` identifies a local reference and whether analysis is enabled. `PracticeSummary` contains session ID, reference ID/name snapshot, start/end times, active duration, observation counts, confidence coverage, and derived highlights. It contains no raw frames or full landmark streams.

## Timing and scoring

Use a monotonic clock for durations. Pause all time-based inputs together. Aggregate only observations accepted by pose confidence rules. Define minimum sample and confidence coverage before a score can be called reliable; implementation must document threshold rationale.

## Coordination

Validate the reference immediately before start. The countdown does not begin camera/model work unless setup has completed. On pause, suspend playback and aggregation. On end, perform idempotent teardown before showing the summary. If persistence fails, retain the summary in memory for the current view.

## Errors

Reference loss returns to selection. Playback interruption or page hiding safely pauses. Pose failure degrades to no-analysis practice after learner acknowledgement where continuation is safe. Cleanup failure is logged without personal data and never leaves known camera tracks running.

## Testing

- Unit: reducer transitions, monotonic duration, pause/resume, thresholds, summary derivation.
- Component: configuration, countdown, controls, insufficient-observation copy, save failure.
- Browser: full no-camera path, denied-camera fallback, hidden-page pause, completion cleanup, repeat action.

## Traceability

Requirements 1–3 map to configuration guards, controller transition tests, resource cleanup checks, and summary repository tests.