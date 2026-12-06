// Mirrors the active tab to the URL hash so reload and back/forward work:
//   #/            station wheel
//   #/music/Rate  a station view
import type { Media } from '../domain/types.ts'
import { activeTab, useUI } from './store.ts'

const MEDIA: readonly Media[] = ['music', 'film', 'book']

export function parseHash(hash: string): { media: Media | null; view: string } | null {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent)
  if (parts.length === 0) return { media: null, view: 'Home' }
  const media = parts[0] as Media
  if (!MEDIA.includes(media)) return null
  return { media, view: parts.slice(1).join('/') || 'Home' }
}

export function toHash(media: Media | null, view: string): string {
  return media ? `#/${media}/${view.split('/').map(encodeURIComponent).join('/')}` : '#/'
}

function applyHash() {
  const target = parseHash(location.hash)
  if (!target) return
  const s = useUI.getState()
  const t = activeTab(s)
  if (t.media === target.media && t.view === target.view) return
  if (target.media === null) {
    // Going back to the wheel: reuse an open wheel tab, else reset the active tab.
    const wheel = s.tabs.find((x) => x.media === null)
    if (wheel) s.activate(wheel.id)
    else useUI.setState({ tabs: s.tabs.map((x) => (x.id === t.id ? { ...x, media: null, view: 'Home' } : x)) })
    return
  }
  // Prefer the active tab if it's this station, then any tab on it, else retune the active one.
  const host = t.media === target.media ? t : s.tabs.find((x) => x.media === target.media)
  if (host && host.id !== t.id) s.activate(host.id)
  useUI.setState((st) => ({
    tabs: st.tabs.map((x) => (x.id === (host ?? t).id ? { ...x, media: target.media, view: target.view } : x)),
  }))
}

export function startHashSync(): () => void {
  applyHash()
  const write = () => {
    const t = activeTab(useUI.getState())
    const h = toHash(t.media, t.view)
    if (location.hash !== h) history.pushState(null, '', h)
  }
  write()
  const unsub = useUI.subscribe(write)
  window.addEventListener('popstate', applyHash)
  window.addEventListener('hashchange', applyHash)
  return () => {
    unsub()
    window.removeEventListener('popstate', applyHash)
    window.removeEventListener('hashchange', applyHash)
  }
}
