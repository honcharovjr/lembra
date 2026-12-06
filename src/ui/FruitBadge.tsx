// The spinning 3D fruit for a tier (pre-rendered WebP in public/fruit). Pops in when `tier` changes.
import { useEffect, useRef, useState } from 'react'
import { TIER_INFO } from '../domain/tiers.ts'
import type { Tier } from '../domain/types.ts'
import s from './FruitBadge.module.css'

export interface FruitBadgeProps {
  tier: Tier
  size?: number
  /** Pop when the tier changes after mount. */
  popOnChange?: boolean
  className?: string
}

export function FruitBadge({ tier, size = 20, popOnChange = false, className }: FruitBadgeProps) {
  const info = TIER_INFO[tier]
  const prev = useRef(tier)
  const [pop, setPop] = useState(0)

  useEffect(() => {
    if (popOnChange && prev.current !== tier) setPop((n) => n + 1)
    prev.current = tier
  }, [tier, popOnChange])

  return (
    <img
      key={pop} // remount restarts the pop animation
      className={`${s.fruit} ${s[info.slug] ?? ''} ${pop ? s.pop : ''} ${className ?? ''}`}
      src={`/fruit/${info.slug}.webp`}
      width={size}
      height={size}
      alt={tier}
      data-tip={`${tier} · ${info.range}`}
      draggable={false}
    />
  )
}
