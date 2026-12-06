// One floating tooltip for the whole app, positioned with JS so it's never clipped.
// Any element with a `data-tip` attribute gets it on hover and keyboard focus.
import { useEffect, useRef, useState } from 'react'
import s from './Tooltip.module.css'

export function TooltipLayer() {
  const ref = useRef<HTMLDivElement>(null)
  const [text, setText] = useState('')
  const [on, setOn] = useState(false)
  const target = useRef<Element | null>(null)

  useEffect(() => {
    const show = (el: Element) => {
      target.current = el
      setText(el.getAttribute('data-tip') ?? '')
      setOn(true)
    }
    const hide = () => { target.current = null; setOn(false) }
    const over = (e: Event) => {
      const el = (e.target as Element).closest?.('[data-tip]')
      if (el) show(el)
      else hide()
    }
    const focus = (e: Event) => {
      const el = (e.target as Element).closest?.('[data-tip]')
      if (el) show(el)
    }
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') hide() }
    document.addEventListener('pointerover', over)
    document.addEventListener('focusin', focus)
    document.addEventListener('focusout', hide)
    document.addEventListener('keydown', key)
    window.addEventListener('scroll', hide, { passive: true })
    return () => {
      document.removeEventListener('pointerover', over)
      document.removeEventListener('focusin', focus)
      document.removeEventListener('focusout', hide)
      document.removeEventListener('keydown', key)
      window.removeEventListener('scroll', hide)
    }
  }, [])

  // Position after the text renders, so the measured size is right.
  useEffect(() => {
    const tip = ref.current, el = target.current
    if (!on || !tip || !el) return
    const r = el.getBoundingClientRect()
    const w = tip.offsetWidth, h = tip.offsetHeight
    const x = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2))
    let y = r.top - h - 8
    if (y < 8) y = r.bottom + 8
    tip.style.left = `${x}px`
    tip.style.top = `${y}px`
  }, [on, text])

  return <div ref={ref} className={`${s.tip} ${on ? s.on : ''}`} role="tooltip">{text}</div>
}
