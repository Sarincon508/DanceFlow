# Local library requirements

## Scope

Import, display, open, and delete dance references stored only in the learner’s browser.

## Requirement 1: Import a reference

**User story:** As a learner, I want to save a dance reference locally so that I can use it in practice.

### Acceptance criteria

1. WHEN the learner chooses to add a reference THEN THE SYSTEM SHALL explain that the file remains in this browser and open a supported local file picker.
2. WHEN a supported file passes validation THEN THE SYSTEM SHALL store its media and metadata atomically in local browser storage.
3. IF a file has an unsupported type, exceeds the documented size limit, or cannot be decoded THEN THE SYSTEM SHALL reject it and explain the reason in Spanish.
4. IF storage quota is insufficient THEN THE SYSTEM SHALL keep the existing library unchanged and present recovery options.
5. WHEN an import completes THEN THE SYSTEM SHALL revoke temporary object URLs that are no longer needed.

## Requirement 2: Browse and open references

**User story:** As a learner, I want to find a saved reference and open it for practice.

### Acceptance criteria

1. WHEN the library contains references THEN THE SYSTEM SHALL list each reference with a stable identifier, display name, media type, and added date.
2. WHEN the library is empty THEN THE SYSTEM SHALL show an empty state with an add-reference action.
3. WHEN the learner opens a valid reference THEN THE SYSTEM SHALL make it available to the practice flow without uploading it.
4. IF a stored record is missing or corrupt THEN THE SYSTEM SHALL isolate that record, keep other records available, and offer safe deletion.
5. WHILE offline THEN THE SYSTEM SHALL allow access to references whose required local data remains available.

## Requirement 3: Delete references

**User story:** As a learner, I want to remove my saved media so that I control local storage.

### Acceptance criteria

1. WHEN the learner requests deletion THEN THE SYSTEM SHALL identify the reference and require confirmation before irreversible removal.
2. WHEN deletion is confirmed THEN THE SYSTEM SHALL remove the media, metadata, and dependent local links in one coordinated operation.
3. IF deletion fails THEN THE SYSTEM SHALL report that the reference may remain and SHALL NOT claim successful deletion.
4. WHEN deletion succeeds THEN THE SYSTEM SHALL remove the item from the visible library and release associated object URLs.

## Out of scope

Cloud backup, remote URLs, shared libraries, media editing, and cross-device synchronization.