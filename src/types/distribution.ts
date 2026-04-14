export type DistributionStatus = 'draft' | 'valid' | 'expired' | 'archived';

export type TaskStatus = 'pending' | 'sending' | 'completed' | 'partial_failed' | 'failed' | 'cancelled';

export interface AudienceCondition {
  id: string;
  field: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'not_contains' | 'in_range' | 'greater_than' | 'less_than' | 'recent_days';
  value: any;
}

export interface ConditionGroup {
  id: string;
  logic: 'AND' | 'OR';
  conditions: AudienceCondition[];
}

export interface AudiencePackage {
  id: string;
  name: string;
  description?: string;
  surveyId: string;
  status: DistributionStatus;
  mode: 'basic' | 'behavior' | 'combined';
  conditionGroups: ConditionGroup[];
  logicBetweenGroups: 'AND' | 'OR';
  estimatedSize: number;
  coveragePeriod: string;
  createdAt: string;
}

export interface AudiencePreset {
  id: string;
  name: string;
  tags: string[];
  estimatedSize: number;
  status: 'published' | 'editing' | 'deprecated';
  description: string;
}

export type ChannelType = 'sms' | 'email' | 'wechat' | 'app_push' | 'in_app' | 'qr_code';

export interface ChannelConfig {
  type: ChannelType;
  enabled: boolean;
  params: {
    signature?: string;
    templateId?: string;
    sender?: string;
    subject?: string;
    [key: string]: any;
  };
  quotaTotal: number;
  quotaUsed: number;
}

export interface DistributionTask {
  id: string;
  surveyId: string;
  audiencePackageId: string;
  channels: ChannelType[];
  strategy: 'optimal' | 'full' | 'cost';
  sendType: 'instant' | 'scheduled';
  scheduledTime?: string;
  status: TaskStatus;
  progress: number;
  successCount: number;
  failedCount: number;
  createdAt: string;
  completedAt?: string;
}

export interface MatchingReport {
  audienceSize: number;
  matchingRate: number;
  estimatedRecoveryRate: number;
  channelDistribution: {
    channel: ChannelType;
    count: number;
    percentage: number;
  }[];
}
