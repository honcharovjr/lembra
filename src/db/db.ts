// Local-first storage (IndexedDB via Dexie). Phase 1 only persists UI state;
// the item, rating and play tables are declared now and filled from phase 2.
import Dexie, { type EntityTable } from 'dexie'
import type { Item, PlayEvent, Rating, Track } from '../domain/types.ts'

export interface KV {
  key: string
  value: unknown
}

export const db = new Dexie('lembra') as Dexie & {
  items: EntityTable<Item, 'id'>
  tracks: EntityTable<Track, 'id'>
  plays: EntityTable<PlayEvent, 'id'>
  ratings: EntityTable<Rating, 'id'>
  kv: EntityTable<KV, 'key'>
}

db.version(1).stores({
  items: 'id, media, creator, *tags',
  tracks: 'id, itemId',
  plays: 'id, start, trackId, itemId, counted',
  ratings: 'id, itemId, createdAt, tier',
  kv: 'key',
})

export async function kvGet<T>(key: string): Promise<T | undefined> {
  try {
    return (await db.kv.get(key))?.value as T | undefined
  } catch {
    return undefined // private mode or blocked storage: run without persistence
  }
}

export async function kvSet(key: string, value: unknown): Promise<void> {
  try {
    await db.kv.put({ key, value })
  } catch {
    /* ignore: persistence is best-effort for UI state */
  }
}
