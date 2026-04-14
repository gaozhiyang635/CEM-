import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Button, Badge, Drawer } from '@/components/ui'
import { useDemandStore, useResearchGoalStore } from '@/stores'
import { formatDate, getStatusLabel, getSourceLabel, getUrgencyLabel } from '@/lib/utils'
import type { Demand, DemandSource, DemandStatus, CreateDemandInput } from '@/types'

const sourceFilters: { value: DemandSource | ''; label: string }[] = [
  { value: '', label: '全部' },
  { value: 'feedback', label: '产品反馈' },
  { value: 'service', label: '客服' },
  { value: 'sales', label: '销售' },
  { value: 'interview', label: '访谈' },
]

const statusFilters: { value: DemandStatus | ''; label: string }[] = [
  { value: 'new', label: '新建' },
  { value: 'in_pool', label: '入库' },
  { value: 'merged', label: '已合并' },
]

const sourceIconMap: Record<DemandSource, string> = {
  feedback: 'inventory_2',
  service: 'support_agent',
  sales: 'groups',
  interview: 'record_voice_over',
  other: 'article',
}

const sourceColorMap: Record<DemandSource, { bg: string; text: string }> = {
  feedback: { bg: 'bg-blue-50', text: 'text-blue-600' },
  service: { bg: 'bg-orange-50', text: 'text-orange-600' },
  sales: { bg: 'bg-purple-50', text: 'text-purple-600' },
  interview: { bg: 'bg-green-50', text: 'text-green-600' },
  other: { bg: 'bg-slate-50', text: 'text-slate-600' },
}

const statusColorMap: Record<DemandStatus, { bg: string; text: string }> = {
  new: { bg: 'bg-blue-100', text: 'text-blue-700' },
  in_pool: { bg: 'bg-green-100', text: 'text-green-700' },
  merged: { bg: 'bg-slate-100', text: 'text-slate-500' },
  linked: { bg: 'bg-purple-100', text: 'text-purple-700' },
  closed: { bg: 'bg-gray-100', text: 'text-gray-500' },
  expired: { bg: 'bg-red-100', text: 'text-red-700' },
}

