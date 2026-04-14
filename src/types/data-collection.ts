import { User } from './index';

export type ResponseStatus = 'RAW' | 'IDENTIFIED' | 'CLEANING' | 'CLEANED' | 'QUALIFIED' | 'UNQUALIFIED' | 'STORED' | 'ARCHIVED';

export interface SurveyResponse {
  id: string;
  surveyId: string;
  responderId: string;
  responderName?: string;
  channel: string;
  status: ResponseStatus;
  submitTime: string;
  duration: number; // in seconds
  data: Record<string, any>;
  qualityScore?: number;
  cleansingLogs?: string[];
  tags?: string[];
  remarks?: string;
  isFlagged?: boolean;
}

export interface CleaningRule {
  id: string;
  name: string;
  type: 'missing_value' | 'outlier' | 'format' | 'logic' | 'noise' | 'duration' | 'pattern';
  description: string;
  enabled: boolean;
  config: Record<string, any>;
  priority: number;
}

export interface QualityReport {
  surveyId: string;
  completeness: number; // 0-1
  consistency: number; // 0-1
  accuracy: number; // 0-1
  timeliness: number; // 0-1
  overallScore: number;
  sampleCount: number;
  cleansedCount: number;
  unqualifiedCount: number;
  updatedAt: string;
}

export interface CollectionStats {
  surveyId: string;
  targetCount: number;
  currentCount: number;
  dailyTrend: { date: string; count: number }[];
  channelDistribution: { channel: string; count: number }[];
  statusDistribution: { status: string; count: number }[];
  estimatedCompletionTime?: string;
}

export interface ExportTask {
  id: string;
  surveyId: string;
  name: string;
  format: 'xlsx' | 'csv' | 'pdf' | 'json';
  status: 'QUEUED' | 'QUERYING' | 'RENDERING' | 'GENERATING' | 'READY' | 'FAILED' | 'EXPIRED';
  progress: number;
  downloadUrl?: string;
  expiryTime?: string;
  createdAt: string;
  createdBy: string;
}

export interface ArchiveRecord {
  id: string;
  surveyId: string;
  surveyTitle: string;
  archiveDate: string;
  recordCount: number;
  fileSize: string;
  status: 'ARCHIVING' | 'ARCHIVED' | 'RESTORED';
  retentionUntil: string;
}

export interface ArchivePolicy {
  surveyId: string;
  autoArchive: boolean;
  daysAfterEnding: number;
  minSampleReached: boolean;
  encryptionEnabled: boolean;
  retentionYears: number;
}
