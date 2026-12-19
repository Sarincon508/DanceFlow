import { FilesetResolver, PoseLandmarker, type NormalizedLandmark } from '@mediapipe/tasks-vision'

let detectorPromise: Promise<PoseLandmarker> | null = null

export function getPoseDetector(): Promise<PoseLandmarker> {
  detectorPromise ??= (async () => {
    const vision = await FilesetResolver.forVisionTasks('/wasm')
    return PoseLandmarker.createFromOptions(vision, {
      baseOptions: { modelAssetPath: '/models/pose_landmarker_lite.task', delegate: 'GPU' },
      runningMode: 'VIDEO',
      numPoses: 1,
      minPoseDetectionConfidence: 0.55,
      minTrackingConfidence: 0.55,
      minPosePresenceConfidence: 0.55,
    })
  })()
  return detectorPromise
}

const connections: [number, number][] = [[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28]]

export function drawPose(canvas: HTMLCanvasElement, landmarks: NormalizedLandmark[]): void {
  const context = canvas.getContext('2d')
  if (!context) return
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.lineWidth = 4
  context.strokeStyle = '#a78bfa'
  context.fillStyle = '#f5f3ff'
  for (const [start, end] of connections) {
    const a = landmarks[start]
    const b = landmarks[end]
    if ((a.visibility ?? 1) < 0.5 || (b.visibility ?? 1) < 0.5) continue
    context.beginPath()
    context.moveTo(a.x * canvas.width, a.y * canvas.height)
    context.lineTo(b.x * canvas.width, b.y * canvas.height)
    context.stroke()
  }
  landmarks.forEach((point, index) => {
    if (index > 32 || (point.visibility ?? 1) < 0.5) return
    context.beginPath()
    context.arc(point.x * canvas.width, point.y * canvas.height, 4, 0, Math.PI * 2)
    context.fill()
  })
}
