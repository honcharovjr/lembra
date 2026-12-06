import { describe, expect, it } from 'vitest'
import { parseHash, toHash } from './hash.ts'

describe('hash routing', () => {
  it('round-trips station views', () => {
    expect(parseHash(toHash('music', 'Rate'))).toEqual({ media: 'music', view: 'Rate' })
    expect(parseHash(toHash('book', 'item:hp3'))).toEqual({ media: 'book', view: 'item:hp3' })
    expect(parseHash(toHash('music', 'artist:Хаски'))).toEqual({ media: 'music', view: 'artist:Хаски' })
  })
  it('treats an empty hash as the wheel', () => {
    expect(parseHash('')).toEqual({ media: null, view: 'Home' })
    expect(parseHash('#/')).toEqual({ media: null, view: 'Home' })
  })
  it('defaults the view to Home and ignores unknown stations', () => {
    expect(parseHash('#/film')).toEqual({ media: 'film', view: 'Home' })
    expect(parseHash('#/games/Home')).toBeNull()
  })
})
