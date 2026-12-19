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
  return previous[b.length] / Math.max(a.length, b.length)
}

function alignSequences<T>(a: T[], b: T[], cost: (left: T, right: T) => number): [number, number][] {
  const rows = a.length
  const cols = b.length
  if (!rows || !cols) return []
  const dp: Float64Array[] = Array.from({ length: rows + 1 }, () => new Float64Array(cols + 1).fill(Number.POSITIVE_INFINITY))
  dp[0][0] = 0
  for (let i = 1; i <= rows; i += 1) {
    for (let j = 1; j <= cols; j += 1) {
      dp[i][j] = cost(a[i - 1], b[j - 1]) + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    }
  }
  const path: [number, number][] = []
  let i = rows
  let j = cols
  while (i > 0 && j > 0) {
    path.push([i - 1, j - 1])
    const diag = dp[i - 1][j - 1]
    const up = dp[i - 1][j]
    const left = dp[i][j - 1]
    if (diag <= up && diag <= left) { i -= 1; j -= 1 }
    else if (up <= left) { i -= 1 }
    else { j -= 1 }
  }
  return path.reverse()
}

function resampleToInterval(frames: PoseFrame[], stepMs: number): PoseFrame[] {
  if (frames.length <= 2 || stepMs <= 0) return frames
  const start = frames[0].timestamp
  const end = frames[frames.length - 1].timestamp
  const span = end - start
  if (span <= 0) return frames
  const sampleCount = Math.max(3, Math.round(span / stepMs) + 1)
  if (sampleCount >= frames.length) return frames
  const sampled: PoseFrame[] = []
  let cursor = 0
  for (let k = 0; k < sampleCount; k += 1) {
    const target = start + (k * span) / (sampleCount - 1)
    while (cursor < frames.length - 1 && Math.abs(frames[cursor + 1].timestamp - target) <= Math.abs(frames[cursor].timestamp - target)) {
      cursor += 1
    }
    sampled.push(frames[cursor])
  }
  return sampled
}

const armJoints: [number, number, number][] = [[11, 13, 15], [12, 14, 16]]
const legJoints: [number, number, number][] = [[23, 25, 27], [24, 26, 28]]
const torsoJoints: [number, number, number][] = [[13, 11, 23], [14, 12, 24]]
const allJoints: [number, number, number][] = [...armJoints, ...legJoints, ...torsoJoints]
const spatialIndices = [11, 12, 15, 16, 23, 24, 27, 28]
const armIndices = [11, 12, 13, 14, 15, 16]
const legIndices = [23, 24, 25, 26, 27, 28]
const torsoIndices = [11, 12, 23, 24]

function angularCostFor(left: Point3D[], right: Point3D[], joints: [number, number, number][]): number {
  return joints.reduce((sum, [x, y, z]) => sum + Math.abs(jointAngle(left[x], left[y], left[z]) - jointAngle(right[x], right[y], right[z])) / 180, 0) / joints.length
}

function spatialCostFor(left: Point3D[], right: Point3D[], indices: number[]): number {
  return indices.reduce((sum, index) => sum + Math.min(distance(left[index], right[index]), 2) / 2, 0) / indices.length
}

function frameMetrics(a: PoseFrame, b: PoseFrame) {
  const left = normalizePose(a.landmarks)
  const right = normalizePose(b.landmarks)
  if (left.length < 29 || right.length < 29) {
    return { total: 1, angular: 1, spatial: 1, arms: 1, legs: 1, torso: 1 }
  }
  const angular = angularCostFor(left, right, allJoints)
  const spatial = spatialCostFor(left, right, spatialIndices)
  const arms = angularCostFor(left, right, armJoints) * 0.65 + spatialCostFor(left, right, armIndices) * 0.35
  const legs = angularCostFor(left, right, legJoints) * 0.65 + spatialCostFor(left, right, legIndices) * 0.35
  const torso = angularCostFor(left, right, torsoJoints) * 0.65 + spatialCostFor(left, right, torsoIndices) * 0.35
  return { total: angular * 0.65 + spatial * 0.35, angular, spatial, arms, legs, torso }
}

export function compareSequences(reference: PoseFrame[], user: PoseFrame[]): ComparisonResult {
  const visible = user.flatMap((frame) => frame.landmarks).filter((point) => (point.visibility ?? 1) >= 0.5).length
  const total = user.reduce((sum, frame) => sum + frame.landmarks.length, 0)
  const reliable = reference.length >= 3 && user.length >= 3 && total > 0 && visible / total >= 0.7
  if (!reliable) return { score: 0, angularScore: 0, spatialScore: 0, timingScore: 0, regions: { arms: 0, legs: 0, torso: 0 }, reliable: false, advice: ['Asegúrate de que tu cuerpo completo esté visible y vuelve a intentarlo.'] }

  const refDuration = reference[reference.length - 1].timestamp - reference[0].timestamp
  const userDuration = user[user.length - 1].timestamp - user[0].timestamp
  const refStepMs = refDuration > 0 ? refDuration / (reference.length - 1) : 0
  const alignedUser = refStepMs > 0 ? resampleToInterval(user, refStepMs) : user

  const path = alignSequences(reference, alignedUser, (a, b) => frameMetrics(a, b).total)
  const totals = path.reduce(
    (acc, [i, j]) => {
      const m = frameMetrics(reference[i], alignedUser[j])
      acc.total += m.total
      acc.angular += m.angular
      acc.spatial += m.spatial
      acc.arms += m.arms
      acc.legs += m.legs
      acc.torso += m.torso
      return acc
    },
    { total: 0, angular: 0, spatial: 0, arms: 0, legs: 0, torso: 0 },
  )
  const count = path.length || 1
  const toScore = (avgCost: number) => Math.round(clamp(100 * (1 - avgCost)))

  const score = toScore(totals.total / count)
  const angularScore = toScore(totals.angular / count)
  const spatialScore = toScore(totals.spatial / count)
  const timingScore = refDuration > 0 && userDuration > 0
    ? Math.round(clamp(100 - (Math.abs(refDuration - userDuration) / refDuration) * 100))
    : Math.round(clamp(100 - (Math.abs(reference.length - alignedUser.length) / reference.length) * 100))

  return {
    score,
    angularScore,
    spatialScore,
    timingScore,
    regions: {
      arms: toScore(totals.arms / count),
      legs: toScore(totals.legs / count),
      torso: toScore(totals.torso / count),
    },
    reliable: true,
    advice: score >= 85 ? ['¡Eso está sabroso! Conserva esa precisión.'] : ['Repite más lento y cuida los ángulos de brazos y piernas.'],
  }
}
