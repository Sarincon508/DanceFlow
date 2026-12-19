# Local library design

## Overview

Use Dexie as the single IndexedDB gateway. Separate validated metadata from blob access while committing each reference atomically. UI code receives domain records and short-lived object URLs, never raw database tables.

## Proposed structure

```text
src/features/library/{domain,data,ui}/
src/platform/storage/
```

## Data model

`DanceReference`: `id`, `name`, `mediaType`, `mimeType`, `sizeBytes`, `createdAt`, `schemaVersion`, and media blob. Use generated stable IDs and numeric timestamps. Define explicit schema versions and migration tests.

## Import flow

1. Explain local storage and request a file through an accept-filtered picker.
2. Validate allowlisted MIME/type, configured size, and decodability. Do not trust filename extension alone.
3. Optionally ask for a corrected display name.
4. In one Dexie transaction, write metadata and blob.
5. Return a typed result and refresh the query.

Document concrete type and size limits during implementation before enabling import.

## Read and deletion flow

Dexie live queries may drive the list. Create an object URL only while preview/playback needs it and revoke it on replacement or unmount. Confirm deletion with reference name, then delete the record and dependent session links in a coordinated transaction according to a documented referential policy.

## Errors and privacy

Map quota, blocked database, validation, decoding, and corruption to distinct Spanish messages. Never upload or log file data. Corrupt records must not prevent opening the database or listing healthy records.

## Testing

- Unit: validators, typed result mapping, migration transforms.
- Integration: isolated IndexedDB import/read/delete, quota and corrupt-record fakes, transaction rollback.
- Browser: supported import, rejected file, reload persistence, offline open, confirmed deletion.

## Traceability

Requirements 1–3 map to import service, repository queries, object-URL lifecycle, and transactional deletion tests.