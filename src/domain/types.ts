// Data model, from docs/SPEC.md §5.

export type Media = 'music' | 'film' | 'book'

export type ItemKind = 'album' | 'single' | 'ep' | 'film' | 'show' | 'book'

export const TIER_NAMES = ['Banana', 'Orange', 'Mango', 'Strawberry', 'Watermelon', 'Dragon fruit'] as const
export type Tier = (typeof TIER_NAMES)[number]

/** The five answers: q1–q4 are summed, q5 is the multiplier. Each 1–10. */
export type Answers = readonly [number, number, number, number, number]

export interface Item {
  id: string
  media: Media
  kind: ItemKind
  title: string
  creator: string
  year?: number
  artUrl?: string
  /** Accent colour extracted from the artwork, as a CSS colour. */
  accent?: string
  tags: string[]
  externalIds: Record<string, string>
  /** Ids of adaptations (a book ↔ its film). */
  links?: string[]
}

export interface Track {
  id: string
  itemId: string
  title: string
  durationMs?: number
  position?: number
}

export interface PlayEvent {
  id: string
  trackId?: string
  itemId?: string
  start: string
  end?: string
  playedMs: number
  durationMs?: number
  endReason?: string
  counted: boolean
  source: 'apple-export'
}

export interface Rating {
  id: string
  itemId: string
  q: Answers
  score: number
  tier: Tier
  note?: string
  tags: string[]
  createdAt: string
}

export interface Settings {
  minPlayMs: number
  minPlayRatio: number
  theme: 'dark' | 'light'
}

/** A station shown in a tab. `null` media = the station wheel ("new tab"). */
export interface TabState {
  id: string
  media: Media | null
  view: string
  per?: string
  scrollY?: number
}
