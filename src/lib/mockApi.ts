import { v4 as uuidv4 } from 'uuid'
import type {
  ResearchGoal,
  ResearchGoalStatus,
  Demand,
  DemandSource,
  DemandStatus,
  Assessment,
  AssessmentStatus,
  User,
  ExperienceMap,
  Stage,
  Touchpoint,
  Annotation,
  InsightProject,
  CreateExperienceMapInput,
  CreateStageInput,
  CreateTouchpointInput,
  MapVersion,
} from '@/types'
import type { Survey, SurveyTemplate, QuestionBankItem } from '@/types/survey'
import type {
  AudiencePackage,
  AudiencePreset,
  DistributionTask,
  MatchingReport,
  ChannelType,
} from '@/types/distribution'
import type {
  DataSource,
  FieldMapping,
  QualityScore,
  DataProblem,
  CleaningRuleConfig,
  CleaningResult,
  CleaningHistoryItem,
  ChartConfig,
  ConditionGroup,
  SliceResult,
  CompareResult,
  CommonSlice,
  InsightConclusion,
  DataRange,
  AnalysisResult,
  SavedResource,
  ResourceVersion,
  CompareConfig,
  CompareResultItem,
  CompareInsight,
} from '@/types/dataProcessing'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const mockUsers: User[] = [
  { id: '1', name: '张明', avatar: '', email: 'zhangming@company.com', role: 'business_analyst' },
  { id: '2', name: '李华', avatar: '', email: 'lihua@company.com', role: 'business_analyst' },
  { id: '3', name: '王芳', avatar: '', email: 'wangfang@company.com', role: 'operator' },
  { id: '4', name: '刘强', avatar: '', email: 'liuqiang@company.com', role: 'admin' },
]

const mockResearchGoals: ResearchGoal[] = [
  {
    id: 'RG-20260411-000001',
    title: '提升新能源汽车交付环节客户满意度',
    background:
      '当前品牌的新车交付满意度（NPS）有所下滑，用户反馈在交付中心等待时间过长，且交付顾问的专业度参死不齐。需要深入调研交付全链条，识别关键流失点。',
    researchQuestions: [
      '用户在交付中心的主要负面情绪来源是什么？',
      '交付过程中的哪些数字化工具（如APP）能显著提升体验？',
      '用户对交付讲解环节的深度需求有哪些？',
      '交付后的首周关怀对品牌忠诚度的影响？',
    ],
    expectedOutcomes:
      '形成交付流程标准化优化方案，预计将交付环节NPS提升15%，平均交付时长缩短20分钟。',
    dateRange: { start: '2026-05-01', end: '2026-06-30' },
    stakeholders: [mockUsers[0], mockUsers[1]],
    status: 'confirmed',
    projectStage: 'analysis',
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-05T14:30:00Z',
    createdBy: '1',
    confirmationTimeline: [
      {
        stakeholderId: '1',
        stakeholderName: '张明',
        status: 'agreed',
        confirmedAt: '2026-04-03T10:00:00Z',
      },
      {
        stakeholderId: '2',
        stakeholderName: '李华',
        status: 'agreed',
        confirmedAt: '2026-04-04T15:00:00Z',
      },
    ],
  },
  {
    id: 'RG-20260411-000002',
    title: '车机智驾系统首月用户体验调研',
    background:
      '新款车型上市后，智驾系统的开启率低于预期，部分用户反馈界面操作层级过多，且在复杂路况下系统的接管提示不够直观。',
    researchQuestions: [
      '新手用户对智驾系统（L2+）的信任门槛在哪里？',
      '车机SR界面对驾驶员的信心补益程度如何？',
      '用户在不同光线环境下的车机UI易读性反馈？',
    ],
    expectedOutcomes: '输出智驾HMI交互优化建议书，为下一版本OTA提供优先级指导。',
    dateRange: { start: '2026-05-15', end: '2026-07-15' },
    stakeholders: [mockUsers[2]],
    status: 'pending_review',
    projectStage: 'initiation',
    createdAt: '2026-04-08T09:00:00Z',
    updatedAt: '2026-04-08T09:00:00Z',
    createdBy: '2',
    confirmationTimeline: [{ stakeholderId: '3', stakeholderName: '王芳', status: 'pending' }],
  },
  {
    id: 'RG-20260411-000003',
    title: '充电桩报装及售后服务闭环调研',
    background:
      '用户购车后充电桩安装的响应速度直接影响用车信心，目前安装进度的透明度较低，用户询问频繁。',
    researchQuestions: [
      '报装流程在APP端的操作痛点有哪些？',
      '第三方服务商在安装过程中的服务规范度评价？',
      '故障报修后的平均上门维修时长预期？',
    ],
    expectedOutcomes: '充电服务全流程地图数字化改造方案。',
    dateRange: { start: '2026-06-01', end: '2026-08-01' },
    stakeholders: [],
    status: 'draft',
    projectStage: 'initiation',
    createdAt: '2026-04-10T11:00:00Z',
    updatedAt: '2026-04-10T11:00:00Z',
    createdBy: '1',
  },
]

const mockDemands: Demand[] = [
  {
    id: 'DM-20260401-000001',
    title: '销售反馈：意向客户试驾预约响应慢',
    description:
      '多位意向客户反馈在官网及APP申请试驾后，超过24小时没有专人联系，导致客户流向竞品品牌。建议增加试驾请求实时分发和自动跟进。',
    source: 'sales',
    urgency: 'high',
    status: 'in_pool',
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-02T10:00:00Z',
    createdBy: '1',
    tags: ['销售端', '客户转化', '响应速度'],
  },
  {
    id: 'DM-20260402-000002',
    title: '用户吐槽：车机导航经常在隧道内离线',
    description:
      '用户在官方APP社区反馈，车辆进入长隧道后，车机导航搜索不到信号且定位漂移，建议增加惯性导航算法支持。',
    source: 'feedback',
    urgency: 'medium',
    status: 'linked',
    linkedResearchGoalId: 'RG-20260411-000002',
    createdAt: '2026-04-02T14:00:00Z',
    updatedAt: '2026-04-05T10:00:00Z',
    createdBy: '2',
    tags: ['车机系统', '导航', '稳定性'],
  },
  {
    id: 'DM-20260403-000003',
    title: '服务站反馈：用户希望增加维保进度实时查看',
    description:
      '售后服务站调研发现，车主在维保期间希望能实时查看施工进度和实时直播，以减少等待焦虑，提升信任感。',
    source: 'service',
    urgency: 'medium',
    status: 'in_pool',
    createdAt: '2026-04-03T16:00:00Z',
    updatedAt: '2026-04-03T16:00:00Z',
    createdBy: '3',
    tags: ['售后服务', 'APP前端', '用户体验'],
  },
  {
    id: 'DM-20260404-000004',
    title: '访谈记录：智驾自动泊车识别率低',
    description:
      '在车主访谈中发现，在光线阴暗的地下车库，自动泊车（APA）经常无法正确识别车位线或将立柱识别为车辆，导致泊车失败。',
    source: 'interview',
    urgency: 'high',
    status: 'in_pool',
    createdAt: '2026-04-04T09:00:00Z',
    updatedAt: '2026-04-04T09:00:00Z',
    createdBy: '1',
    tags: ['自动泊车', '视觉识别', '核心痛点'],
  },
  {
    id: 'DM-20260405-000005',
    title: '用户反馈：APP端希望增加车辆预约加热/降温功能',
    description:
      '极寒和极热天气下，用户希望能在APP上更早预约座舱空调开启，目前单次开启的时长限制过短。',
    source: 'feedback',
    urgency: 'low',
    status: 'new',
    createdAt: '2026-04-05T11:00:00Z',
    updatedAt: '2026-04-05T11:00:00Z',
    createdBy: '2',
    tags: ['手机控车', '舒适度'],
  },
]

const mockAssessments: Assessment[] = []

const defaultStages: Stage[] = [
  {
    id: 'stage-1',
    name: '认知与选车',
    order: 0,
    color: '#6366F1',
    touchpoints: [],
    goal: '了解品牌及产品线，锁定心仪车型',
    behaviors: ['进店咨询', '官网预约试驾', '社交APP看车评'],
    innerThought: '这款新上市的混动车型油耗和空间适合接送孩子吗？',
    emotionScore: 4.2,
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-01T10:00:00Z',
  },
  {
    id: 'stage-2',
    name: '交付与启动',
    order: 1,
    color: '#8B5CF6',
    touchpoints: [],
    goal: '高效完成车辆交付，掌握基础使用方法',
    behaviors: ['车辆验收', '手续办理', '车机APP激活'],
    innerThought: '终于提车了，这些智能驾驶功能怎么开启？',
    emotionScore: 3.5,
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-01T10:00:00Z',
  },
  {
    id: 'stage-3',
    name: '日常用车',
    order: 2,
    color: '#EC4899',
    touchpoints: [],
    goal: '享受便捷驾驶体验，无缝接入智能座舱',
    behaviors: ['智驾操控', '语音交互', '手机远程控车'],
    innerThought: '车机地图要是能实时提醒油耗/电耗变化就好了。',
    emotionScore: 4.5,
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-01T10:00:00Z',
  },
  {
    id: 'stage-4',
    name: '售后与补能',
    order: 3,
    color: '#F59E0B',
    touchpoints: [],
    goal: '快速解决故障问题，便捷完成维保/充电',
    behaviors: ['在线报修', '到店维保', '查找充电设施'],
    innerThought: '预约的维保现在还没排上，进度能快点吗？',
    emotionScore: 2.8,
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-01T10:00:00Z',
  },
  {
    id: 'stage-5',
    name: '置换与推荐',
    order: 4,
    color: '#10B981',
    touchpoints: [],
    goal: '持续增购或向亲友推荐品牌',
    behaviors: ['旧车评估', '车主增换购', '分享车友俱乐部'],
    innerThought: '开了三年的旧车置换新车型能抵扣多少钱？',
    emotionScore: 4.0,
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-01T10:00:00Z',
  },
]

