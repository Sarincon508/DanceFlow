import { describe, expect, it } from 'vitest'
import { compareSequences, dynamicTimeWarping, jointAngle, normalizePose } from './motion'
import type { Point3D, PoseFrame } from '../../types'

const point = (x: number, y: number, z = 0): Point3D => ({ x, y, z, visibility: 1 })
const pose = (offset = 0): Point3D[] => Array.from({ length: 33 }, (_, index) => point(index % 5 + offset, Math.floor(index / 5)))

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
})
