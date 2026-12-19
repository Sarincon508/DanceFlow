---
inclusion: manual
---

# Testing strategy

## Layers

- Unit-test pure scoring, timing, validation, state transitions, and migrations with Vitest.
- Test components and feature flows with Testing Library using behavior and accessible names.
- Test IndexedDB through an isolated test database; never depend on a developer’s browser data.
- Stub media devices and pose inference with deterministic fixtures. Automated tests must not require a real camera.
- Use Playwright for critical browser flows: shell navigation, local library, denied permission, practice completion, and offline reload.

## Quality rules

- Each requirement acceptance criterion must map to at least one planned or automated check.
- Cover success, empty, loading, permission-denied, quota, corrupt-data, and low-confidence states where relevant.
- Avoid snapshots for dynamic pose or video output; assert stable state and accessible feedback.
- Do not hide flaky timing with retries. Control clocks and inference input.

## Intended command gate

Run, in order: `npm run typecheck`, `npm run lint`, `npm run test`, `npm run build`.

Current truth: `lint` and `build` scripts exist. `typecheck` and `test` scripts do not. No command result is recorded as passing in this documentation set.