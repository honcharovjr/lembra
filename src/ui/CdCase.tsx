// A clear CD jewel case with a black tray (DESIGN → CdCase). Open: the disc slides out.
import { useSvgId } from './useSvgId.ts'
import s from './CdCase.module.css'

export interface CdCaseProps {
  art: string
  open?: boolean
  className?: string
}

const TEETH = Array.from({ length: 12 }, (_, i) => i * 30)
const RIDGES = Array.from({ length: 7 }, (_, i) => 26 + i * 16)

function Teeth() {
  return (
    <>
      {TEETH.map((deg) => (
        <rect key={deg} x="783" y="513" width="14" height="32" rx="6" fill="#2a2a2e"
          stroke="rgba(255,255,255,.18)" strokeWidth="2" transform={`rotate(${deg} 790 625)`} />
      ))}
    </>
  )
}

function ClipTab({ x, top }: { x: number; top: boolean }) {
  const d = top ? `M${x} 16 a72 58 0 0 0 144 0` : `M${x} 1234 a72 58 0 0 1 144 0`
  return <path d={d} fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.5)" strokeWidth="3" />
}

export function CdCase({ art, open = false, className }: CdCaseProps) {
  const u = useSvgId()
  return (
    <svg viewBox="-50 -40 1530 1390" className={`${s.obj} ${open ? s.open : s.closed} ${className ?? ''}`} aria-hidden="true">
      <defs>
        <filter id={`${u}s`} x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="26" /></filter>
        <clipPath id={`${u}d`}><circle cx="790" cy="625" r="568" /></clipPath>
        <clipPath id={`${u}b`}><rect x="150" y="36" width="1232" height="1178" rx="3" /></clipPath>
        <linearGradient id={`${u}r`} x1="0" y1="0" x2="1" y2="1">
          <stop offset=".32" stopColor="#fff" stopOpacity="0" />
          <stop offset=".41" stopColor="#ff4fa8" stopOpacity=".26" />
          <stop offset=".47" stopColor="#ffd84f" stopOpacity=".26" />
          <stop offset=".53" stopColor="#4fffc4" stopOpacity=".24" />
          <stop offset=".59" stopColor="#4f9dff" stopOpacity=".26" />
          <stop offset=".68" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${u}h`} cx=".3" cy=".24" r=".8">
          <stop offset="0" stopColor="#fff" stopOpacity=".2" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".03" />
          <stop offset="1" stopColor="#000" stopOpacity=".3" />
        </radialGradient>
        <radialGradient id={`${u}t`} cx=".45" cy=".4" r=".8">
          <stop offset="0" stopColor="#1c1c1f" />
          <stop offset="1" stopColor="#070708" />
        </radialGradient>
        <linearGradient id={`${u}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".13" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".02" />
          <stop offset="1" stopColor="#fff" stopOpacity=".06" />
        </linearGradient>
      </defs>

      {/* shadow, back plate and black tray */}
      <rect x="24" y="64" width="1420" height="1250" rx="18" fill="#000" opacity=".7" filter={`url(#${u}s)`} />
      <rect x="10" y="12" width="1420" height="1250" rx="16" fill="#0c0c0d" stroke="rgba(255,255,255,.16)" strokeWidth="3" />
      <rect x="0" y="0" width="1420" height="1250" rx="16" fill={`url(#${u}t)`} stroke="rgba(255,255,255,.26)" strokeWidth="3" />
      <rect x="150" y="34" width="1236" height="1182" rx="8" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="3" />
      <circle cx="790" cy="625" r="150" fill="#141416" stroke="rgba(255,255,255,.14)" strokeWidth="3" />
      <Teeth />
      <circle cx="790" cy="625" r="70" fill="#050505" />

      {/* booklet under the lid */}
      <g className={s.booklet}>
        <g clipPath={`url(#${u}b)`}>
          <image href={art} x="150" y="36" width="1232" height="1178" preserveAspectRatio="xMidYMid slice" />
          <rect x="150" y="36" width="1232" height="1178" fill={`url(#${u}h)`} opacity=".45" />
        </g>
        <line x1="158" y1="36" x2="158" y2="1214" stroke="rgba(0,0,0,.4)" strokeWidth="10" />
      </g>

      {/* the disc: printed art, clear rim, mirror ring, hub, rainbow sheen */}
      <g className={s.disc}>
        <circle cx="790" cy="625" r="580" fill="rgba(220,226,232,.10)" stroke="rgba(255,255,255,.55)" strokeWidth="3" />
        <g clipPath={`url(#${u}d)`}>
          <image href={art} x="222" y="57" width="1136" height="1136" preserveAspectRatio="xMidYMid slice" />
          <rect x="200" y="40" width="1180" height="1180" fill={`url(#${u}r)`} style={{ mixBlendMode: 'screen' }} />
          <rect x="200" y="40" width="1180" height="1180" fill={`url(#${u}h)`} />
        </g>
        <circle cx="790" cy="625" r="215" fill="#d9dde2" />
        <circle cx="790" cy="625" r="190" fill="rgba(25,25,28,.88)" stroke="rgba(255,255,255,.45)" strokeWidth="3" />
        <circle cx="790" cy="625" r="122" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="8" />
        <Teeth />
        <circle cx="790" cy="625" r="74" fill="#050505" stroke="rgba(255,255,255,.35)" strokeWidth="3" />
      </g>

      {/* clear lid, inner edge, ridged hinge with knuckles, clip tabs, latch, glare */}
      <rect x="0" y="0" width="1420" height="1250" rx="16" fill={`url(#${u}g)`} stroke="rgba(255,255,255,.62)" strokeWidth="4" />
      <rect x="14" y="14" width="1392" height="1222" rx="10" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth="2" />
      <rect x="0" y="0" width="132" height="1250" fill="rgba(255,255,255,.04)" />
      {RIDGES.map((x) => <line key={x} x1={x} y1="70" x2={x} y2="1180" stroke="rgba(255,255,255,.09)" strokeWidth="3" />)}
      <line x1="132" y1="10" x2="132" y2="1240" stroke="rgba(255,255,255,.46)" strokeWidth="3" />
      <rect x="2" y="40" width="44" height="170" rx="6" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.42)" strokeWidth="2" />
      <rect x="2" y="1040" width="44" height="170" rx="6" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.42)" strokeWidth="2" />
      <ClipTab x={330} top /><ClipTab x={1080} top /><ClipTab x={330} top={false} /><ClipTab x={1080} top={false} />
      <rect x="1392" y="545" width="18" height="160" rx="4" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.35)" strokeWidth="2" />
      <polygon points="340,0 600,0 230,1250 -30,1250" fill="#fff" opacity=".05" />
      <line x1="24" y1="5" x2="1396" y2="5" stroke="#fff" strokeOpacity=".85" strokeWidth="3" />
      {/* faint scratches */}
      <path d="M980 180 l140 60 M1040 980 l90 -30 M420 1100 l60 24" stroke="#fff" strokeOpacity=".07" strokeWidth="2" />
    </svg>
  )
}
