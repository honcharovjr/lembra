import type { ButtonHTMLAttributes } from 'react'
import s from './Controls.module.css'

export interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  primary?: boolean
}

export function Btn({ primary, className, type = 'button', ...rest }: BtnProps) {
  return <button type={type} className={`${s.btn} ${primary ? s.primary : ''} ${className ?? ''}`} {...rest} />
}
