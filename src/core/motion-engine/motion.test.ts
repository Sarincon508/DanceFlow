import { describe, expect, it } from 'vitest'
import { compareSequences, dynamicTimeWarping, jointAngle, normalizePose } from './motion'
import type { Point3D, PoseFrame } from '../../types'

const point = (x: number, y: number, z = 0): Point3D => ({ x, y, z, visibility: 1 })
const pose = (offset = 0): Point3D[] => Array.from({ length: 33 }, (_, index) => point(index % 5 + offset, Math.floor(index / 5)))

function makeHumanPose(armsUp: boolean): Point3D[] {
  const pts = Array.from({ length: 33 }, () => point(0.5, 0.5))
  // Shoulders (11 left, 12 right)
  pts[11] = point(0.4, 0.3)
  pts[12] = point(0.6, 0.3)
  // Elbows & wrists (13/15 left, 14/16 right)
  if (armsUp) {
    pts[13] = point(0.35, 0.15); pts[15] = point(0.3, 0.02)
    pts[14] = point(0.65, 0.15); pts[16] = point(0.7, 0.02)
  } else {
    pts[13] = point(0.35, 0.45); pts[15] = point(0.35, 0.6)
    pts[14] = point(0.65, 0.45); pts[16] = point(0.65, 0.6)
  }
  // Hips (23, 24), knees (25, 26), ankles (27, 28)
  pts[23] = point(0.43, 0.6); pts[24] = point(0.57, 0.6)
  pts[25] = point(0.43, 0.78); pts[26] = point(0.57, 0.78)
  pts[27] = point(0.43, 0.95); pts[28] = point(0.57, 0.95)
  return pts
}

describe('motion engine', () => {
  it('calculates a right angle', () => expect(jointAngle(point(1, 0), point(0, 0), point(0, 1))).toBeCloseTo(90))
  it('normalizes the hip center', () => {
    const normalized = normalizePose(pose())
    expect((normalized[23].x + normalized[24].x) / 2).toBeCloseTo(0)
  })
  it('returns zero DTW cost for equal sequences', () => expect(dynamicTimeWarping([1, 2], [1, 2], (a, b) => Math.abs(a - b))).toBe(0))
  it('scores matching measured poses highly', () => {
    const frames: PoseFrame[] = [0, 1, 2].map((timestamp) => ({ timestamp, landmarks: pose() }))
    const result = compareSequences(frames, frames)
    expect(result.reliable).toBe(true)
    expect(result.score).toBeGreaterThan(95)
  })
  it('refuses unreliable captures', () => expect(compareSequences([], [])).toMatchObject({ reliable: false, score: 0 }))
  it('computes accurate timingScore across different capture frame rates', () => {
    const reference: PoseFrame[] = [0, 400, 800, 1200, 1600, 2000].map((t, i) => ({
      timestamp: t,
      landmarks: makeHumanPose(i % 2 === 0),
    }))
    // Simulate 30fps webcam (~61 frames over 2000ms) performing the same sequence
    const user: PoseFrame[] = Array.from({ length: 61 }, (_, k) => {
      const t = k * (2000 / 60)
      const refIdx = Math.round(t / 400)
      return { timestamp: 10000 + t, landmarks: makeHumanPose(refIdx % 2 === 0) }
    })
    const result = compareSequences(reference, user)
    expect(result.reliable).toBe(true)
    expect(result.timingScore).toBeGreaterThanOrEqual(95)
    expect(result.score).toBeGreaterThanOrEqual(90)
  })
  it('penalizes staying static in one pose compared to matching movement', () => {
    const reference: PoseFrame[] = [0, 400, 800, 1200, 1600, 2000].map((t, i) => ({
      timestamp: t,
      landmarks: makeHumanPose(i % 2 === 0),
    }))
    const matchingUser: PoseFrame[] = Array.from({ length: 61 }, (_, k) => {
      const t = k * (2000 / 60)
      return { timestamp: t, landmarks: makeHumanPose(Math.round(t / 400) % 2 === 0) }
    })
    const staticUser: PoseFrame[] = Array.from({ length: 61 }, (_, k) => ({
      timestamp: k * (2000 / 60),
      landmarks: makeHumanPose(false),
    }))
    const matchRes = compareSequences(reference, matchingUser)
    const staticRes = compareSequences(reference, staticUser)
    expect(matchRes.score).toBeGreaterThan(staticRes.score + 10)
  })
  it('calculates independent region, angular, and spatial scores', () => {
    const armsUp: PoseFrame[] = [0, 400, 800].map((timestamp) => ({ timestamp, landmarks: makeHumanPose(true) }))
    const armsDown: PoseFrame[] = [0, 400, 800].map((timestamp) => ({ timestamp, landmarks: makeHumanPose(false) }))
    const result = compareSequences(armsUp, armsDown)
    expect(result.reliable).toBe(true)
    expect(result.regions.legs).toBe(100)
    expect(result.regions.arms).toBeLessThan(85)
    expect(result.angularScore).not.toBe(result.spatialScore)
  })
})
