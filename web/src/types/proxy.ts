export type ProxyMode = 'proxy' | 'passthrough' | 'direct'

export interface TransportRung {
  id: number
  name: string
  probe: () => Promise<{ ok: boolean; rtt: number }>
}

export interface WispNode {
  url: string
  label: string
  region: string
  rtt: number
  healthy: boolean
}
