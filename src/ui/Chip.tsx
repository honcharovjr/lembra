import type { ButtonHTMLAttributes } from 'react'
import s from './Controls.module.css'

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  on?: boolean
  small?: boolean
  /** White-on-glass, for chips over artwork. */
  glassy?: boolean
}

export function Chip({ on, small, glassy, className, type = 'button', ...rest }: ChipProps) {
  const cls = [s.chip, on && s.on, small && s.small, glassy && s.glassy, className].filter(Boolean).join(' ')
  return <button type={type} className={cls} aria-pressed={on} {...rest} />
}
