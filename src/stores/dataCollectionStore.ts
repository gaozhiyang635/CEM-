import { create } from 'zustand';
import { 
  SurveyResponse, 
  CleaningRule, 
  QualityReport, 
  CollectionStats, 
  ExportTask, 
  ArchiveRecord,
  ArchivePolicy
} from '@/types/data-collection';
import { mockApi } from '@/lib/mockApi';

interface DataCollectionState {
  responses: SurveyResponse[];
  rules: CleaningRule[];
  qualityReport: QualityReport | null;
  stats: CollectionStats | null;
  exportTasks: ExportTask[];
  archives: ArchiveRecord[];
  archivePolicy: ArchivePolicy | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchResponses: (surveyId: string) => Promise<void>;
  fetchRules: (surveyId: string) => Promise<void>;
  updateRule: (rule: CleaningRule) => Promise<void>;
  applyCleansing: (surveyId: string) => Promise<void>;
  fetchStats: (surveyId: string) => Promise<void>;
  fetchQualityReport: (surveyId: string) => Promise<void>;
  createExportTask: (surveyId: string, config: any) => Promise<void>;
  fetchExportTasks: (surveyId: string) => Promise<void>;
  updateResponseTag: (responseId: string, tags: string[]) => Promise<void>;
  updateResponseRemark: (responseId: string, remark: string) => Promise<void>;
  fetchArchives: (surveyId: string) => Promise<void>;
  updateArchivePolicy: (policy: ArchivePolicy) => Promise<void>;
}

export const useDataCollectionStore = create<DataCollectionState>((set, get) => ({
  responses: [],
  rules: [],
  qualityReport: null,
  stats: null,
  exportTasks: [],
  archives: [],
  archivePolicy: null,
  isLoading: false,
  error: null,

  fetchResponses: async (surveyId) => {
    set({ isLoading: true });
    try {
      const data = await mockApi.dataCollection.listResponses(surveyId);
      set({ responses: data, isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchRules: async (surveyId) => {
    try {
      const data = await mockApi.dataCollection.getRules(surveyId);
      set({ rules: data });
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  updateRule: async (rule) => {
    const { rules } = get();
    const updatedRules = rules.map(r => r.id === rule.id ? rule : r);
    set({ rules: updatedRules });
    // In real app, call API
  },

  applyCleansing: async (surveyId) => {
    set({ isLoading: true });
    try {
      const { report, updatedResponses } = await mockApi.dataCollection.applyCleansing(surveyId);
      set({ 
        qualityReport: report, 
        responses: updatedResponses, 
        isLoading: false 
      });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchStats: async (surveyId) => {
    try {
      const data = await mockApi.dataCollection.getStats(surveyId);
      set({ stats: data });
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  fetchQualityReport: async (surveyId) => {
    try {
      const data = await mockApi.dataCollection.getQualityReport(surveyId);
      set({ qualityReport: data });
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  createExportTask: async (surveyId, config) => {
    try {
      const newTask = await mockApi.dataCollection.createExportTask(surveyId, config);
      set(state => ({ exportTasks: [newTask, ...state.exportTasks] }));
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  fetchExportTasks: async (surveyId) => {
    try {
      const data = await mockApi.dataCollection.listExportTasks(surveyId);
      set({ exportTasks: data });
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  updateResponseTag: async (responseId, tags) => {
    const { responses } = get();
    const updated = responses.map(r => r.id === responseId ? { ...r, tags } : r);
    set({ responses: updated });
  },

  updateResponseRemark: async (responseId, remark) => {
    const { responses } = get();
    const updated = responses.map(r => r.id === responseId ? { ...r, remarks: remark } : r);
    set({ responses: updated });
  },

  fetchArchives: async (surveyId) => {
    try {
      const data = await mockApi.dataCollection.listArchives(surveyId);
      set({ archives: data });
    } catch (error: any) {
      set({ error: error.message });
    }
  },

  updateArchivePolicy: async (policy) => {
    set({ archivePolicy: policy });
  }
}));
