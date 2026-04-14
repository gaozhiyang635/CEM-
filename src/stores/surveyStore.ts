import { create } from 'zustand';
import { produce } from 'immer';
import { mockApi } from '@/lib/mockApi';
import type { Survey, SurveyQuestion, SurveyStyles, SurveyVersion, QuestionType } from '@/types/survey';

interface SurveyStore {
  // Current active survey being edited
  currentSurvey: Survey | null;
  // Currently selected question in the editor for settings
  activeQuestionId: string | null;
  
  // Versions
  versions: SurveyVersion[];
  
  // Actions
  initializeSurvey: (survey: Survey) => void;
  fetchSurvey: (id: string) => Promise<void>;
  updateSurveyBaseInfo: (updates: Partial<Survey>) => void;
  updateStyles: (styles: Partial<SurveyStyles>) => void;
  
  // Question Manipulation
  addQuestion: (type: QuestionType) => void;
  addQuestionFromBank: (question: SurveyQuestion) => void;
  updateQuestion: (id: string, updates: Partial<SurveyQuestion>) => void;
  deleteQuestion: (id: string) => void;
  moveQuestion: (dragIndex: number, hoverIndex: number) => void;
  copyQuestion: (id: string) => void;
  
  setActiveQuestionId: (id: string | null) => void;
  
  // Versions
  saveSnapshot: (type: 'draft' | 'published') => void;
  restoreVersion: (versionId: string) => void;
  
  // For saving to backend
  saveToBackend: () => Promise<void>;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useSurveyStore = create<SurveyStore>((set, get) => ({
  currentSurvey: null,
  activeQuestionId: null,
  versions: [],

  initializeSurvey: (survey) => {
    set({ currentSurvey: survey, versions: survey.versions || [], activeQuestionId: null });
  },

  fetchSurvey: async (id) => {
    try {
      const survey = await mockApi.surveys.get(id);
      if (survey) {
        set({ currentSurvey: survey, versions: survey.versions || [] });
      }
    } catch (error) {
      console.error('Failed to fetch survey:', error);
    }
  },

  updateSurveyBaseInfo: (updates) => {
    set(produce((state: SurveyStore) => {
      if (state.currentSurvey) {
        Object.assign(state.currentSurvey, updates);
        state.currentSurvey.updatedAt = new Date().toISOString();
      }
    }));
  },

  updateStyles: (styles) => {
    set(produce((state: SurveyStore) => {
      if (state.currentSurvey) {
        Object.assign(state.currentSurvey.styles, styles);
        state.currentSurvey.updatedAt = new Date().toISOString();
      }
    }));
  },

  addQuestion: (type) => {
    const newId = generateId();
    set(produce((state: SurveyStore) => {
      if (state.currentSurvey) {
        const newQuestion: SurveyQuestion = {
          id: newId,
          type,
          title: '新建问题',
          required: true,
          options: ['single', 'multiple'].includes(type) ? [
            { id: generateId(), label: '选项 1', value: '1' },
            { id: generateId(), label: '选项 2', value: '2' }
          ] : undefined,
        };
        state.currentSurvey.questions.push(newQuestion);
        state.activeQuestionId = newId;
        state.currentSurvey.updatedAt = new Date().toISOString();
      }
    }));
  },

  addQuestionFromBank: (question) => {
    const newId = generateId();
    set(produce((state: SurveyStore) => {
      if (state.currentSurvey) {
        state.currentSurvey.questions.push({ ...question, id: newId });
        state.currentSurvey.updatedAt = new Date().toISOString();
      }
    }));
  },

  updateQuestion: (id, updates) => {
    set(produce((state: SurveyStore) => {
      if (state.currentSurvey) {
        const question = state.currentSurvey.questions.find((q: SurveyQuestion) => q.id === id);
        if (question) {
          Object.assign(question, updates);
          state.currentSurvey.updatedAt = new Date().toISOString();
        }
      }
    }));
  },

  deleteQuestion: (id) => {
    set(produce((state: SurveyStore) => {
      if (state.currentSurvey) {
        state.currentSurvey.questions = state.currentSurvey.questions.filter((q: SurveyQuestion) => q.id !== id);
        if (state.activeQuestionId === id) {
          state.activeQuestionId = null;
        }
        state.currentSurvey.updatedAt = new Date().toISOString();
      }
    }));
  },

  moveQuestion: (dragIndex, hoverIndex) => {
    set(produce((state: SurveyStore) => {
      if (state.currentSurvey) {
        const questions = state.currentSurvey.questions;
        const [draggedItem] = questions.splice(dragIndex, 1);
        questions.splice(hoverIndex, 0, draggedItem);
        state.currentSurvey.updatedAt = new Date().toISOString();
      }
    }));
  },

  copyQuestion: (id) => {
    set(produce((state: SurveyStore) => {
      if (state.currentSurvey) {
        const index = state.currentSurvey.questions.findIndex((q: SurveyQuestion) => q.id === id);
        if (index > -1) {
          const original = state.currentSurvey.questions[index];
          const copy = JSON.parse(JSON.stringify(original));
          copy.id = generateId();
          copy.title = `${copy.title} (副本)`;
          state.currentSurvey.questions.splice(index + 1, 0, copy);
          state.activeQuestionId = copy.id;
          state.currentSurvey.updatedAt = new Date().toISOString();
        }
      }
    }));
  },

  setActiveQuestionId: (id) => {
    set({ activeQuestionId: id });
  },

  saveSnapshot: (type) => {
    set(produce((state: SurveyStore) => {
      if (state.currentSurvey) {
        const newVersionId = generateId();
        const baseVersionNum = state.versions.length ? state.versions.length + 1 : 1;
        const versionNumber = type === 'published' ? `v${baseVersionNum}.0` : `v1.${baseVersionNum}`;
        const newVersion: SurveyVersion = {
          id: newVersionId,
          surveyId: state.currentSurvey.id,
          versionNumber,
          snapshot: JSON.parse(JSON.stringify(state.currentSurvey)),
          createdAt: new Date().toISOString(),
          createdBy: '当前用户', // Mock info
          type
        };
        state.versions.unshift(newVersion);
        
        if (type === 'published') {
            state.currentSurvey.status = 'published';
        }
      }
    }));
  },

  restoreVersion: (versionId) => {
    set(produce((state: SurveyStore) => {
      const version = state.versions.find(v => v.id === versionId);
      if (version && state.currentSurvey) {
        const snapshot = JSON.parse(JSON.stringify(version.snapshot));
        Object.assign(state.currentSurvey, snapshot);
        state.currentSurvey.updatedAt = new Date().toISOString();
        // Force status back to draft
        state.currentSurvey.status = 'draft'; 
        // Reset active selection
        state.activeQuestionId = null;
      }
    }));
  },
  
  saveToBackend: async () => {
      // API call simulation
      await new Promise(resolve => setTimeout(resolve, 500));
      get().saveSnapshot('draft');
  }
}));
