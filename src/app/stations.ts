import type { Media } from '../domain/types.ts'
import { SAMPLE_ITEMS, latestRating } from '../fixtures/sample.ts'

export interface Station {
  key: Media | 'games' | 'pods'
  name: string
  /** Item whose case represents the station on the wheel. */
  featuredId: string | null
  /** Tab icon tint. */
  tint: string
  /** Views in the station's segmented nav. */
  nav: readonly string[]
  unit: string
}

export const STATIONS: readonly Station[] = [
  { key: 'music', name: 'Music', featuredId: 'gkmc', tint: '#e0a25a', nav: ['Home', 'Rate', 'Library', 'Diary', 'Stats'], unit: 'releases' },
  { key: 'film', name: 'Film and TV', featuredId: 'sherlock', tint: '#d23b3b', nav: ['Home', 'Rate', 'Library'], unit: 'titles' },
  { key: 'book', name: 'Books', featuredId: 'hp3', tint: '#7b5ce0', nav: ['Home', 'Rate', 'Library'], unit: 'books' },
  { key: 'games', name: 'Games', featuredId: null, tint: '#888', nav: [], unit: '' },
  { key: 'pods', name: 'Podcasts', featuredId: null, tint: '#888', nav: [], unit: '' },
]

export const stationFor = (media: Media): Station => STATIONS.find((s) => s.key === media)!

export const isMedia = (k: Station['key']): k is Media => k === 'music' || k === 'film' || k === 'book'

/** Wheel caption, computed from the data in hand (fixtures for now). */
export function stationCaption(s: Station): string {
  if (!isMedia(s.key)) return 'Coming later'
  const items = SAMPLE_ITEMS[s.key]
  const waiting = items.filter((i) => i.plays > 0 && !latestRating(i.id)).length
  return `${items.length} ${s.unit} · ${waiting} to rate`
}
