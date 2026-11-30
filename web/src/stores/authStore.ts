import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  gateToken: string | null
  isUnlocked: boolean
  isAdminUnlocked: boolean
  setGateToken: (token: string | null) => void
  setAdminUnlocked: (v: boolean) => void
  checkGate: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      gateToken: null,
      isUnlocked: false,
      isAdminUnlocked: false,
      setGateToken: (token) => set({ gateToken: token, isUnlocked: !!token }),
      setAdminUnlocked: (v) => set({ isAdminUnlocked: v }),
      checkGate: () => !!get().gateToken,
    }),
    { name: 'gomi-gate' }
  )
)
