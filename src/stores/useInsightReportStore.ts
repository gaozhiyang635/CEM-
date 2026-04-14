import { create } from 'zustand'
import { 
  InsightReport, 
  ReportTemplate, 
  Annotation, 
  ExportHistory, 
  ExportConfig,
  AnnotationStatus 
} from '@/types'
import { mockApi } from '@/lib/mockApi'

interface InsightReportState {
  reports: InsightReport[]
  templates: ReportTemplate[]
  activeReport: InsightReport | null
  annotations: Annotation[]
  isLoading: boolean
  error: string | null

  // Actions
  fetchReports: () => Promise<void>
  fetchTemplates: () => Promise<void>
  fetchReportById: (id: string) => Promise<void>
  generateAIReport: (analysisId: string, config: any) => Promise<InsightReport>
  createReport: (report: Partial<InsightReport>) => Promise<InsightReport>
  exportReport: (config: ExportConfig) => Promise<ExportHistory>
  fetchAnnotations: (reportId: string) => Promise<void>
  addAnnotation: (annotation: Partial<Annotation>) => Promise<void>
  updateAnnotationStatus: (id: string, status: AnnotationStatus) => Promise<void>
  setActiveReport: (report: InsightReport | null) => void
}

export const useInsightReportStore = create<InsightReportState>((set, get) => ({
  reports: [],
  templates: [],
  activeReport: null,
  annotations: [],
  isLoading: false,
  error: null,

  fetchReports: async () => {
    set({ isLoading: true, error: null })
    try {
      const reports = await mockApi.reports.list()
      set({ reports, isLoading: false })
    } catch (error: any) {
      set({ error: error.message, isLoading: false })
    }
  },

  fetchTemplates: async () => {
    set({ isLoading: true, error: null })
    try {
      const templates = await mockApi.reports.listTemplates()
      set({ templates, isLoading: false })
    } catch (error: any) {
      set({ error: error.message, isLoading: false })
    }
  },

  fetchReportById: async (id: string) => {
    set({ isLoading: true, error: null })
    try {
      const report = await mockApi.reports.get(id)
      set({ activeReport: report, isLoading: false })
    } catch (error: any) {
      set({ error: error.message, isLoading: false })
    }
  },

  generateAIReport: async (analysisId: string, config: any) => {
    set({ isLoading: true, error: null })
    try {
      const report = await mockApi.reports.generateAIReport(analysisId, config)
      const reports = await mockApi.reports.list()
      set({ reports, activeReport: report, isLoading: false })
      return report
    } catch (error: any) {
      set({ error: error.message, isLoading: false })
      throw error
    }
  },

  createReport: async (input: Partial<InsightReport>) => {
    set({ isLoading: true, error: null })
    try {
      const report = await mockApi.reports.create(input)
      const reports = await mockApi.reports.list()
      set({ reports, activeReport: report, isLoading: false })
      return report
    } catch (error: any) {
      set({ error: error.message, isLoading: false })
      throw error
    }
  },

  exportReport: async (config: ExportConfig) => {
    try {
      return await mockApi.reports.export(config)
    } catch (error: any) {
      set({ error: error.message })
      throw error
    }
  },

  fetchAnnotations: async (reportId: string) => {
    try {
      const annotations = await mockApi.reports.listAnnotations(reportId)
      set({ annotations })
    } catch (error: any) {
      set({ error: error.message })
    }
  },

  addAnnotation: async (input: Partial<Annotation>) => {
    try {
      await mockApi.reports.addAnnotation(input)
      if (input.reportId) {
        const annotations = await mockApi.reports.listAnnotations(input.reportId)
        set({ annotations })
      }
    } catch (error: any) {
      set({ error: error.message })
    }
  },

  updateAnnotationStatus: async (id: string, status: AnnotationStatus) => {
    try {
      await mockApi.reports.updateAnnotationStatus(id, status)
      const reportId = get().activeReport?.id
      if (reportId) {
        const annotations = await mockApi.reports.listAnnotations(reportId)
        set({ annotations })
      }
    } catch (error: any) {
      set({ error: error.message })
    }
  },

  setActiveReport: (report) => set({ activeReport: report }),
}))
