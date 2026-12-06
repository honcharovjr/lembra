import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { StationView } from '../features/station/StationView.tsx'
import { TooltipLayer } from '../ui/Tooltip.tsx'
import { Chrome } from './Chrome.tsx'
import { startHashSync } from './hash.ts'
import { StationWheel } from './StationWheel.tsx'
import { activeTab, useUI } from './store.ts'
import { useToast } from './toast.ts'
import s from './App.module.css'

export function App() {
  const hydrated = useUI((st) => st.hydrated)
  const theme = useUI((st) => st.theme)
  const tab = useUI(activeTab)
  const firstId = useUI((st) => st.tabs[0]!.id)
  const toast = useToast()
  // Switching tabs restores scroll and doesn't replay entrance animations.
  const [still, setStill] = useState(false)
  const restoreY = useRef<number | null>(null)

  useEffect(() => { void useUI.getState().hydrate() }, [])
  useEffect(() => (hydrated ? startHashSync() : undefined), [hydrated])
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])

  const switchTab = useCallback((id: string) => {
    const st = useUI.getState()
    if (id === st.activeId) return
    st.saveScroll(scrollY)
    restoreY.current = st.tabs.find((t) => t.id === id)?.scrollY ?? 0
    setStill(true)
    st.activate(id)
  }, [])

  useLayoutEffect(() => {
    if (restoreY.current !== null) {
      scrollTo(0, restoreY.current)
      restoreY.current = null
    }
  }, [tab.id])

  // Anything other than a tab switch (tune in, change view) animates again.
  const lastKey = useRef(`${tab.id}|${tab.media}|${tab.view}`)
  useEffect(() => {
    const key = `${tab.id}|${tab.media}|${tab.view}`
    const [prevId] = lastKey.current.split('|')
    if (prevId === tab.id && key !== lastKey.current) setStill(false)
    lastKey.current = key
  }, [tab.id, tab.media, tab.view])

  const search = () => useToast.getState().show('Search arrives with the music screens (phase 3)')

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search() }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  return (
    <>
      <div className={s.ambient} aria-hidden="true"><i /><i /></div>
      <div className={s.grain} aria-hidden="true" />
      <Chrome onSearch={search} onSwitch={switchTab} />
      <main className={`${s.surface} ${tab.id === firstId ? s.first : ''} ${still ? 'still' : ''}`}>
        {!hydrated ? null : tab.media ? <StationView key={tab.id} tab={tab} media={tab.media} still={still} /> : <StationWheel key={tab.id} />}
      </main>
      <div className={`${s.toast} ${toast.on ? s.on : ''}`} role="status">{toast.text}</div>
      <TooltipLayer />
    </>
  )
}
