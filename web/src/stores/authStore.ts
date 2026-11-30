import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { supabase } from '../lib/supabase'

interface Profile {
  id: string
  display_name: string
  status: 'pending' | 'approved' | 'banned'
  role: 'user' | 'admin'
}

interface AuthState {
  gateToken: string | null
  isUnlocked: boolean
  isAdminUnlocked: boolean
  profile: Profile | null
  supabaseUser: any
  loading: boolean
  setGateToken: (token: string | null) => void
  setAdminUnlocked: (v: boolean) => void
  checkGate: () => boolean
  loadSession: () => Promise<void>
  signOut: () => Promise<void>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      gateToken: null,
      isUnlocked: false,
      isAdminUnlocked: false,
      profile: null,
      supabaseUser: null,
      loading: true,
      setGateToken: (token) => set({ gateToken: token, isUnlocked: !!token }),
      setAdminUnlocked: (v) => set({ isAdminUnlocked: v }),
      checkGate: () => !!get().gateToken,
      loadSession: async () => {
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single()
          set({ 
            supabaseUser: session.user, 
            profile,
            isUnlocked: true // Gate already passed
          })
        }
        set({ loading: false })
      },
      signOut: async () => {
        await supabase.auth.signOut()
        set({ 
          gateToken: null, 
          isUnlocked: false, 
          isAdminUnlocked: false,
          profile: null,
          supabaseUser: null
        })
      },
    }),
    { name: 'gomi-gate' }
  )
)

// Initialize session on app start
if (typeof window !== 'undefined') {
  useAuthStore.getState().loadSession()
}
