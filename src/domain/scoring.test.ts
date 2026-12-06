import { describe, expect, it } from 'vitest'
import { anchorIndex, computeScore, multiplier, tierFor } from './scoring.ts'
import { TIERS, TIER_INFO } from './tiers.ts'
import type { Answers } from './types.ts'

describe('computeScore (SPEC §2)', () => {
  it('all 1s → 6 (minimum)', () => expect(computeScore([1, 1, 1, 1, 1])).toBe(6))
  it('all 10s → 100 (maximum)', () => expect(computeScore([10, 10, 10, 10, 10])).toBe(100))
  it('spec example: 8+7+8+7, q5 = 8 → 69', () => expect(computeScore([8, 7, 8, 7, 8])).toBe(69))
  it('q5 = 5 is neutral ×2.0, capping at 80', () => expect(computeScore([10, 10, 10, 10, 5])).toBe(80))
  it('rounds half up: 9+9+9+9=36 × 1.6 = 57.6 → 58', () => expect(computeScore([9, 9, 9, 9, 1])).toBe(58))
  it('exact .5 rounds up: 5+5+5+6=21 × 2.5 = 52.5 → 53', () => expect(computeScore([5, 5, 5, 6, 10])).toBe(53))
  it('matches the prototype for every sample rating', () => {
    // [answers, score the prototype shows]
    const cases: [Answers, number][] = [
      [[9, 9, 9, 9, 10], 90],
      [[10, 9, 9, 10, 9], 91],
      [[9, 10, 10, 10, 10], 98],
      [[7, 8, 7, 8, 7], 66],
      [[6, 7, 8, 8, 7], 64],
    ]
    for (const [q, s] of cases) expect(computeScore(q)).toBe(s)
  })
  it('stays within 6–100 for every possible input', () => {
    // Only the sum of q1–q4 matters, so cover every sum 4–40 with every q5.
    const spread = (sum: number): [number, number, number, number] => {
      const q = [1, 1, 1, 1] as [number, number, number, number]
      let left = sum - 4
      for (let i = 0; i < 4; i++) { const add = Math.min(9, left); q[i] = q[i]! + add; left -= add }
      return q
    }
    const scores: number[] = []
    for (let sum = 4; sum <= 40; sum++)
      for (let q5 = 1; q5 <= 10; q5++) scores.push(computeScore([...spread(sum), q5]))
    expect(Math.min(...scores)).toBe(6)
    expect(Math.max(...scores)).toBe(100)
  })
  it('rejects out-of-range and non-integer answers', () => {
    expect(() => computeScore([0, 5, 5, 5, 5])).toThrow(RangeError)
    expect(() => computeScore([5, 5, 5, 5, 11])).toThrow(RangeError)
    expect(() => computeScore([5, 5.5, 5, 5, 5])).toThrow(RangeError)
  })
})

describe('multiplier', () => {
  it('maps q5 1 → 1.6, 5 → 2.0, 10 → 2.5 without float drift', () => {
    expect(multiplier(1)).toBe(1.6)
    expect(multiplier(5)).toBe(2)
    expect(multiplier(8)).toBe(2.3)
    expect(multiplier(10)).toBe(2.5)
  })
})

describe('tierFor (SPEC §3)', () => {
  const boundaries: [number, string][] = [
    [6, 'Banana'], [49, 'Banana'], [50, 'Orange'],
    [64, 'Orange'], [65, 'Mango'],
    [74, 'Mango'], [75, 'Strawberry'],
    [84, 'Strawberry'], [85, 'Watermelon'],
    [92, 'Watermelon'], [93, 'Dragon fruit'],
    [100, 'Dragon fruit'],
  ]
  it.each(boundaries)('%i → %s', (score, tier) => expect(tierFor(score)).toBe(tier))
  it('rejects scores outside 6–100', () => {
    expect(() => tierFor(5)).toThrow(RangeError)
    expect(() => tierFor(101)).toThrow(RangeError)
    expect(() => tierFor(Number.NaN)).toThrow(RangeError)
  })
})

describe('tier display data', () => {
  it('lists six tiers, lowest first, with contiguous ranges', () => {
    expect(TIERS.map((t) => t.tier)).toEqual(['Banana', 'Orange', 'Mango', 'Strawberry', 'Watermelon', 'Dragon fruit'])
    for (let i = 1; i < TIERS.length; i++) expect(TIERS[i]!.min).toBe(TIERS[i - 1]!.max + 1)
  })
  it('labels ranges like the spec', () => {
    expect(TIER_INFO.Banana.range).toBe('under 50')
    expect(TIER_INFO.Orange.range).toBe('50–64')
    expect(TIER_INFO['Dragon fruit'].range).toBe('93–100')
    expect(TIER_INFO['Dragon fruit'].slug).toBe('dragon-fruit')
  })
  it('agrees with tierFor at every score', () => {
    for (let s = 6; s <= 100; s++) {
      const info = TIERS.find((t) => s >= Math.max(t.min, 6) && s <= t.max)!
      expect(info.tier).toBe(tierFor(s))
    }
  })
})

describe('anchorIndex', () => {
  it('buckets 1–3 / 4–6 / 7–8 / 9–10', () => {
    expect([1, 3, 4, 6, 7, 8, 9, 10].map(anchorIndex)).toEqual([0, 0, 1, 1, 2, 2, 3, 3])
  })
})
