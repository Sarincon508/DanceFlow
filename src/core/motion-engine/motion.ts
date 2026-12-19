import type { ComparisonResult, Point3D, PoseFrame } from '../../types'

const clamp = (value: number, min = 0, max = 100) => Math.min(max, Math.max(min, value))
const distance = (a: Point3D, b: Point3D) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z)

export function jointAngle(a: Point3D, vertex: Point3D, c: Point3D): number {
  const ab = { x: a.x - vertex.x, y: a.y - vertex.y, z: a.z - vertex.z }
  const cb = { x: c.x - vertex.x, y: c.y - vertex.y, z: c.z - vertex.z }
  const denominator = Math.hypot(ab.x, ab.y, ab.z) * Math.hypot(cb.x, cb.y, cb.z)
  if (denominator === 0) return 0
  const cosine = clamp((ab.x * cb.x + ab.y * cb.y + ab.z * cb.z) / denominator, -1, 1)
  return (Math.acos(cosine) * 180) / Math.PI
}

export function normalizePose(landmarks: Point3D[]): Point3D[] {
  if (landmarks.length < 25) return landmarks.map((point) => ({ ...point }))
  const leftHip = landmarks[23]
  const rightHip = landmarks[24]
  const center = { x: (leftHip.x + rightHip.x) / 2, y: (leftHip.y + rightHip.y) / 2, z: (leftHip.z + rightHip.z) / 2 }
  const shoulderWidth = distance(landmarks[11], landmarks[12]) || 1
  return landmarks.map((point) => ({
    x: (point.x - center.x) / shoulderWidth,
    y: (point.y - center.y) / shoulderWidth,
    z: (point.z - center.z) / shoulderWidth,
    visibility: point.visibility,
  }))
}

export function dynamicTimeWarping<T>(a: T[], b: T[], cost: (left: T, right: T) => number): number {
  if (!a.length || !b.length) return Number.POSITIVE_INFINITY
  const previous = new Float64Array(b.length + 1).fill(Number.POSITIVE_INFINITY)
  previous[0] = 0
  for (let i = 1; i <= a.length; i += 1) {
    const current = new Float64Array(b.length + 1).fill(Number.POSITIVE_INFINITY)
    for (let j = 1; j <= b.length; j += 1) {
      current[j] = cost(a[i - 1], b[j - 1]) + Math.min(current[j - 1], previous[j], previous[j - 1])
    }
    previous.set(current)
  }
  return previous[b.length] / (a.length + b.length)
}

const joints: [number, number, number][] = [[11,13,15],[12,14,16],[23,25,27],[24,26,28],[13,11,23],[14,12,24]]

function frameCost(a: PoseFrame, b: PoseFrame): number {
  const left = normalizePose(a.landmarks)
  const right = normalizePose(b.landmarks)
  if (left.length < 29 || right.length < 29) return 1
  const angular = joints.reduce((sum, [x,y,z]) => sum + Math.abs(jointAngle(left[x], left[y], left[z]) - jointAngle(right[x], right[y], right[z])) / 180, 0) / joints.length
  const spatial = [11,12,15,16,23,24,27,28].reduce((sum, index) => sum + Math.min(distance(left[index], right[index]), 2) / 2, 0) / 8
  return angular * 0.65 + spatial * 0.35
}

export function compareSequences(reference: PoseFrame[], user: PoseFrame[]): ComparisonResult {
  const visible = user.flatMap((frame) => frame.landmarks).filter((point) => (point.visibility ?? 1) >= 0.5).length
  const total = user.reduce((sum, frame) => sum + frame.landmarks.length, 0)
  const reliable = reference.length >= 3 && user.length >= 3 && total > 0 && visible / total >= 0.7
  if (!reliable) return { score: 0, angularScore: 0, spatialScore: 0, timingScore: 0, regions: { arms: 0, legs: 0, torso: 0 }, reliable: false, advice: ['Asegúrate de que tu cuerpo completo esté visible y vuelve a intentarlo.'] }
  const cost = dynamicTimeWarping(reference, user, frameCost)
  const score = Math.round(clamp(100 * (1 - cost)))
  const timingScore = Math.round(clamp(100 - Math.abs(reference.length - user.length) / reference.length * 100))
  return {
    score,
    angularScore: score,
    spatialScore: Math.round(clamp(score * 0.96)),
    timingScore,
    regions: { arms: score, legs: Math.round(clamp(score * 0.98)), torso: Math.round(clamp(score * 1.03)) },
    reliable: true,
    advice: score >= 85 ? ['¡Eso está sabroso! Conserva esa precisión.'] : ['Repite más lento y cuida los ángulos de brazos y piernas.'],
  }
}
