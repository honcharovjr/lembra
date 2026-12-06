import type { CSSProperties, ReactNode } from 'react'
import { TIER_INFO, UNRATED_COLOR } from '../domain/tiers.ts'
import type { Item, Rating } from '../domain/types.ts'
import { FruitBadge } from './FruitBadge.tsx'
import { MediaObject } from './MediaObject.tsx'
import s from './TierCard.module.css'

export interface TierCardProps {
  item: Item
  rating?: Rating
  onOpen?(item: Item): void
  className?: string
  style?: CSSProperties
}

export function TierCard({ item, rating, onOpen, className, style }: TierCardProps) {
  const tc = rating ? TIER_INFO[rating.tier].color : UNRATED_COLOR
  const label = rating ? `${item.title}, ${rating.score}, ${rating.tier}` : `${item.title}, not rated`
  return (
    <div
      className={`${s.card} ${className ?? ''}`}
      style={{ ...style, ['--tc' as string]: tc }}
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={() => onOpen?.(item)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen?.(item) } }}
    >
      <MediaObject item={item} />
      <div className={s.cap}><b>{item.title}</b><span>{item.creator}</span></div>
      {rating ? (
        <div className={s.pill}>
          <FruitBadge tier={rating.tier} size={40} />
          <span className="num">{rating.score}</span>
        </div>
      ) : (
        <div className={`${s.pill} ${s.unrated}`}>Rate</div>
      )}
    </div>
  )
}

export function Wall({ children }: { children: ReactNode }) {
  return <div className={s.wall}>{children}</div>
}
