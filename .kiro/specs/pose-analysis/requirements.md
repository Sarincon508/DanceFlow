# Pose analysis requirements

## Scope

On-device camera permission, pose model lifecycle, landmark confidence, and explainable coaching signals.

## Requirement 1: Camera consent and lifecycle

**User story:** As a learner, I want control over camera use so that I understand and can stop capture.

### Acceptance criteria

1. WHEN the learner enters pose setup THEN THE SYSTEM SHALL explain in Spanish that frames are processed locally and are not recorded by default.
2. WHEN the learner explicitly continues THEN THE SYSTEM SHALL request only the camera permission needed for analysis.
3. IF permission is denied, unavailable, or the device has no usable camera THEN THE SYSTEM SHALL show a distinct recovery state and allow practice without analysis.
4. WHEN the learner leaves analysis or an unrecoverable error occurs THEN THE SYSTEM SHALL stop every acquired media track and cancel the analysis loop.

## Requirement 2: Model readiness and inference

**User story:** As a learner, I want clear readiness feedback so that I know when analysis can begin.

### Acceptance criteria

1. WHILE the pose model is loading THEN THE SYSTEM SHALL show progress or a labeled indeterminate state and SHALL NOT report coaching scores.
2. IF the required model is unavailable offline THEN THE SYSTEM SHALL explain that analysis needs a previously cached model and offer non-analysis practice.
3. WHEN model and camera are ready THEN THE SYSTEM SHALL process frames in the browser without transmitting frames or landmarks.
4. WHILE inference is active THEN THE SYSTEM SHALL limit work to a measured cadence that keeps controls responsive.
5. IF inference fails THEN THE SYSTEM SHALL stop scoring, preserve navigation, and provide a retry where safe.

## Requirement 3: Confidence-aware feedback

**User story:** As a learner, I want understandable and cautious movement feedback.

### Acceptance criteria

1. IF no person is detected THEN THE SYSTEM SHALL show positioning guidance instead of a score.
2. IF required landmarks are below the defined confidence threshold THEN THE SYSTEM SHALL label the result uncertain and suppress affected coaching claims.
3. WHEN confidence is sufficient THEN THE SYSTEM SHALL derive feedback from documented, testable movement measures.
4. WHEN feedback is shown THEN THE SYSTEM SHALL describe movement, timing, or alignment without evaluating body shape or presenting medical advice.
5. WHEN a score is shown THEN THE SYSTEM SHALL pair it with text and SHALL NOT rely on color alone.

## Out of scope

Identity recognition, emotion inference, health diagnosis, background recording, cloud inference, and permanent storage of raw frames.