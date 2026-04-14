import { User } from './index';
import { AnalysisResult, InsightConclusion } from './dataProcessing';

export type ReportStatus = 'draft' | 'generating' | 'pending_confirmation' | 'published' | 'generation_failed';

export interface ReportSection {
  id: string;
  title: string;
  type: 'text' | 'chart' | 'summary' | 'conclusion';
  content?: string;
  chartId?: string; // Reference to analysis result chart
  chartConfig?: any;
  insights?: InsightConclusion[];
}

export interface InsightReport {
  id: string;
  title: string;
  description: string;
  status: ReportStatus;
  templateId?: string;
  analysisId: string; // Reference to Module 06 Analysis Result
  sections: ReportSection[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  author?: User;
  version: string;
  viewCount: number;
  shareCount: number;
}

export type TemplateStatus = 'draft' | 'published' | 'offline';

export interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  type: 'standard' | 'simple' | 'professional' | 'custom';
  status: TemplateStatus;
  sections: Omit<ReportSection, 'id' | 'content' | 'chartId'>[];
  usageCount: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export type AnnotationStatus = 'pending' | 'processing' | 'resolved' | 'deleted';

export interface Annotation {
  id: string;
  reportId: string;
  userId: string;
  user?: User;
  content: string;
  position: {
    page: number;
    xpath?: string;
    coords?: { x: number; y: number };
  };
  mentions: string[]; // User IDs
  status: AnnotationStatus;
  parentId?: string; // For threading
  createdAt: string;
  updatedAt: string;
  replies?: Annotation[];
}

export type ExportFormat = 'pdf' | 'word' | 'ppt' | 'html';

export interface ExportConfig {
  reportId: string;
  format: ExportFormat;
  includeAttachments: boolean;
  headerText?: string;
  footerText?: string;
  emailTo?: string;
  watermark?: boolean;
}

export interface ExportHistory {
  id: string;
  reportId: string;
  userId: string;
  format: ExportFormat;
  status: 'pending' | 'processing' | 'success' | 'failed';
  fileUrl?: string;
  fileSize?: number;
  error?: string;
  createdAt: string;
}
