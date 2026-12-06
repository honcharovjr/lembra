import { useEffect, useState } from 'react'
import type { TabState } from '../domain/types.ts'
import { stationFor } from './stations.ts'
import { useUI } from './store.ts'
import s from './Chrome.module.css'

function tabTitle(t: TabState): string {
  if (!t.media) return 'New station'
  const name = stationFor(t.media).name
  return t.view === 'Home' || t.view.includes(':') ? name : `${name} · ${t.view}`
}

export function Chrome({ onSearch, onSwitch }: { onSearch(): void; onSwitch(id: string): void }) {
  const { tabs, activeId, freshId, newTab, closeTab, theme, toggleTheme } = useUI()
  const [float, setFloat] = useState(false)

  useEffect(() => {
    const on = () => setFloat(scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`${s.chrome} ${float ? s.float : ''}`}>
      <div className={s.brand}>lembra</div>
      <div className={s.tabs} role="tablist" aria-label="Stations">
        {tabs.map((t) => {
          const on = t.id === activeId
          const tint = t.media ? stationFor(t.media).tint : undefined
          return (
            <div key={t.id} className={`${s.tab} ${on ? s.on : ''} ${t.id === freshId ? s.fresh : ''}`}>
              <span className={`${s.icon} ${s[t.media ?? 'wheel'] ?? ''}`} style={{ ['--tc' as string]: tint }} aria-hidden="true" />
              <button className={s.title} role="tab" aria-selected={on} onClick={() => onSwitch(t.id)}>{tabTitle(t)}</button>
              {tabs.length > 1 && (
                <button className={s.close} aria-label={`Close ${tabTitle(t)}`} onClick={() => closeTab(t.id)}>×</button>
              )}
            </div>
          )
        })}
      </div>
      <button className={s.plus} aria-label="New tab" data-tip="New station" onClick={newTab}><span>+</span></button>
      <div className={s.tools}>
        <button className={s.ibtn} onClick={onSearch} aria-label="Search">
          <span className={s.lbl}>Search</span><kbd>⌘K</kbd>
        </button>
        <button className={s.ibtn} onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} data-tip="Light / dark">◐</button>
      </div>
    </header>
  )
}
