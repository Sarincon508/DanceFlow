---
inclusion: always
---

# Privacy and safety

- v1 is browser-only. Do not send camera frames, imported media, pose landmarks, practice history, or identifiers to a server.
- Process camera frames in memory and discard them after inference. Do not record by default.
- Store only data needed for the feature, locally in IndexedDB or browser-managed caches.
- Request camera permission only after an explicit learner action and a Spanish pre-permission explanation.
- Show whether a reference or session is stored, and provide deletion from the relevant context.
- Revoke object URLs and stop all media tracks when leaving practice, on error, and on unmount.
- Avoid analytics, fingerprinting, remote logging, and third-party embeds in v1.
- Never place personal data in URLs, console logs, error reports, test fixtures, or screenshots.
- Treat imported files as untrusted: validate declared and observed type, size, duration where available, and decoding failure.
- If future work adds synchronization or telemetry, require a separate privacy review and explicit opt-in spec before implementation.

Pose feedback is educational guidance, not medical, health, safety, or professional dance advice. The UI must communicate uncertainty and allow practice without pose analysis.