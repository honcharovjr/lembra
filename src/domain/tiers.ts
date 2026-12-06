// Presentation data for tiers. Thresholds come from scoring.ts; nothing here decides a tier.
import { SCORE_MAX, TIER_THRESHOLDS } from './scoring.ts'
import type { Tier } from './types.ts'

export interface TierInfo {
  tier: Tier
  min: number
  max: number
  /** Card tint, SPEC §3. */
  color: string
  /** File name stem in public/fruit/. */
  slug: string
  /** Human range, e.g. "50–64" or "under 50". */
  range: string
}

const COLORS: Record<Tier, string> = {
  Banana: '#e9d77a',
  Orange: '#ff7a1a',
  Mango: '#ffb000',
  Strawberry: '#ff3b5c',
  Watermelon: '#2fae5a',
  'Dragon fruit': '#e83e8c',
}

/** Lowest tier first. */
export const TIERS: readonly TierInfo[] = TIER_THRESHOLDS.map(([min, tier], i) => {
  const max = i === 0 ? SCORE_MAX : TIER_THRESHOLDS[i - 1]![0] - 1
  return {
    tier,
    min,
    max,
    color: COLORS[tier],
    slug: tier.toLowerCase().replace(/\s+/g, '-'),
    range: min === 0 ? `under ${max + 1}` : `${min}–${max}`,
  }
}).reverse()

export const TIER_INFO: Record<Tier, TierInfo> = Object.fromEntries(TIERS.map((t) => [t.tier, t])) as Record<
  Tier,
  TierInfo
>

export const UNRATED_COLOR = '#77767a'
