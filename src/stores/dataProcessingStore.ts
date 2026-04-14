import { create } from 'zustand'
import { mockApi } from '@/lib/mockApi'
import type {
  DataSource,
  FieldMapping,
  QualityScore,
  DataProblem,
  CleaningRuleConfig,
  CleaningResult,
  CleaningHistoryItem,
  ChartConfig,
  ConditionGroup,
  SliceResult,
  CompareResult,
  CommonSlice,
  InsightConclusion,
  DataRange,
  DimensionCoverage,
  AnalysisResult,
  SavedResource,
  CompareConfig,
  CompareResultItem,
  CompareInsight,
} from '@/types/dataProcessing'

interface DataProcessingState {
  dataSources: DataSource[]
  currentDataSource: DataSource | null
  fieldMappings: FieldMapping[]
  qualityScore: QualityScore | null
  dataProblems: DataProblem[]
  cleaningRules: CleaningRuleConfig[]
  cleaningHistory: CleaningHistoryItem[]
  charts: ChartConfig[]
  currentChart: ChartConfig | null
  currentConditions: ConditionGroup[]
  sliceResults: SliceResult[]
  compareResult: CompareResult | null
  commonSlices: CommonSlice[]
  currentDataRange: DataRange | null
  conclusions: InsightConclusion[]
  dimensionCoverage: DimensionCoverage[]
  savedResources: SavedResource[]
  compareConfig: CompareConfig | null
  compareResults: CompareResultItem[]
  compareInsights: CompareInsight[]
  isLoading: boolean
  error: string | null
}

interface DataProcessingActions {
  fetchDataSources: () => Promise<void>
  createDataAccess: (data: Partial<DataSource>) => Promise<DataSource>
  updateDataAccess: (id: string, data: Partial<DataSource>) => Promise<void>
  deleteDataAccess: (id: string) => Promise<void>
  previewData: (id: string) => Promise<Record<string, unknown>[]>
  mapFields: (id: string, mapping: FieldMapping[]) => Promise<void>
  executeAccess: (id: string) => Promise<void>
  fetchQualityScore: (dataSourceId: string) => Promise<void>
  fetchDataProblems: (dataSourceId: string) => Promise<void>
  fetchCleaningRules: () => Promise<void>
  previewCleaning: (dataSourceId: string, rules: CleaningRuleConfig[]) => Promise<CleaningResult>
  executeCleaning: (dataSourceId: string, rules: CleaningRuleConfig[]) => Promise<void>
  rollbackCleaning: (dataSourceId: string) => Promise<void>
  fetchCharts: (projectId?: string) => Promise<void>
  createChart: (data: Partial<ChartConfig>) => Promise<ChartConfig>
  updateChart: (id: string, data: Partial<ChartConfig>) => Promise<void>
  deleteChart: (id: string) => Promise<void>
  setCurrentChart: (chart: ChartConfig | null) => void
  executeSlice: (dataSourceId: string, conditions: ConditionGroup[]) => Promise<SliceResult>
  compareSlices: (sliceA: SliceResult, sliceB: SliceResult) => Promise<void>
  fetchCommonSlices: () => Promise<void>
  saveCommonSlice: (slice: CommonSlice) => Promise<void>
  deleteCommonSlice: (id: string) => Promise<void>
  analyzeInsights: (dataRange: DataRange) => Promise<void>
  confirmConclusion: (id: string) => Promise<void>
  modifyConclusion: (id: string, data: Partial<InsightConclusion>) => Promise<void>
  syncToReport: (ids: string[]) => Promise<{ synced: number; reportId: string }>
  fetchResources: (projectId?: string) => Promise<void>
  createResource: (data: Partial<SavedResource>) => Promise<SavedResource>
  updateResource: (id: string, data: Partial<SavedResource>) => Promise<void>
  deleteResource: (id: string) => Promise<void>
  generateShareLink: (resourceId: string) => Promise<string>
  executeCompare: (config: CompareConfig) => Promise<void>
  clearError: () => void
}

type DataProcessingStore = DataProcessingState & DataProcessingActions

