import { stationFor } from '../../app/stations.ts'
import { useUI } from '../../app/store.ts'
import type { Media, TabState } from '../../domain/types.ts'
import { Glass } from '../../ui/Glass.tsx'
import { Seg } from '../../ui/Seg.tsx'
import { KitShowcase } from '../kit/KitShowcase.tsx'
import s from './StationView.module.css'

/** Where each view gets built (SPEC §7). */
const ARRIVES: Record<string, string> = { Rate: 'phase 3', Library: 'phase 3', Diary: 'phase 4', Stats: 'phase 4' }

export function StationView({ tab, media, still }: { tab: TabState; media: Media; still: boolean }) {
  const setView = useUI((st) => st.setView)
  const station = stationFor(media)
  const view = station.nav.includes(tab.view) ? tab.view : 'Home'

  return (
    <div className={s.inner}>
      <div className={s.sub}>
        <Seg label={`${station.name} views`} options={station.nav} value={view} onChange={(v) => { setView(v); scrollTo({ top: 0 }) }} />
        <span className={s.info} data-tip="Sample data and generated art" tabIndex={0}>i</span>
      </div>
      {view === 'Home' ? (
        <KitShowcase media={media} still={still} />
      ) : (
        <Glass className={`${s.placeholder} rv`}>
          <h2>{view}</h2>
          <p className="mu">Arrives in {ARRIVES[view] ?? 'a later phase'}.</p>
        </Glass>
      )}
    </div>
  )
}
