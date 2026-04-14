import { create } from 'zustand'
import type { ResearchGoal, ResearchGoalStatus } from '@/types'
import { mockApi } from '@/lib/mockApi'

interface ResearchGoalState {
  goals: ResearchGoal[]
  currentGoal: ResearchGoal | null
  isLoading: boolean
  error: string | null
  total: number
  fetchGoals: (params?: { status?: ResearchGoalStatus; page?: number; size?: number }) => Promise<void>
  fetchGoal: (id: string) => Promise<void>
  createGoal: (input: Partial<ResearchGoal>) => Promise<ResearchGoal>
  updateGoal: (id: string, input: Partial<ResearchGoal>) => Promise<void>
  submitForReview: (id: string) => Promise<void>
  confirmGoal: (id: string, stakeholderId: string, action: 'agree' | 'revision', comment?: string) => Promise<void>
  deleteGoal: (id: string) => Promise<void>
  unlockGoal: (id: string) => Promise<void>
  clearError: () => void
}

export const useResearchGoalStore = create<ResearchGoalState>((set, get) => ({
  goals: [],
  currentGoal: null,
  isLoading: false,
  error: null,
  total: 0,

  fetchGoals: async (params) => {
    set({ isLoading: true, error: null })
    try {
      const result = await mockApi.researchGoals.list(params)
      set({ goals: result.data, total: result.total })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  fetchGoal: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const goal = await mockApi.researchGoals.get(id)
      set({ currentGoal: goal })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  createGoal: async (input) => {
    set({ isLoading: true, error: null })
    try {
      const goal = await mockApi.researchGoals.create(input)
      const { goals } = get()
      set({ goals: [goal, ...goals], total: get().total + 1 })
      return goal
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  updateGoal: async (id, input) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await mockApi.researchGoals.update(id, input)
      const { goals } = get()
      set({
        goals: goals.map((g) => (g.id === id ? updated : g)),
        currentGoal: get().currentGoal?.id === id ? updated : get().currentGoal,
      })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  submitForReview: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await mockApi.researchGoals.submitForReview(id)
      const { goals } = get()
      set({
        goals: goals.map((g) => (g.id === id ? updated : g)),
        currentGoal: get().currentGoal?.id === id ? updated : get().currentGoal,
      })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  confirmGoal: async (id, stakeholderId, action, comment) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await mockApi.researchGoals.confirm(id, stakeholderId, action, comment)
      const { goals } = get()
      set({
        goals: goals.map((g) => (g.id === id ? updated : g)),
        currentGoal: get().currentGoal?.id === id ? updated : get().currentGoal,
      })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  deleteGoal: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.researchGoals.delete(id)
      const { goals } = get()
      set({
        goals: goals.filter((g) => g.id !== id),
        total: get().total - 1,
        currentGoal: get().currentGoal?.id === id ? null : get().currentGoal,
      })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },
  unlockGoal: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await mockApi.researchGoals.unlock(id)
      const { goals } = get()
      set({
        goals: goals.map((g) => (g.id === id ? updated : g)),
        currentGoal: get().currentGoal?.id === id ? updated : get().currentGoal,
      })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },
  clearError: () => set({ error: null }),
}))
