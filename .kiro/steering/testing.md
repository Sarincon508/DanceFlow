---
inclusion: auto
name: testing
description: Automated and manual validation rules for unit, component, storage, camera, browser, PWA, audit, and release work.
---

# Testing strategy

## Layers

- Unit-test pure scoring, timing, validation, state transitions, and migration transforms with Vitest.
- Test components with Testing Library through behavior and accessible names.
- Test IndexedDB through isolated databases; never depend on a developer's browser data.
- Stub media devices and pose inference with deterministic fixtures. Automated tests must not require a real camera.
- Use Playwright for critical browser flows, permission fallbacks, persistence, and offline behavior.
- Keep real-camera/video, device performance, accessibility, and installation checks in an explicit manual matrix.

## Quality rules

- Map every acceptance criterion to planned, automated, or manual evidence.
- Cover success, empty, loading, denied permission, quota, corrupt data, and low-confidence states where relevant.
- Avoid snapshots for dynamic pose or video output; assert stable state and accessible feedback.
- Do not mask flaky timing with retries. Control clocks and inference inputs.
- Never use personal media, captured frames, landmarks, identifiers, or local browser data as fixtures.
- Leave a task incomplete when its required browser or manual evidence is missing.

## Command gate

Run the narrowest relevant checks first, then the complete gate before closing a release or audit:

```text
npm run check:kiro
npm run typecheck
npm run lint
npm run test
npm run test:e2e
npm run build
```

Record exit status, test count, warnings, environment, and untested behavior in the relevant validation document.
