import { create } from 'zustand';
import { produce } from 'immer';
import type { 
  AudiencePackage, 
  AudienceCondition, 
  ConditionGroup, 
  ChannelConfig, 
  DistributionTask,
  MatchingReport,
  ChannelType
} from '@/types/distribution';
import { mockApi } from '@/lib/mockApi';

interface DistributionStore {
  activePackage: AudiencePackage | null;
  channels: ChannelConfig[];
  tasks: DistributionTask[];
  matchingReport: MatchingReport | null;
  isEstimating: boolean;

  // Actions
  initialize: (surveyId: string) => Promise<void>;
  updatePackageBaseInfo: (updates: Partial<AudiencePackage>) => void;
  addConditionGroup: () => void;
  removeConditionGroup: (groupId: string) => void;
  updateConditionGroup: (groupId: string, updates: Partial<ConditionGroup>) => void;
  addCondition: (groupId: string) => void;
  updateCondition: (groupId: string, conditionId: string, updates: Partial<AudienceCondition>) => void;
  removeCondition: (groupId: string, conditionId: string) => void;
  
  toggleChannel: (type: ChannelType) => void;
  updateChannelConfig: (type: ChannelType, updates: Partial<ChannelConfig['params']>) => void;
  
  calculateScale: () => Promise<void>;
  getMatchingReport: (strategy: 'optimal' | 'full' | 'cost') => Promise<void>;
  createTask: (strategy: 'optimal' | 'full' | 'cost', sendType: 'instant' | 'scheduled', time?: string) => Promise<void>;
  
  savePackage: () => Promise<void>;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useDistributionStore = create<DistributionStore>((set, get) => ({
  activePackage: null,
  channels: [
    { type: 'sms', enabled: false, params: { signature: 'XX科技' }, quotaTotal: 50000, quotaUsed: 48000 },
    { type: 'email', enabled: false, params: { subject: '问卷调研' }, quotaTotal: 200000, quotaUsed: 150000 },
    { type: 'wechat', enabled: false, params: {}, quotaTotal: 100000, quotaUsed: 5000 },
    { type: 'app_push', enabled: false, params: {}, quotaTotal: 1000000, quotaUsed: 200000 },
    { type: 'in_app', enabled: false, params: {}, quotaTotal: 0, quotaUsed: 0 },
    { type: 'qr_code', enabled: false, params: {}, quotaTotal: 0, quotaUsed: 0 },
  ],
  tasks: [],
  matchingReport: null,
  isEstimating: false,

  initialize: async (surveyId) => {
    const packages = await mockApi.distribution.listPackages(surveyId);
    const tasks = await mockApi.distribution.listTasks(surveyId);
    
    if (packages.length > 0) {
      set({ activePackage: packages[0], tasks });
    } else {
      const newPkg: AudiencePackage = {
        id: `AP-${generateId()}`,
        name: '未命名人群包',
        surveyId,
        status: 'draft',
        mode: 'basic',
        conditionGroups: [
          {
            id: generateId(),
            logic: 'AND',
            conditions: [{ id: generateId(), field: 'age', operator: 'greater_than', value: 18 }]
          }
        ],
        logicBetweenGroups: 'AND',
        estimatedSize: 0,
        coveragePeriod: '-',
        createdAt: new Date().toISOString()
      };
      set({ activePackage: newPkg, tasks });
    }
  },

  updatePackageBaseInfo: (updates) => {
    set(produce((state: DistributionStore) => {
      if (state.activePackage) {
        Object.assign(state.activePackage, updates);
      }
    }));
  },

  addConditionGroup: () => {
    set(produce((state: DistributionStore) => {
      if (state.activePackage) {
        state.activePackage.conditionGroups.push({
          id: generateId(),
          logic: 'AND',
          conditions: [{ id: generateId(), field: 'age', operator: 'greater_than', value: 18 }]
        });
      }
    }));
  },

  removeConditionGroup: (groupId) => {
    set(produce((state: DistributionStore) => {
      if (state.activePackage) {
        state.activePackage.conditionGroups = state.activePackage.conditionGroups.filter(g => g.id !== groupId);
      }
    }));
  },

  updateConditionGroup: (groupId, updates) => {
    set(produce((state: DistributionStore) => {
      const group = state.activePackage?.conditionGroups.find(g => g.id === groupId);
      if (group) Object.assign(group, updates);
    }));
  },

  addCondition: (groupId) => {
    set(produce((state: DistributionStore) => {
      const group = state.activePackage?.conditionGroups.find(g => g.id === groupId);
      if (group) {
        group.conditions.push({ id: generateId(), field: 'age', operator: 'greater_than', value: 18 });
      }
    }));
  },

  updateCondition: (groupId, conditionId, updates) => {
    set(produce((state: DistributionStore) => {
      const group = state.activePackage?.conditionGroups.find(g => g.id === groupId);
      if (group) {
        const condition = group.conditions.find(c => c.id === conditionId);
        if (condition) Object.assign(condition, updates);
      }
    }));
  },

  removeCondition: (groupId, conditionId) => {
    set(produce((state: DistributionStore) => {
      const group = state.activePackage?.conditionGroups.find(g => g.id === groupId);
      if (group) {
        group.conditions = group.conditions.filter(c => c.id !== conditionId);
      }
    }));
  },

  toggleChannel: (type) => {
    set(produce((state: DistributionStore) => {
      const channel = state.channels.find(c => c.type === type);
      if (channel) channel.enabled = !channel.enabled;
    }));
  },

  updateChannelConfig: (type, updates) => {
    set(produce((state: DistributionStore) => {
      const channel = state.channels.find(c => c.type === type);
      if (channel) Object.assign(channel.params, updates);
    }));
  },

  calculateScale: async () => {
    const { activePackage } = get();
    if (!activePackage) return;
    
    set({ isEstimating: true });
    try {
      const res = await mockApi.distribution.calculateScale(activePackage.conditionGroups);
      set(produce((state: DistributionStore) => {
        if (state.activePackage) {
          state.activePackage.estimatedSize = res.size;
          state.activePackage.coveragePeriod = res.period;
        }
      }));
    } finally {
      set({ isEstimating: false });
    }
  },

  getMatchingReport: async (strategy) => {
    const { activePackage } = get();
    if (!activePackage) return;
    
    set({ isEstimating: true });
    try {
      const res = await mockApi.distribution.getMatchingReport(activePackage.id, strategy);
      set({ matchingReport: res });
    } finally {
      set({ isEstimating: false });
    }
  },

  createTask: async (strategy, sendType, time) => {
    const { activePackage, channels } = get();
    if (!activePackage) return;

    const selectedChannels = channels.filter(c => c.enabled).map(c => c.type);
    
    const task = await mockApi.distribution.createTask({
      surveyId: activePackage.surveyId,
      audiencePackageId: activePackage.id,
      channels: selectedChannels,
      strategy,
      sendType,
      scheduledTime: time,
    });
    
    set(state => ({ tasks: [task, ...state.tasks] }));
  },

  savePackage: async () => {
    const { activePackage } = get();
    if (activePackage) {
      await mockApi.distribution.savePackage(activePackage);
    }
  }
}));
