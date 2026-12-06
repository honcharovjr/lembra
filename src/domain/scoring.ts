// The single source of truth for the rating formula and tier thresholds (SPEC §2–3).
// The UI must never re-implement any of this.
import type { Answers, Tier } from './types.ts'

export const Q_MIN = 1
export const Q_MAX = 10

export const SCORE_MIN = 6
export const SCORE_MAX = 100

/** Lowest score of each tier, highest tier first. */
export const TIER_THRESHOLDS: readonly (readonly [min: number, tier: Tier])[] = [
  [93, 'Dragon fruit'],
  [85, 'Watermelon'],
  [75, 'Strawberry'],
  [65, 'Mango'],
  [50, 'Orange'],
  [0, 'Banana'],
]

function assertAnswer(v: number, label: string): void {
  if (!Number.isInteger(v) || v < Q_MIN || v > Q_MAX) {
    throw new RangeError(`${label} must be an integer from ${Q_MIN} to ${Q_MAX}, got ${v}`)
  }
}

/** q5 → multiplier: 1 → ×1.6, 5 → ×2.0 (neutral), 10 → ×2.5. */
export function multiplier(q5: number): number {
  assertAnswer(q5, 'q5')
  // Integer arithmetic avoids 1.5 + 0.1 * q5 float drift (e.g. 2.3000000000000003).
  return (15 + q5) / 10
}

/** score = round((q1 + q2 + q3 + q4) × (1.5 + 0.1 × q5)), range 6–100. */
export function computeScore(q: Answers): number {
  q.forEach((v, i) => assertAnswer(v, `q${i + 1}`))
  const [q1, q2, q3, q4, q5] = q
  const base = q1 + q2 + q3 + q4
  // base × (15 + q5) is an exact integer; divide by 10 once, then round half up.
  return Math.round((base * (15 + q5)) / 10)
}

export function tierFor(score: number): Tier {
  if (!Number.isFinite(score) || score < SCORE_MIN || score > SCORE_MAX) {
    throw new RangeError(`score must be from ${SCORE_MIN} to ${SCORE_MAX}, got ${score}`)
  }
  for (const [min, tier] of TIER_THRESHOLDS) if (score >= min) return tier
  return 'Banana'
}

/** Which of the four anchor texts applies to a slider value: 1–3, 4–6, 7–8, 9–10. */
export function anchorIndex(v: number): 0 | 1 | 2 | 3 {
  assertAnswer(v, 'value')
  return v <= 3 ? 0 : v <= 6 ? 1 : v <= 8 ? 2 : 3
}
