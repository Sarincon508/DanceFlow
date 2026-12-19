---
inclusion: auto
name: offline-first
description: Local persistence, caching, installation, connectivity, and offline behavior requirements.
---

# Offline-first

- Core saved-library browsing and previously prepared practice flows should work without a network after required assets are available locally.
- IndexedDB is the source of truth for user-created local data. Cache Storage is for versioned app/model assets, not mutable domain records.
- Persist schema versions and implement forward migrations that preserve existing records or fail safely.
- Write records atomically. Surface quota, eviction, blocked database, and unsupported-browser states in Spanish.
- Check storage capacity before large imports when the browser exposes estimates. Never promise permanent storage.
- Model files and app assets need explicit cache versions and a recoverable update path.
- Show a precise offline state. Distinguish unavailable uncached assets from corrupted local data.
- Keep destructive cache cleanup separate from deleting the learner’s library.
- Test first load online, repeat load offline, upgrade, partial cache, quota failure, and local deletion.

A dependency on `vite-plugin-pwa` exists, but no service worker, manifest, caching policy, install behavior, or offline flow is currently verified.