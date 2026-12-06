// Segmented control with a pill that slides to the selected option.
import { useLayoutEffect, useRef, useState } from 'react'
import s from './Controls.module.css'

export interface SegProps<T extends string> {
  options: readonly (T | readonly [value: T, label: string])[]
  value: T
  onChange(value: T): void
  label: string
  compact?: boolean
}

export function Seg<T extends string>({ options, value, onChange, label, compact }: SegProps<T>) {
  const ref = useRef<HTMLDivElement>(null)
  const [pill, setPill] = useState({ left: 0, width: 0 })
  const opts = options.map((o) => (typeof o === 'string' ? ([o, o] as const) : o))

  useLayoutEffect(() => {
    const measure = () => {
      const on = ref.current?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')
      setPill(on ? { left: on.offsetLeft, width: on.offsetWidth } : { left: 0, width: 0 })
    }
    measure()
    // Fonts load after first paint and change widths; so does resizing.
    const ro = new ResizeObserver(measure)
    if (ref.current) ro.observe(ref.current)
    return () => ro.disconnect()
  }, [value])

  return (
    <div ref={ref} className={`${s.seg} ${compact ? s.compact : ''}`} role="group" aria-label={label}>
      {opts.map(([v, l]) => (
        <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>{l}</button>
      ))}
      <span className={s.pill} style={{ left: pill.left, width: pill.width }} />
    </div>
  )
}
