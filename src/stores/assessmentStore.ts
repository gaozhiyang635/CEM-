import { create } from 'zustand'
import type { Assessment, CreateAssessmentInput, HistoricalAssessment } from '@/types'
import { mockApi } from '@/lib/mockApi'

interface AssessmentState {
  assessments: Assessment[]
  currentAssessment: Assessment | null
  isLoading: boolean
  error: string | null
  total: number
  fetchAssessments: (params?: {
    status?: Assessment['status']
    page?: number
    size?: number
  }) => Promise<void>
  fetchAssessment: (id: string) => Promise<void>
  createAssessment: (input: CreateAssessmentInput & { targetTitle: string }) => Promise<Assessment>
  findSimilar: (
    targetType: 'demand' | 'research_goal',
    targetTitle: string
  ) => Promise<HistoricalAssessment[]>
  clearError: () => void
}

export const useAssessmentStore = create<AssessmentState>((set, get) => ({
  assessments: [],
  currentAssessment: null,
  isLoading: false,
  error: null,
  total: 0,

  fetchAssessments: async (params) => {
    set({ isLoading: true, error: null })
    try {
      const result = await mockApi.assessments.list(params)
      set({ assessments: result.data, total: result.total })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  fetchAssessment: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const assessment = await mockApi.assessments.get(id)
      set({ currentAssessment: assessment })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  createAssessment: async (input) => {
    set({ isLoading: true, error: null })
    try {
      const assessment = await mockApi.assessments.create(input)
      const { assessments } = get()
      set({ assessments: [assessment, ...assessments], total: get().total + 1 })
      return assessment
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  findSimilar: async (targetType, targetTitle) => {
    return mockApi.assessments.findSimilar(targetType, targetTitle) as Promise<
      HistoricalAssessment[]
    >
  },

  clearError: () => set({ error: null }),
}))
