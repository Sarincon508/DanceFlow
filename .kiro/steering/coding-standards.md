---
inclusion: fileMatch
fileMatchPattern:
  - "src/**/*.ts"
  - "src/**/*.tsx"
  - "vite.config.ts"
  - "playwright.config.ts"
---

# Coding standards

- Keep TypeScript strict. Do not use `any`; use `unknown` and narrow it at boundaries.
- Use function components and hooks. Keep rendering pure and effects limited to external-system synchronization.
- Model multi-step workflows with explicit discriminated unions rather than loosely related booleans.
- Validate values read from IndexedDB, URL state, media APIs, files, and model output.
- Keep components focused on one UI responsibility; move calculations into named pure functions.
- Prefer named exports for feature modules. Use English domain identifiers and Spanish learner-facing copy.
- Represent expected failure as typed results or states. Reserve thrown errors for unexpected failures and error boundaries.
- Always clean up streams, animation frames, object URLs, workers, timers, and listeners.
- Never log frames, landmarks, stored media, personal identifiers, or imported filenames as diagnostics.
- Comment decisions and non-obvious constraints, not line-by-line behavior.
- Preserve existing behavior unless an acceptance criterion or verified defect requires change.

## Completion checks

The repository currently provides and expects these commands:

```text
npm run check:kiro  # when .kiro artifacts change
npm run typecheck
npm run lint
npm run test
npm run test:e2e    # when browser behavior changes
npm run build
```

Record actual outcomes. A command existing in `package.json` is not evidence that it passed.
