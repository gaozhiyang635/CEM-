export type TaskType = 'ZX' | 'ZF' | 'NX' | 'NF'
export type TaskDirection = 'FORWARD' | 'REVERSE'
export type TaskScope = 'SINGLE' | 'BATCH'
export type TaskStatus =
  | 'DRAFT'
  | 'PENDING'
  | 'RECEIVED'
  | 'IN_PROGRESS'
  | 'SUBMITTED'
  | 'CLOSED'
  | 'REJECTED'
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'

export interface ClosedLoopTask {
  id: string
  taskNo: string
  taskName: string
  taskType: TaskType
  taskDirection: TaskDirection
  taskScope: TaskScope
  status: TaskStatus
  description?: string
  executionContent?: string
  assigneeId: string
  assigneeName: string
  reviewerId?: string
  reviewerName?: string
  dueDate: string
  completedAt?: string
  closedAt?: string
  reportId: string
  reportName?: string
  diagnosisPointId: string
  diagnosisPointName?: string
  parentTaskId?: string
  rejectReason?: string
  priority: TaskPriority
  createdAt: string
  updatedAt: string
  createdBy: string
}

export interface TaskAttachment {
  id: string
  taskId: string
  fileName: string
  fileUrl: string
  fileSize: number
  fileType: string
  uploaderId: string
  uploaderName: string
  createdAt: string
}

export interface DesignCase {
  id: string
  caseNo: string
  caseName: string
  caseCategory: 'PRODUCT_DESIGN' | 'SERVICE_DESIGN' | 'PROCESS_OPTIMIZE' | 'OTHER'
  taskId: string
  reportId: string
  description?: string
  attachmentIds: string[]
  createdBy: string
  createdByName: string
  createdAt: string
  沉淀时间?: string
}

export interface TaskStatistics {
  total: number
  pending: number
  inProgress: number
  submitted: number
  closed: number
  rejected: number
  byType: Record<TaskType, number>
  byDirection: Record<TaskDirection, number>
  onTimeRate: number
}

export interface CreateTaskInput {
  taskName: string
  taskType: TaskType
  taskDirection: TaskDirection
  taskScope: TaskScope
  description?: string
  assigneeId: string
  dueDate: string
  reportId: string
  diagnosisPointId: string
  priority?: TaskPriority
}

export interface AuditTaskInput {
  result: 'approve' | 'reject'
  comment?: string
}

export interface BatchAuditInput {
  taskIds: string[]
  result: 'approve' | 'reject'
  comment?: string
}
