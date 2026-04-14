import { create } from 'zustand'
import type { Demand, DemandSource, DemandStatus, CreateDemandInput } from '@/types'
import { mockApi } from '@/lib/mockApi'

interface DemandState {
  demands: Demand[]
  currentDemand: Demand | null
  isLoading: boolean
  error: string | null
  total: number
  fetchDemands: (params?: { source?: DemandSource; status?: DemandStatus; keyword?: string; page?: number; size?: number }) => Promise<void>
  fetchDemand: (id: string) => Promise<void>
  createDemand: (input: CreateDemandInput) => Promise<Demand>
  checkDuplicate: (title: string, description: string) => Promise<{ hasDuplicates: boolean; similarDemands: { id: string; title: string; similarity: number }[] }>
  mergeDemand: (id: string, targetId: string) => Promise<void>
  closeDemand: (id: string, reason: string) => Promise<void>
  approveDemand: (id: string) => Promise<void>
  linkToResearchGoal: (id: string, researchGoalId: string) => Promise<void>
  clearError: () => void
}

export const useDemandStore = create<DemandState>((set, get) => ({
  demands: [],
  currentDemand: null,
  isLoading: false,
  error: null,
  total: 0,

  fetchDemands: async (params) => {
    set({ isLoading: true, error: null })
    try {
      const result = await mockApi.demands.list(params)
      set({ demands: result.data, total: result.total })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  fetchDemand: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const demand = await mockApi.demands.get(id)
      set({ currentDemand: demand })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  createDemand: async (input) => {
    set({ isLoading: true, error: null })
    try {
      const { title, description, source, sourceUrl, submitterContact, urgency } = input
      const demand = await mockApi.demands.create({ title, description, source, sourceUrl, submitterContact, urgency })
      const { demands } = get()
      set({ demands: [demand, ...demands], total: get().total + 1 })
      return demand
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  checkDuplicate: async (title, description) => {
    return mockApi.demands.checkDuplicate(title, description)
  },

  mergeDemand: async (id, targetId) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.demands.merge(id, targetId)
      await get().fetchDemands()
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  closeDemand: async (id, reason) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.demands.close(id, reason)
      await get().fetchDemands()
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  approveDemand: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.demands.approve(id)
      await get().fetchDemands()
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  linkToResearchGoal: async (id, researchGoalId) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.demands.linkToResearchGoal(id, researchGoalId)
      await get().fetchDemands()
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  clearError: () => set({ error: null }),
}))
