import { create } from 'zustand'
import { persist } from 'zustand/middleware'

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
  playbackRate: number
  play: (track: Track) => void
  pause: () => void
  next: () => void
  previous: () => void
  setVolume: (v: number) => void
  setRate: (r: number) => void
  togglePlay: () => void
  addToQueue: (track: Track) => void
  clearQueue: () => void
  setCurrentTime: (t: number) => void
  currentTime: number
  duration: number
}

export const useMediaStore = create<MediaState>()(
  persist(
    (set, get) => ({
      currentTrack: null,
      queue: [],
      isPlaying: false,
      volume: 0.8,
      playbackRate: 1,
      currentTime: 0,
      duration: 0,
      play: (track) => set({ currentTrack: track, isPlaying: true, currentTime: 0 }),
      pause: () => set({ isPlaying: false }),
      next: () => {
        const { queue, currentTrack } = get()
        const idx = queue.findIndex(t => t.id === currentTrack?.id)
        if (idx >= 0 && idx < queue.length - 1) {
          set({ currentTrack: queue[idx + 1], isPlaying: true, currentTime: 0 })
        }
      },
      previous: () => {
        const { queue, currentTrack } = get()
        const idx = queue.findIndex(t => t.id === currentTrack?.id)
        if (idx > 0) {
          set({ currentTrack: queue[idx - 1], isPlaying: true, currentTime: 0 })
        }
      },
      setVolume: (v) => set({ volume: Math.max(0, Math.min(1, v)) }),
      setRate: (r) => set({ playbackRate: Math.max(0.5, Math.min(2, r)) }),
      togglePlay: () => set({ isPlaying: !get().isPlaying }),
      addToQueue: (track) => set(state => ({ queue: [...state.queue, track] })),
      clearQueue: () => set({ queue: [] }),
      setCurrentTime: (t) => set({ currentTime: t }),
    }),
    { name: 'gomi-media' }
  )
)
