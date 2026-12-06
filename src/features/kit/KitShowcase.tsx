// Phase 1 review page: every UI-kit component, driven by fixture data.
// Replaced by the real Home in phase 3.
import { useEffect, useMemo, useState } from 'react'
import { setAccent } from '../../app/accent.ts'
import { stationFor } from '../../app/stations.ts'
import { useToast } from '../../app/toast.ts'
import { CRITERIA } from '../../domain/criteria.ts'
import { computeScore, multiplier, tierFor } from '../../domain/scoring.ts'
import { TIERS } from '../../domain/tiers.ts'
import type { Answers, Media } from '../../domain/types.ts'
import { SAMPLE_ITEMS, findSample, latestRating } from '../../fixtures/sample.ts'
import { Btn, Chip, CountUp, DiscSlider, FruitBadge, Glass, MediaObject, Seg, Shelf, TierCard, Wall } from '../../ui/index.ts'
import s from './KitShowcase.module.css'

const VERB: Record<Media, string> = { music: 'plays', film: 'watches', book: 'reads' }

export function KitShowcase({ media, still }: { media: Media; still: boolean }) {
  const items = SAMPLE_ITEMS[media]
  const sorted = useMemo(
    () => [...items].sort((a, b) => (latestRating(b.id)?.score ?? -1) - (latestRating(a.id)?.score ?? -1)),
    [items],
  )
  const featured = sorted[0]!
  const featuredRating = latestRating(featured.id)
  // Rate the first unrated item with plays, as the Rate screen will.
  const toRate = items.find((i) => i.plays > 0 && !latestRating(i.id)) ?? featured
  const crit = CRITERIA[media]
  const allTags = useMemo(() => [...new Set(items.flatMap((i) => i.tags))], [items])

  const [answers, setAnswers] = useState<Answers>([5, 5, 5, 5, 5])
  const [tags, setTags] = useState<string[]>(toRate.tags)
  const [note, setNote] = useState('')
  const [stamp, setStamp] = useState(0)
  const [segDemo, setSegDemo] = useState<'fronts' | 'spines'>('fronts')

  useEffect(() => { setAccent(toRate.accent ?? stationFor(media).tint) }, [toRate, media])

  const score = computeScore(answers)
  const tier = tierFor(score)
  const setAnswer = (i: number, v: number) => setAnswers((a) => a.map((x, j) => (j === i ? v : x)) as unknown as Answers)

  const save = () => {
    setStamp((n) => n + 1)
    useToast.getState().show(`${toRate.title} · ${score} · ${tier} (saving arrives in phase 3)`)
  }

  let i = 0
  const rv = () => ({ style: { ['--i' as string]: i++ } })

  return (
    <div className={s.grid}>
      <Glass {...rv()} className={`${s.c5} rv`}>
        <div className={s.hero}>
          <Shelf><MediaObject item={featured} open /></Shelf>
          <div>
            <span className="mu" style={{ fontSize: 13 }}>Your top rated</span>
            <h2>{featured.title}</h2>
            <span className="mu">{featured.creator} · {featured.year}</span>
            {featuredRating && (
              <>
                <span className={`num ${s.big}`}><CountUp to={featuredRating.score} instant={still} /></span>
                <span className="mu" style={{ fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <FruitBadge tier={featuredRating.tier} size={22} /> {featuredRating.tier} · out of 100
                </span>
              </>
            )}
          </div>
        </div>
      </Glass>

      <Glass {...rv()} className={`${s.c7} rv`}>
        <div className={s.ttl}>
          <h3>{toRate.title}</h3>
          <small>{toRate.creator} · {VERB[media]} {toRate.plays}×</small>
        </div>
        {crit.map((c, idx) => (
          <DiscSlider
            key={c.label}
            label={c.label}
            question={c.question}
            anchors={c.anchors}
            value={answers[idx]!}
            onChange={(v) => setAnswer(idx, v)}
            badge={idx === 4 ? <Chip small tabIndex={-1} aria-hidden>×{multiplier(answers[4]).toFixed(1)}</Chip> : undefined}
          />
        ))}
        <div className={s.total}>
          <span className="num" aria-live="polite">{score}</span>
          <div className={s.meta}>
            <span className={s.tierb}><FruitBadge tier={tier} size={24} popOnChange />{tier}</span>
            <span className={`mu ${s.how}`} data-tip="First four added up × the multiplier. Max 100." tabIndex={0}>How it's counted ⓘ</span>
          </div>
        </div>
        <div className={s.row}>
          {allTags.map((t) => (
            <Chip key={t} on={tags.includes(t)} onClick={() => setTags((x) => (x.includes(t) ? x.filter((y) => y !== t) : [...x, t]))}>{t}</Chip>
          ))}
        </div>
        <div className={s.note}>
          <textarea placeholder="A note for the booklet" rows={1} value={note} onChange={(e) => setNote(e.target.value)} aria-label="Note" />
          <Btn primary onClick={save}>Save</Btn>
          <Btn onClick={() => { setAnswers([5, 5, 5, 5, 5]); setNote('') }}>Skip</Btn>
        </div>
      </Glass>

      <Glass {...rv()} className={`${s.c12} rv`}>
        <div className={s.ttl}><h3>Fruit tiers</h3><small>hover a fruit</small></div>
        <div className={s.fruits}>
          {TIERS.map((t) => (
            <div key={t.tier} className={s.fruit} style={{ ['--tc' as string]: t.color }}>
              <FruitBadge tier={t.tier} size={64} />
              <b>{t.tier}</b>
              <span>{t.range}</span>
            </div>
          ))}
        </div>
      </Glass>

      <Glass {...rv()} className={`${s.c12} rv`}>
        <div className={s.ttl}><h3>Controls</h3></div>
        <div className={s.row}>
          <Seg<'fronts' | 'spines'> label="Shelf style" compact options={[['fronts', 'Fronts'], ['spines', 'Spines']] as const} value={segDemo} onChange={setSegDemo} />
          <Btn primary>Primary</Btn>
          <Btn>Secondary</Btn>
          <Chip on>Active chip</Chip>
          <Chip>Chip</Chip>
          <Chip data-tip="Tooltips are never clipped">Hover me</Chip>
        </div>
      </Glass>

      <section {...rv()} className={`${s.c12} rv`}>
        <div className={s.ttl}><h3>Objects</h3><small>closed, open, keep case, book</small></div>
        <Shelf>
          <div className={s.objects}>
            {(['gkmc', 'gkmc', 'sherlock', 'hp3'] as const).map((id, n) => (
              <figure key={n} className={s.caseWrap}>
                <MediaObject item={findSample(id)!} open={n === 1} />
                <figcaption>{['CdCase', 'CdCase open', 'DvdCase', 'Book'][n]}</figcaption>
                {n === 1 && stamp > 0 && (
                  <div className={s.stamp} key={stamp}>
                    <div className={s.stampIn}><FruitBadge tier={tier} size={96} /><b>{score}</b></div>
                  </div>
                )}
              </figure>
            ))}
          </div>
        </Shelf>
      </section>

      <section {...rv()} className={`${s.c12} rv`}>
        <div className={s.ttl}><h3>Your shelf</h3><small>{items.length} {stationFor(media).unit}</small></div>
        <Shelf>
          <Wall>
            {sorted.map((it) => (
              <TierCard key={it.id} item={it} rating={latestRating(it.id)} onOpen={(x) => useToast.getState().show(`${x.title}: item page arrives in phase 3`)} />
            ))}
          </Wall>
        </Shelf>
      </section>
    </div>
  )
}
