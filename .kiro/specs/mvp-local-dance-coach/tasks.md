# MVP local dance coach implementation plan

Each task cites the primary acceptance criteria it advances. Checked tasks reflect repository evidence, not desired behavior.

- [x] 1. Establish the end-to-end local path
  - [x] 1.1 Implement Spanish routes and responsive navigation (`MVP-REQ-1.1`, `MVP-REQ-1.2`)
  - [x] 1.2 Import and list local video Blobs through Dexie (`MVP-REQ-2.1`, `MVP-REQ-2.2`)
  - [x] 1.3 Create and clean up playback object URLs (`MVP-REQ-2.3`)
  - [x] 1.4 Package the MediaPipe model and WASM locally without backend or cloud inference (`MVP-REQ-3.1`, `MVP-REQ-6.2`, `MVP-REQ-6.3`)
- [x] 2. Implement measured pose comparison
  - [x] 2.1 Sample a bounded reference sequence and reject insufficient detection (`MVP-REQ-3.2`, `MVP-REQ-3.3`)
  - [x] 2.2 Activate video-only camera capture from explicit learner intent (`MVP-REQ-4.1`)
  - [x] 2.3 Draw live landmarks and communicate detection state (`MVP-REQ-4.2`)
  - [x] 2.4 Normalize poses, calculate angles/spatial cost, and align with DTW (`MVP-REQ-5.1`)
  - [x] 2.5 Suppress and avoid persisting unreliable comparisons (`MVP-REQ-5.2`)
  - [x] 2.6 Persist and present reliable derived summaries (`MVP-REQ-5.3`, `MVP-REQ-5.4`)
- [ ] 3. Close lifecycle and recovery acceptance gaps
  - [ ] 3.1 Add a working return action to unknown-route recovery (`MVP-REQ-1.3`)
  - [ ] 3.2 Confirm individual routine deletion and coordinate dependent-session cleanup (`MVP-REQ-2.4`)
  - [ ] 3.3 Distinguish permission, secure-context, model, and inference failures with typed states (`MVP-REQ-4.3`)
  - [ ] 3.4 Prove camera teardown for success, partial startup, errors, and unmount (`MVP-REQ-4.4`)
- [ ] 4. Expand automated and manual evidence
  - [x] 4.1 Unit-test the core mathematical invariants and reliability rejection (`MVP-REQ-5.1`, `MVP-REQ-5.2`)
  - [x] 4.2 Smoke-test navigation and settings in Chromium (`MVP-REQ-1.1`, `MVP-REQ-6.1`)
  - [x] 4.3 Run typecheck, lint, unit tests, build, and browser smoke tests (`MVP-REQ-6.1`)
  - [ ] 4.4 Add IndexedDB import/reload/delete integration tests (`MVP-REQ-2.1`–`MVP-REQ-2.4`, `MVP-REQ-5.4`)
  - [ ] 4.5 Validate a real same-motion, different-motion, and poor-capture matrix (`MVP-REQ-3.2`, `MVP-REQ-4.2`, `MVP-REQ-5.1`–`MVP-REQ-5.3`)
  - [ ] 4.6 Validate offline reload, 320 px layout, keyboard, reduced motion, and camera browsers (`MVP-REQ-1.2`, `MVP-REQ-4.3`, `MVP-REQ-6.2`)
- [x] 5. Keep Kiro evidence auditable
  - [x] 5.1 Consolidate the primary MVP requirements, design, tasks, and traceability
  - [x] 5.2 Add repository validation for Kiro artifacts
  - [x] 5.3 Record verified and manual-only Kiro capabilities in `docs/KIRO_AUDIT.md`
