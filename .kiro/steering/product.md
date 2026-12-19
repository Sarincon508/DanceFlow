---
inclusion: always
---

# Product: Bailando con la Tía

## Purpose

A Spanish, browser-only dance coaching product that helps a learner keep references, rehearse a routine, and receive understandable pose-based feedback without uploading personal media.

## v1 outcomes

- A learner can navigate a responsive Spanish application without an account.
- A learner can import, revisit, play, and delete locally stored dance references.
- A learner can explicitly grant camera access and see local pose readiness and feedback.
- A learner can compare a measured attempt with a reference and review reliable derived results stored locally.

## Product principles

- Write learner-facing copy in natural, encouraging Spanish.
- Coach without shaming, diagnosis, body judgment, or claims of professional instruction.
- Make uncertainty visible. Pose estimates and similarity scores are approximate and orientative.
- Keep the core path usable without an account or application server.
- Ask for camera access only in context and explain local processing before the browser prompt.
- Preserve learner control over saved media, sessions, and deletion.
- Present only measured statistics. New-user states must not imply activity that did not occur.

## Verified baseline

The repository contains a working vertical slice: responsive routes, local video persistence with Dexie, local MediaPipe model/WASM loading, reference sampling, live camera skeleton, normalized DTW comparison, reliability rejection, derived session persistence, PWA packaging, unit tests, and Chromium navigation smoke tests.

Real-camera/video behavior, offline reload, accessibility, storage failure paths, and cross-browser performance remain pending validation. Use `.kiro/specs/mvp-local-dance-coach/` and `docs/VALIDATION.md` as the status sources; do not infer completion from an installed dependency or visible control.
