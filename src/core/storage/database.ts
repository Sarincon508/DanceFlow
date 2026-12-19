import Dexie, { type EntityTable } from 'dexie'
import type { DanceRoutine, PracticeSession } from '../../types'

export class DanceDatabase extends Dexie {
  routines!: EntityTable<DanceRoutine, 'id'>
  sessions!: EntityTable<PracticeSession, 'id'>

  constructor() {
    super('BailandoConLaTia')
    this.version(1).stores({
      routines: '++id, name, style, difficulty, createdAt, analyzed',
      sessions: '++id, routineId, startedAt, score',
    })
  }
}

export const db = new DanceDatabase()

export async function clearLocalData(): Promise<void> {
  await db.transaction('rw', db.routines, db.sessions, async () => {
    await Promise.all([db.routines.clear(), db.sessions.clear()])
  })
}