export const useDataProcessingStore = create<DataProcessingStore>((set, get) => ({
  dataSources: [],
  currentDataSource: null,
  fieldMappings: [],
  qualityScore: null,
  dataProblems: [],
  cleaningRules: [],
  cleaningHistory: [],
  charts: [],
  currentChart: null,
  currentConditions: [],
  sliceResults: [],
  compareResult: null,
  commonSlices: [],
  currentDataRange: null,
  conclusions: [],
  dimensionCoverage: [],
  savedResources: [],
  compareConfig: null,
  compareResults: [],
  compareInsights: [],
  isLoading: false,
  error: null,

  fetchDataSources: async () => {
    set({ isLoading: true, error: null })
    try {
      const dataSources = await mockApi.dataProcessing.getDataSources()
      set({ dataSources })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  createDataAccess: async (data) => {
    set({ isLoading: true, error: null })
    try {
      const newSource = await mockApi.dataProcessing.createDataAccess(data)
      const { dataSources } = get()
      set({ dataSources: [newSource, ...dataSources] })
      return newSource
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  updateDataAccess: async (id, data) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await mockApi.dataProcessing.updateDataAccess(id, data)
      const { dataSources } = get()
      set({ dataSources: dataSources.map((ds) => (ds.id === id ? updated : ds)) })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  deleteDataAccess: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.dataProcessing.deleteDataAccess(id)
      const { dataSources } = get()
      set({ dataSources: dataSources.filter((ds) => ds.id !== id) })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  previewData: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const data = await mockApi.dataProcessing.previewData(id)
      return data
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  mapFields: async (id, mapping) => {
    set({ isLoading: true, error: null })
    try {
      const mapped = await mockApi.dataProcessing.mapFields(id, mapping)
      set({ fieldMappings: mapped })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  executeAccess: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await mockApi.dataProcessing.executeAccess(id)
      const { dataSources } = get()
      set({
        dataSources: dataSources.map((ds) => (ds.id === id ? updated : ds)),
        currentDataSource: updated,
      })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  fetchQualityScore: async (dataSourceId) => {
    set({ isLoading: true, error: null })
    try {
      const qualityScore = await mockApi.dataProcessing.getQualityScore(dataSourceId)
      set({ qualityScore })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  fetchDataProblems: async (dataSourceId) => {
    set({ isLoading: true, error: null })
    try {
      const dataProblems = await mockApi.dataProcessing.getDataProblems(dataSourceId)
      set({ dataProblems })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  fetchCleaningRules: async () => {
    set({ isLoading: true, error: null })
    try {
      const cleaningRules = await mockApi.dataProcessing.getCleaningRules()
      set({ cleaningRules })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  previewCleaning: async (dataSourceId, rules) => {
    set({ isLoading: true, error: null })
    try {
      const result = await mockApi.dataProcessing.previewCleaning(dataSourceId, rules)
      return result
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  executeCleaning: async (dataSourceId, rules) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.dataProcessing.executeCleaning(dataSourceId, rules)
      await get().fetchQualityScore(dataSourceId)
      await get().fetchDataProblems(dataSourceId)
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  rollbackCleaning: async (dataSourceId) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.dataProcessing.rollbackCleaning(dataSourceId)
      await get().fetchQualityScore(dataSourceId)
      await get().fetchDataProblems(dataSourceId)
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  fetchCharts: async (projectId) => {
    set({ isLoading: true, error: null })
    try {
      const charts = await mockApi.dataProcessing.getCharts(projectId || '')
      set({ charts })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  createChart: async (data) => {
    set({ isLoading: true, error: null })
    try {
      const newChart = await mockApi.dataProcessing.createChart(data)
      const { charts } = get()
      set({ charts: [newChart, ...charts] })
      return newChart
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  updateChart: async (id, data) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await mockApi.dataProcessing.updateChart(id, data)
      const { charts } = get()
      set({ charts: charts.map((c) => (c.id === id ? updated : c)) })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  deleteChart: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.dataProcessing.deleteChart(id)
      const { charts } = get()
      set({ charts: charts.filter((c) => c.id !== id) })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  setCurrentChart: (chart) => set({ currentChart: chart }),

  executeSlice: async (dataSourceId, conditions) => {
    set({ isLoading: true, error: null })
    try {
      const result = await mockApi.dataProcessing.executeSlice(dataSourceId, conditions)
      const { sliceResults } = get()
      set({ sliceResults: [...sliceResults, result] })
      return result
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  compareSlices: async (sliceA, sliceB) => {
    set({ isLoading: true, error: null })
    try {
      const compareResult = await mockApi.dataProcessing.compareSlices(sliceA, sliceB)
      set({ compareResult })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  fetchCommonSlices: async () => {
    set({ isLoading: true, error: null })
    try {
      const commonSlices = await mockApi.dataProcessing.getCommonSlices()
      set({ commonSlices })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  saveCommonSlice: async (slice) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.dataProcessing.saveSlice(slice)
      await get().fetchCommonSlices()
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  deleteCommonSlice: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.dataProcessing.deleteSlice(id)
      const { commonSlices } = get()
      set({ commonSlices: commonSlices.filter((s) => s.id !== id) })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  analyzeInsights: async (dataRange) => {
    set({ isLoading: true, error: null })
    try {
      const result = await mockApi.dataProcessing.analyzeInsights(dataRange)
      set({
        currentDataRange: result.dataRange,
        conclusions: result.conclusions,
        dimensionCoverage: result.dimensionCoverage,
      })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  confirmConclusion: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await mockApi.dataProcessing.confirmConclusion(id)
      const { conclusions } = get()
      set({ conclusions: conclusions.map((c) => (c.id === id ? updated : c)) })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  modifyConclusion: async (id, data) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await mockApi.dataProcessing.updateConclusion(id, data)
      const { conclusions } = get()
      set({ conclusions: conclusions.map((c) => (c.id === id ? updated : c)) })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  syncToReport: async (ids) => {
    set({ isLoading: true, error: null })
    try {
      const result = await mockApi.dataProcessing.syncToReport(ids)
      return result
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  fetchResources: async (projectId) => {
    set({ isLoading: true, error: null })
    try {
      const savedResources = await mockApi.dataProcessing.getResources(projectId || '')
      set({ savedResources })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  createResource: async (data) => {
    set({ isLoading: true, error: null })
    try {
      const newResource = await mockApi.dataProcessing.createResource(data)
      const { savedResources } = get()
      set({ savedResources: [newResource, ...savedResources] })
      return newResource
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  updateResource: async (id, data) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await mockApi.dataProcessing.updateResource(id, data)
      const { savedResources } = get()
      set({ savedResources: savedResources.map((r) => (r.id === id ? updated : r)) })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  deleteResource: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.dataProcessing.deleteResource(id)
      const { savedResources } = get()
      set({ savedResources: savedResources.filter((r) => r.id !== id) })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  generateShareLink: async (resourceId) => {
    set({ isLoading: true, error: null })
    try {
      const link = await mockApi.dataProcessing.generateShareLink(resourceId)
      return link
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  executeCompare: async (config) => {
    set({ isLoading: true, error: null })
    try {
      const { results, insights } = await mockApi.dataProcessing.executeCompare(config)
      set({ compareConfig: config, compareResults: results, compareInsights: insights })
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  clearError: () => set({ error: null }),
}))
