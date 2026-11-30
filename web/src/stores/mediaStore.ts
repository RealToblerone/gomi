import { create } from 'zustand'

export interface Track {
  id: string
  title: string
  artist: string
  artwork?: string
  src: string
  type: 'proxied' | 'local'
}

interface MediaState {
  currentTrack: Track | null
  queue: Track[]
  isPlaying: boolean
  volume: number
  play: (track: Track) => void
  pause: () => void
  next: () => void
  previous: () => void
  setVolume: (v: number) => void
  togglePlay: () => void
}

export const useMediaStore = create<MediaState>((set, get) => ({
  currentTrack: null,
  queue: [],
  isPlaying: false,
  volume: 0.8,
  play: (track) => set({ currentTrack: track, isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  next: () => {
    const { queue, currentTrack } = get()
    const idx = queue.findIndex(t => t.id === currentTrack?.id)
    if (idx >= 0 && idx < queue.length - 1) {
      set({ currentTrack: queue[idx + 1], isPlaying: true })
    }
  },
  previous: () => {
    const { queue, currentTrack } = get()
    const idx = queue.findIndex(t => t.id === currentTrack?.id)
    if (idx > 0) {
      set({ currentTrack: queue[idx - 1], isPlaying: true })
    }
  },
  setVolume: (v) => set({ volume: Math.max(0, Math.min(1, v)) }),
  togglePlay: () => set({ isPlaying: !get().isPlaying }),
}))
