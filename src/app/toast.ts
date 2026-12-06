import { create } from 'zustand'

interface ToastState { text: string; on: boolean; show(text: string): void }

let timer: ReturnType<typeof setTimeout> | undefined
export const useToast = create<ToastState>((set) => ({
  text: '',
  on: false,
  show(text) {
    set({ text, on: true })
    clearTimeout(timer)
    timer = setTimeout(() => set({ on: false }), 2400)
  },
}))
