import { create } from 'zustand'

interface UIState {
  isMobile: boolean
  dockOpen: boolean
  railOpen: boolean
  commandPaletteOpen: boolean
  setIsMobile: (v: boolean) => void
  toggleDock: () => void
  toggleRail: () => void
  openCommandPalette: () => void
  closeCommandPalette: () => void
}

export const useUIStore = create<UIState>((set) => ({
  isMobile: window.innerWidth < 768,
  dockOpen: true,
  railOpen: true,
  commandPaletteOpen: false,
  setIsMobile: (v) => set({ isMobile: v }),
  toggleDock: () => set((s) => ({ dockOpen: !s.dockOpen })),
  toggleRail: () => set((s) => ({ railOpen: !s.railOpen })),
  openCommandPalette: () => set({ commandPaletteOpen: true }),
  closeCommandPalette: () => set({ commandPaletteOpen: false }),
}))

// Listen for mobile breakpoint
if (typeof window !== 'undefined') {
  const mq = window.matchMedia('(max-width: 767px)')
  const handler = (e: MediaQueryListEvent) => useUIStore.getState().setIsMobile(e.matches)
  mq.addEventListener('change', handler)
  useUIStore.getState().setIsMobile(mq.matches)
}
