import { create } from 'zustand'
import type {
  ClosedLoopTask,
  TaskAttachment,
  DesignCase,
  TaskStatistics,
  CreateTaskInput,
  AuditTaskInput,
  BatchAuditInput,
} from '@/types/closedLoopTask'

interface ClosedLoopTaskState {
  tasks: ClosedLoopTask[]
  myTasks: ClosedLoopTask[]
  auditTasks: ClosedLoopTask[]
  designCases: DesignCase[]
  currentTask: ClosedLoopTask | null
  attachments: TaskAttachment[]
  statistics: TaskStatistics | null
  isLoading: boolean
  error: string | null

  fetchTasks: (params?: { status?: string; type?: string; assigneeId?: string }) => Promise<void>
  fetchMyTasks: () => Promise<void>
  fetchAuditTasks: () => Promise<void>
  fetchDesignCases: () => Promise<void>
  fetchTaskById: (id: string) => Promise<void>
  fetchAttachments: (taskId: string) => Promise<void>
  fetchStatistics: () => Promise<void>
  createTask: (input: CreateTaskInput) => Promise<ClosedLoopTask>
  updateTask: (id: string, input: Partial<ClosedLoopTask>) => Promise<void>
  submitTask: (id: string, executionContent: string) => Promise<void>
  auditTask: (id: string, input: AuditTaskInput) => Promise<void>
  batchAuditTask: (input: BatchAuditInput) => Promise<void>
  uploadAttachment: (taskId: string, file: File) => Promise<TaskAttachment>
  deleteAttachment: (id: string) => Promise<void>
  getNextTaskNo: (taskType: string) => Promise<string>
  setCurrentTask: (task: ClosedLoopTask | null) => void
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const mockClosedLoopTasks: ClosedLoopTask[] = [
  {
    id: '1',
    taskNo: 'BL-NX-0001-2026',
    taskName: '服务等待时间过长改善',
    taskType: 'NX',
    taskDirection: 'REVERSE',
    taskScope: 'SINGLE',
    status: 'PENDING',
    description: '优化叫号流程，增设服务窗口',
    assigneeId: '1',
    assigneeName: '张明',
    dueDate: '2026-04-18',
    reportId: 'RPT-001',
    reportName: '2026Q1客户体验洞察报告',
    diagnosisPointId: 'DP-001',
    diagnosisPointName: '服务等待时间过长',
    priority: 'HIGH',
    createdAt: '2026-04-10T10:00:00Z',
    updatedAt: '2026-04-10T10:00:00Z',
    createdBy: '1',
  },
  {
    id: '2',
    taskNo: 'BL-NX-0002-2026',
    taskName: '服务流程体验优化',
    taskType: 'NX',
    taskDirection: 'REVERSE',
    taskScope: 'SINGLE',
    status: 'IN_PROGRESS',
    description: '简化服务流程，提升用户满意度',
    assigneeId: '2',
    assigneeName: '李华',
    dueDate: '2026-04-25',
    reportId: 'RPT-001',
    reportName: '2026Q1客户体验洞察报告',
    diagnosisPointId: 'DP-002',
    diagnosisPointName: '服务流程体验不佳',
    priority: 'MEDIUM',
    createdAt: '2026-04-11T10:00:00Z',
    updatedAt: '2026-04-12T10:00:00Z',
    createdBy: '1',
  },
  {
    id: '3',
    taskNo: 'BL-ZX-0001-2026',
    taskName: '服务标准SOP沉淀',
    taskType: 'ZX',
    taskDirection: 'FORWARD',
    taskScope: 'SINGLE',
    status: 'CLOSED',
    description: '将优秀服务经验标准化',
    assigneeId: '3',
    assigneeName: '王芳',
    dueDate: '2026-04-15',
    reportId: 'RPT-001',
    reportName: '2026Q1客户体验洞察报告',
    diagnosisPointId: 'DP-003',
    diagnosisPointName: '服务标准待优化',
    priority: 'LOW',
    completedAt: '2026-04-14T10:00:00Z',
    closedAt: '2026-04-14T12:00:00Z',
    createdAt: '2026-04-08T10:00:00Z',
    updatedAt: '2026-04-14T12:00:00Z',
    createdBy: '1',
  },
  {
    id: '4',
    taskNo: 'BL-NF-0001-2026',
    taskName: '多触点体验优化',
    taskType: 'NF',
    taskDirection: 'REVERSE',
    taskScope: 'BATCH',
    status: 'SUBMITTED',
    description: '批量改善多个触点体验问题',
    assigneeId: '1',
    assigneeName: '张明',
    dueDate: '2026-04-20',
    reportId: 'RPT-001',
    reportName: '2026Q1客户体验洞察报告',
    diagnosisPointId: 'DP-004',
    diagnosisPointName: '多触点体验待优化',
    priority: 'HIGH',
    createdAt: '2026-04-09T10:00:00Z',
    updatedAt: '2026-04-13T10:00:00Z',
    createdBy: '1',
  },
  {
    id: '5',
    taskNo: 'BL-ZF-0001-2026',
    taskName: '产品设计机会点沉淀',
    taskType: 'ZF',
    taskDirection: 'FORWARD',
    taskScope: 'BATCH',
    status: 'RECEIVED',
    description: '将产品设计机会点转化为正向任务',
    assigneeId: '2',
    assigneeName: '李华',
    dueDate: '2026-04-28',
    reportId: 'RPT-002',
    reportName: '2026Q2产品体验报告',
    diagnosisPointId: 'DP-005',
    diagnosisPointName: '产品设计机会点',
    priority: 'MEDIUM',
    createdAt: '2026-04-12T10:00:00Z',
    updatedAt: '2026-04-12T10:00:00Z',
    createdBy: '2',
  },
]

const mockAttachments: TaskAttachment[] = [
  {
    id: 'att-1',
    taskId: '1',
    fileName: '优化方案.pdf',
    fileUrl: '/uploads/优化方案.pdf',
    fileSize: 1024000,
    fileType: 'application/pdf',
    uploaderId: '1',
    uploaderName: '张明',
    createdAt: '2026-04-11T10:00:00Z',
  },
]

const mockDesignCases: DesignCase[] = [
  {
    id: 'case-1',
    caseNo: 'DC-20260401-000001',
    caseName: '服务标准SOP文档',
    caseCategory: 'PROCESS_OPTIMIZE',
    taskId: '3',
    reportId: 'RPT-001',
    description: '服务标准操作流程文档',
    attachmentIds: ['att-1'],
    createdBy: '3',
    createdByName: '王芳',
    createdAt: '2026-04-14T12:00:00Z',
  },
]

export const useClosedLoopTaskStore = create<ClosedLoopTaskState>((set, get) => ({
  tasks: [],
  myTasks: [],
  auditTasks: [],
  designCases: [],
  currentTask: null,
  attachments: [],
  statistics: null,
  isLoading: false,
  error: null,

  fetchTasks: async (params) => {
    set({ isLoading: true, error: null })
    await delay(500)
    let filtered = [...mockClosedLoopTasks]
    if (params?.status) {
      filtered = filtered.filter((t) => t.status === params.status)
    }
    if (params?.type) {
      filtered = filtered.filter((t) => t.taskType === params.type)
    }
    if (params?.assigneeId) {
      filtered = filtered.filter((t) => t.assigneeId === params.assigneeId)
    }
    set({ tasks: filtered, isLoading: false })
  },

  fetchMyTasks: async () => {
    set({ isLoading: true, error: null })
    await delay(500)
    const currentUserId = '1'
    const myTasks = mockClosedLoopTasks.filter((t) => t.assigneeId === currentUserId)
    set({ myTasks, isLoading: false })
  },

  fetchAuditTasks: async () => {
    set({ isLoading: true, error: null })
    await delay(500)
    const auditTasks = mockClosedLoopTasks.filter((t) => t.status === 'SUBMITTED')
    set({ auditTasks, isLoading: false })
  },

  fetchDesignCases: async () => {
    set({ isLoading: true, error: null })
    await delay(500)
    set({ designCases: mockDesignCases, isLoading: false })
  },

  fetchTaskById: async (id: string) => {
    set({ isLoading: true, error: null })
    await delay(300)
    const task = mockClosedLoopTasks.find((t) => t.id === id) || null
    set({ currentTask: task, isLoading: false })
  },

  fetchAttachments: async (taskId: string) => {
    await delay(300)
    const attachments = mockAttachments.filter((a) => a.taskId === taskId)
    set({ attachments })
  },

  fetchStatistics: async () => {
    await delay(400)
    const stats: TaskStatistics = {
      total: mockClosedLoopTasks.length,
      pending: mockClosedLoopTasks.filter((t) => t.status === 'PENDING').length,
      inProgress: mockClosedLoopTasks.filter((t) => t.status === 'IN_PROGRESS').length,
      submitted: mockClosedLoopTasks.filter((t) => t.status === 'SUBMITTED').length,
      closed: mockClosedLoopTasks.filter((t) => t.status === 'CLOSED').length,
      rejected: mockClosedLoopTasks.filter((t) => t.status === 'REJECTED').length,
      byType: {
        ZX: mockClosedLoopTasks.filter((t) => t.taskType === 'ZX').length,
        ZF: mockClosedLoopTasks.filter((t) => t.taskType === 'ZF').length,
        NX: mockClosedLoopTasks.filter((t) => t.taskType === 'NX').length,
        NF: mockClosedLoopTasks.filter((t) => t.taskType === 'NF').length,
      },
      byDirection: {
        FORWARD: mockClosedLoopTasks.filter((t) => t.taskDirection === 'FORWARD').length,
        REVERSE: mockClosedLoopTasks.filter((t) => t.taskDirection === 'REVERSE').length,
      },
      onTimeRate: 0.85,
    }
    set({ statistics: stats })
  },

  createTask: async (input) => {
    set({ isLoading: true, error: null })
    await delay(500)
    const newTask: ClosedLoopTask = {
      id: `task-${Date.now()}`,
      taskNo: await get().getNextTaskNo(input.taskType),
      taskName: input.taskName,
      taskType: input.taskType,
      taskDirection: input.taskDirection,
      taskScope: input.taskScope,
      status: 'PENDING',
      description: input.description,
      assigneeId: input.assigneeId,
      assigneeName: '待定',
      dueDate: input.dueDate,
      reportId: input.reportId,
      diagnosisPointId: input.diagnosisPointId,
      priority: input.priority || 'MEDIUM',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: '1',
    }
    mockClosedLoopTasks.unshift(newTask)
    set({ tasks: mockClosedLoopTasks, isLoading: false })
    return newTask
  },

  updateTask: async (id, input) => {
    await delay(400)
    const index = mockClosedLoopTasks.findIndex((t) => t.id === id)
    if (index !== -1) {
      mockClosedLoopTasks[index] = {
        ...mockClosedLoopTasks[index],
        ...input,
        updatedAt: new Date().toISOString(),
      }
      set({ tasks: mockClosedLoopTasks })
    }
  },

  submitTask: async (id, executionContent) => {
    await delay(400)
    const index = mockClosedLoopTasks.findIndex((t) => t.id === id)
    if (index !== -1) {
      mockClosedLoopTasks[index] = {
        ...mockClosedLoopTasks[index],
        status: 'SUBMITTED',
        executionContent,
        updatedAt: new Date().toISOString(),
      }
      set({ tasks: mockClosedLoopTasks })
    }
  },

  auditTask: async (id, input) => {
    await delay(400)
    const index = mockClosedLoopTasks.findIndex((t) => t.id === id)
    if (index !== -1) {
      const newStatus = input.result === 'approve' ? 'CLOSED' : 'IN_PROGRESS'
      mockClosedLoopTasks[index] = {
        ...mockClosedLoopTasks[index],
        status: newStatus,
        rejectReason: input.result === 'reject' ? input.comment : undefined,
        updatedAt: new Date().toISOString(),
      }
      if (input.result === 'approve') {
        mockClosedLoopTasks[index].closedAt = new Date().toISOString()
      }
      set({ tasks: mockClosedLoopTasks })
    }
  },

  batchAuditTask: async (input) => {
    await delay(500)
    input.taskIds.forEach((id) => {
      const index = mockClosedLoopTasks.findIndex((t) => t.id === id)
      if (index !== -1) {
        const newStatus = input.result === 'approve' ? 'CLOSED' : 'IN_PROGRESS'
        mockClosedLoopTasks[index] = {
          ...mockClosedLoopTasks[index],
          status: newStatus,
          rejectReason: input.result === 'reject' ? input.comment : undefined,
          updatedAt: new Date().toISOString(),
        }
        if (input.result === 'approve') {
          mockClosedLoopTasks[index].closedAt = new Date().toISOString()
        }
      }
    })
    set({ tasks: mockClosedLoopTasks })
  },

  uploadAttachment: async (taskId, file) => {
    await delay(500)
    const newAttachment: TaskAttachment = {
      id: `att-${Date.now()}`,
      taskId,
      fileName: file.name,
      fileUrl: `/uploads/${file.name}`,
      fileSize: file.size,
      fileType: file.type,
      uploaderId: '1',
      uploaderName: '张明',
      createdAt: new Date().toISOString(),
    }
    mockAttachments.push(newAttachment)
    set({ attachments: mockAttachments })
    return newAttachment
  },

  deleteAttachment: async (id) => {
    await delay(300)
    const index = mockAttachments.findIndex((a) => a.id === id)
    if (index !== -1) {
      mockAttachments.splice(index, 1)
      set({ attachments: mockAttachments })
    }
  },

  getNextTaskNo: async (taskType) => {
    await delay(200)
    const year = new Date().getFullYear()
    const prefix = taskType
    const sameTypeTasks = mockClosedLoopTasks.filter((t) => t.taskType === taskType)
    const nextNo = String(sameTypeTasks.length + 1).padStart(4, '0')
    return `BL-${prefix}-${nextNo}-${year}`
  },

  setCurrentTask: (task) => set({ currentTask: task }),
}))
