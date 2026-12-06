# Lembra — product spec

## 1. What it is
A personal, gamified tracker in three "stations": **Music** (full), **Film and TV** and **Books** (same engine, phase 2–3). You:
- import your listening history (Apple Music data export), with short plays and skips filtered out
- rate releases on a structured 100-point scale and write a short note
- see each rated item's **fruit tier**
- explore stats (top lists, activity, listening clock, heatmap, obsessions)
- tag anything, filter by tags, and turn a tag into an Apple Music playlist

## 2. Rating system
Five questions, each 1–10. Questions 1–4 are added up; question 5 is a multiplier.

**score = round( (q1 + q2 + q3 + q4) × (1.5 + 0.1 × q5) )** → range 6 to 100.
- q5 = 10 gives ×2.5, so a perfect release scores exactly 100. q5 = 5 is "neutral" (×2.0, cap 80).
- Example: 8 + 7 + 8 + 7 = 30, q5 = 8 → 30 × 2.3 = **69**.

Criteria per media. Each has a hidden one-line question (tooltip) and four anchors shown while dragging, for values 1–3 / 4–6 / 7–8 / 9–10:

| Media | q1 | q2 | q3 | q4 | q5 (multiplier) |
|---|---|---|---|---|---|
| Music | Lyrics and imagery | Structure and rhythm | Sound and performance | Personality | Atmosphere |
| Film/TV | Story | Acting | Visuals | Sound and score | Atmosphere |
| Books | Writing | Plot | Characters | Ideas | Immersion |

The exact anchor texts are in `prototype/index.html` (object `M.*.crit`).

Re-rating creates a **new rating record**. History is kept and drawn as a line on the item page.

## 3. Tiers (fruit), decided by the owner
| Score | Tier | Card color |
|---|---|---|
| under 50 | Banana | #e9d77a |
| 50–64 | Orange | #ff7a1a |
| 65–74 | Mango | #ffb000 |
| 75–84 | Strawberry | #ff3b5c |
| 85–92 | Watermelon (whole, not a slice) | #2fae5a |
| 93–100 | Dragon fruit | #e83e8c |