const mockExperienceMaps: ExperienceMap[] = [
  {
    id: 'EM-20260401-000001',
    name: '新能源汽车车主全旅程体验地图',
    description: '覆盖用户从选车购车、车辆交付、智能座舱使用到售后维保、置换增购的5大核心阶段',
    stages: defaultStages.map((s) => ({
      ...s,
      touchpoints: [
        {
          id: `tp-${s.id}-1`,
          stageId: s.id,
          name:
            s.id === 'stage-1'
              ? '预约全城试驾'
              : s.id === 'stage-2'
                ? '新车PDI交付检查'
                : s.id === 'stage-3'
                  ? '智驾辅助系统开启'
                  : s.id === 'stage-4'
                    ? '一键预约维保'
                    : '车主荐购积分计划',
          type: 'online' as const,
          description: '汽车行业各阶段的核心触点行为',
          order: 0,
          createdAt: '2026-04-01T10:00:00Z',
          updatedAt: '2026-04-01T10:00:00Z',
          ...(s.id === 'stage-4'
            ? {
                annotations: [
                  {
                    id: 'ann-1',
                    type: 'pain_point' as const,
                    description: '售后预约确认电话漏接率高，用户反馈无法直接在APP看实时工位',
                    severity: 4 as const,
                    impact: ['individual', 'department'] as const,
                    createdAt: '2026-04-02T10:00:00Z',
                    updatedAt: '2026-04-02T10:00:00Z',
                    createdBy: '1',
                  },
                ],
              }
            : { annotations: [] }),
        },
        {
          id: `tp-${s.id}-2`,
          stageId: s.id,
          name:
            s.id === 'stage-1'
              ? '官方APP搜索门店'
              : s.id === 'stage-2'
                ? '保险及金融方案确认'
                : s.id === 'stage-3'
                  ? '手机端远程OTA升级'
                  : s.id === 'stage-4'
                    ? '公桩扫码充电'
                    : '二手车官方回购评估',
          type: 'app' as const,
          order: 1,
          createdAt: '2026-04-01T10:00:00Z',
          updatedAt: '2026-04-01T10:00:00Z',
          annotations: [],
        },
      ],
    })),
    status: 'published',
    currentVersionId: 'v-1',
    versions: [
      {
        id: 'v-1',
        version: 'v1.0',
        status: 'published',
        publishedAt: '2026-04-05T10:00:00Z',
        publishedBy: '张明',
        data: { stages: [] },
        createdAt: '2026-04-01T10:00:00Z',
        comment: '初始版本发布',
      },
    ],
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-05T10:00:00Z',
    createdBy: '1',
  },
  {
    id: 'EM-20260402-000002',
    name: '车机智能座舱HMI专项旅程',
    description: '针对座舱娱乐、智能导航、语音交互及手动操控的专项用户旅程分析',
    stages: [
      {
        id: 'auto-stage-1',
        name: '座舱进入',
        order: 0,
        color: '#3B82F6',
        touchpoints: [
          {
            id: 'auto-tp-1',
            stageId: 'auto-stage-1',
            name: '车门开启与座椅记忆唤起',
            type: 'online',
            order: 0,
            createdAt: '2026-04-02T10:00:00Z',
            updatedAt: '2026-04-02T10:00:00Z',
            annotations: [
              {
                id: 'auto-ann-1',
                type: 'pain_point',
                description: '多人共享车辆时，座椅记忆自动调整响应慢，用户需频繁手动干预',
                severity: 3,
                impact: ['individual'],
                createdAt: '2026-04-03T10:00:00Z',
                updatedAt: '2026-04-03T10:00:00Z',
                createdBy: '2',
              },
            ],
          },
        ],
        createdAt: '2026-04-02T10:00:00Z',
        updatedAt: '2026-04-02T10:00:00Z',
      },
      {
        id: 'auto-stage-2',
        name: '智驾导航',
        order: 1,
        color: '#8B5CF6',
        touchpoints: [
          {
            id: 'auto-tp-2',
            stageId: 'auto-stage-2',
            name: '目的地语音呼叫',
            type: 'app',
            order: 0,
            createdAt: '2026-04-02T10:00:00Z',
            updatedAt: '2026-04-02T10:00:00Z',
            annotations: [],
          },
        ],
        createdAt: '2026-04-02T10:00:00Z',
        updatedAt: '2026-04-02T10:00:00Z',
      },
    ],
    status: 'draft',
    currentVersionId: 'auto-v-1',
    versions: [
      {
        id: 'auto-v-1',
        version: 'v0.1',
        status: 'draft',
        data: { stages: [] },
        createdAt: '2026-04-02T10:00:00Z',
      },
    ],
    createdAt: '2026-04-02T10:00:00Z',
    updatedAt: '2026-04-02T10:00:00Z',
    createdBy: '2',
  },
]

const mockInsightProjects: InsightProject[] = [
  {
    id: 'IP-20260401-000001',
    name: '车辆OTA升级仪式感及便利性提升',
    description: '调研用户对车辆系统升级过程中的UI引导、时间预估、升级后功能介绍的满意度',
    status: 'in_progress',
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-05T10:00:00Z',
    createdBy: '1',
  },
  {
    id: 'IP-20260402-000002',
    name: '智能泊车（APA/RPA）在高难度车库的性能边界洞察',
    description: '分析在狭窄、异形或光线不足车位下的泊车失败案例，改进规控方案',
    status: 'in_progress',
    createdAt: '2026-04-02T10:00:00Z',
    updatedAt: '2026-04-04T10:00:00Z',
    createdBy: '2',
  },
  {
    id: 'IP-20260403-000003',
    name: '“春季售后日”权益包转化效果分析',
    description: '评估售后保养包、空调清洗包对老客户回店率的拉动效果',
    status: 'completed',
    createdAt: '2026-04-03T10:00:00Z',
    updatedAt: '2026-04-10T10:00:00Z',
    createdBy: '1',
  },
]

// ----- Survey Mock Data -----
export const mockSurveyTemplates: SurveyTemplate[] = [
  {
    id: 'TPL-001',
    title: '购车体验用户满意度调研',
    coverImage:
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=400',
    category: 'user_research',
    industryTags: ['汽车', '销售服务'],
    usageCount: 1250,
    createdAt: '2026-03-10T10:00:00Z',
    questions: [
      {
        id: 'q1',
        type: 'single',
        title: '总体而言，您对本次购车体验满意吗？',
        required: true,
        options: [
          { id: 'o1', label: '非常满意', value: '5' },
          { id: 'o2', label: '比较满意', value: '4' },
          { id: 'o3', label: '一般', value: '3' },
          { id: 'o4', label: '不满意', value: '2' },
          { id: 'o5', label: '非常不满意', value: '1' },
        ],
      },
      {
        id: 'q2',
        type: 'text',
        title: '请问您对我们的销售顾问有什么改进建议？',
        required: false,
      },
    ],
  },
  {
    id: 'TPL-002',
    title: '新款车机智能座舱内测反馈',
    coverImage:
      'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=400',
    category: 'satisfaction',
    industryTags: ['汽车', '智能座舱'],
    usageCount: 890,
    createdAt: '2026-03-15T10:00:00Z',
    questions: [
      {
        id: 'q1',
        type: 'nps',
        title: '您有多大可能向朋友推荐我们的新版车机系统？',
        required: true,
      },
    ],
  },
]

export const mockQuestionBank: QuestionBankItem[] = [
  {
    id: 'QB-001',
    title: '用户净推荐值(NPS)',
    type: 'nps',
    tags: ['满意度', '口碑'],
    usageCount: 3420,
    categoryId: 'c1',
  },
  {
    id: 'QB-002',
    title: '购车主要考虑因素',
    type: 'multiple',
    options: [
      { id: '1', label: '价格', value: 'price' },
      { id: '2', label: '品牌', value: 'brand' },
      { id: '3', label: '科技感', value: 'tech' },
      { id: '4', label: '空间', value: 'space' },
    ],
    tags: ['购车决策', '多选'],
    usageCount: 2100,
    categoryId: 'c2',
  },
]

export const mockSurveys: Survey[] = [
  {
    id: 'SUR-20260410-001',
    title: '2026 春季车主自驾游意愿调查',
    description: '了解春季车主出行偏好，以策划后续车友会活动。',
    status: 'published',
    styles: {
      primaryColor: '#3B82F6',
      buttonColor: '#2563EB',
      backgroundType: 'color',
      backgroundColor: '#F3F4F6',
      titleFont: 'Inter',
      questionFont: 'Inter',
    },
    questions: [
      {
        id: 'q1',
        type: 'single',
        title: '您计划在春季期间进行自驾游吗？',
        required: true,
        options: [
          { id: 'o1', label: '有计划', value: 'yes' },
          { id: 'o2', label: '还在考虑', value: 'maybe' },
          { id: 'o3', label: '不打算', value: 'no' },
        ],
      },
    ],
    createdAt: '2026-04-10T10:00:00Z',
    updatedAt: '2026-04-10T11:00:00Z',
    tags: ['车主活动', '出游'],
    versions: [],
  },
]

