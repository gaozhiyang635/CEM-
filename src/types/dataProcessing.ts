// 06.1 - Multi-source Data Access
export type DataSourceType = 'platform' | 'file' | 'api' | 'database'
export type AccessStatus =
  | 'pending'
  | 'connecting'
  | 'connected'
  | 'mapping'
  | 'confirmed'
  | 'abnormal'

export interface DataSourceConfig {
  projectId?: string
  fileName?: string
  fileSize?: number
  apiUrl?: string
  authType?: 'api_key' | 'bearer_token' | 'oauth2'
  pollInterval?: number
  connectionString?: string
}

export interface DataSource {
  id: string
  name: string
  type: DataSourceType
  status: AccessStatus
  recordCount: number
  accessTime: string
  lastSyncTime?: string
  config?: DataSourceConfig
}

export interface FieldMapping {
  sourceField: string
  targetField: string
  mapped: boolean
}

export interface DataQualityReport {
  completeness: number
  duplicationRate: number
  standardizationRate: number
  anomalyCount: number
}

// 06.2 - Automated Data Cleaning
export type CleaningRule =
  | 'remove_duplicates'
  | 'fill_missing_numeric'
  | 'fill_missing_enum'
  | 'mark_anomalies'
  | 'standardize_format'

export interface QualityScore {
  total: number
  completeness: number
  duplicationRate: number
  standardizationRate: number
  validity: number
}

export interface DataProblem {
  type: 'missing' | 'duplicate' | 'out_of_range' | 'format_error'
  field: string
  affectedRows: number
  suggestion: string
}

export interface CleaningRuleConfig {
  rule: CleaningRule
  enabled: boolean
  options?: Record<string, unknown>
}

export interface CleaningResult {
  removedDuplicates: number
  filledMissing: number
  markedAnomalies: number
  standardized: number
  previewData?: unknown[]
}

export interface CleaningHistoryItem {
  id: string
  dataSourceId: string
  timestamp: string
  rules: CleaningRuleConfig[]
  result: CleaningResult
  rollbackAvailable: boolean
}

// 06.3 - BI Visualization
export type ChartType =
  | 'bar'
  | 'stacked_bar'
  | 'line'
  | 'pie'
  | 'scatter'
  | 'radar'
  | 'heatmap'
  | 'funnel'
  | 'wordcloud'

export interface FilterCondition {
  field: string
  operator: string
  value: string | number
}

export interface ChartConfig {
  id: string
  name: string
  type: ChartType
  dataSourceId: string
  xAxis?: string
  yAxis?: string[]
  color?: string
  filters?: FilterCondition[]
  theme?: 'default' | 'dark' | 'light' | 'gradient'
  showValues?: boolean
}

export interface FieldConfig {
  fieldName: string
  fieldType: 'dimension' | 'measure'
  aggregation?: 'sum' | 'avg' | 'count' | 'distinct' | 'max' | 'min'
}

// 06.4 - Multi-dimensional Slice Analysis
export type OperatorType = '=' | '!=' | '>' | '>=' | '<' | '<=' | 'contains' | 'not_contains'

export interface SliceCondition {
  id: string
  dimension: string
  operator: OperatorType
  value: string | number
}

export interface ConditionGroup {
  id: string
  conditions: SliceCondition[]
  logic: 'AND' | 'OR'
}

export interface SliceResult {
  sliceId: string
  name: string
  conditions: ConditionGroup[]
  matchedCount: number
  matchedPercent: number
  metrics: Record<string, number>
}

export interface CompareResult {
  sliceA: SliceResult
  sliceB: SliceResult
  differences: Record<string, { valueA: number; valueB: number; diff: number; diffPercent: number }>
}

export interface CommonSlice {
  id: string
  name: string
  conditions: ConditionGroup[]
  createdAt: string
  updatedAt: string
}

// 06.5 - Core Conclusion Extraction
export type ConclusionStatus =
  | 'pending'
  | 'analyzing'
  | 'pending_review'
  | 'confirmed'
  | 'modified'
  | 'published'
export type ConfidenceLevel = 'high' | 'medium' | 'low'

export interface InsightConclusion {
  id: string
  title: string
  description: string
  confidence: number
  confidenceLevel: ConfidenceLevel
  evidence: {
    sampleSize: number
    statisticalSignificance?: string
    analysisMethod?: string
  }
  status: ConclusionStatus
  confirmedAt?: string
  modifiedAt?: string
}

export interface DataRange {
  dataSourceId: string
  startDate: string
  endDate: string
  totalCount: number
  validCount: number
}

export interface DimensionCoverage {
  dimension: string
  coverage: number
}

export interface AnalysisResult {
  id: string
  dataRange: DataRange
  conclusions: InsightConclusion[]
  dimensionCoverage: DimensionCoverage[]
  createdAt: string
}

// 06.6 - Save & Share
export type ResourceType = 'chart' | 'slice' | 'conclusion' | 'full_analysis'
export type ShareMethod = 'private' | 'members' | 'public_link'
export type AccessPermission = 'view' | 'edit' | 'copy'
export type LinkValidity = '7d' | '30d' | '90d' | 'never'
export type ExportFormat = 'pdf' | 'excel' | 'json' | 'png'
export type ResourceStatus = 'draft' | 'published' | 'archived' | 'expired'

export interface SavedResource {
  id: string
  name: string
  type: ResourceType
  status: ResourceStatus
  projectId: string
  content: {
    charts?: ChartConfig[]
    slices?: CommonSlice[]
    conclusions?: InsightConclusion[]
  }
  tags: string[]
  shareMethod: ShareMethod
  shareSettings?: {
    linkValidity: LinkValidity
    accessPermission: AccessPermission
    password?: string
  }
  version: number
  versions?: ResourceVersion[]
  createdAt: string
  updatedAt: string
}

export interface ResourceVersion {
  version: number
  createdAt: string
  description?: string
  content: unknown
}

// 06.7 - Historical Comparison
export type ComparePeriodType = 'month_over_month' | 'year_over_year' | 'custom'

export interface CompareConfig {
  baseDataSourceId: string
  basePeriod: { start: string; end: string }
  compareType: ComparePeriodType
  customComparePeriod?: { start: string; end: string }
  metrics: string[]
}

export interface CompareResultItem {
  metric: string
  currentValue: number
  previousValue: number
  change: number
  changePercent: number
  changeLevel: 'significant' | 'dramatic' | 'normal'
}

export interface CompareTrendPoint {
  date: string
  currentValue?: number
  previousValue?: number
}

export interface CompareInsight {
  type: 'positive' | 'negative' | 'warning'
  description: string
  relatedMetric: string
}
