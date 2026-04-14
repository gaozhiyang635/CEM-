export type AnnotationType = 'pain_point' | 'sweet_point' | 'opportunity'
export type AnnotationSeverity = 1 | 2 | 3 | 4 | 5
export type AnnotationImpact = 'individual' | 'department' | 'organization' | 'ecosystem'
export type TouchpointType = 'online' | 'offline' | 'phone' | 'app' | 'other'
export type MapStatus = 'draft' | 'published' | 'archived'
export type VersionStatus = 'draft' | 'published' | 'restored'
export type InsightProjectStatus = 'in_progress' | 'completed' | 'archived'

export interface Annotation {
  id: string
  type: AnnotationType
  description: string
  severity?: AnnotationSeverity
  impact?: AnnotationImpact[]
  relatedInsightId?: string
  createdAt: string
  updatedAt: string
  createdBy: string
}

export interface TouchpointBinding {
  projectId: string
  projectName: string
  insightIds: string[]
  boundAt: string
  boundBy: string
}

export interface Touchpoint {
  id: string
  stageId: string
  name: string
  type: TouchpointType
  description?: string
  annotations: Annotation[]
  binding?: TouchpointBinding
  order: number
  createdAt: string
  updatedAt: string
}

export interface Stage {
  id: string
  name: string
  order: number
  color: string
  touchpoints: Touchpoint[]
  goal?: string
  behaviors?: string[]
  innerThought?: string
  emotionScore?: number
  createdAt: string
  updatedAt: string
}

export interface MapVersion {
  id: string
  version: string
  status: VersionStatus
  publishedAt?: string
  publishedBy?: string
  data: ExperienceMapData
  createdAt: string
  comment?: string
}

export interface ExperienceMapData {
  stages: Stage[]
}

export interface ExperienceMap {
  id: string
  name: string
  description: string
  stages: Stage[]
  status: MapStatus
  currentVersionId: string
  versions: MapVersion[]
  createdAt: string
  updatedAt: string
  createdBy: string
}

export interface InsightProject {
  id: string
  name: string
  description?: string
  status: InsightProjectStatus
  createdAt: string
  updatedAt: string
  createdBy: string
}

export interface CreateExperienceMapInput {
  name: string
  description: string
  stages?: Omit<Stage, 'id' | 'createdAt' | 'updatedAt' | 'touchpoints'>[]
}

export interface CreateStageInput {
  name: string
  color?: string
}

export interface CreateTouchpointInput {
  stageId: string
  name: string
  type: TouchpointType
  description?: string
}

export interface UpdateAnnotationInput {
  id?: string
  type: AnnotationType
  description: string
  severity?: AnnotationSeverity
  impact?: AnnotationImpact[]
  relatedInsightId?: string
}

export interface BindTouchpointInput {
  projectId: string
  insightIds: string[]
}

export interface PublishMapInput {
  comment?: string
}
