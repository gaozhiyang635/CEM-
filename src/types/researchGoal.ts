export type ProjectStage = 'initiation' | 'design' | 'distribution' | 'analysis' | 'report'
export type ResearchGoalStatus = 'draft' | 'pending_review' | 'confirmed' | 'revision_required' | 'unlocked'

export interface Stakeholder {
  id: string
  name: string
  avatar?: string
  role: string
}

export interface ResearchGoal {
  id: string
  title: string
  background: string
  researchQuestions: string[]
  expectedOutcomes: string
  dateRange: {
    start: string
    end: string
  }
  stakeholders: Stakeholder[]
  status: ResearchGoalStatus
  projectStage?: ProjectStage
  attachment?: {
    name: string
    url: string
    type: string
  }[]
  budget?: number
  remarks?: string
  createdAt: string
  updatedAt: string
  createdBy: string
  confirmationTimeline?: ConfirmationItem[]
}

export interface ConfirmationItem {
  stakeholderId: string
  stakeholderName: string
  stakeholderAvatar?: string
  status: 'pending' | 'agreed' | 'revision_requested'
  comment?: string
  confirmedAt?: string
}

export interface CreateResearchGoalInput {
  title: string
  background: string
  researchQuestions: string[]
  expectedOutcomes: string
  dateRange: {
    start: string
    end: string
  }
  stakeholderIds: string[]
  attachment?: File[]
  budget?: number
  remarks?: string
}

export interface UpdateResearchGoalInput extends Partial<CreateResearchGoalInput> {
  id: string
}