export const mockAudiencePresets: AudiencePreset[] = [
  {
    id: 'PRE-001',
    name: '高价值活跃用户',
    tags: ['消费能力', '活跃度'],
    estimatedSize: 12500,
    status: 'published',
    description: '近30天内有购买行为且活跃度排名前10%的用户群体',
  },
  {
    id: 'PRE-002',
    name: '沉默准流失用户',
    tags: ['低活跃', '高价值'],
    estimatedSize: 3400,
    status: 'published',
    description: '超过90天未登录且历史消费金额大于5000元的用户',
  },
]

export const mockAudiencePackages: AudiencePackage[] = [
  {
    id: 'AP-001',
    name: '一线城市年轻女性',
    surveyId: 'SUR-20260410-001',
    status: 'valid',
    mode: 'basic',
    conditionGroups: [
      {
        id: 'cg1',
        logic: 'AND',
        conditions: [
          { id: 'c1', field: 'age', operator: 'in_range', value: [18, 5] },
          { id: 'c2', field: 'gender', operator: 'equals', value: 'female' },
          { id: 'c3', field: 'city_tier', operator: 'equals', value: '1' },
        ],
      },
    ],
    logicBetweenGroups: 'AND',
    estimatedSize: 8250,
    coveragePeriod: '2026-04-12',
    createdAt: '2026-04-11T10:00:00Z',
  },
]

export const mockDistributionTasks: DistributionTask[] = [
  {
    id: 'DT-001',
    surveyId: 'SUR-20260410-001',
    audiencePackageId: 'AP-001',
    channels: ['sms', 'email'],
    strategy: 'optimal',
    sendType: 'instant',
    status: 'completed',
    progress: 100,
    successCount: 8120,
    failedCount: 130,
    createdAt: '2026-04-12T09:00:00Z',
    completedAt: '2026-04-12T10:30:00Z',
  },
]

