// Objects tilt toward the cursor (±8° / ±6°) with a moving glare. Off under reduced motion.
import { useRef, type PointerEvent, type ReactNode } from 'react'
import s from './Tilt.module.css'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  const move = (e: PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType === 'touch' || reduced()) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.classList.add(s.moving!)
    el.style.setProperty('--ry', `${(px - 0.5) * 16}deg`)
    el.style.setProperty('--rx', `${(0.5 - py) * 12}deg`)
    el.style.setProperty('--gx', `${px * 100}%`)
    el.style.setProperty('--gy', `${py * 100}%`)
  }
  const leave = () => {
    const el = ref.current
    if (!el) return
    el.classList.remove(s.moving!)
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div ref={ref} className={`${s.tilt} ${className ?? ''}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
      <i className={s.glare} />
    </div>
  )
}
