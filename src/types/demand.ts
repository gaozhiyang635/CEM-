export type DemandSource = 'feedback' | 'service' | 'sales' | 'interview' | 'other'
export type DemandStatus = 'new' | 'in_pool' | 'merged' | 'closed' | 'linked' | 'expired'

export interface Demand {
  id: string
  title: string
  description: string
  source: DemandSource
  sourceUrl?: string
  attachment?: {
    name: string
    url: string
    type: string
  }[]
  submitterContact?: string
  urgency: 'low' | 'medium' | 'high'
  status: DemandStatus
  mergedInto?: string
  closedReason?: string
  closedBy?: string
  closedAt?: string
  linkedResearchGoalId?: string
  createdAt: string
  updatedAt: string
  createdBy: string
  tags?: string[]
}

export interface CreateDemandInput {
  title: string
  description: string
  source: DemandSource
  sourceUrl?: string
  attachment?: File[]
  submitterContact?: string
  urgency?: 'low' | 'medium' | 'high'
}

export interface DuplicateCheckResult {
  hasDuplicates: boolean
  similarDemands: {
    id: string
    title: string
    similarity: number
  }[]
}

export interface DemandFilters {
  source?: DemandSource
  status?: DemandStatus
  keyword?: string
  dateRange?: {
    start: string
    end: string
  }
}
