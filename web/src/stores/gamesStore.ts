import { create } from 'zustand'
import { supabase } from '../lib/supabase'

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
  saveGame: (gameId: string, slot: number, payload: any) => void
  loadGame: (gameId: string, slot: number) => any
  syncSaves: () => Promise<void>
}

export const useGamesStore = create<GamesState>((set, get) => ({
  games: [],
  saves: {},
  setGames: (games) => set({ games }),
  getGame: (id) => get().games.find(g => g.id === id),
  getSaves: (gameId) => get().saves[gameId] || [],
  saveGame: (gameId, slot, payload) => set(state => ({
    saves: {
      ...state.saves,
      [gameId]: [
        ...(state.saves[gameId] || []).filter(s => s.slot !== slot),
        { slot, payload, updatedAt: Date.now() }
      ]
    }
  })),
  loadGame: (gameId, slot) => {
    const saves = get().saves[gameId] || []
    return saves.find(s => s.slot === slot)?.payload
  },
  syncSaves: async () => {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session?.user) return
    
    const saves = get().saves
    for (const [gameId, slots] of Object.entries(saves)) {
      for (const slot of slots) {
        await supabase.from('game_saves').upsert({
          user_id: session.user.id,
          game_id: gameId,
          slot: slot.slot,
          payload: slot.payload,
          updated_at: new Date(slot.updatedAt).toISOString()
        })
      }
    }
  },
}))
