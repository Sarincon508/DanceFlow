---
inclusion: auto
name: performance
description: Browser performance, MediaPipe cadence, video analysis, bundle, memory, and storage-efficiency rules.
---

# Performance

- Keep interaction responsive while video or camera analysis runs. Do not process every decoded frame by default.
- Bound reference analysis by duration and sampling cadence. Make cadence configurable before increasing work.
- Permit one pose inference at a time. Drop stale work rather than queueing frames.
- Use `requestVideoFrameCallback` where supported when synchronization matters; provide a controlled fallback.
- Move inference or comparison to a worker only after profiling demonstrates main-thread contention and the transfer cost is acceptable.
- Keep pose mathematics pure and use compact numeric representations for persisted sequences if sequence persistence is introduced.
- Revoke object URLs, stop tracks, cancel callbacks, and release model/worker ownership to avoid retained media and memory.
- Measure production chunk size, model/WASM cache size, inference cadence, dropped frames, long tasks, and memory on target devices.
- Treat the current JavaScript chunk warning as visible technical debt. Prefer route or feature code splitting over raising the warning threshold without evidence.
- Degrade gracefully by lowering analysis cadence and suppressing scoring when quality falls; never freeze controls to preserve FPS.

Record device, browser, video dimensions, cadence, and observed result for performance claims.
