import { create } from 'zustand'

export interface Game {
  id: string
  title: string
  description: string
  author: string
  source: string
  license: string
  iframeUrl: string
  thumbnail: string
  tags: string[]
  saveSlots: number
}

export interface SaveSlot {
  slot: number
  payload: any
  updatedAt: number
}

interface GamesState {
  games: Game[]
  saves: Record<string, SaveSlot[]>
  setGames: (games: Game[]) => void
  getGame: (id: string) => Game | undefined
  getSaves: (gameId: string) => SaveSlot[]
  updateSave: (gameId: string, slot: number, payload: any) => void
}

export const useGamesStore = create<GamesState>((set, get) => ({
  games: [],
  saves: {},
  setGames: (games) => set({ games }),
  getGame: (id) => get().games.find(g => g.id === id),
  getSaves: (gameId) => get().saves[gameId] || [],
  updateSave: (gameId, slot, payload) => set(state => ({
    saves: {
      ...state.saves,
      [gameId]: [
        ...(state.saves[gameId] || []).filter(s => s.slot !== slot),
        { slot, payload, updatedAt: Date.now() }
      ]
    }
  })),
}))
