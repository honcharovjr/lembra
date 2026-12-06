// The first screen and every new tab: a radio wheel of real objects (SPEC §6, DESIGN → Station wheel).
// Drag, scroll, arrow keys or click to tune; Enter tunes in.
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { findSample } from '../fixtures/sample.ts'
import { MediaObject } from '../ui/MediaObject.tsx'
import { setAccent } from './accent.ts'
import { STATIONS, isMedia, stationCaption } from './stations.ts'
import { useUI } from './store.ts'
import s from './StationWheel.module.css'

const LAST = STATIONS.length - 1

function stationStyle(offset: number, vw: number): CSSProperties {
  const ab = Math.abs(offset)
  return {
    transform: `translate(-50%,-50%) translateX(${offset * vw * 0.26}px) translateZ(${-ab * 220}px) rotateY(${offset * -28}deg) scale(${1 - Math.min(ab, 3) * 0.12})`,
    opacity: ab > 2.4 ? 0 : Math.max(0, 1 - ab * 0.32),
    zIndex: 10 - Math.round(ab),
    filter: ab > 0.5 ? 'saturate(.6) brightness(.7)' : 'none',
  }
}

export function StationWheel() {
  const { wheelIndex: sel, setWheel, tune } = useUI()
  const [pos, setPos] = useState<number | null>(null) // fractional position while dragging
  const [vw, setVw] = useState(() => innerWidth)
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null)
  const justDragged = useRef(false)
  const wheelRef = useRef<HTMLDivElement>(null)
  const station = STATIONS[sel]!

  useEffect(() => {
    const item = station.featuredId ? findSample(station.featuredId) : undefined
    setAccent(item?.accent ?? '#888888')
  }, [station])

  useEffect(() => {
    const r = () => setVw(innerWidth)
    window.addEventListener('resize', r)
    return () => window.removeEventListener('resize', r)
  }, [])

  const tuneIn = () => { if (isMedia(station.key)) tune(station.key) }

  // Take focus on mount so arrows + Enter work right after "+" (otherwise Enter re-presses "+").
  useEffect(() => { wheelRef.current?.focus({ preventScroll: true }) }, [])

  // Arrow keys and Enter, unless typing somewhere.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target as HTMLElement
      if (/INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable) return
      if (e.key === 'ArrowRight') { e.preventDefault(); setWheel(sel + 1) }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); setWheel(sel - 1) }
      else if (e.key === 'Enter' && (t === document.body || wheelRef.current?.contains(t))) tuneIn()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  })

  // Trackpad / mouse wheel steps through stations (non-passive so the page doesn't scroll).
  useEffect(() => {
    const el = wheelRef.current
    if (!el) return
    let acc = 0, last = 0
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      acc += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      const now = performance.now()
      if (Math.abs(acc) > 40 && now - last > 280) {
        const cur = useUI.getState().wheelIndex
        setWheel(cur + Math.sign(acc))
        acc = 0
        last = now
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [setWheel])

  const onPointerDown = (e: PointerEvent) => {
    drag.current = { x: e.clientX, start: sel, moved: false }
  }
  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      wheelRef.current?.setPointerCapture(e.pointerId)
    }
    if (d.moved) setPos(Math.max(-0.45, Math.min(LAST + 0.45, d.start - dx / (vw * 0.26))))
  }
  const onPointerUp = () => {
    const d = drag.current
    drag.current = null
    if (d?.moved && pos !== null) {
      setWheel(Math.round(pos))
      justDragged.current = true
      setTimeout(() => (justDragged.current = false), 60)
    }
    setPos(null)
  }

  const clickStation = (i: number) => {
    if (justDragged.current) return
    if (i === sel) tuneIn()
    else setWheel(i)
  }

  const at = pos ?? sel

  return (
    <section className={s.radio} aria-label="Choose a station">
      {STATIONS.map((st, i) =>
        st.featuredId ? (
          <div key={st.key} className={`${s.bg} ${i === sel ? s.on : ''}`} style={{ backgroundImage: `url(${findSample(st.featuredId)?.artUrl})` }} />
        ) : null,
      )}
      <div className={s.hint} aria-hidden="true">
        <span className={s.key}>drag</span><span>or</span><span className={s.key}>←</span><span className={s.key}>→</span><span>to tune</span>
      </div>
      <div
        ref={wheelRef}
        className={`${s.wheel} ${pos !== null ? s.dragging : ''}`}
        tabIndex={0}
        role="group"
        aria-roledescription="station wheel"
        aria-label={`Stations: ${station.name} selected. Arrow keys to tune, Enter to tune in.`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {STATIONS.map((st, i) => {
          const item = st.featuredId ? findSample(st.featuredId) : undefined
          return (
            <div
              key={st.key}
              className={`${s.station} ${i === sel ? s.on : ''} ${item ? '' : s.locked}`}
              style={stationStyle(i - at, vw)}
              onClick={() => clickStation(i)}
              aria-hidden={i !== sel}
            >
              <div className={s.object}>
                {item ? <MediaObject item={item} open={i === sel} tilt={false} /> : <div className={s.lockobj}>soon</div>}
              </div>
            </div>
          )
        })}
      </div>
      <div className={s.bottom}>
        <div className={s.name} aria-live="polite" key={sel}>
          <h1>{station.name}</h1>
          <p>{stationCaption(station)}</p>
        </div>
        <div className={s.dial}>
          <button className={s.arrow} aria-label="Previous station" disabled={sel === 0} onClick={() => setWheel(sel - 1)}>‹</button>
          <div className={s.band} aria-hidden="true">{STATIONS.map((st, i) => <i key={st.key} className={i === sel ? s.on : ''} />)}</div>
          <button className={s.arrow} aria-label="Next station" disabled={sel === LAST} onClick={() => setWheel(sel + 1)}>›</button>
        </div>
        {isMedia(station.key) ? (
          <button className={s.tune} onClick={tuneIn}>Tune in <span className={s.key}>Enter</span></button>
        ) : (
          <p className={s.offair}>Not on air yet</p>
        )}
      </div>
    </section>
  )
}
