// A DVD keep case with spine and title (DESIGN → DvdCase).
import { useSvgId } from './useSvgId.ts'

export interface DvdCaseProps {
  art: string
  title: string
  creator: string
  year?: number
  className?: string
}

const clip = (t: string, n: number) => (t.length > n + 2 ? t.slice(0, n) + '…' : t)

export function DvdCase({ art, title, creator, year, className }: DvdCaseProps) {
  const u = useSvgId()
  return (
    <svg viewBox="-40 -30 1430 1980" className={className} style={{ display: 'block', width: '100%', height: 'auto' }} aria-hidden="true">
      <defs>
        <filter id={`${u}s`}><feGaussianBlur stdDeviation="24" /></filter>
        <clipPath id={`${u}c`}><rect x="80" y="50" width="1240" height="1800" rx="10" /></clipPath>
        <linearGradient id={`${u}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".4" stopColor="#fff" stopOpacity=".02" />
          <stop offset="1" stopColor="#fff" stopOpacity=".07" />
        </linearGradient>
        <linearGradient id={`${u}v`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".55" />
          <stop offset=".3" stopColor="#000" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="30" y="70" width="1350" height="1860" rx="40" fill="#000" opacity=".7" filter={`url(#${u}s)`} />
      <rect x="0" y="0" width="1350" height="1900" rx="38" fill="#111113" stroke="rgba(255,255,255,.22)" strokeWidth="4" />
      <g clipPath={`url(#${u}c)`}>
        <image href={art} x="80" y="50" width="1240" height="1800" preserveAspectRatio="xMidYMid slice" />
        <rect x="80" y="50" width="1240" height="1800" fill={`url(#${u}v)`} />
      </g>
      <text x="140" y="190" fill="#fff" fontWeight="800" fontSize="110" letterSpacing="-3" style={{ fontFamily: 'var(--font-display)' }}>{clip(title, 20)}</text>
      <text x="140" y="260" fill="rgba(255,255,255,.7)" fontSize="50" style={{ fontFamily: 'var(--font-sans)' }}>{creator}{year ? ` · ${year}` : ''}</text>
      <rect x="0" y="0" width="1350" height="1900" rx="38" fill={`url(#${u}g)`} />
      <rect x="16" y="16" width="1318" height="1868" rx="30" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="3" />
      <rect x="0" y="0" width="70" height="1900" rx="30" fill="#0b0b0c" />
      <line x1="70" y1="20" x2="70" y2="1880" stroke="rgba(255,255,255,.35)" strokeWidth="3" />
      <polygon points="380,0 640,0 260,1900 0,1900" fill="#fff" opacity=".05" />
      <line x1="40" y1="6" x2="1310" y2="6" stroke="#fff" strokeOpacity=".7" strokeWidth="3" />
    </svg>
  )
}
