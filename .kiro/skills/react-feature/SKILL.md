---
name: react-feature
description: Implement or revise learner-facing React features in Bailando con la Tía. Use for TSX components, routes, responsive UI, accessibility, and browser-state coordination.
license: MIT
compatibility: Kiro IDE 1.x; React 19; strict TypeScript; Vite
metadata:
  project: bailando-con-la-tia
  owner: project-maintainers
---

# React feature workflow

1. Read the relevant primary and detailed spec before changing behavior. Name the acceptance criteria being addressed.
2. Inspect existing route, component, CSS, and persistence boundaries. Extend the smallest existing boundary instead of adding a parallel architecture.
3. Keep learner-facing copy in natural Spanish. Keep code identifiers and domain types in English.
4. Model multi-step state with a discriminated union. Do not coordinate permission, loading, capture, and failure with unrelated booleans.
5. Keep render functions pure. Use effects only to synchronize browser resources, and return cleanup for streams, object URLs, listeners, timers, animation frames, and workers.
6. Prefer semantic elements and native controls. Provide accessible names, visible focus, keyboard operation, text status, and touch targets of at least 44 CSS pixels.
7. Treat IndexedDB, URL parameters, file metadata, and media events as untrusted input. Validate before rendering or dispatching domain actions.
8. Add behavior-focused tests at the narrowest useful layer. Do not use snapshots for dynamic camera or pose output.
9. Run `npm run typecheck`, `npm run lint`, and the relevant tests. Run `npm run build` before marking a spec task complete.
10. Update the owning `tasks.md` and validation evidence only with results actually observed.

## Completion evidence

Report changed acceptance criteria, resource cleanup, accessibility behavior, commands run, and any browser-only validation still pending.
