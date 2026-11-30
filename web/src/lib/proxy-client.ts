// Proxy Client - UV + Epoxy/Wisp/Bare transport
// Uses Mercury Workshop libraries (dynamic imports to avoid type issues)

interface TransportRung {
  id: number
  name: string
  createTransport: () => any
}

interface ProxyConfig {
  wispNodes: string[]
  passthroughDomains: string[]
  currentRung: number
}

class ProxyClient {
  private bareClient: any = null
  private currentTransport: any = null
  private config: ProxyConfig
  private onTransportChange: (rung: number) => void
  private transports: TransportRung[] = []

  constructor(config: Partial<ProxyConfig> = {}) {
    this.config = {
      wispNodes: config.wispNodes || [
        'wisp-1.gomi.example.com',
        'wisp-2.gomi.example.com',
        'wisp-3.gomi.example.com',
      ],
      passthroughDomains: config.passthroughDomains || [
        'xbox.com',
        'play.geforcenow.com',
        'luna.amazon.com',
        'discord.com',
        'open.spotify.com',
        'music.youtube.com',
        'youtube.com',
        'twitch.tv',
      ],
      currentRung: 0,
    }
    this.onTransportChange = config.onTransportChange || (() => {})
    this.initTransports()
  }

  private async initTransports() {
    // Dynamic imports to avoid type issues
    const [bareMux, wispJs, epoxyTls] = await Promise.all([
      import('@mercuryworkshop/bare-mux'),
      import('@mercuryworkshop/wisp-js'),
      import('@mercuryworkshop/epoxy-tls'),
    ])

    const { BareClient } = bareMux
    const { WispClient } = wispJs
    const { EpoxyClient } = epoxyTls

    this.transports = [
      // Rung 1: Epoxy over Wisp/WebSocket
      {
        id: 1,
        name: 'Epoxy/Wisp',
        createTransport: () => {
          const wisp = new WispClient(this.config.wispNodes[0])
          return new epoxyTls.EpoxyClient(wisp)
        },
      },
      // Rung 2: Bare over Wisp
      {
        id: 2,
        name: 'Bare/Wisp',
        createTransport: () => {
          const wisp = new WispClient(this.config.wispNodes[0])
          return new bareMux.BareClient(wisp)
        },
      },
      // Rung 3: Bare over HTTP/2 streaming (fallback)
      {
        id: 3,
        name: 'Bare/HTTP2',
        createTransport: () => {
          return new bareMux.BareClient('/bare/')
        },
      },
      // Rung 4: Direct (no proxy)
      {
        id: 4,
        name: 'Direct',
        createTransport: () => null,
      },
    ]
  }

  async selectBestTransport(): Promise<number> {
    // Probe each transport, pick fastest
    for (let i = 0; i < this.transports.length; i++) {
      try {
        const transport = this.transports[i].createTransport()
        if (transport && typeof transport.probe === 'function') {
          await transport.probe()
        }
        this.config.currentRung = i
        this.onTransportChange(i)
        return i
      } catch {
        continue
      }
    }
    // Fallback to direct
    this.config.currentRung = this.transports.length - 1
    this.onTransportChange(this.config.currentRung)
    return this.config.currentRung
  }

  async navigate(url: string, mode: 'proxy' | 'passthrough' | 'direct' = 'proxy'): Promise<string> {
    if (mode === 'direct' || this.isPassthroughDomain(url)) {
      return url
    }

    const rung = this.transports[this.config.currentRung]
    if (!rung || this.config.currentRung === this.transports.length - 1) {
      return url // Direct
    }

    const transport = rung.createTransport()
    if (!transport) return url

    // Encode URL for UV
    const encoded = this.encodeForUV(url)
    return `/uv/service.html${encoded}`
  }

  private isPassthroughDomain(url: string): boolean {
    try {
      const hostname = new URL(url).hostname.replace('www.', '')
      return this.config.passthroughDomains.some(d => hostname.includes(d))
    } catch {
      return false
    }
  }

  private encodeForUV(url: string): string {
    return encodeURIComponent(url)
  }

  getCurrentRung(): number {
    return this.config.currentRung
  }

  getTransportName(): string {
    return this.transports[this.config.currentRung]?.name || 'Unknown'
  }

  setRung(rung: number) {
    if (rung >= 0 && rung < this.transports.length) {
      this.config.currentRung = rung
      this.onTransportChange(rung)
    }
  }
}

// Singleton instance
let proxyInstance: ProxyClient | null = null

export function getProxyClient(config?: Partial<ProxyConfig>): ProxyClient {
  if (!proxyInstance) {
    proxyInstance = new ProxyClient(config)
  }
  return proxyInstance
}

export function initProxyClient(config?: Partial<ProxyConfig>): ProxyClient {
  proxyInstance = new ProxyClient(config)
  return proxyInstance
}
