// UI state: tabs (each a station with its own view and scroll), the wheel position and theme.
// Persisted to IndexedDB; the active tab's view is mirrored to the URL hash (see hash.ts).
import { create } from 'zustand'
import type { Media, TabState } from '../domain/types.ts'
import { kvGet, kvSet } from '../db/db.ts'
import { STATIONS } from './stations.ts'

export type Theme = 'dark' | 'light'

interface UIState {
  tabs: TabState[]
  activeId: string
  /** Id of a tab opened this session; only it plays the open animation. */
  freshId: string | null
  wheelIndex: number
  theme: Theme
  hydrated: boolean

  newTab(): void
  closeTab(id: string): void
  activate(id: string): void
  tune(media: Media): void
  setView(view: string): void
  setWheel(index: number): void
  saveScroll(y: number): void
  toggleTheme(): void
  hydrate(): Promise<void>
}

const newId = () => Math.random().toString(36).slice(2, 9)
const firstTab = (): TabState => ({ id: newId(), media: null, view: 'Home' })
const clampWheel = (i: number) => Math.max(0, Math.min(STATIONS.length - 1, i))

const initial = firstTab()

export const useUI = create<UIState>((set, get) => ({
  tabs: [initial],
  activeId: initial.id,
  freshId: null,
  wheelIndex: 0,
  theme: 'dark',
  hydrated: false,

  newTab() {
    const t = firstTab()
    set((s) => ({ tabs: [...s.tabs, t], activeId: t.id, freshId: t.id, wheelIndex: 0 }))
  },
  closeTab(id) {
    const { tabs, activeId } = get()
    if (tabs.length < 2) return
    const i = tabs.findIndex((t) => t.id === id)
    const next = tabs.filter((t) => t.id !== id)
    set({ tabs: next, activeId: activeId === id ? next[Math.max(0, i - 1)]!.id : activeId })
  },
  activate(id) {
    if (get().tabs.some((t) => t.id === id)) set({ activeId: id })
  },
  tune(media) {
    set((s) => ({ tabs: s.tabs.map((t) => (t.id === s.activeId ? { ...t, media, view: 'Home', scrollY: 0 } : t)) }))
  },
  setView(view) {
    set((s) => ({ tabs: s.tabs.map((t) => (t.id === s.activeId ? { ...t, view } : t)) }))
  },
  setWheel(index) {
    set({ wheelIndex: clampWheel(index) })
  },
  saveScroll(y) {
    set((s) => ({ tabs: s.tabs.map((t) => (t.id === s.activeId ? { ...t, scrollY: y } : t)) }))
  },
  toggleTheme() {
    set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' }))
  },
  async hydrate() {
    const saved = await kvGet<Pick<UIState, 'tabs' | 'activeId' | 'theme'>>('ui')
    if (saved?.tabs?.length) {
      const activeId = saved.tabs.some((t) => t.id === saved.activeId) ? saved.activeId : saved.tabs[0]!.id
      set({ tabs: saved.tabs, activeId, theme: saved.theme === 'light' ? 'light' : 'dark' })
    }
    set({ hydrated: true })
  },
}))

export const activeTab = (s: UIState): TabState => s.tabs.find((t) => t.id === s.activeId) ?? s.tabs[0]!

// Persist after hydration, debounced.
let timer: ReturnType<typeof setTimeout> | undefined
useUI.subscribe((s) => {
  if (!s.hydrated) return
  clearTimeout(timer)
  timer = setTimeout(() => void kvSet('ui', { tabs: s.tabs, activeId: s.activeId, theme: s.theme }), 200)
})
