---
inclusion: auto
name: offline-first
description: Local persistence, PWA caching, installation, connectivity, and offline behavior requirements.
---

# Offline-first

- IndexedDB is the source of truth for user-created routines and sessions. Cache Storage is only for versioned app/model assets.
- The production service worker currently precaches the app shell, local pose model, and MediaPipe WASM. Do not call this offline-validated until an installed or preview build has passed reload testing without network access.
- Persist schema versions and add forward migrations before changing stored shapes.
- Write related records atomically. Surface quota, eviction, blocked database, and unsupported-browser states in Spanish.
- Check storage capacity before large imports when estimates are available. Never promise permanent storage.
- Keep model and app cache versions recoverable. A cached model does not imply that camera permission or a local reference is available.
- Distinguish offline, uncached asset, corrupt local data, denied permission, and unsupported browser.
- Keep destructive cache cleanup separate from deleting the learner's library.
- Test first load, repeat offline load, service-worker update, partial cache, quota failure, local deletion, and eviction language.

Current evidence proves production packaging and precache-manifest generation only. `docs/VALIDATION.md` records the remaining offline checks.
