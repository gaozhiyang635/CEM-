import { create } from 'zustand'
import type { User } from '@/types'

interface AuthState {
  currentUser: User | null
  isAuthenticated: boolean
  setCurrentUser: (user: User) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  currentUser: null,
  isAuthenticated: false,
  setCurrentUser: (user) => set({ currentUser: user, isAuthenticated: true }),
  logout: () => set({ currentUser: null, isAuthenticated: false }),
}))
