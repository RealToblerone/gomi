import { create } from 'zustand'
import { getProxyClient, initProxyClient } from '../lib/proxy-client'

type ProxyMode = 'proxy' | 'passthrough' | 'direct'

interface ProxyState {
  mode: ProxyMode
  setMode: (mode: ProxyMode) => void
  navigate: (url: string) => void
  isLoading: boolean
  setLoading: (v: boolean) => void
  currentRung: number
  transportName: string
  initProxy: () => Promise<void>
}

export const useProxyStore = create<ProxyState>((set, get) => ({
  mode: 'proxy',
  setMode: (mode) => set({ mode }),
  navigate: (url) => {
    set({ isLoading: true })
    const client = getProxyClient()
    const encodedUrl = client.navigate(url, get().mode)
    window.location.hash = `/proxy?url=${encodeURIComponent(encodedUrl)}`
    setTimeout(() => set({ isLoading: false }), 1000)
  },
  isLoading: false,
  setLoading: (v) => set({ isLoading: v }),
  currentRung: 0,
  transportName: 'Epoxy/Wisp',
  initProxy: async () => {
    const client = initProxyClient({
      onTransportChange: (rung) => {
        const names = ['Epoxy/Wisp', 'Bare/Wisp', 'Bare/HTTP2', 'Direct']
        set({ currentRung: rung, transportName: names[rung] || 'Unknown' })
      },
    })
    await client.selectBestTransport()
  },
}))
