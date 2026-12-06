import type { ComponentPropsWithoutRef, ElementType } from 'react'
import s from './Surface.module.css'

type Props<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>

export function Glass<T extends ElementType = 'section'>({ as, className, ...rest }: Props<T>) {
  const Tag = as ?? 'section'
  return <Tag className={`${s.glass} ${className ?? ''}`} {...rest} />
}

export function Shelf<T extends ElementType = 'div'>({ as, className, ...rest }: Props<T>) {
  const Tag = as ?? 'div'
  return <Tag className={`${s.shelf} ${className ?? ''}`} {...rest} />
}
