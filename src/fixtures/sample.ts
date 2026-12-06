// Sample data from prototype/index.html, so the shell is clickable before the import exists.
// Only raw inputs live here (answers, play counts). Scores and tiers are computed in src/domain.
import { computeScore, tierFor } from '../domain/scoring.ts'
import type { Answers, Item, Media, Rating } from '../domain/types.ts'

export interface SampleItem extends Item {
  /** Plays / watches / reads in the sample period. */
  plays: number
  /** Past scores by year, for the rating-history line (prototype only stored scores). */
  history?: readonly (readonly [year: number, score: number])[]
}

type Row = [
  id: string, creator: string, title: string, year: number, accent: string,
  answers: Answers | null, tags: string[], plays: number, ratedAt?: string, note?: string,
  history?: [number, number][],
]

const MUSIC: Row[] = [
  ['gkmc', 'Kendrick Lamar', 'good kid, m.A.A.d city', 2012, '#e0a25a', [9, 9, 9, 9, 10], ['late night', 'storytelling', 'classic'], 61, '2024-05-11', 'A whole film in one album. Money Trees still hits every time.', [[2023, 84], [2024, 88], [2025, 90]]],
  ['tpab', 'Kendrick Lamar', 'To Pimp a Butterfly', 2015, '#b9d36c', [10, 9, 9, 10, 9], ['jazz', 'storytelling', 'classic'], 44, '2024-06-02', 'Dense and demanding. Each listen opens another door.', [[2023, 80], [2025, 91]]],
  ['fhd', 'J. Cole', '2014 Forest Hills Drive', 2014, '#ecc46a', [9, 9, 8, 8, 9], ['nostalgia', 'late night'], 52, '2025-01-19', 'Feels like coming home.', [[2024, 79], [2025, 84]]],
  ['tc', 'Drake', 'Take Care', 2011, '#d8ad7e', [7, 9, 9, 8, 9], ['late night', 'nostalgia'], 73, '2025-03-08', 'The definitive 2am album.', [[2025, 79]]],
  ['nwts', 'Drake', 'Nothing Was the Same', 2013, '#8fc3ef', null, ['gym', 'late night'], 39],
  ['mbdtf', 'Kanye West', 'My Beautiful Dark Twisted Fantasy', 2010, '#f0703f', [9, 10, 10, 10, 10], ['classic', 'maximal'], 48, '2024-02-14', 'Maximal in the best way. Every song is an event.', [[2023, 93], [2024, 97]]],
  ['c3', 'Lil Wayne', 'Tha Carter III', 2008, '#d4c39a', [8, 7, 8, 10, 8], ['gym', 'nostalgia'], 27, '2025-06-21', 'Pure charisma.', [[2025, 76]]],
  ['rp', 'Wiz Khalifa', 'Rolling Papers', 2011, '#f2d14b', null, ['summer', 'chill'], 22],
  ['pt', 'T.I.', 'Paper Trail', 2008, '#b3a2f0', [7, 8, 7, 8, 7], ['gym', 'nostalgia'], 18, '2025-08-30', 'Solid, a few skips in the middle.', [[2025, 64]]],
  ['ttmd', 'mgk', 'Tickets to My Downfall', 2020, '#f07fb0', [6, 7, 8, 8, 7], ['summer', 'gym'], 31, '2025-07-04', 'Loud summer record.', [[2025, 61]]],
  ['husky', 'Хаски', 'Любимые песни (воображаемых) людей', 2017, '#cfc6a0', [10, 8, 8, 10, 9], ['storytelling', 'late night'], 36, '2025-10-12', 'Poetry first. Unlike anyone else.', [[2025, 86]]],
  ['phos', 'PHARAOH', 'Phosphor', 2017, '#4fe0d2', null, ['late night', 'chill'], 41],
  ['damn', 'Kendrick Lamar', 'DAMN.', 2017, '#ef4b4b', null, ['gym'], 19],
  ['s80', 'Kendrick Lamar', 'Section.80', 2011, '#a7a9e0', null, [], 0],
  ['mrmorale', 'Kendrick Lamar', 'Mr. Morale & the Big Steppers', 2022, '#d6b9a0', null, [], 0],
  ['gnx', 'Kendrick Lamar', 'GNX', 2024, '#f06a4a', null, [], 0],
]

