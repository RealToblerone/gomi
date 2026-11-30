export interface PanicKeyConfig {
  key: string
  enabled: boolean
}

export interface CloakPreset {
  id: string
  label: string
  title: string
  favicon: string
}

export interface TransportSettings {
  pinnedRung: number | null
  autoProbe: boolean
}
