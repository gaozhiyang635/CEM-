export type QuestionType =
  | 'single'
  | 'multiple'
  | 'text'
  | 'scale'
  | 'nps'
  | 'matrix'
  | 'upload'
  | 'sort'
  | 'rating';

export type SurveyStatus = 'draft' | 'published' | 'closed' | 'needs_rectification';

export interface SurveyStyles {
  themePreset?: string;
  primaryColor: string;
  buttonColor: string;
  backgroundType: 'color' | 'gradient' | 'image';
  backgroundColor?: string;
  backgroundImage?: string;
  logoUrl?: string;
  titleFont: string;
  questionFont: string;
}

export interface QuestionOption {
  id: string;
  label: string;
  value: string;
  // Jump logic for options, eg. jump to a specific question ID, or 'end'
  jumpTo?: string | 'end'; 
}

export interface LogicCondition {
  id: string;
  targetQuestionId: string | 'end';
  operator: 'equals' | 'contains' | 'notEmpty' | 'empty';
  value?: any;
}

export interface SurveyQuestion {
  id: string;
  type: QuestionType;
  title: string;
  description?: string;
  required: boolean;
  options?: QuestionOption[];
  logicRules?: LogicCondition[];
  // For validation and formatting
  maxLength?: number; 
  rows?: number; // for textarea
}

export interface SurveyVersion {
  id: string;
  surveyId: string;
  versionNumber: string; // e.g. "v1.0" or "v1.1"
  snapshot: any; // Omit detailed tracking, just store state
  createdAt: string;
  createdBy: string;
  type: 'draft' | 'published';
}

export interface Survey {
  id: string;
  title: string;
  description: string;
  status: SurveyStatus;
  styles: SurveyStyles;
  questions: SurveyQuestion[];
  versions?: SurveyVersion[];
  createdAt: string;
  updatedAt: string;
  tags?: string[];
  referenceTemplateId?: string;
}

export interface SurveyTemplate {
  id: string;
  title: string;
  coverImage: string;
  category: string; // "user_research" | "satisfaction" | etc.
  industryTags: string[];
  usageCount: number;
  questions: SurveyQuestion[]; // Default template questions
  createdAt: string;
}

export interface QuestionBankItem {
  id: string;
  title: string;
  type: QuestionType;
  options?: QuestionOption[];
  tags: string[];
  usageCount: number;
  categoryId: string; // classification
}