const FILM: Row[] = [
  ['sherlock', 'BBC', 'Sherlock', 2010, '#c8a878', [10, 10, 9, 9, 9], ['mystery', 'rewatch'], 3, '2025-02-02', "Smartest TV I've seen. Season 2 is perfect."],
  ['heist', 'Netflix', 'Money Heist', 2017, '#e04848', [8, 8, 8, 9, 9], ['thriller', 'binge'], 2, '2025-04-14', 'Pure adrenaline, Bella Ciao forever.'],
  ['stranger', 'Netflix', 'Stranger Things', 2016, '#e0404a', null, ['80s', 'binge'], 4],
  ['aot', 'MAPPA / WIT', 'Attack on Titan', 2013, '#c49a64', [10, 9, 10, 10, 10], ['anime', 'epic'], 2, '2024-11-20', 'Rewrites itself every season. A masterpiece.'],
  ['htgawm', 'ABC', 'How to Get Away with Murder', 2014, '#b84040', [9, 10, 7, 7, 8], ['mystery', 'binge'], 1, '2025-09-09', 'Viola Davis carries every scene.'],
  ['atla', 'Nickelodeon', 'Avatar: The Last Airbender', 2005, '#5fb2e6', null, ['animation', 'comfort'], 3],
  ['hgfilm', 'Lionsgate', 'The Hunger Games', 2012, '#ee8a2c', [8, 8, 7, 8, 8], ['dystopia'], 2, '2025-05-30', 'Tense and still holds up.'],
  ['dh2', 'Warner Bros.', 'Harry Potter and the Deathly Hallows: Part 2', 2011, '#a8b4c4', null, ['fantasy', 'comfort'], 5],
]

const BOOKS: Row[] = [
  ['hp3', 'J. K. Rowling', 'Harry Potter and the Prisoner of Azkaban', 1999, '#8f74e6', [9, 9, 10, 8, 10], ['fantasy', 'comfort'], 4, '2024-12-24', 'The best one. Time-turner chapter is perfect.'],
  ['hgbook', 'Suzanne Collins', 'The Hunger Games', 2008, '#e8862c', [8, 10, 8, 8, 9], ['dystopia'], 2, '2025-03-30', 'Read it in a single night.'],
  ['narnia', 'C. S. Lewis', 'The Lion, the Witch and the Wardrobe', 1950, '#6fc49a', null, ['fantasy', 'comfort'], 1],
  ['sao', 'Reki Kawahara', 'Sword Art Online: Aincrad', 2009, '#5f8ff0', [6, 9, 7, 8, 9], ['light novel', 'game world'], 1, '2025-07-18', 'The floor bosses are pure fun.'],
  ['naruto', 'Masashi Kishimoto', 'Naruto, Vol. 1', 1999, '#f0902c', null, ['manga'], 1],
  ['aotm', 'Hajime Isayama', 'Attack on Titan, Vol. 1', 2009, '#cc5a44', [7, 9, 8, 9, 9], ['manga', 'epic'], 1, '2025-01-05', 'Brutal first chapter.'],
]

const KIND: Record<Media, Item['kind']> = { music: 'album', film: 'film', book: 'book' }
const SHOWS = new Set(['sherlock', 'heist', 'stranger', 'aot', 'htgawm', 'atla'])

function build(media: Media, rows: Row[]) {
  const items: SampleItem[] = []
  const ratings: Rating[] = []
  for (const [id, creator, title, year, accent, answers, tags, plays, ratedAt, note, history] of rows) {
    items.push({
      id, media, kind: SHOWS.has(id) ? 'show' : KIND[media],
      title, creator, year, accent, tags, plays, history,
      artUrl: `/art/${id}.webp`, externalIds: {},
    })
    if (answers) {
      const score = computeScore(answers)
      ratings.push({ id: `r-${id}`, itemId: id, q: answers, score, tier: tierFor(score), note, tags, createdAt: ratedAt ?? '2025-01-01' })
    }
  }
  return { items, ratings }
}

const built = { music: build('music', MUSIC), film: build('film', FILM), book: build('book', BOOKS) }

export const SAMPLE_ITEMS: Record<Media, SampleItem[]> = {
  music: built.music.items,
  film: built.film.items,
  book: built.book.items,
}

export const SAMPLE_RATINGS: Rating[] = [...built.music.ratings, ...built.film.ratings, ...built.book.ratings]

/** Latest rating per item id. */
export const latestRating = (itemId: string): Rating | undefined =>
  SAMPLE_RATINGS.filter((r) => r.itemId === itemId).sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0]

export const findSample = (id: string): SampleItem | undefined =>
  [...SAMPLE_ITEMS.music, ...SAMPLE_ITEMS.film, ...SAMPLE_ITEMS.book].find((i) => i.id === id)
