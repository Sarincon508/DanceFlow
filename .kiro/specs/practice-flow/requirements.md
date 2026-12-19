# Practice flow requirements

## Scope

A guided local session from reference selection through preparation, active practice, and summary.

## Requirement 1: Prepare a session

**User story:** As a learner, I want to configure practice before it starts so that I feel ready and in control.

### Acceptance criteria

1. WHEN the learner starts from a valid reference THEN THE SYSTEM SHALL show the selected reference and available practice options.
2. WHEN pose analysis is optional THEN THE SYSTEM SHALL allow the learner to continue with it enabled or disabled.
3. IF the selected reference becomes unavailable THEN THE SYSTEM SHALL prevent session start and return the learner to a recoverable selection state.
4. WHEN the learner confirms setup THEN THE SYSTEM SHALL enter a ready state before playback or scoring begins.

## Requirement 2: Run and control practice

**User story:** As a learner, I want simple session controls and cues so that I can focus on dancing.

### Acceptance criteria

1. WHEN a ready session starts THEN THE SYSTEM SHALL present a clear countdown before active practice.
2. WHILE practice is active THEN THE SYSTEM SHALL provide visible pause and end controls operable by keyboard and touch.
3. WHEN the learner pauses THEN THE SYSTEM SHALL pause session timing, reference playback, and score aggregation consistently.
4. IF the page becomes hidden or required media is interrupted THEN THE SYSTEM SHALL enter a safe paused state rather than continue scoring unseen activity.
5. WHEN the learner ends or completes practice THEN THE SYSTEM SHALL stop playback, camera tracks, inference loops, and timers.

## Requirement 3: Summarize locally

**User story:** As a learner, I want a useful summary so that I can choose what to practice next.

### Acceptance criteria

1. WHEN a session completes with sufficient observations THEN THE SYSTEM SHALL show duration, practiced reference, and confidence-aware coaching highlights.
2. IF observations are insufficient THEN THE SYSTEM SHALL explain why no reliable score is available without treating it as failure.
3. WHEN a summary is stored THEN THE SYSTEM SHALL store only derived session data needed by the product and no raw camera frames.
4. IF local summary storage fails THEN THE SYSTEM SHALL still show the in-memory summary and accurately state that it was not saved.
5. WHEN the learner leaves the summary THEN THE SYSTEM SHALL offer a clear route to repeat practice or return to the library.

## Out of scope

Live classes, sharing, leaderboards, subscriptions, cloud history, and authoritative skill grading.