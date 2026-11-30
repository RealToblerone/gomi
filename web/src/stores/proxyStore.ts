import { create } from 'zustand'

type ProxyMode = 'proxy' | 'passthrough' | 'direct'

interface ProxyState {
  mode: ProxyMode
  setMode: (mode: ProxyMode) => void
  navigate: (url: string) => void
  isLoading: boolean
  setLoading: (v: boolean) => void
}

export const useProxyStore = create<ProxyState>((set) => ({
  mode: 'proxy',
  setMode: (mode) => set({ mode }),
  navigate: (url) => {
    set({ isLoading: true })
    window.location.hash = `/proxy?url=${encodeURIComponent(url)}`
    setTimeout(() => set({ isLoading: false }), 1000)
  },
  isLoading: false,
  setLoading: (v) => set({ isLoading: v }),
}))
