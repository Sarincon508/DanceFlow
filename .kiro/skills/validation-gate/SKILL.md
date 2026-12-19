---
name: validation-gate
description: Validate Bailando con la Tía before completing a task, audit, demo, or release. Use for test planning, quality gates, evidence updates, and failure triage.
license: MIT
compatibility: Kiro IDE 1.x; npm; Vitest; Playwright
metadata:
  project: bailando-con-la-tia
  domain: quality-assurance
---

# Validation gate workflow

1. Identify the acceptance criteria changed and select evidence for each. Compilation alone never proves browser behavior.
2. Run the cheapest relevant checks first:
   - `npm run check:kiro` for `.kiro` changes.
   - `npm run typecheck` for TypeScript contracts.
   - `npm run lint` for source quality.
   - `npm run test` for deterministic domain behavior.
   - `npm run test:e2e` for browser routes and flows.
   - `npm run build` for production/PWA packaging.
3. Do not hide a failing command, weaken assertions, add retries, or update expected output without explaining the behavioral decision.
4. Use deterministic fixtures for camera, time, MediaPipe observations, and IndexedDB. Never put personal media or landmarks in fixtures, logs, screenshots, or reports.
5. Keep manual validation separate. Record browser/version, OS, device, media provenance, steps, expected result, observed result, and limitation.
6. For camera work, cover granted, denied, dismissed, unavailable, insecure context, no-person, low confidence, stop, and unmount.
7. For storage work, cover reload persistence, cancellation, quota, malformed records, transaction rollback, deletion, and object URL cleanup.
8. For offline work, cover first load, repeat offline load, uncached model, service-worker update, and cache eviction language.
9. Update `docs/VALIDATION.md` or `docs/KIRO_AUDIT.md` only with commands and outcomes observed on the current tree. Include known warnings.
10. Leave the owning spec task unchecked when any required criterion or evidence remains pending.

## Result format

Report command, exit status, test count, relevant warning, acceptance criteria covered, and manual checks still required.
