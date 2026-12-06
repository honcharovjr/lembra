// Numbers count up over 1.1 s (ease-out cubic). Shows the final value at once under
// reduced motion or when `instant` is set (e.g. returning to a tab).
import { useEffect, useState } from 'react'

export function CountUp({ to, suffix = '', instant = false }: { to: number; suffix?: string; instant?: boolean }) {
  const skip = instant || matchMedia('(prefers-reduced-motion: reduce)').matches
  const [v, setV] = useState(skip ? to : 0)

  useEffect(() => {
    if (skip) { setV(to); return }
    const t0 = performance.now()
    let raf = 0
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / 1100)
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [to, skip])

  return <>{v.toLocaleString('en')}{suffix}</>
}
