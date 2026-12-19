# MVP local dance coach requirements

## Scope

This is the primary MVP specification for the implemented vertical slice. The existing `app-shell`, `local-library`, `pose-analysis`, and `practice-flow` specs remain detailed backlogs and are subordinate to this end-to-end contract.

## MVP-REQ-1: Navigate the local application

**User story:** As a learner, I want a clear Spanish interface so that I can reach the complete practice path.

### Acceptance criteria

- **MVP-REQ-1.1** WHEN the application loads THEN THE SYSTEM SHALL show the product identity and Spanish navigation to dashboard, library, practice, progress, profile, and settings.
- **MVP-REQ-1.2** WHEN the viewport narrows to 320 CSS pixels THEN THE SYSTEM SHALL keep primary navigation and actions reachable without horizontal page scrolling.
- **MVP-REQ-1.3** IF a route is unknown THEN THE SYSTEM SHALL show a Spanish recovery state with a working route back to the application.

## MVP-REQ-2: Keep a local dance reference

**User story:** As a learner, I want to import my own reference video without uploading it.

### Acceptance criteria

- **MVP-REQ-2.1** WHEN the learner selects a supported video no larger than the documented limit THEN THE SYSTEM SHALL store the Blob and metadata in IndexedDB.
- **MVP-REQ-2.2** IF the declared type is not video or the file exceeds 500 MB THEN THE SYSTEM SHALL reject it with a Spanish explanation and preserve existing records.
- **MVP-REQ-2.3** WHEN a stored reference is opened THEN THE SYSTEM SHALL create a temporary object URL for playback and revoke it when replaced or unmounted.
- **MVP-REQ-2.4** WHEN the learner deletes local data through a destructive action THEN THE SYSTEM SHALL request confirmation and report only completed deletion as success.

## MVP-REQ-3: Analyze the reference locally

**User story:** As a learner, I want reference poses extracted locally so that they can be compared with my movement.

### Acceptance criteria

- **MVP-REQ-3.1** WHEN analysis starts THEN THE SYSTEM SHALL use the repository-local MediaPipe model and WASM without transmitting video frames or landmarks.
- **MVP-REQ-3.2** WHILE analysis runs THEN THE SYSTEM SHALL sample a bounded number of frames and communicate progress or status without presenting an unmeasured score.
- **MVP-REQ-3.3** IF fewer than three reference observations are detected THEN THE SYSTEM SHALL suppress recording-based comparison and explain how to improve the reference.

## MVP-REQ-4: Capture an optional camera attempt

**User story:** As a learner, I want control over camera analysis and understandable readiness feedback.

### Acceptance criteria

- **MVP-REQ-4.1** WHEN the learner explicitly activates the camera THEN THE SYSTEM SHALL request video only and explain that processing remains on the device.
- **MVP-REQ-4.2** WHILE detection is active THEN THE SYSTEM SHALL show whether a body is detected and draw a pose overlay without storing raw camera frames.
- **MVP-REQ-4.3** IF permission, secure context, model loading, or detection fails THEN THE SYSTEM SHALL show a recoverable Spanish state and SHALL NOT report a score.
- **MVP-REQ-4.4** WHEN camera analysis stops or the component unmounts THEN THE SYSTEM SHALL cancel its animation frame and stop every acquired track.

## MVP-REQ-5: Compare, explain, and persist a reliable result

**User story:** As a learner, I want cautious feedback based on measured movement so that I know what to practice.

### Acceptance criteria

- **MVP-REQ-5.1** WHEN both sequences are eligible THEN THE SYSTEM SHALL normalize pose position and scale, compare angular and spatial measures with Dynamic Time Warping, and derive bounded scores.
- **MVP-REQ-5.2** IF either sequence has fewer than three frames or visible-landmark coverage is below 70 percent THEN THE SYSTEM SHALL label the result unreliable, show no numeric score, and persist no session.
- **MVP-REQ-5.3** WHEN a result is reliable THEN THE SYSTEM SHALL pair the numeric score with Spanish explanatory text and state that it is orientative rather than professional evaluation.
- **MVP-REQ-5.4** WHEN a reliable session is saved THEN THE SYSTEM SHALL persist only derived session data and display it after reload in dashboard or progress views.

## MVP-REQ-6: Remain verifiable and private

**User story:** As a maintainer, I want reproducible evidence so that claims match the implemented product.

### Acceptance criteria

- **MVP-REQ-6.1** WHEN the quality gate runs THEN `typecheck`, `lint`, unit tests, production build, and browser smoke tests SHALL complete with recorded results or the failure SHALL remain visible.
- **MVP-REQ-6.2** WHEN the production build is generated THEN the service worker SHALL precache the app shell, local model, and required WASM resources within configured size limits.
- **MVP-REQ-6.3** WHILE the MVP runs THEN it SHALL use no backend, analytics, remote logging, or cloud inference.

## Out of scope for this MVP

Professional grading, cloud accounts, synchronization, telemetry, rhythm estimation, Ghost/Mirror/Loop modes, and guaranteed cross-browser camera behavior.
