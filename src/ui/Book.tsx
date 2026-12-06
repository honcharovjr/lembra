// A book with page edges and spine shading (DESIGN → Book).
import { useSvgId } from './useSvgId.ts'

export interface BookProps {
  art: string
  title: string
  creator: string
  className?: string
}

const PAGES = Array.from({ length: Math.ceil((1840 - 60) / 14) }, (_, i) => 60 + i * 14)
const clip = (t: string, n: number) => (t.length > n + 2 ? t.slice(0, n) + '…' : t)

export function Book({ art, title, creator, className }: BookProps) {
  const u = useSvgId()
  return (
    <svg viewBox="-40 -30 1400 1980" className={className} style={{ display: 'block', width: '100%', height: 'auto' }} aria-hidden="true">
      <defs>
        <filter id={`${u}s`}><feGaussianBlur stdDeviation="24" /></filter>
        <clipPath id={`${u}c`}><rect x="0" y="0" width="1240" height="1900" rx="14" /></clipPath>
        <linearGradient id={`${u}sp`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".55" />
          <stop offset=".04" stopColor="#fff" stopOpacity=".18" />
          <stop offset=".07" stopColor="#000" stopOpacity=".25" />
          <stop offset=".12" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${u}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".14" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="40" y="70" width="1290" height="1860" rx="18" fill="#000" opacity=".65" filter={`url(#${u}s)`} />
      <rect x="40" y="40" width="1270" height="1840" rx="12" fill="#ece6d8" />
      {PAGES.map((y) => <line key={y} x1="1250" y1={y} x2="1300" y2={y} stroke="rgba(0,0,0,.08)" strokeWidth="2" />)}
      <g clipPath={`url(#${u}c)`}>
        <image href={art} x="0" y="0" width="1240" height="1900" preserveAspectRatio="xMidYMid slice" />
        <rect width="1240" height="1900" fill={`url(#${u}sp)`} />
        <rect width="1240" height="1900" fill={`url(#${u}g)`} />
      </g>
      <text x="170" y="1560" fill="#fff" fontWeight="800" fontSize="104" letterSpacing="-3" style={{ fontFamily: 'var(--font-display)' }}>{clip(title, 18)}</text>
      <text x="170" y="1650" fill="rgba(255,255,255,.8)" fontSize="54" style={{ fontFamily: 'var(--font-sans)' }}>{creator}</text>
    </svg>
  )
}
