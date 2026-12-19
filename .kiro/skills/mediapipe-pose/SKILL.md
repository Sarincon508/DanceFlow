---
name: mediapipe-pose
description: Work on MediaPipe Pose Landmarker, camera/video inference, landmark quality, model lifecycle, and pose Canvas rendering for Bailando con la Tía.
license: MIT
compatibility: Kiro IDE 1.x; @mediapipe/tasks-vision 1.x; browser MediaDevices
metadata:
  project: bailando-con-la-tia
  privacy: local-only
---

# MediaPipe pose workflow

1. Read the pose-analysis spec and privacy steering. Do not introduce cloud inference, remote model loading, analytics, or frame logging.
2. Verify APIs against the installed `@mediapipe/tasks-vision` types and official MediaPipe documentation. Do not infer methods from older Solutions APIs.
3. Keep model and WASM asset paths local. Record model provenance, version, license, cache behavior, and integrity when assets change.
4. Request camera access only after explicit learner intent and local-processing explanation. Request video only unless a separate approved rhythm feature needs audio.
5. Represent initialization and capture as explicit states: consent, loading, ready, active, unavailable, failed, and stopped.
6. Give `detectForVideo` monotonically increasing timestamps. Permit one inference at a time and throttle or drop stale frames before considering a worker.
7. Validate landmark array length, finite coordinates, and visibility. Separate no-person, low-confidence, out-of-frame, and runtime-error states.
8. Never generate a score while the model, camera, or required landmark quality is insufficient.
9. Make teardown idempotent. Stop every track and cancel callbacks on stop, partial startup failure, route exit, and unmount. Close model resources only when ownership is clear.
10. Test with deterministic estimator and MediaStream fakes. Keep a separate manual matrix for real camera, permission, lighting, framing, and device performance.

## Review checklist

- Frames and landmarks remain in memory.
- Errors contain no media or landmark payloads.
- Camera UI works without color alone.
- Analysis-free navigation remains available.
- Quality thresholds are named, justified, and boundary-tested.