Display (modelled on risazatvorchestvo.com's album value cards): the card is tinted in the tier color, and under the cover and title sits a dark pill with a **spinning 3D fruit** and the big score. The fruits are pre-rendered animated WebP files in `prototype/fruit/` (regenerate or improve with `tools/render_fruit.py`). Unrated items show a neutral card whose pill says "Rate".

## 4. Data import: Apple Music
Source: Apple's **Data & Privacy export** (privacy.apple.com), file `Apple Music Play Activity.csv`. The user re-imports a new export from time to time, so imports must be **idempotent** (dedupe by start timestamp + track + duration).

**First task: inspect a real export's headers.** Expected (to verify) columns include: `Song Name`, `Album Name`, `Container Name`, `Event Start Timestamp`, `Event End Timestamp`, `Play Duration Milliseconds`, `Media Duration In Milliseconds`, `End Reason Type`, `Event Type`. The artist name may be missing in some rows. If so, fall back to album/container data and the catalog lookup.

**Counting rule** (configurable in settings): a play counts if `played ≥ 30 s` **or** `played ≥ 50 % of the track`. Everything else is stored but marked `counted = false` ("skipped"). It's shown faded in Recently played and excluded from all stats.

Also derive:
- **Full runs:** an album played start to finish in order within one session.
- **Obsession:** a track played 14+ times within 7 days.
- **Streak:** consecutive days with at least one counted play.

Metadata and artwork: MusicBrainz + Cover Art Archive (free), or the Apple Music catalog API (needs an Apple Developer account, $99 a year). Store the artwork URL and the extracted **accent color** per item; the UI accent follows the artwork.

Phase 2 sources: TMDB (film/TV), Open Library (books), and Letterboxd / Goodreads / Trakt CSV imports.

## 5. Data model (TypeScript sketch)
```ts
type Media = 'music' | 'film' | 'book';
interface Item { id: string; media: Media; kind: 'album'|'single'|'ep'|'film'|'show'|'book';
  title: string; creator: string; year?: number; artUrl?: string; accent?: string;
  tags: string[]; externalIds: Record<string,string>; links?: string[] /* adaptations */ }
interface Track { id: string; itemId: string; title: string; durationMs?: number; position?: number }
interface PlayEvent { id: string; trackId?: string; itemId?: string; start: string; end?: string;
  playedMs: number; durationMs?: number; endReason?: string; counted: boolean; source: 'apple-export' }
interface Rating { id: string; itemId: string; q: [number,number,number,number,number];
  score: number; tier: Tier; note?: string; tags: string[]; createdAt: string }
type Tier = 'Banana'|'Orange'|'Mango'|'Strawberry'|'Watermelon'|'Dragon fruit';
interface Settings { minPlayMs: number; minPlayRatio: number; theme: 'dark'|'light' }
interface TabState { id: string; media: Media | null; view: string; per?: string; scrollY?: number }
```

## 6. Screens and features (all present in the prototype)
- **Station selector (first screen, also "+ new tab"):** a GTA-style radio wheel of real objects (CD, DVD, book; Games and Podcasts locked). Drag, scroll, arrow keys or click. The background blurs into the station's art. Enter tunes in.
- **Tabs:** Chrome-like, with curved feet on the active tab. Each tab is a station with its own view state and scroll. Switching doesn't replay entrance animations. Tabs close with ×.
- **Header:** at the top of the page it's a normal strip. Once scrolled, it becomes a centered, narrower floating glass pill.
- **Home (music):**
  - time range: 4 weeks / 6 months / this year / all time
  - last played (equalizer), streak, to-rate count
  - six KPIs with change versus the previous period and sparklines
  - full-width activity bar chart, with hover values
  - top artists, tracks and albums, with rank movement
  - recently played (skips faded)
  - up next to rate, on this day, genre mix, milestones
  - the shelf (fronts or spines)
- **Rate:**
  - everything fits on the first screen
  - left: five disc-thumb sliders (anchor text appears while dragging), live score, tier fruit that pops on tier change, tags as filled chips, note, Save and Skip
  - right: the queue strip, a smaller case, and listening facts
  - on save, the fruit and score stamp onto the case
- **Library:** search, a Filters panel that folds open (tier with fruit icons, tag, minimum score) showing an active-filter count, sort (Top, Recent, Year, A–Z), grid or list.
- **Diary:** a month calendar with cover thumbnails per day; the selected day shows its plays.
- **Stats:**
  - minutes or plays over time, listening clock, weekday × hour heatmap
  - top 10 tracks (plays, time, first played), top artists, obsessions
  - front-to-back share and skip rate
  - score vs plays scatter, new artists per month, ratings by tier
- **Item page (one screen, no scrolling):** blurred-art panel holding the case, title and tags; plays, full runs, peak month, top 5 tracks; the score with its tier fruit, criteria bars, note, rating history line, Open and Re-rate.
- **Artist page:** discography completion, average, plays, highest rated, discography shelf.
- **Open the case:** an overlay where the CD opens, the disc spins out, and a paper booklet shows the score, fruit and note.
- **Search (Ctrl/Cmd K):** across all stations; opens the item in the right station's tab.
- **Tags and playlists:** tag pages and combined filters. "Make Apple Music playlist" uses MusicKit, or the free route: export the track list and let an Apple Shortcut build the playlist.
- **Legal "get the files":** zip files the user already owns (local library on a Mac), and build a "where to buy" list (Bandcamp, iTunes, Qobuz). Free downloads only from legal sources (Bandcamp name-your-price, Jamendo, Free Music Archive).

## 7. Roadmap
1. **Foundation:** repo, tokens, layout shell (tabs, header island, station wheel), UI kit components, domain module with tests.
2. **Import:** Apple export worker, counting rules, dedupe, metadata and artwork lookup, accent extraction. Settings for thresholds.
3. **Music screens:** Home, Rate, Library, Item, Artist, Search, Open-case, all on real data.
4. **Stats and Diary.**
5. **Tags and playlists:** Shortcut export first, MusicKit optional.
6. **Film/TV, then Books:** TMDB / Open Library, CSV imports, adaptation links.
7. **Later:** sync across devices, yearly recap, sharing, Games/Podcasts stations.

## 8. Acceptance checks
- Scoring: unit tests for the formula edge cases (all 1s → 6, all 10s → 100, the 69 example) and every tier boundary (49/50, 64/65, 74/75, 84/85, 92/93).
- Import: re-importing the same file adds 0 events; plays below the threshold are never counted in any stat.
- Rate fits without scrolling at 1440×900; every page works at 375 px wide.
- Reduced-motion mode disables the wheel, tilt, spin and count-up animations.
