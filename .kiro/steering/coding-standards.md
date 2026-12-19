---
inclusion: fileMatch
fileMatchPattern:
  - "src/**/*.ts"
  - "src/**/*.tsx"
  - "vite.config.ts"
---

# Coding standards

- Keep TypeScript strict. Do not use `any`; use `unknown` and narrow it at boundaries.
- Use function components and hooks. Keep rendering pure and effects limited to synchronization with external systems.
- Model multi-step workflows with explicit discriminated unions rather than loosely related booleans.
- Validate values read from IndexedDB, URL state, media APIs, and model output.
- Keep components small enough to express one UI responsibility; move calculations into named pure functions.
- Prefer named exports for feature modules. Use consistent, domain-specific names in English in code and Spanish only for learner-facing text.
- Represent expected failure as typed results or states. Reserve thrown errors for unexpected failures and error boundaries.
- Always clean up streams, animation frames, object URLs, workers, and event listeners.
- Never log image frames, landmarks, stored media, or other personal data.
- Comment decisions and non-obvious constraints, not line-by-line behavior.

## Completion checks

The intended commands are:

```text
npm run typecheck
npm run lint
npm run test
npm run build
```

`typecheck` and `test` are not present in the current `package.json`; configuring them is future implementation work outside this documentation-only change.