const DemandsPage: React.FC = () => {
  const {
    demands,
    isLoading,
    fetchDemands,
    createDemand,
    checkDuplicate,
    approveDemand,
    closeDemand,
    linkToResearchGoal,
  } = useDemandStore()
  const { goals: researchGoals, fetchGoals: fetchResearchGoals } = useResearchGoalStore()
  const [searchKeyword, setSearchKeyword] = useState('')
  const [sourceFilter, setSourceFilter] = useState<DemandSource | ''>('')
  const [statusFilter, setStatusFilter] = useState<DemandStatus | ''>('')
  const [showDetailDrawer, setShowDetailDrawer] = useState(false)
  const [selectedDemand, setSelectedDemand] = useState<Demand | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formData, setFormData] = useState<CreateDemandInput>({
    title: '',
    description: '',
    source: 'feedback',
    sourceUrl: '',
    submitterContact: '',
    urgency: 'medium',
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    fetchDemands({
      source: sourceFilter || undefined,
      status: statusFilter || undefined,
      keyword: searchKeyword || undefined,
    })
    fetchResearchGoals()
  }, [sourceFilter, statusFilter])

  const filteredDemands = demands.filter(
    (d) =>
      d.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      d.description.toLowerCase().includes(searchKeyword.toLowerCase())
  )

  const handleViewDetail = (demand: Demand) => {
    setSelectedDemand(demand)
    setShowDetailDrawer(true)
  }

  const handleCreateDemand = async () => {
    const errors: Record<string, string> = {}
    if (!formData.title.trim()) errors.title = '请填写此项'
    if (formData.description.length < 30) errors.description = '内容过短，请补充至最少30字符'
    if (!formData.source) errors.source = '请选择需求来源'

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    try {
      await createDemand(formData)
      toast.success('提交成功')
      setShowCreateModal(false)
      resetForm()
    } catch {
      toast.error('提交失败')
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      source: 'feedback',
      sourceUrl: '',
      submitterContact: '',
      urgency: 'medium',
    })
    setFormErrors({})
  }

  const handleApprove = async (id: string) => {
    try {
      await approveDemand(id)
      toast.success('已审核通过')
      setShowDetailDrawer(false)
    } catch {
      toast.error('操作失败')
    }
  }

  const getTimeAgo = (date: Date | string) => {
    const now = new Date()
    const past = new Date(date)
    const diffMs = now.getTime() - past.getTime()
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffDays = Math.floor(diffHours / 24)

    if (diffDays > 0) return `${diffDays}天前`
    if (diffHours > 0) return `${diffHours}小时前`
    return '刚刚'
  }

  return (
    <div className="flex flex-1 min-h-0">
      <div className="flex-1 px-8 pb-8 overflow-y-auto no-scrollbar">
        <div className="px-8 py-6 flex items-center justify-between -mx-8 -mt-6 mb-6">
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                来源筛选
              </span>
              <div className="flex gap-2">
                {sourceFilters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setSourceFilter(filter.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      sourceFilter === filter.value
                        ? 'bg-surface-container-highest text-primary'
                        : 'text-on-surface-variant hover:bg-surface-container-low'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-10 w-[1px] bg-outline-variant opacity-20"></div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                状态
              </span>
              <div className="flex gap-2">
                {statusFilters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setStatusFilter(filter.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      statusFilter === filter.value
                        ? 'bg-surface-container-lowest text-on-surface-variant shadow-sm ring-2 ring-primary/20'
                        : 'bg-surface-container-lowest text-on-surface-variant shadow-sm hover:shadow'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/20 hover:scale-[1.02] transition-transform"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            <span>新建需求</span>
          </button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-surface-container-lowest p-6 rounded-xl animate-pulse">
                <div className="h-4 bg-slate-200 rounded w-1/4 mb-4"></div>
                <div className="h-6 bg-slate-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-slate-200 rounded w-full mb-4"></div>
                <div className="h-3 bg-slate-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : filteredDemands.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant/30 mb-4">
              inventory_2
            </span>
            <h3 className="text-lg font-bold text-on-surface mb-2">暂无需求</h3>
            <p className="text-sm text-on-surface-variant mb-6">
              从各个渠道收集的需求将在这里统一展示
            </p>
            <Button onClick={() => setShowCreateModal(true)}>
              <span className="material-symbols-outlined mr-2">add</span>
              新建需求
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
            {filteredDemands.map((demand, index) => {
              const isSelected = selectedDemand?.id === demand.id
              const sourceColors = sourceColorMap[demand.source]
              const statusColors = statusColorMap[demand.status]

              return (
                <div
                  key={demand.id}
                  onClick={() => handleViewDetail(demand)}
                  className={`group relative bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer ${
                    isSelected
                      ? 'border border-primary/20 shadow-xl shadow-blue-500/5 ring-2 ring-primary ring-offset-4 ring-offset-surface'
                      : ''
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-2 rounded-lg ${sourceColors.bg} ${sourceColors.text}`}>
                      <span className="material-symbols-outlined" data-weight="fill">
                        {sourceIconMap[demand.source]}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${statusColors.bg} ${statusColors.text}`}
                    >
                      {getStatusLabel(demand.status)}
                    </span>
                  </div>

                  <h3 className="font-headline text-lg font-bold text-on-surface mb-2 leading-snug">
                    {demand.title}
                  </h3>

                  <p className="text-sm text-on-surface-variant line-clamp-2 mb-6">
                    {demand.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full ring-2 ring-white bg-slate-200 flex items-center justify-center text-[8px] font-bold text-slate-600">
                        {demand.submitterContact?.charAt(0) || 'U'}
                      </div>
                      {index % 2 === 0 && (
                        <div className="w-6 h-6 rounded-full ring-2 ring-white bg-slate-300 flex items-center justify-center text-[8px] font-bold text-slate-600">
                          +{Math.floor(Math.random() * 5) + 1}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-on-surface-variant/60 uppercase">
                      <span className="material-symbols-outlined text-sm">schedule</span>
                      {getTimeAgo(demand.createdAt)}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <Drawer
        open={showDetailDrawer}
        onOpenChange={setShowDetailDrawer}
        side="right"
        className="w-[450px]"
      >
        {selectedDemand && (
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`p-2 rounded-lg ${sourceColorMap[selectedDemand.source].bg} ${sourceColorMap[selectedDemand.source].text}`}
                >
                  <span className="material-symbols-outlined">
                    {sourceIconMap[selectedDemand.source]}
                  </span>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                    详情查看
                  </div>
                  <div className="font-headline font-bold text-on-surface">{selectedDemand.id}</div>
                </div>
              </div>
              <button
                onClick={() => setShowDetailDrawer(false)}
                className="p-2 hover:bg-surface-container-low rounded-full transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 no-scrollbar">
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${statusColorMap[selectedDemand.status].bg} ${statusColorMap[selectedDemand.status].text}`}
                  >
                    {getStatusLabel(selectedDemand.status)}
                  </span>
                  <span className="text-xs text-on-surface-variant font-medium">
                    • {getSourceLabel(selectedDemand.source)}
                  </span>
                </div>

                <h2 className="font-headline text-2xl font-bold text-on-surface mb-4">
                  {selectedDemand.title}
                </h2>

                <p className="text-on-surface-variant leading-relaxed">
                  {selectedDemand.description}
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-3">
                    证据与附件
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedDemand.sourceUrl && (
                      <div className="p-3 bg-surface rounded-xl border border-outline-variant/30 flex items-center gap-3 hover:border-primary/50 transition-colors cursor-pointer">
                        <span className="material-symbols-outlined text-blue-600">link</span>
                        <div className="overflow-hidden">
                          <div className="text-[11px] font-bold truncate">来源链接</div>
                          <div className="text-[9px] text-on-surface-variant truncate">
                            跳转原始页面
                          </div>
                        </div>
                      </div>
                    )}
                    <div className="p-3 bg-surface rounded-xl border border-outline-variant/30 flex items-center gap-3 hover:border-primary/50 transition-colors cursor-pointer">
                      <span className="material-symbols-outlined text-blue-600">description</span>
                      <div className="overflow-hidden">
                        <div className="text-[11px] font-bold truncate">Demand_Record.pdf</div>
                        <div className="text-[9px] text-on-surface-variant">Auto-generated</div>
                      </div>
                    </div>
                  </div>
                </div>

                {selectedDemand.urgency && (
                  <div className="p-6 bg-tertiary/5 rounded-2xl border border-tertiary/10">
                    <div className="flex items-center gap-2 text-tertiary mb-2">
                      <span className="material-symbols-outlined text-lg">lightbulb</span>
                      <span className="text-xs font-bold uppercase tracking-wide">
                        优先级洞察
                      </span>
                    </div>
                    <p className="text-xs text-on-surface italic leading-relaxed">
                      该需求已被标记为{' '}
                      <strong>{getUrgencyLabel(selectedDemand.urgency)} 优先级</strong>。
                      {selectedDemand.urgency === 'high' &&
                        ' 建议尽快关联至调研项目以推进解决。'}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 bg-surface-container-low border-t border-outline-variant/10 flex gap-3">
              <button
                onClick={() => handleApprove(selectedDemand.id)}
                className="flex-1 bg-primary text-on-primary font-bold py-3 rounded-xl shadow-lg hover:opacity-90 transition-opacity"
              >
                关联至项目
              </button>
              <button
                onClick={() => {
                  setShowDetailDrawer(false)
                  toast.success('合并对话框已打开')
                }}
                className="flex-1 bg-surface-container-highest text-on-secondary-container font-bold py-3 rounded-xl hover:bg-secondary-container/50 transition-colors"
              >
                合并相似需求
              </button>
            </div>
          </div>
        )}
      </Drawer>

      {filteredDemands.length > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30">
          <div className="glass-panel px-6 py-4 rounded-full shadow-2xl flex items-center gap-6 border border-white/50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-bold text-on-surface">
                {Math.ceil(filteredDemands.length / 3)} 个 AI 生成的需求簇可用
              </span>
            </div>
            <div className="h-4 w-[1px] bg-on-surface-variant/20"></div>
            <button
              onClick={() => toast.success('正在打开聚类审核...')}
              className="text-xs font-extrabold text-primary uppercase tracking-widest hover:underline"
            >
              立即查看
            </button>
          </div>
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface-container-lowest rounded-2xl shadow-2xl w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-headline text-xl font-bold text-on-surface">创建新需求</h2>
              <button
                onClick={() => {
                  setShowCreateModal(false)
                  resetForm()
                }}
                className="p-2 hover:bg-surface-container-low rounded-full transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">
                  标题 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="请输入需求标题..."
                  maxLength={100}
                />
                {formErrors.title && (
                  <p className="mt-1 text-xs text-red-500">{formErrors.title}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">
                  来源 <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.source}
                  onChange={(e) =>
                    setFormData({ ...formData, source: e.target.value as DemandSource })
                  }
                  className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="feedback">产品反馈</option>
                  <option value="service">客服渠道</option>
                  <option value="sales">销售拜访</option>
                  <option value="interview">用户访谈</option>
                  <option value="other">其他</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">
                  描述 <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                  rows={4}
                  placeholder="详细描述该需求的背景、痛点及期望..."
                />
                <p className="mt-1 text-xs text-on-surface-variant">
                  {formData.description.length}/30 字符
                </p>
                {formErrors.description && (
                  <p className="mt-1 text-xs text-red-500">{formErrors.description}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-on-surface mb-1">优先级</label>
                <select
                  value={formData.urgency}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      urgency: e.target.value as 'low' | 'medium' | 'high',
                    })
                  }
                  className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="low">低</option>
                  <option value="medium">中</option>
                  <option value="high">高</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-outline-variant/10">
                <button
                  onClick={() => {
                    setShowCreateModal(false)
                    resetForm()
                  }}
                  className="px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-surface-container-low transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleCreateDemand}
                  className="px-5 py-2.5 bg-primary text-on-primary rounded-xl font-bold text-sm shadow-lg hover:opacity-90 transition-opacity"
                >
                  提交
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DemandsPage
