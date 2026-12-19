---
name: motion-comparison
description: Design, implement, or review pose normalization, joint geometry, Dynamic Time Warping, reliability, scoring, and measured coaching rules.
license: MIT
compatibility: Kiro IDE 1.x; strict TypeScript; Vitest
metadata:
  project: bailando-con-la-tia
  domain: motion-analysis
---

# Motion comparison workflow

1. Keep all mathematics pure and independent from React, MediaPipe classes, IndexedDB, and wall-clock APIs.
2. State coordinate assumptions, landmark indices, units, valid ranges, and missing-data behavior before changing a formula.
3. Normalize translation and scale with stable anatomical anchors. Document how mirroring and orientation affect left/right landmarks before enabling those modes.
4. Calculate joint angles from vectors with clamped cosine input. Handle zero-length vectors explicitly and never allow `NaN` into a score.
5. Use named joint and region definitions. Weight only measures that have adequate visibility and expose excluded measures as uncertainty.
6. Keep DTW cost non-negative and deterministic. Test empty input, identical sequences, temporal stretching, different movement, and pathological lengths.
7. Bound every displayed score. A score is an orientative similarity measure, not professional or biomechanical truth.
8. Define reliability separately from similarity. Reject insufficient frame count, visibility, and required landmarks before scoring or persistence.
9. Generate coaching only from measured differences that cross documented thresholds. Do not infer intent, health, effort, emotion, or body quality.
10. Add property or example tests for invariance, symmetry where expected, monotonic degradation, threshold boundaries, and finite outputs.

## Required change note

For each mathematical change, record the formula, threshold rationale, affected requirements, before/after fixtures, and test results in the spec or decision log.
