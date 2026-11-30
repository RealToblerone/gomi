// Type declarations for Mercury Workshop packages
declare module '@mercuryworkshop/epoxy-tls' {
  export class EpoxyClient {
    constructor(wisp: any)
    probe(): Promise<void>
  }
}

declare module '@mercuryworkshop/wisp-js' {
  export class WispClient {
    constructor(url: string)
  }
}

declare module '@mercuryworkshop/bare-mux' {
  export class BareClient {
    constructor(transport: any)
    probe(): Promise<void>
  }
  export class BareMuxTransport {}
}