export const mockApi = {
  users: {
    async list(): Promise<User[]> {
      await delay(300)
      return mockUsers
    },
    async getCurrentUser(): Promise<User> {
      await delay(200)
      return mockUsers[0]
    },
  },

  researchGoals: {
    async list(params?: {
      status?: ResearchGoalStatus
      page?: number
      size?: number
    }): Promise<{ data: ResearchGoal[]; total: number }> {
      await delay(500)
      let filtered = [...mockResearchGoals]
      if (params?.status) {
        filtered = filtered.filter((g) => g.status === params.status)
      }
      return { data: filtered, total: filtered.length }
    },
    async get(id: string): Promise<ResearchGoal | null> {
      await delay(300)
      return mockResearchGoals.find((g) => g.id === id) || null
    },
    async create(input: Partial<ResearchGoal>): Promise<ResearchGoal> {
      await delay(500)
      const newGoal: ResearchGoal = {
        id: `RG-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(mockResearchGoals.length + 1).padStart(6, '0')}`,
        title: input.title || '',
        background: input.background || '',
        researchQuestions: input.researchQuestions || [],
        expectedOutcomes: input.expectedOutcomes || '',
        dateRange: input.dateRange || { start: '', end: '' },
        stakeholders: input.stakeholders || [],
        status: 'draft',
        projectStage: 'initiation',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: '1',
      }
      mockResearchGoals.unshift(newGoal)
      return newGoal
    },
    async update(id: string, input: Partial<ResearchGoal>): Promise<ResearchGoal> {
      await delay(400)
      const index = mockResearchGoals.findIndex((g) => g.id === id)
      if (index === -1) throw new Error('Research goal not found')
      mockResearchGoals[index] = {
        ...mockResearchGoals[index],
        ...input,
        updatedAt: new Date().toISOString(),
      }
      return mockResearchGoals[index]
    },
    async submitForReview(id: string): Promise<ResearchGoal> {
      await delay(500)
      const index = mockResearchGoals.findIndex((g) => g.id === id)
      if (index === -1) throw new Error('Research goal not found')
      mockResearchGoals[index] = {
        ...mockResearchGoals[index],
        status: 'pending_review',
        confirmationTimeline: mockResearchGoals[index].stakeholders.map((s) => ({
          stakeholderId: s.id,
          stakeholderName: s.name,
          stakeholderAvatar: s.avatar,
          status: 'pending',
        })),
        updatedAt: new Date().toISOString(),
      }
      return mockResearchGoals[index]
    },
    async confirm(
      id: string,
      stakeholderId: string,
      action: 'agree' | 'revision',
      comment?: string
    ): Promise<ResearchGoal> {
      await delay(400)
      const index = mockResearchGoals.findIndex((g) => g.id === id)
      if (index === -1) throw new Error('Research goal not found')
      const timeline = mockResearchGoals[index].confirmationTimeline || []
      const itemIndex = timeline.findIndex((t) => t.stakeholderId === stakeholderId)
      if (itemIndex !== -1) {
        timeline[itemIndex] = {
          ...timeline[itemIndex],
          status: action === 'agree' ? 'agreed' : 'revision_requested',
          comment,
          confirmedAt: new Date().toISOString(),
        }
      }
      const allAgreed = timeline.every((t) => t.status === 'agreed')
      if (allAgreed) {
        mockResearchGoals[index].status = 'confirmed'
      } else if (timeline.some((t) => t.status === 'revision_requested')) {
        mockResearchGoals[index].status = 'revision_required'
      }
      mockResearchGoals[index].confirmationTimeline = timeline
      mockResearchGoals[index].updatedAt = new Date().toISOString()
      return mockResearchGoals[index]
    },
    async delete(id: string): Promise<void> {
      await delay(300)
      const index = mockResearchGoals.findIndex((g) => g.id === id)
      if (index !== -1) {
        mockResearchGoals.splice(index, 1)
      }
    },
    async unlock(id: string): Promise<ResearchGoal> {
      await delay(400)
      const index = mockResearchGoals.findIndex((g) => g.id === id)
      if (index === -1) throw new Error('Research goal not found')
      mockResearchGoals[index] = {
        ...mockResearchGoals[index],
        status: 'unlocked',
        updatedAt: new Date().toISOString(),
      }
      return mockResearchGoals[index]
    },
  },

  demands: {
    async list(params?: {
      source?: DemandSource
      status?: DemandStatus
      keyword?: string
      page?: number
      size?: number
    }): Promise<{ data: Demand[]; total: number }> {
      await delay(500)
      let filtered = [...mockDemands]
      if (params?.source) {
        filtered = filtered.filter((d) => d.source === params.source)
      }
      if (params?.status) {
        filtered = filtered.filter((d) => d.status === params.status)
      }
      if (params?.keyword) {
        const kw = params.keyword.toLowerCase()
        filtered = filtered.filter(
          (d) => d.title.toLowerCase().includes(kw) || d.description.toLowerCase().includes(kw)
        )
      }
      return { data: filtered, total: filtered.length }
    },
    async get(id: string): Promise<Demand | null> {
      await delay(300)
      return mockDemands.find((d) => d.id === id) || null
    },
    async create(input: Partial<Demand>): Promise<Demand> {
      await delay(500)
      const newDemand: Demand = {
        id: `DM-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(mockDemands.length + 1).padStart(6, '0')}`,
        title: input.title || '',
        description: input.description || '',
        source: input.source || 'other',
        urgency: input.urgency || 'medium',
        status: 'new',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: '1',
      }
      mockDemands.unshift(newDemand)
      return newDemand
    },
    async checkDuplicate(
      title: string,
      description: string
    ): Promise<{
      hasDuplicates: boolean
      similarDemands: { id: string; title: string; similarity: number }[]
    }> {
      await delay(800)
      const similar = mockDemands.filter((d) => {
        const titleMatch = d.title.includes(title.slice(0, 10))
        const descMatch = d.description.slice(0, 50) === description.slice(0, 50)
        return titleMatch || descMatch
      })
      return {
        hasDuplicates: similar.length > 0,
        similarDemands: similar.map((d) => ({ id: d.id, title: d.title, similarity: 0.75 })),
      }
    },
    async merge(id: string, targetId: string): Promise<void> {
      await delay(400)
      const index = mockDemands.findIndex((d) => d.id === id)
      if (index !== -1) {
        mockDemands[index].status = 'merged'
        mockDemands[index].mergedInto = targetId
        mockDemands[index].updatedAt = new Date().toISOString()
      }
    },
    async close(id: string, reason: string): Promise<void> {
      await delay(400)
      const index = mockDemands.findIndex((d) => d.id === id)
      if (index !== -1) {
        mockDemands[index].status = 'closed'
        mockDemands[index].closedReason = reason
        mockDemands[index].closedBy = '1'
        mockDemands[index].closedAt = new Date().toISOString()
        mockDemands[index].updatedAt = new Date().toISOString()
      }
    },
    async approve(id: string): Promise<void> {
      await delay(400)
      const index = mockDemands.findIndex((d) => d.id === id)
      if (index !== -1) {
        mockDemands[index].status = 'in_pool'
        mockDemands[index].updatedAt = new Date().toISOString()
      }
    },
    async linkToResearchGoal(id: string, researchGoalId: string): Promise<void> {
      await delay(400)
      const index = mockDemands.findIndex((d) => d.id === id)
      if (index !== -1) {
        mockDemands[index].status = 'linked'
        mockDemands[index].linkedResearchGoalId = researchGoalId
        mockDemands[index].updatedAt = new Date().toISOString()
      }
    },
  },

  assessments: {
    async list(params?: {
      status?: AssessmentStatus
      page?: number
      size?: number
    }): Promise<{ data: Assessment[]; total: number }> {
      await delay(500)
      let filtered = [...mockAssessments]
      if (params?.status) {
        filtered = filtered.filter((a) => a.status === params.status)
      }
      return { data: filtered, total: filtered.length }
    },
    async get(id: string): Promise<Assessment | null> {
      await delay(300)
      return mockAssessments.find((a) => a.id === id) || null
    },
    async create(input: {
      targetType: 'demand' | 'research_goal'
      targetId: string
      targetTitle: string
      dimensions: {
        importance: { score: number; rationale: string }
        urgency: { score: number; rationale: string }
        feasibility: { score: number; rationale: string }
      }
    }): Promise<Assessment> {
      await delay(500)
      const weights = { importance: 0.4, urgency: 0.35, feasibility: 0.25 }
      const baseScore =
        (input.dimensions.importance.score * weights.importance +
          input.dimensions.urgency.score * weights.urgency +
          input.dimensions.feasibility.score * weights.feasibility) *
        10

      let recommendationIndex = Math.round(baseScore)
      let finalScore = baseScore
      if (input.dimensions.feasibility.score < 5) {
        finalScore = baseScore * 0.5
        recommendationIndex = Math.round(finalScore)
      }
      if (input.dimensions.urgency.score === 10) {
        finalScore = Math.min(100, baseScore * 1.2)
        recommendationIndex = Math.min(100, Math.round(baseScore * 1.2))
      }

      let zone: 'green' | 'yellow' | 'red'
      if (recommendationIndex >= 70) zone = 'green'
      else if (recommendationIndex >= 50) zone = 'yellow'
      else zone = 'red'

      let recommendation: Assessment['recommendation']
      if (recommendationIndex >= 75) recommendation = 'strongly_recommended'
      else if (recommendationIndex >= 60) recommendation = 'recommended'
      else if (recommendationIndex >= 45) recommendation = 'consider'
      else recommendation = 'not_recommended'

      const newAssessment: Assessment = {
        id: `AS-${uuidv4().slice(0, 8)}`,
        targetType: input.targetType,
        targetId: input.targetId,
        targetTitle: input.targetTitle,
        dimensions: {
          importance: {
            name: 'importance',
            label: 'Strategic Importance',
            score: input.dimensions.importance.score,
            rationale: input.dimensions.importance.rationale,
            description: 'Alignment with core quarterly objectives and KPI targets.',
          },
          urgency: {
            name: 'urgency',
            label: 'Market Urgency',
            score: input.dimensions.urgency.score,
            rationale: input.dimensions.urgency.rationale,
            description: 'Competitive pressure and window of opportunity for insights.',
          },
          feasibility: {
            name: 'feasibility',
            label: 'Execution Feasibility',
            score: input.dimensions.feasibility.score,
            rationale: input.dimensions.feasibility.rationale,
            description: 'Availability of data sources and specialized analytical talent.',
          },
        },
        baseScore,
        finalScore,
        recommendationIndex,
        zone,
        recommendation,
        aiSuggestion:
          zone === 'green'
            ? 'Proceed with High Priority'
            : zone === 'yellow'
              ? 'Consider Further Analysis'
              : 'Not Recommended at Current Stage',
        aiSummary: `The necessity score (${recommendationIndex}) is driven primarily by strategic importance (${input.dimensions.importance.score}) and market urgency (${input.dimensions.urgency.score}). Execution feasibility (${input.dimensions.feasibility.score}) ${input.dimensions.feasibility.score >= 7 ? 'is high, enabling rapid deployment.' : 'may require additional resource allocation.'}`,
        status: recommendationIndex >= 45 ? 'recommended' : 'not_recommended',
        similarHistoricalAssessments: [
          {
            id: 'HS-001',
            title: '二线城市年轻群体增购意愿调研',
            description: '分析存量车主在家庭成员增加后的车型升级偏好。',
            similarity: 92,
            date: 'OCT 2023',
            matchLevel: 'high',
            reportUrl: '#',
          },
          {
            id: 'HS-002',
            title: 'Q2 补能体验专项评估',
            description: '跨品牌公桩充电兼容性及APP支付稳定性研究。',
            similarity: 74,
            date: 'JUN 2023',
            matchLevel: 'medium',
            reportUrl: '#',
          },
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: '1',
      }
      mockAssessments.push(newAssessment)
      return newAssessment
    },
    async findSimilar(
      targetType: 'demand' | 'research_goal',
      _targetTitle: string
    ): Promise<
      {
        id: string
        title: string
        similarity: number
        date: string
        matchLevel: 'high' | 'medium' | 'low'
        description?: string
        reportUrl?: string
      }[]
    > {
      await delay(500)
      if (mockAssessments.filter((a) => a.targetType === targetType).length === 0) {
        return [
          {
            id: 'HS-001',
            title: '二线城市年轻群体增购意愿调研',
            description: '分析存量车主在家庭成员增加后的车型升级偏好。',
            similarity: 92,
            date: 'OCT 2023',
            matchLevel: 'high',
            reportUrl: '#',
          },
          {
            id: 'HS-002',
            title: 'Q2 补能体验专项评估',
            description: '跨品牌公桩充电兼容性及APP支付稳定性研究。',
            similarity: 74,
            date: 'JUN 2023',
            matchLevel: 'medium',
            reportUrl: '#',
          },
        ]
      }
      return mockAssessments
        .filter((a) => a.targetType === targetType)
        .slice(0, 2)
        .flatMap((a) => a.similarHistoricalAssessments || [])
        .slice(0, 2)
    },
  },

  experienceMaps: {
    async list(): Promise<ExperienceMap[]> {
      await delay(500)
      return [...mockExperienceMaps]
    },
    async get(id: string): Promise<ExperienceMap | null> {
      await delay(300)
      return mockExperienceMaps.find((m) => m.id === id) || null
    },
    async create(input: CreateExperienceMapInput): Promise<ExperienceMap> {
      await delay(500)
      const newMap: ExperienceMap = {
        id: `EM-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(mockExperienceMaps.length + 1).padStart(6, '0')}`,
        name: input.name,
        description: input.description,
        stages: (input.stages || []).map((s, idx) => ({
          ...s,
          id: `stage-${uuidv4().slice(0, 8)}`,
          order: idx,
          touchpoints: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        })),
        status: 'draft',
        currentVersionId: '',
        versions: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: '1',
      }
      mockExperienceMaps.unshift(newMap)
      return newMap
    },
    async update(id: string, input: Partial<ExperienceMap>): Promise<ExperienceMap> {
      await delay(400)
      const index = mockExperienceMaps.findIndex((m) => m.id === id)
      if (index === -1) throw new Error('Experience map not found')
      mockExperienceMaps[index] = {
        ...mockExperienceMaps[index],
        ...input,
        updatedAt: new Date().toISOString(),
      }
      return mockExperienceMaps[index]
    },
    async delete(id: string): Promise<void> {
      await delay(300)
      const index = mockExperienceMaps.findIndex((m) => m.id === id)
      if (index !== -1) {
        mockExperienceMaps.splice(index, 1)
      }
    },
    async clone(id: string): Promise<ExperienceMap> {
      await delay(500)
      const original = mockExperienceMaps.find((m) => m.id === id)
      if (!original) throw new Error('Experience map not found')
      const cloned: ExperienceMap = {
        ...JSON.parse(JSON.stringify(original)),
        id: `EM-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(mockExperienceMaps.length + 1).padStart(6, '0')}`,
        name: `${original.name} (副本)`,
        status: 'draft',
        currentVersionId: '',
        versions: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      mockExperienceMaps.unshift(cloned)
      return cloned
    },
    async addStage(mapId: string, input: CreateStageInput): Promise<Stage> {
      await delay(400)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      const newStage: Stage = {
        id: `stage-${uuidv4().slice(0, 8)}`,
        name: input.name,
        order: map.stages.length,
        color: input.color || '#6366F1',
        touchpoints: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      map.stages.push(newStage)
      map.updatedAt = new Date().toISOString()
      return newStage
    },
    async updateStage(mapId: string, stageId: string, input: Partial<Stage>): Promise<Stage> {
      await delay(400)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      const stageIndex = map.stages.findIndex((s) => s.id === stageId)
      if (stageIndex === -1) throw new Error('Stage not found')
      map.stages[stageIndex] = {
        ...map.stages[stageIndex],
        ...input,
        updatedAt: new Date().toISOString(),
      }
      map.updatedAt = new Date().toISOString()
      return map.stages[stageIndex]
    },
    async deleteStage(mapId: string, stageId: string): Promise<void> {
      await delay(300)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      map.stages = map.stages.filter((s) => s.id !== stageId)
      map.stages.forEach((s, idx) => {
        s.order = idx
      })
      map.updatedAt = new Date().toISOString()
    },
    async reorderStages(mapId: string, stageIds: string[]): Promise<void> {
      await delay(300)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      map.stages = stageIds
        .map((id) => map.stages.find((s) => s.id === id))
        .filter((s): s is Stage => s !== undefined)
        .map((s, idx) => ({ ...s, order: idx }))
      map.updatedAt = new Date().toISOString()
    },
    async addTouchpoint(mapId: string, input: CreateTouchpointInput): Promise<Touchpoint> {
      await delay(400)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      const stage = map.stages.find((s) => s.id === input.stageId)
      if (!stage) throw new Error('Stage not found')
      const newTouchpoint: Touchpoint = {
        id: `tp-${uuidv4().slice(0, 8)}`,
        stageId: input.stageId,
        name: input.name,
        type: input.type,
        description: input.description,
        annotations: [],
        order: stage.touchpoints.length,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      stage.touchpoints.push(newTouchpoint)
      map.updatedAt = new Date().toISOString()
      return newTouchpoint
    },
    async updateTouchpoint(
      mapId: string,
      touchpointId: string,
      input: Partial<Touchpoint>
    ): Promise<Touchpoint> {
      await delay(400)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      for (const stage of map.stages) {
        const tpIndex = stage.touchpoints.findIndex((t) => t.id === touchpointId)
        if (tpIndex !== -1) {
          stage.touchpoints[tpIndex] = {
            ...stage.touchpoints[tpIndex],
            ...input,
            updatedAt: new Date().toISOString(),
          }
          map.updatedAt = new Date().toISOString()
          return stage.touchpoints[tpIndex]
        }
      }
      throw new Error('Touchpoint not found')
    },
    async deleteTouchpoint(mapId: string, touchpointId: string): Promise<void> {
      await delay(300)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      for (const stage of map.stages) {
        const tpIndex = stage.touchpoints.findIndex((t) => t.id === touchpointId)
        if (tpIndex !== -1) {
          stage.touchpoints.splice(tpIndex, 1)
          stage.touchpoints.forEach((t, idx) => {
            t.order = idx
          })
          map.updatedAt = new Date().toISOString()
          return
        }
      }
    },
    async updateAnnotation(
      mapId: string,
      touchpointId: string,
      annotation: Annotation
    ): Promise<Touchpoint> {
      await delay(400)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      for (const stage of map.stages) {
        const tp = stage.touchpoints.find((t) => t.id === touchpointId)
        if (tp) {
          const index = tp.annotations.findIndex((a) => a.id === annotation.id)
          if (index >= 0) {
            tp.annotations[index] = annotation
          } else {
            tp.annotations.push(annotation)
          }
          tp.updatedAt = new Date().toISOString()
          map.updatedAt = new Date().toISOString()
          return tp
        }
      }
      throw new Error('Touchpoint not found')
    },
    async removeAnnotation(
      mapId: string,
      touchpointId: string,
      annotationId: string
    ): Promise<Touchpoint> {
      await delay(400)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      for (const stage of map.stages) {
        const tp = stage.touchpoints.find((t) => t.id === touchpointId)
        if (tp) {
          tp.annotations = tp.annotations.filter((a) => a.id !== annotationId)
          tp.updatedAt = new Date().toISOString()
          map.updatedAt = new Date().toISOString()
          return tp
        }
      }
      throw new Error('Touchpoint not found')
    },
    async bindTouchpoint(
      mapId: string,
      touchpointId: string,
      input: { projectId: string; insightIds: string[] }
    ): Promise<Touchpoint> {
      await delay(400)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      const project = mockInsightProjects.find((p) => p.id === input.projectId)
      if (!project) throw new Error('Insight project not found')
      for (const stage of map.stages) {
        const tp = stage.touchpoints.find((t) => t.id === touchpointId)
        if (tp) {
          tp.binding = {
            projectId: input.projectId,
            projectName: project.name,
            insightIds: input.insightIds,
            boundAt: new Date().toISOString(),
            boundBy: '1',
          }
          tp.updatedAt = new Date().toISOString()
          map.updatedAt = new Date().toISOString()
          return tp
        }
      }
      throw new Error('Touchpoint not found')
    },
    async unbindTouchpoint(mapId: string, touchpointId: string): Promise<Touchpoint> {
      await delay(400)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      for (const stage of map.stages) {
        const tp = stage.touchpoints.find((t) => t.id === touchpointId)
        if (tp) {
          tp.binding = undefined
          tp.updatedAt = new Date().toISOString()
          map.updatedAt = new Date().toISOString()
          return tp
        }
      }
      throw new Error('Touchpoint not found')
    },
    async publish(mapId: string, input: { comment?: string }): Promise<ExperienceMap> {
      await delay(500)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      const versionNumber = `v${map.versions.length + 1}.0`
      const newVersion: MapVersion = {
        id: `${map.id}-v${map.versions.length + 1}`,
        version: versionNumber,
        status: 'published',
        publishedAt: new Date().toISOString(),
        publishedBy: '张明',
        data: { stages: JSON.parse(JSON.stringify(map.stages)) },
        createdAt: new Date().toISOString(),
        comment: input.comment,
      }
      map.versions.push(newVersion)
      map.currentVersionId = newVersion.id
      map.status = 'published'
      map.updatedAt = new Date().toISOString()
      return map
    },
    async restoreVersion(mapId: string, versionId: string): Promise<ExperienceMap> {
      await delay(500)
      const map = mockExperienceMaps.find((m) => m.id === mapId)
      if (!map) throw new Error('Experience map not found')
      const version = map.versions.find((v) => v.id === versionId)
      if (!version) throw new Error('Version not found')
      map.stages = JSON.parse(JSON.stringify(version.data.stages))
      map.currentVersionId = versionId
      map.updatedAt = new Date().toISOString()
      return map
    },
  },

  insightProjects: {
    async list(): Promise<InsightProject[]> {
      await delay(300)
      return [...mockInsightProjects]
    },
    async get(id: string): Promise<InsightProject | null> {
      await delay(200)
      return mockInsightProjects.find((p) => p.id === id) || null
    },
  },

  surveys: {
    async list(params?: {
      status?: string
      keyword?: string
    }): Promise<{ data: Survey[]; total: number }> {
      await delay(500)
      let filtered = [...mockSurveys]
      if (params?.status) {
        filtered = filtered.filter((s) => s.status === params.status)
      }
      if (params?.keyword) {
        filtered = filtered.filter((s) => s.title.includes(params.keyword!))
      }
      return { data: filtered, total: filtered.length }
    },
    async get(id: string): Promise<Survey | null> {
      await delay(300)
      return mockSurveys.find((s) => s.id === id) || null
    },
    async create(survey: Partial<Survey>): Promise<Survey> {
      await delay(500)
      const newSurvey = {
        title: '',
        description: '',
        status: 'draft',
        questions: [],
        styles: {
          primaryColor: '#3B82F6',
          buttonColor: '#2563EB',
          backgroundType: 'color',
          backgroundColor: '#FFFFFF',
          titleFont: 'Inter',
          questionFont: 'Inter',
        },
        ...survey,
        id: `SUR-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${uuidv4().slice(0, 4)}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as Survey
      mockSurveys.unshift(newSurvey)
      return newSurvey
    },
    async listTemplates(): Promise<SurveyTemplate[]> {
      await delay(400)
      return [...mockSurveyTemplates]
    },
    async listQuestionBank(params?: { keyword?: string }): Promise<QuestionBankItem[]> {
      await delay(400)
      if (params?.keyword) {
        return mockQuestionBank.filter((q) => q.title.includes(params.keyword!))
      }
      return [...mockQuestionBank]
    },
    async checkCompliance(survey: Survey): Promise<{
      passed: boolean
      violations: { rule: string; details: string; questionId?: string }[]
    }> {
      await delay(800) // Simulate check
      const violations: any[] = []
      const sensitiveWords = ['涉政', '违法', '敏感词汇Test']
      survey.questions.forEach((q) => {
        sensitiveWords.forEach((word) => {
          if (q.title.includes(word) || q.description?.includes(word)) {
            violations.push({
              rule: '包含敏感词汇',
              details: `检测到敏感词：[${word}]`,
              questionId: q.id,
            })
          }
        })
      })
      return {
        passed: violations.length === 0,
        violations,
      }
    },
    async setStatus(id: string, status: any): Promise<void> {
      await delay(300)
      const survey = mockSurveys.find((s) => s.id === id)
      if (survey) survey.status = status
    },
  },

  distribution: {
    async listPackages(surveyId: string): Promise<AudiencePackage[]> {
      await delay(400)
      return mockAudiencePackages.filter((p) => p.surveyId === surveyId)
    },
    async getPackage(id: string): Promise<AudiencePackage | null> {
      await delay(300)
      return mockAudiencePackages.find((p) => p.id === id) || null
    },
    async savePackage(pkg: AudiencePackage): Promise<AudiencePackage> {
      await delay(600)
      const index = mockAudiencePackages.findIndex((p) => p.id === pkg.id)
      if (index >= 0) {
        mockAudiencePackages[index] = pkg
      } else {
        mockAudiencePackages.unshift(pkg)
      }
      return pkg
    },
    async listPresets(): Promise<AudiencePreset[]> {
      await delay(400)
      return [...mockAudiencePresets]
    },
    async calculateScale(_conditions: any): Promise<{ size: number; period: string }> {
      await delay(800)
      return {
        size: Math.floor(Math.random() * 10000) + 500,
        period: '2026-04-12',
      }
    },
    async listTasks(surveyId: string): Promise<DistributionTask[]> {
      await delay(400)
      return mockDistributionTasks.filter((t) => t.surveyId === surveyId)
    },
    async createTask(task: Partial<DistributionTask>): Promise<DistributionTask> {
      await delay(1000)
      const newTask = {
        ...task,
        id: `DT-${uuidv4().slice(0, 8)}`,
        status: 'sending',
        progress: 0,
        successCount: 0,
        failedCount: 0,
        createdAt: new Date().toISOString(),
      } as DistributionTask
      mockDistributionTasks.unshift(newTask)

      // Simulate progress
      setTimeout(() => {
        const t = mockDistributionTasks.find((it) => it.id === newTask.id)
        if (t) {
          t.status = 'completed'
          t.progress = 100
          t.successCount = Math.floor(Math.random() * 5000)
          t.completedAt = new Date().toISOString()
        }
      }, 5000)

      return newTask
    },
    async getMatchingReport(_audienceId: string, strategy: string): Promise<MatchingReport> {
      await delay(1200)
      const size = 8250
      const channels: ChannelType[] = ['app_push', 'wechat', 'in_app', 'email', 'sms']

      let rates = [0.65, 0.25, 0.08, 0.02, 0]
      if (strategy === 'cost') {
        rates = [0.1, 0.1, 0.6, 0.15, 0.05]
      } else if (strategy === 'full') {
        rates = [0.4, 0.3, 0.1, 0.1, 0.1]
      }

      return {
        audienceSize: size,
        matchingRate: 98.2,
        estimatedRecoveryRate: 15.6,
        channelDistribution: channels.map((c, i) => ({
          channel: c,
          count: Math.floor(size * rates[i]),
          percentage: rates[i] * 100,
        })),
      }
    },
  },

  dataCollection: {
    async listResponses(surveyId: string): Promise<any[]> {
      await delay(600)
      const responses = Array.from({ length: 20 }).map((_, i) => ({
        id: `RES-${surveyId}-${i + 1}`,
        surveyId,
        responderId: `USER-${1000 + i}`,
        responderName: `用户_${1000 + i}`,
        channel: i % 3 === 0 ? 'wechat' : i % 3 === 1 ? 'sms' : 'email',
        status: i % 5 === 0 ? 'RAW' : 'STORED',
        submitTime: new Date(Date.now() - Math.random() * 86400000).toISOString(),
        duration: Math.floor(Math.random() * 300) + 10,
        data: { q1: 'yes', q2: 'Some feedback' },
        qualityScore: Math.floor(Math.random() * 40) + 60,
        tags: i % 4 === 0 ? ['高价值用户'] : [],
      }))
      return responses
    },

    async getRules(_surveyId: string): Promise<any[]> {
      await delay(300)
      return [
        {
          id: 'R1',
          name: '缺失值填充',
          type: 'missing_value',
          description: '对数值字段填充中位数',
          enabled: true,
          priority: 1,
          config: {},
        },
        {
          id: 'R2',
          name: '异常值识别',
          type: 'outlier',
          description: '基于3σ原则识别异常值',
          enabled: true,
          priority: 2,
          config: {},
        },
        {
          id: 'R3',
          name: '完成时长校验',
          type: 'duration',
          description: '完成时间<20%中位数的标记为疑似乱答',
          enabled: true,
          priority: 3,
          config: {},
        },
      ]
    },

    async applyCleansing(surveyId: string): Promise<any> {
      await delay(1500)
      const responses = await this.dataCollection.listResponses(surveyId)
      const updatedResponses = responses.map((r) => ({
        ...r,
        status: 'CLEANED' as any,
        qualityScore: Math.min(100, (r.qualityScore || 80) + 5),
      }))

      const report = {
        surveyId,
        completeness: 0.98,
        consistency: 0.96,
        accuracy: 0.95,
        timeliness: 0.99,
        overallScore: 97,
        sampleCount: responses.length,
        cleansedCount: responses.length,
        unqualifiedCount: 0,
        updatedAt: new Date().toISOString(),
      }

      return { report, updatedResponses }
    },

    async getStats(surveyId: string): Promise<any> {
      await delay(500)
      return {
        surveyId,
        targetCount: 1000,
        currentCount: 450,
        dailyTrend: Array.from({ length: 7 }).map((_, i) => ({
          date: `2026-04-0${6 + i}`,
          count: 50 + Math.floor(Math.random() * 30),
        })),
        channelDistribution: [
          { channel: 'wechat', count: 200 },
          { channel: 'sms', count: 150 },
          { channel: 'email', count: 100 },
        ],
        statusDistribution: [
          { status: 'valid', count: 420 },
          { status: 'invalid', count: 30 },
        ],
        estimatedCompletionTime: '2026-04-18',
      }
    },

    async getQualityReport(surveyId: string): Promise<any> {
      await delay(300)
      return {
        surveyId,
        completeness: 0.95,
        consistency: 0.92,
        accuracy: 0.9,
        timeliness: 0.98,
        overallScore: 94,
        sampleCount: 450,
        cleansedCount: 450,
        unqualifiedCount: 0,
        updatedAt: new Date().toISOString(),
      }
    },

    async createExportTask(surveyId: string, config: any): Promise<any> {
      await delay(800)
      return {
        id: `EXP-${uuidv4().slice(0, 8)}`,
        surveyId,
        name: `问卷数据导出_${new Date().toISOString().slice(0, 10)}`,
        format: config.format || 'xlsx',
        status: 'GENERATING',
        progress: 10,
        createdAt: new Date().toISOString(),
        createdBy: '1',
      }
    },

    async listExportTasks(surveyId: string): Promise<any[]> {
      await delay(400)
      return [
        {
          id: `EXP-PREV`,
          surveyId,
          name: '历史数据导出_2026-04-10',
          format: 'xlsx',
          status: 'READY',
          progress: 100,
          downloadUrl: '#',
          expiryTime: new Date(Date.now() + 86400000).toISOString(),
          createdAt: '2026-04-10T10:00:00Z',
          createdBy: '1',
        },
      ]
    },

    async listArchives(surveyId: string): Promise<any[]> {
      await delay(400)
      return [
        {
          id: `ARC-001`,
          surveyId,
          surveyTitle: '2025年度用户满意度调研',
          archiveDate: '2026-01-15',
          recordCount: 5000,
          fileSize: '1.2MB',
          status: 'ARCHIVED',
          retentionUntil: '2029-01-15',
        },
      ]
    },
  },

  dataProcessing: {
    async getDataSources(): Promise<DataSource[]> {
      await delay(500)
      return mockDataSources
    },

    async createDataAccess(data: Partial<DataSource>): Promise<DataSource> {
      await delay(500)
      const newSource: DataSource = {
        id: `DS-${uuidv4().slice(0, 8)}`,
        name: data.name || '新建数据源',
        type: data.type || 'platform',
        status: 'pending',
        recordCount: 0,
        accessTime: new Date().toISOString(),
        config: data.config,
      }
      mockDataSources.unshift(newSource)
      return newSource
    },

    async updateDataAccess(id: string, data: Partial<DataSource>): Promise<DataSource> {
      await delay(400)
      const index = mockDataSources.findIndex((ds) => ds.id === id)
      if (index === -1) throw new Error('Data source not found')
      mockDataSources[index] = { ...mockDataSources[index], ...data }
      return mockDataSources[index]
    },

    async deleteDataAccess(id: string): Promise<void> {
      await delay(300)
      const index = mockDataSources.findIndex((ds) => ds.id === id)
      if (index !== -1) mockDataSources.splice(index, 1)
    },

    async previewData(_id: string): Promise<Record<string, unknown>[]> {
      await delay(600)
      return mockPreviewData
    },

    async mapFields(_id: string, mapping: FieldMapping[]): Promise<FieldMapping[]> {
      await delay(400)
      return mapping.map((m) => ({ ...m, mapped: true }))
    },

    async executeAccess(id: string): Promise<DataSource> {
      await delay(800)
      const index = mockDataSources.findIndex((ds) => ds.id === id)
      if (index === -1) throw new Error('Data source not found')
      mockDataSources[index].status = 'connected'
      mockDataSources[index].recordCount = Math.floor(Math.random() * 10000) + 1000
      return mockDataSources[index]
    },

    async getQualityScore(_dataSourceId: string): Promise<QualityScore> {
      await delay(500)
      return {
        total: 78,
        completeness: 85,
        duplicationRate: 12,
        standardizationRate: 72,
        validity: 83,
      }
    },

    async getDataProblems(_dataSourceId: string): Promise<DataProblem[]> {
      await delay(500)
      return [
        { type: 'missing', field: 'age', affectedRows: 234, suggestion: '使用均值填充' },
        { type: 'duplicate', field: 'user_id', affectedRows: 89, suggestion: '删除重复记录' },
        { type: 'out_of_range', field: 'score', affectedRows: 45, suggestion: '标记为异常值' },
        { type: 'format_error', field: 'phone', affectedRows: 28, suggestion: '标准化格式' },
      ]
    },

    async getCleaningRules(): Promise<CleaningRuleConfig[]> {
      await delay(300)
      return [
        { rule: 'remove_duplicates', enabled: true },
        { rule: 'fill_missing_numeric', enabled: true, options: { method: 'mean' } },
        { rule: 'fill_missing_enum', enabled: true, options: { method: 'mode' } },
        { rule: 'mark_anomalies', enabled: true },
        { rule: 'standardize_format', enabled: false },
      ]
    },

    async previewCleaning(
      _dataSourceId: string,
      _rules: CleaningRuleConfig[]
    ): Promise<CleaningResult> {
      await delay(600)
      return {
        removedDuplicates: 89,
        filledMissing: 234,
        markedAnomalies: 45,
        standardized: 28,
        previewData: mockPreviewData.slice(0, 5),
      }
    },

    async executeCleaning(
      dataSourceId: string,
      rules: CleaningRuleConfig[]
    ): Promise<CleaningResult> {
      await delay(1000)
      const result: CleaningResult = {
        removedDuplicates: 89,
        filledMissing: 234,
        markedAnomalies: 45,
        standardized: 28,
      }
      mockCleaningHistory.unshift({
        id: `CH-${uuidv4().slice(0, 8)}`,
        dataSourceId,
        timestamp: new Date().toISOString(),
        rules,
        result,
        rollbackAvailable: true,
      })
      return result
    },

    async rollbackCleaning(dataSourceId: string): Promise<void> {
      await delay(500)
      const index = mockCleaningHistory.findIndex((h) => h.dataSourceId === dataSourceId)
      if (index !== -1) {
        mockCleaningHistory[index].rollbackAvailable = false
      }
    },

    async getCharts(projectId: string): Promise<ChartConfig[]> {
      await delay(400)
      return mockCharts.filter((c) => c.dataSourceId === projectId || !projectId)
    },

    async createChart(data: Partial<ChartConfig>): Promise<ChartConfig> {
      await delay(500)
      const newChart: ChartConfig = {
        id: `CHT-${uuidv4().slice(0, 8)}`,
        name: data.name || '新建图表',
        type: data.type || 'bar',
        dataSourceId: data.dataSourceId || '',
        xAxis: data.xAxis,
        yAxis: data.yAxis,
        theme: 'default',
      }
      mockCharts.unshift(newChart)
      return newChart
    },

    async updateChart(id: string, data: Partial<ChartConfig>): Promise<ChartConfig> {
      await delay(400)
      const index = mockCharts.findIndex((c) => c.id === id)
      if (index === -1) throw new Error('Chart not found')
      mockCharts[index] = { ...mockCharts[index], ...data }
      return mockCharts[index]
    },

    async deleteChart(id: string): Promise<void> {
      await delay(300)
      const index = mockCharts.findIndex((c) => c.id === id)
      if (index !== -1) mockCharts.splice(index, 1)
    },

    async exportChart(_id: string, _format: string): Promise<string> {
      await delay(600)
      return 'https://example.com/exports/chart.pdf'
    },

    async executeSlice(_dataSourceId: string, conditions: ConditionGroup[]): Promise<SliceResult> {
      await delay(800)
      const matchedCount = Math.floor(Math.random() * 5000) + 500
      return {
        sliceId: `SL-${uuidv4().slice(0, 8)}`,
        name: '用户分群结果',
        conditions,
        matchedCount,
        matchedPercent: (matchedCount / 10000) * 100,
        metrics: {
          satisfaction: 4.2,
          nps: 35,
          activity: 72,
        },
      }
    },

    async compareSlices(sliceA: SliceResult, sliceB: SliceResult): Promise<CompareResult> {
      await delay(600)
      return {
        sliceA,
        sliceB,
        differences: Object.keys(sliceA.metrics).reduce(
          (acc, key) => {
            const valA = sliceA.metrics[key]
            const valB = sliceB.metrics[key] || 0
            acc[key] = {
              valueA: valA,
              valueB: valB,
              diff: valA - valB,
              diffPercent: ((valA - valB) / valB) * 100,
            }
            return acc
          },
          {} as CompareResult['differences']
        ),
      }
    },

    async getCommonSlices(): Promise<CommonSlice[]> {
      await delay(400)
      return mockCommonSlices
    },

    async saveSlice(slice: CommonSlice): Promise<CommonSlice> {
      await delay(500)
      const index = mockCommonSlices.findIndex((s) => s.id === slice.id)
      if (index >= 0) {
        mockCommonSlices[index] = { ...slice, updatedAt: new Date().toISOString() }
      } else {
        mockCommonSlices.unshift({
          ...slice,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        })
      }
      return slice
    },

    async deleteSlice(id: string): Promise<void> {
      await delay(300)
      const index = mockCommonSlices.findIndex((s) => s.id === id)
      if (index !== -1) mockCommonSlices.splice(index, 1)
    },

    async analyzeInsights(dataRange: DataRange): Promise<AnalysisResult> {
      await delay(1500)
      return {
        id: `AR-${uuidv4().slice(0, 8)}`,
        dataRange,
        conclusions: mockConclusions,
        dimensionCoverage: [
          { dimension: '用户群体', coverage: 85 },
          { dimension: '产品功能', coverage: 72 },
          { dimension: '使用场景', coverage: 68 },
          { dimension: '情感倾向', coverage: 90 },
        ],
        createdAt: new Date().toISOString(),
      }
    },

    async updateConclusion(
      id: string,
      data: Partial<InsightConclusion>
    ): Promise<InsightConclusion> {
      await delay(400)
      const index = mockConclusions.findIndex((c) => c.id === id)
      if (index === -1) throw new Error('Conclusion not found')
      mockConclusions[index] = {
        ...mockConclusions[index],
        ...data,
        status: 'modified',
        modifiedAt: new Date().toISOString(),
      }
      return mockConclusions[index]
    },

    async confirmConclusion(id: string): Promise<InsightConclusion> {
      await delay(400)
      const index = mockConclusions.findIndex((c) => c.id === id)
      if (index === -1) throw new Error('Conclusion not found')
      mockConclusions[index] = {
        ...mockConclusions[index],
        status: 'confirmed',
        confirmedAt: new Date().toISOString(),
      }
      return mockConclusions[index]
    },

    async syncToReport(conclusionIds: string[]): Promise<{ synced: number; reportId: string }> {
      await delay(600)
      return { synced: conclusionIds.length, reportId: `RPT-${uuidv4().slice(0, 8)}` }
    },

    async getResources(projectId: string): Promise<SavedResource[]> {
      await delay(400)
      return mockResources.filter((r) => r.projectId === projectId || !projectId)
    },

    async createResource(data: Partial<SavedResource>): Promise<SavedResource> {
      await delay(500)
      const newResource: SavedResource = {
        id: `RES-${uuidv4().slice(0, 8)}`,
        name: data.name || '未命名资源',
        type: data.type || 'full_analysis',
        status: 'draft',
        projectId: data.projectId || '',
        content: data.content || {},
        tags: data.tags || [],
        shareMethod: 'private',
        version: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      mockResources.unshift(newResource)
      return newResource
    },

    async updateResource(id: string, data: Partial<SavedResource>): Promise<SavedResource> {
      await delay(400)
      const index = mockResources.findIndex((r) => r.id === id)
      if (index === -1) throw new Error('Resource not found')
      mockResources[index] = {
        ...mockResources[index],
        ...data,
        updatedAt: new Date().toISOString(),
      }
      return mockResources[index]
    },

    async deleteResource(id: string): Promise<void> {
      await delay(300)
      const index = mockResources.findIndex((r) => r.id === id)
      if (index !== -1) mockResources.splice(index, 1)
    },

    async generateShareLink(resourceId: string): Promise<string> {
      await delay(500)
      return `https://example.com/share/${resourceId}?token=${uuidv4().slice(0, 8)}`
    },

    async getResourceVersions(resourceId: string): Promise<ResourceVersion[]> {
      await delay(400)
      const resource = mockResources.find((r) => r.id === resourceId)
      return resource?.versions || []
    },

    async rollbackVersion(resourceId: string, version: number): Promise<SavedResource> {
      await delay(500)
      const index = mockResources.findIndex((r) => r.id === resourceId)
      if (index === -1) throw new Error('Resource not found')
      mockResources[index].version = version
      return mockResources[index]
    },

    async executeCompare(
      _config: CompareConfig
    ): Promise<{ results: CompareResultItem[]; insights: CompareInsight[] }> {
      await delay(1200)
      return {
        results: mockCompareResults,
        insights: mockCompareInsights,
      }
    },

    async exportCompareReport(): Promise<string> {
      await delay(600)
      return 'https://example.com/exports/comparison.pdf'
    },
  },

  reports: {
    async list(): Promise<InsightReport[]> {
      await delay(500)
      return mockInsightReports
    },
    async get(id: string): Promise<InsightReport | null> {
      await delay(300)
      return mockInsightReports.find((r) => r.id === id) || null
    },
    async create(input: Partial<InsightReport>): Promise<InsightReport> {
      await delay(1200)
      const newReport: InsightReport = {
        id: `RPT-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(mockInsightReports.length + 1).padStart(3, '0')}`,
        title: input.title || '未命名报告',
        description: input.description || '',
        status: 'published',
        analysisId: input.analysisId || '',
        templateId: input.templateId,
        sections: input.sections || [],
        tags: input.tags || [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: '1',
        version: '1.0',
        viewCount: 0,
        shareCount: 0,
      }
      mockInsightReports.unshift(newReport)
      return newReport
    },
    async generateAIReport(analysisId: string, config: any): Promise<InsightReport> {
      await delay(3000) // Simulate AI processing
      const analysis = mockResources.find(r => r.id === 'RES-001')
      const newReport: InsightReport = {
        id: `RPT-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(mockInsightReports.length + 1).padStart(3, '0')}`,
        title: config.title || 'AI 智能洞察报告',
        description: '由 AI 自动生成，基于分析结果 ' + analysisId,
        status: 'published',
        analysisId: analysisId,
        sections: [
          {
            id: 's1',
            title: '报告摘要',
            type: 'summary',
            content: '本次调研覆盖了 8562 名用户，核心发现显示高活跃用户的满意度显著高于平均水平。',
          },
          {
            id: 's2',
            title: '用户满意度分布',
            type: 'chart',
            chartId: 'CHT-001',
            content: '基于满意度指标的分布情况。',
          },
          {
            id: 's3',
            title: '核心洞察',
            type: 'conclusion',
            insights: mockConclusions.slice(0, 2),
            content: '以下是本次分析挖掘出的关键结论。',
          },
        ],
        tags: ['AI 生成', '智能分析'],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: '1',
        version: '1.0',
        viewCount: 0,
        shareCount: 0,
      }
      mockInsightReports.unshift(newReport)
      return newReport
    },
    async export(config: ExportConfig): Promise<ExportHistory> {
      await delay(2000)
      const history: ExportHistory = {
        id: uuidv4(),
        reportId: config.reportId,
        userId: '1',
        format: config.format,
        status: 'success',
        fileUrl: `https://example.com/exports/report_${config.reportId}.${config.format}`,
        fileSize: 1024 * 1024 * 2.5,
        createdAt: new Date().toISOString(),
      }
      mockExportHistory.unshift(history)
      return history
    },
    async listTemplates(): Promise<ReportTemplate[]> {
      await delay(400)
      return mockReportTemplates
    },
    async listAnnotations(reportId: string): Promise<Annotation[]> {
      await delay(300)
      return mockAnnotations.filter(a => a.reportId === reportId)
    },
    async addAnnotation(input: Partial<Annotation>): Promise<Annotation> {
      await delay(400)
      const newAnnotation: Annotation = {
        id: uuidv4(),
        reportId: input.reportId!,
        userId: '1',
        content: input.content || '',
        position: input.position!,
        mentions: input.mentions || [],
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      mockAnnotations.push(newAnnotation)
      return newAnnotation
    },
    async updateAnnotationStatus(id: string, status: AnnotationStatus): Promise<void> {
      await delay(300)
      const ann = mockAnnotations.find(a => a.id === id)
      if (ann) ann.status = status
    }
  },
}

const mockDataSources: DataSource[] = [
  {
    id: 'DS-001',
    name: '2026春季用户调研数据',
    type: 'platform',
    status: 'confirmed',
    recordCount: 8562,
    accessTime: '2026-04-10T09:00:00Z',
    lastSyncTime: '2026-04-12T08:00:00Z',
    config: { projectId: 'RG-20260411-000001' },
  },
  {
    id: 'DS-002',
    name: '车机埋点数据_Q1',
    type: 'database',
    status: 'connected',
    recordCount: 124580,
    accessTime: '2026-03-15T10:00:00Z',
    lastSyncTime: '2026-04-01T00:00:00Z',
    config: { connectionString: 'postgres://example.com/telemetry' },
  },
  {
    id: 'DS-003',
    name: '售后满意度回访数据',
    type: 'file',
    status: 'mapping',
    recordCount: 2340,
    accessTime: '2026-04-08T14:00:00Z',
    config: { fileName: 'satisfaction_survey_2026q1.xlsx', fileSize: 2457600 },
  },
]

const mockPreviewData: Record<string, unknown>[] = [
  { user_id: 'U001', age: 32, gender: 'male', satisfaction: 4.5, nps: 9, activity: 78 },
  { user_id: 'U002', age: 28, gender: 'female', satisfaction: 4.2, nps: 8, activity: 65 },
  { user_id: 'U003', age: 45, gender: 'male', satisfaction: 3.8, nps: 6, activity: 45 },
  { user_id: 'U004', age: 35, gender: 'female', satisfaction: 4.7, nps: 10, activity: 89 },
  { user_id: 'U005', age: 29, gender: 'male', satisfaction: 4.0, nps: 7, activity: 72 },
]

const mockCleaningHistory: CleaningHistoryItem[] = []

const mockCharts: ChartConfig[] = [
  {
    id: 'CHT-001',
    name: '用户满意度分布',
    type: 'bar',
    dataSourceId: 'DS-001',
    xAxis: 'satisfaction',
    yAxis: ['count'],
    theme: 'default',
  },
  {
    id: 'CHT-002',
    name: 'NPS趋势',
    type: 'line',
    dataSourceId: 'DS-001',
    xAxis: 'date',
    yAxis: ['nps'],
    theme: 'default',
  },
]

const mockCommonSlices: CommonSlice[] = [
  {
    id: 'CS-001',
    name: '高价值活跃用户',
    conditions: [
      {
        id: 'cg1',
        logic: 'AND',
        conditions: [
          { id: 'c1', dimension: 'activity', operator: '>=', value: 80 },
          { id: 'c2', dimension: 'satisfaction', operator: '>=', value: 4 },
        ],
      },
    ],
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-05T10:00:00Z',
  },
  {
    id: 'CS-002',
    name: '流失风险用户',
    conditions: [
      {
        id: 'cg2',
        logic: 'AND',
        conditions: [
          { id: 'c3', dimension: 'activity', operator: '<', value: 30 },
          { id: 'c4', dimension: 'nps', operator: '<=', value: 5 },
        ],
      },
    ],
    createdAt: '2026-04-02T10:00:00Z',
    updatedAt: '2026-04-06T10:00:00Z',
  },
]

const mockConclusions: InsightConclusion[] = [
  {
    id: 'IC-001',
    title: '高活跃用户满意度显著高于低活跃用户',
    description:
      '分析显示，活动频率高于80%的用户群体，其满意度评分平均为4.5分，较低活跃用户高出1.2分。',
    confidence: 92,
    confidenceLevel: 'high',
    evidence: {
      sampleSize: 8562,
      statisticalSignificance: 'p<0.01',
      analysisMethod: 'T检验 + 回归分析',
    },
    status: 'pending_review',
  },
  {
    id: 'IC-002',
    title: '售后服务响应速度是NPS的核心驱动因素',
    description: '响应时间每缩短1小时，NPS评分平均提升0.8分。建议优先优化售后工单分配机制。',
    confidence: 85,
    confidenceLevel: 'high',
    evidence: {
      sampleSize: 8562,
      statisticalSignificance: 'p<0.05',
      analysisMethod: '相关性分析',
    },
    status: 'pending_review',
  },
  {
    id: 'IC-003',
    title: '新车交付环节体验存在明显提升空间',
    description: '新车交付满意度（NPS）为62分，低于整体均值15分。交付讲解和等待时间是主要痛点。',
    confidence: 78,
    confidenceLevel: 'medium',
    evidence: {
      sampleSize: 1240,
      analysisMethod: '文本挖掘 + 问卷分析',
    },
    status: 'confirmed',
    confirmedAt: '2026-04-10T10:00:00Z',
  },
]

const mockResources: SavedResource[] = [
  {
    id: 'RES-001',
    name: '2026Q1用户洞察报告',
    type: 'full_analysis',
    status: 'published',
    projectId: 'RG-20260411-000001',
    content: {
      charts: mockCharts,
      slices: mockCommonSlices,
      conclusions: mockConclusions,
    },
    tags: ['季度报告', '用户研究'],
    shareMethod: 'members',
    version: 3,
    createdAt: '2026-04-05T10:00:00Z',
    updatedAt: '2026-04-12T10:00:00Z',
  },
]

const mockCompareResults: CompareResultItem[] = [
  {
    metric: '满意度',
    currentValue: 4.2,
    previousValue: 3.9,
    change: 0.3,
    changePercent: 7.7,
    changeLevel: 'significant',
  },
  {
    metric: 'NPS',
    currentValue: 35,
    previousValue: 28,
    change: 7,
    changePercent: 25,
    changeLevel: 'dramatic',
  },
  {
    metric: '活跃度',
    currentValue: 72,
    previousValue: 68,
    change: 4,
    changePercent: 5.9,
    changeLevel: 'normal',
  },
]

const mockCompareInsights: CompareInsight[] = [
  { type: 'positive', description: 'NPS提升显著，用户推荐意愿增强', relatedMetric: 'NPS' },
  { type: 'positive', description: '满意度持续改善', relatedMetric: '满意度' },
]

const mockInsightReports: InsightReport[] = [
  {
    id: 'RPT-20260411-001',
    title: '2026年Q1新能源汽车交付体验报告',
    description: '深入分析Q1交付环节的NPS表现及主要痛点，提出优化建议。',
    status: 'published',
    analysisId: 'RES-001',
    sections: [
      {
        id: 's1',
        title: '宏观背景',
        type: 'text',
        content: '随着销量的快速增长，交付环节的压力日益增大。本报告旨在识别交付全流程中的体验短板。',
      },
      {
        id: 's2',
        title: 'NPS 趋势分析',
        type: 'chart',
        chartId: 'CHT-002',
        content: '整体 NPS 呈现小幅上升趋势，但交付环节的细分 NPS 仍低于整体水平。',
      },
    ],
    tags: ['季度报告', '交付体验'],
    createdAt: '2026-04-11T10:00:00Z',
    updatedAt: '2026-04-12T14:30:00Z',
    createdBy: '1',
    version: '1.2',
    viewCount: 156,
    shareCount: 24,
  },
]

const mockReportTemplates: ReportTemplate[] = [
  {
    id: 'TPL-RPT-001',
    name: '标准季度洞察报告',
    description: '包含背景描述、核心指标看板、多维交叉分析及行动建议。',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bbbda5366fd9?auto=format&fit=crop&q=80&w=400',
    type: 'standard',
    status: 'published',
    sections: [
      { title: '执行摘要', type: 'summary' },
      { title: '核心 KPI 情况', type: 'chart' },
      { title: '多维度对比', type: 'chart' },
      { title: '业务行动建议', type: 'conclusion' },
    ],
    usageCount: 42,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-04-01T10:00:00Z',
    createdBy: '4',
  },
  {
    id: 'TPL-RPT-002',
    name: '敏捷调研小结',
    description: '适用于快速反馈的简略报告，侧重于核心结论和高频词云。',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400',
    type: 'simple',
    status: 'published',
    sections: [
      { title: '调研概况', type: 'summary' },
      { title: '关键指标', type: 'chart' },
      { title: '结论速览', type: 'conclusion' },
    ],
    usageCount: 156,
    createdAt: '2026-02-15T10:00:00Z',
    updatedAt: '2026-04-05T10:00:00Z',
    createdBy: '4',
  },
]

const mockAnnotations: Annotation[] = [
  {
    id: 'ANN-001',
    reportId: 'RPT-20260411-001',
    userId: '2',
    content: '这部分的颗粒度建议再细化到城市维度。',
    position: { page: 1, y: 350, x: 200 },
    mentions: ['1'],
    status: 'pending',
    createdAt: '2026-04-12T09:00:00Z',
    updatedAt: '2026-04-12T09:00:00Z',
  },
]

const mockExportHistory: ExportHistory[] = []
