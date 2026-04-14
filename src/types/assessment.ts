export type AssessmentStatus =
  | 'not_assessed'
  | 'in_assessment'
  | 'completed'
  | 'recommended'
  | 'not_recommended'
  | 'converted'
  | 'closed'

export type AssessmentZone = 'green' | 'yellow' | 'red'

export interface AssessmentDimension {
  name: string
  label: string
  score: number
  rationale: string
  description?: string
}

export interface Assessment {
  id: string
  targetType: 'demand' | 'research_goal'
  targetId: string
  targetTitle: string
  dimensions: {
    importance: AssessmentDimension
    urgency: AssessmentDimension
    feasibility: AssessmentDimension
  }
  baseScore: number
  finalScore: number
  recommendationIndex: number
  zone: AssessmentZone
  recommendation: 'strongly_recommended' | 'recommended' | 'consider' | 'not_recommended'
  aiSuggestion?: string
  aiSummary?: string
  status: AssessmentStatus
  similarHistoricalAssessments?: HistoricalAssessment[]
  createdAt: string
  updatedAt: string
  createdBy: string
}

export interface HistoricalAssessment {
  id: string
  title: string
  description?: string
  similarity: number
  date: string
  matchLevel: 'high' | 'medium' | 'low'
  reportUrl?: string
}

export interface CreateAssessmentInput {
  targetType: 'demand' | 'research_goal'
  targetId: string
  dimensions: {
    importance: { score: number; rationale: string }
    urgency: { score: number; rationale: string }
    feasibility: { score: number; rationale: string }
  }
  remarks?: string
}

export interface AssessmentWeights {
  importance: number
  urgency: number
  feasibility: number
}
