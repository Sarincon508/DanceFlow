export type DanceStyle = 'Hip-hop' | 'K-pop' | 'Pop' | 'Reggaetón' | 'Salsa' | 'Bachata' | 'Contemporáneo' | 'Freestyle' | 'Otros'

export interface DanceRoutine {
  id?: number
  name: string
  style: DanceStyle
  difficulty: 'Inicial' | 'Intermedio' | 'Avanzado'
  duration: number
  video: Blob
  createdAt: Date
  analyzed: boolean
}

export interface PracticeSession {
  id?: number
  routineId: number
  routineName: string
  startedAt: Date
  duration: number
  score: number
  angularScore: number
  spatialScore: number
  timingScore: number
}

export interface Point3D { x: number; y: number; z: number; visibility?: number }
export interface PoseFrame { timestamp: number; landmarks: Point3D[] }
export interface RegionScores { arms: number; legs: number; torso: number }
export interface ComparisonResult {
  score: number
  angularScore: number
  spatialScore: number
  timingScore: number
  regions: RegionScores
  reliable: boolean
  advice: string[]
}
