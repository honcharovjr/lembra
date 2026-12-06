// A 1–10 slider: an invisible native range input over a custom track with a mini-CD thumb.
// The anchor text for the current value fades in while hovering, focusing or dragging.
import { useId, useState, type ReactNode } from 'react'
import { anchorIndex } from '../domain/scoring.ts'
import s from './DiscSlider.module.css'

export interface DiscSliderProps {
  label: string
  /** One-line question, shown in a tooltip. */
  question?: string
  anchors?: readonly [string, string, string, string]
  value: number
  onChange(value: number): void
  /** Extra element after the label (e.g. the ×2.3 multiplier chip). */
  badge?: ReactNode
}

export function DiscSlider({ label, question, anchors, value, onChange, badge }: DiscSliderProps) {
  const [dragging, setDragging] = useState(false)
  const anchorId = useId()
  const anchor = anchors ? anchors[anchorIndex(value)] : undefined

  return (
    <div className={`${s.row} ${dragging ? s.dragging : ''}`}>
      <div className={s.label}>
        {label}
        {question && <span className={s.info} data-tip={question} tabIndex={0} aria-label={question}>?</span>}
        {badge}
      </div>
      <div className={s.track} style={{ ['--v' as string]: value }}>
        <div className={s.rail}>
          <div className={s.fill} />
          <div className={s.ticks}>{Array.from({ length: 10 }, (_, i) => <i key={i} />)}</div>
        </div>
        <div className={s.thumb}>
          <i className={s.disc} />
          <b className={s.bubble} aria-hidden="true">{value}</b>
        </div>
        <input
          className={s.input}
          type="range" min={1} max={10} step={1}
          value={value}
          aria-label={label}
          aria-describedby={anchor ? anchorId : undefined}
          onChange={(e) => onChange(Number(e.target.value))}
          onPointerDown={() => setDragging(true)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onBlur={() => setDragging(false)}
        />
      </div>
      <span className={`num ${s.value}`} aria-hidden="true">{value}</span>
      {anchor && <div className={s.anchor} id={anchorId}>{anchor}</div>}
    </div>
  )
}
