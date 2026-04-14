import React, { useEffect, useState, useRef } from 'react'
import toast from 'react-hot-toast'
import {
  Button,
  Input,
  Modal,
  DatePicker,
  Avatar,
  EmptyState,
  LoadingSkeleton,
} from '@/components/ui'
import { useResearchGoalStore } from '@/stores'
import { formatDate, getStatusLabel } from '@/lib/utils'
import type { ResearchGoal, ResearchGoalStatus, Stakeholder } from '@/types'
import { mockApi } from '@/lib/mockApi'
import { useSearchParams } from 'react-router-dom'

const ResearchGoalsPage: React.FC = () => {
  const { goals, isLoading, fetchGoals, createGoal, deleteGoal, submitForReview } =
    useResearchGoalStore()
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedGoal, setSelectedGoal] = useState<ResearchGoal | null>(null)
  const [users, setUsers] = useState<Stakeholder[]>([])
  const [searchParams, setSearchParams] = useSearchParams()

  useEffect(() => {
    if (searchParams.get('newGoal') === 'true') {
      setShowCreateModal(true)
      setSearchParams({})
    }
  }, [searchParams, setSearchParams])

  useEffect(() => {
    setIsEditing(false)
    setEditForm({})
  }, [selectedGoal])

  const [formData, setFormData] = useState({
    title: '',
    background: '',
    researchQuestions: ['', '', ''],
    expectedOutcomes: '',
    dateRange: { start: '', end: '' },
    stakeholderIds: [] as string[],
    budget: '',
    remarks: '',
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState<Partial<ResearchGoal>>({})
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [activeTab, setActiveTab] = useState<'brief' | 'execution' | 'deliverables'>('brief')
  const backgroundRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    fetchGoals()
    mockApi.users.list().then(setUsers)
  }, [fetchGoals])

  const filteredGoals = goals

  const handleCreateGoal = async () => {
    const errors: Record<string, string> = {}
    if (!formData.title.trim()) errors.title = '请填写此项'
    if (formData.background.length < 50) errors.background = '内容过短，请补充至最少50字符'
    if (formData.researchQuestions.filter((q) => q.trim()).length < 3)
      errors.researchQuestions = '请至少填写3条研究问题'
    if (!formData.dateRange.start || !formData.dateRange.end)
      errors.dateRange = '请选择调研时间范围'
    if (formData.stakeholderIds.length === 0) errors.stakeholder = '请至少选择一位干系人'

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    try {
      const selectedStakeholders = users.filter((u) => formData.stakeholderIds.includes(u.id))
      await createGoal({
        ...formData,
        stakeholders: selectedStakeholders,
        dateRange: formData.dateRange,
        budget: formData.budget ? Number(formData.budget) : undefined,
      })
      setShowCreateModal(false)
      resetForm()
    } catch {
      // Handle error
    }
  }

  const handleDeleteGoal = async (id: string) => {
    if (!confirm('确定要删除此调研项目吗？')) return
    try {
      await deleteGoal(id)
      if (selectedGoal?.id === id) {
        setSelectedGoal(null)
      }
    } catch {
      // Handle error
    }
  }

  const handleSubmitForReview = async (id: string) => {
    const toastId = toast.loading('正在提交审核...')
    try {
      await submitForReview(id)
      // Getting the latest state from the store after update
      const updatedGoals = useResearchGoalStore.getState().goals
      const updatedGoal = updatedGoals.find((g) => g.id === id)
      if (updatedGoal) {
        setSelectedGoal(updatedGoal)
      }
      toast.success('已提交审核', { id: toastId })
    } catch (error) {
      toast.error('提交失败：' + (error as Error).message, { id: toastId })
    }
  }

  const handleStartEdit = () => {
    if (!selectedGoal) return
    setEditForm({ ...selectedGoal })
    setIsEditing(true)
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditForm({})
    setFormErrors({})
  }

  const handleSaveDraft = async () => {
    if (!selectedGoal || !isEditing) return

    const toastId = toast.loading('正在保存草稿...')
    try {
      const { updateGoal } = useResearchGoalStore.getState()
      await updateGoal(selectedGoal.id, editForm)
      setIsEditing(false)
      toast.success('已保存草稿', { id: toastId })
    } catch (error) {
      toast.error('保存失败：' + (error as Error).message, { id: toastId })
    }
  }

  const handleUnlock = async () => {
    if (!selectedGoal) return
    const toastId = toast.loading('正在申请解锁...')
    try {
      const { unlockGoal } = useResearchGoalStore.getState()
      await unlockGoal(selectedGoal.id)
      const updatedGoals = useResearchGoalStore.getState().goals
      const updatedGoal = updatedGoals.find((g) => g.id === selectedGoal.id)
      if (updatedGoal) {
        setSelectedGoal(updatedGoal)
      }
      toast.success('已解锁项目，现在可以重新编辑', { id: toastId })
    } catch (error) {
      toast.error('解锁失败：' + (error as Error).message, { id: toastId })
    }
  }

  const handleTextFormat = (type: 'bold' | 'italic' | 'list') => {
    if (!backgroundRef.current) return
    const el = backgroundRef.current
    const start = el.selectionStart
    const end = el.selectionEnd
    const text = el.value
    const selectedText = text.substring(start, end)
    
    let result = ''
    if (type === 'bold') result = `**${selectedText}**`
    else if (type === 'italic') result = `*${selectedText}*`
    else if (type === 'list') result = `\n- ${selectedText}`

    const newValue = text.substring(0, start) + result + text.substring(end)
    setEditForm({ ...editForm, background: newValue })
    
    // Reset focus and selection
    setTimeout(() => {
      el.focus()
      el.setSelectionRange(start + result.length, start + result.length)
    }, 0)
  }

  const handleAIOptimize = async () => {
    if (!editForm.background) return
    setIsOptimizing(true)
    const toastId = toast.loading('AI 正在优化调研背景...')
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      const optimized = `【优化建议】建议从业务痛点、用户特征及竞争态势三个维度深化背景：\n${editForm.background}\n\n当前行业趋势显示，该领域的痛点主要集中在流程透明度与反馈即时性。建议在调研中重点对比不同环节的流失率，并挖掘底层心理动机，以提供更具落地价值的改进建议。`
      setEditForm({ ...editForm, background: optimized })
      toast.success('AI 优化完成', { id: toastId })
    } catch {
      toast.error('AI 优化失败', { id: toastId })
    } finally {
      setIsOptimizing(false)
    }
  }

  const resetForm = () => {
    setFormData({
      title: '',
      background: '',
      researchQuestions: ['', '', ''],
      expectedOutcomes: '',
      dateRange: { start: '', end: '' },
      stakeholderIds: [],
      budget: '',
      remarks: '',
    })
    setFormErrors({})
  }

  const getStatusStyles = (status: ResearchGoalStatus) => {
    const styles: Record<ResearchGoalStatus, string> = {
      draft: 'border-l-4 border-slate-300',
      pending_review: 'border-l-4 border-primary shadow-[0px_4px_12px_rgba(0,87,187,0.08)]',
      confirmed: 'border-l-4 border-emerald-500/50',
      revision_required: 'border-l-4 border-error/50',
      unlocked: 'border-l-4 border-slate-300',
    }
    return styles[status]
  }

  const getStatusBadgeStyles = (status: ResearchGoalStatus) => {
    const styles: Record<ResearchGoalStatus, { bg: string; text: string }> = {
      draft: { bg: 'bg-on-surface/5', text: 'text-on-surface-variant' },
      pending_review: { bg: 'bg-primary/10', text: 'text-primary' },
      confirmed: { bg: 'bg-emerald-500/15', text: 'text-emerald-700' },
      revision_required: { bg: 'bg-error/10', text: 'text-error' },
      unlocked: { bg: 'bg-on-surface/5', text: 'text-on-surface-variant' },
    }
    return styles[status]
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] -m-8">
      <section className="w-[400px] border-r border-outline-variant/10 flex flex-col bg-surface-container-low">
        <div className="p-6 flex flex-col gap-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
            进行中的项目
          </span>
          <h2 className="text-2xl font-bold font-headline text-on-surface">项目清单</h2>
        </div>
        <div className="flex-1 overflow-y-auto px-4 pb-6 custom-scrollbar space-y-3">
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <LoadingSkeleton key={i} height={120} />
              ))}
            </div>
          ) : filteredGoals.length === 0 ? (
            <EmptyState
              title="暂无调研项目"
              description="创建您的第一个调研项目，开始调研准备工作"
              action={{ label: '新建项目', onClick: () => setShowCreateModal(true) }}
            />
          ) : (
            filteredGoals.map((goal) => {
              const badgeStyles = getStatusBadgeStyles(goal.status)
              return (
                <div
                  key={goal.id}
                  onClick={() => setSelectedGoal(goal)}
                  className={`bg-surface-container-lowest p-5 rounded-xl transition-all cursor-pointer ${getStatusStyles(goal.status)} ${
                    selectedGoal?.id === goal.id ? 'ring-2 ring-primary ring-offset-2' : ''
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span
                      className={`px-2 py-0.5 rounded ${badgeStyles.bg} ${badgeStyles.text} text-[10px] font-bold uppercase`}
                    >
                      {getStatusLabel(goal.status)}
                    </span>
                    {goal.status === 'pending_review' && (
                      <span className="text-[10px] font-bold text-primary">进行中</span>
                    )}
                    <span className="text-[10px] font-medium text-on-surface-variant">
                      {formatDate(goal.createdAt)}
                    </span>
                  </div>
                  <h3 className="font-headline font-semibold text-on-surface text-base mb-1">
                    {goal.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant line-clamp-2">{goal.background}</p>
                  {goal.stakeholders.length > 0 && (
                    <div className="mt-4 flex -space-x-2">
                      {goal.stakeholders.slice(0, 3).map((s) => (
                        <Avatar
                          key={s.id}
                          name={s.name}
                          size="sm"
                          className="border-2 border-white"
                        />
                      ))}
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>
      </section>

      <section className="flex-1 overflow-y-auto bg-surface relative flex flex-col custom-scrollbar">
        {selectedGoal ? (
          <>
            <div className="px-10 pt-10 pb-6 flex justify-between items-end border-b border-outline-variant/10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container text-[10px] font-bold tracking-widest uppercase">
                    {selectedGoal.id}
                  </span>
                  <span className="material-symbols-outlined text-[14px] text-on-surface-variant">
                    lock
                  </span>
                </div>
                <h1 className="text-3xl font-extrabold font-headline text-on-surface tracking-tight">
                  {isEditing ? (
                    <input
                      type="text"
                      className="w-full bg-transparent border-b border-primary/30 focus:border-primary outline-none py-1"
                      value={editForm.title || ''}
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                      placeholder="请输入项目标题"
                    />
                  ) : (
                    selectedGoal.title
                  )}
                </h1>
              </div>
              <div className="flex gap-3 pb-1">
                {isEditing ? (
                  <>
                    <button
                      onClick={handleCancelEdit}
                      className="px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleSaveDraft}
                      className="px-6 py-2 text-sm font-semibold text-on-primary bg-primary rounded-lg shadow-lg hover:bg-primary/90 transition-all"
                    >
                      保存
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => handleDeleteGoal(selectedGoal.id)}
                      className="px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                      删除
                    </button>
                    {(selectedGoal.status === 'draft' ||
                      selectedGoal.status === 'revision_required' ||
                      selectedGoal.status === 'unlocked') && (
                      <button
                        onClick={handleStartEdit}
                        className="px-4 py-2 text-sm font-semibold text-primary border border-primary/20 hover:bg-primary/5 rounded-lg transition-colors flex items-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                        编辑
                      </button>
                    )}
                    {selectedGoal.status === 'confirmed' && (
                      <button
                        onClick={handleUnlock}
                        className="px-4 py-2 text-sm font-semibold text-warning border border-warning/20 hover:bg-warning/5 rounded-lg transition-colors flex items-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[18px]">lock_open</span>
                        申请解锁
                      </button>
                    )}
                    <button
                      onClick={() => handleSubmitForReview(selectedGoal.id)}
                      disabled={
                        selectedGoal.status !== 'draft' && selectedGoal.status !== 'revision_required'
                      }
                      className={`px-6 py-2 text-sm font-semibold text-on-primary rounded-lg shadow-lg transition-all ${
                        selectedGoal.status === 'draft' ||
                        selectedGoal.status === 'revision_required'
                          ? 'bg-gradient-to-br from-primary to-primary-container shadow-primary/20 hover:opacity-90'
                          : 'bg-slate-400 shadow-none cursor-not-allowed opacity-50'
                      }`}
                    >
                      {selectedGoal.status === 'pending_review'
                        ? '审核中'
                        : selectedGoal.status === 'confirmed'
                          ? '已确认'
                          : '提交审核'}
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Stepper */}
            <div className="px-10 py-6 border-b border-outline-variant/10 bg-surface-container-lowest flex items-center justify-between">
              {['initiation', 'design', 'distribution', 'analysis', 'report'].map((stage, idx) => {
                const stages = ['initiation', 'design', 'distribution', 'analysis', 'report']
                const currentStageIdx = stages.indexOf(selectedGoal.projectStage || 'initiation')
                const isCompleted = idx < currentStageIdx
                const isCurrent = idx === currentStageIdx
                const statusStyles = isCompleted ? 'bg-primary text-white border-primary' : isCurrent ? 'border-primary text-primary bg-primary/10' : 'border-outline-variant/30 text-on-surface-variant bg-surface'
                
                const labels: Record<string, string> = {
                  initiation: '立项审批',
                  design: '问卷设计',
                  distribution: '分发回收',
                  analysis: '洞察分析',
                  report: '研究报告'
                }

                return (
                  <div key={stage} className={`flex items-center flex-1 ${idx === stages.length - 1 ? 'flex-none' : ''}`}>
                    <div className="flex flex-col items-center gap-2 relative z-10 w-24">
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${statusStyles}`}>
                        {isCompleted ? <span className="material-symbols-outlined text-[16px]">check</span> : (idx + 1)}
                      </div>
                      <span className={`text-[10px] font-bold tracking-widest ${isCurrent ? 'text-primary' : 'text-on-surface-variant'}`}>{labels[stage]}</span>
                    </div>
                    {idx < stages.length - 1 && (
                      <div className={`flex-1 h-[2px] -ml-6 -mr-6 -mt-6 z-0 ${isCompleted ? 'bg-primary' : 'bg-outline-variant/20'}`}></div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Tabs */}
            <div className="px-10 pt-4 flex gap-6 border-b border-outline-variant/10 mb-4 bg-surface-container-low">
              <button onClick={() => setActiveTab('brief')} className={`pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'brief' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'}`}>立项信息</button>
              <button onClick={() => setActiveTab('execution')} className={`pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'execution' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'}`}>调研执行</button>
              <button onClick={() => setActiveTab('deliverables')} className={`pb-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'deliverables' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'}`}>项目成果</button>
            </div>

            {activeTab === 'brief' && (
              <div className="px-10 py-6 flex-1 grid grid-cols-12 gap-8 content-start">
              <div className="col-span-8 space-y-8">
                <div className="group">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">description</span>
                    调研背景
                  </label>
                  <div className="bg-surface-container-lowest p-6 rounded-xl border border-transparent focus-within:border-primary/20 focus-within:shadow-xl transition-all">
                    <div className="mb-4 flex gap-2 border-b border-outline-variant/10 pb-3">
                      <button 
                        onClick={() => handleTextFormat('bold')}
                        className="p-1.5 hover:bg-surface rounded transition-colors text-on-surface-variant hover:text-primary"
                        title="加粗"
                      >
                        <span className="material-symbols-outlined text-sm">format_bold</span>
                      </button>
                      <button 
                        onClick={() => handleTextFormat('italic')}
                        className="p-1.5 hover:bg-surface rounded transition-colors text-on-surface-variant hover:text-primary"
                        title="斜体"
                      >
                        <span className="material-symbols-outlined text-sm">format_italic</span>
                      </button>
                      <button 
                        onClick={() => handleTextFormat('list')}
                        className="p-1.5 hover:bg-surface rounded transition-colors text-on-surface-variant hover:text-primary"
                        title="列表"
                      >
                        <span className="material-symbols-outlined text-sm">
                          format_list_bulleted
                        </span>
                      </button>
                      <div className="w-[1px] h-4 bg-outline-variant/20 self-center mx-1"></div>
                      <button 
                        onClick={handleAIOptimize}
                        disabled={isOptimizing}
                        className={`p-1.5 hover:bg-surface rounded transition-all ${isOptimizing ? 'text-slate-300 animate-pulse' : 'text-primary'}`}
                        title="AI 智能润色"
                      >
                        <span className="material-symbols-outlined text-sm">auto_awesome</span>
                      </button>
                    </div>
                    {isEditing ? (
                      <textarea
                        ref={backgroundRef}
                        className="w-full bg-transparent border-none focus:ring-0 outline-none text-on-surface leading-relaxed text-sm min-h-[150px] resize-y custom-scrollbar"
                        value={editForm.background || ''}
                        onChange={(e) => setEditForm({ ...editForm, background: e.target.value })}
                        placeholder="请输入调研背景"
                      />
                    ) : (
                      <div className="text-on-surface leading-relaxed text-sm whitespace-pre-wrap">
                        {selectedGoal.background}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">help_center</span>
                    调研问题
                  </label>
                  <div className="space-y-3">
                    {isEditing
                      ? (editForm.researchQuestions || []).map((q, i) => (
                          <div key={i} className="flex items-center gap-2 group">
                            <span className="w-6 h-6 shrink-0 rounded-full bg-primary/10 text-primary text-[10px] font-bold flex items-center justify-center">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <input
                              type="text"
                              className="flex-1 bg-surface-container-low p-3 rounded-lg text-sm font-medium text-on-surface outline-none border border-transparent focus:border-primary/30"
                              value={q}
                              onChange={(e) => {
                                const newQuestions = [...(editForm.researchQuestions || [])]
                                newQuestions[i] = e.target.value
                                setEditForm({ ...editForm, researchQuestions: newQuestions })
                              }}
                              placeholder={`问题 ${i + 1}`}
                            />
                            <button
                              onClick={() => {
                                const newQuestions = (editForm.researchQuestions || []).filter(
                                  (_, index) => index !== i
                                )
                                setEditForm({ ...editForm, researchQuestions: newQuestions })
                              }}
                              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-error/10 text-error opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <span className="material-symbols-outlined text-lg">delete</span>
                            </button>
                          </div>
                        ))
                      : selectedGoal.researchQuestions.map((q, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-4 p-4 bg-surface-container-low rounded-lg"
                          >
                            <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-[10px] font-bold flex items-center justify-center mt-0.5">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <p className="text-sm font-medium text-on-surface">{q}</p>
                          </div>
                        ))}
                    {isEditing && (
                      <button
                        onClick={() =>
                          setEditForm({
                            ...editForm,
                            researchQuestions: [...(editForm.researchQuestions || []), ''],
                          })
                        }
                        className="w-full py-3 border-2 border-dashed border-outline-variant/30 rounded-lg text-xs font-semibold text-on-surface-variant hover:border-primary/50 hover:text-primary transition-all flex items-center justify-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[18px]">add_circle</span>
                        添加调研问题
                      </button>
                    )}
                  </div>
                </div>

                  <div className="p-6 bg-tertiary-fixed rounded-xl border border-tertiary-container/10">
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-on-tertiary-fixed mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px]">insights</span>
                      预期成果与影响
                    </label>
                    {isEditing ? (
                      <textarea
                        className="w-full bg-transparent border-none focus:ring-0 outline-none text-sm text-on-tertiary-fixed leading-relaxed min-h-[100px] resize-y"
                        value={editForm.expectedOutcomes || ''}
                        onChange={(e) =>
                          setEditForm({ ...editForm, expectedOutcomes: e.target.value })
                        }
                        placeholder="请输入预期成果与影响"
                      />
                    ) : (
                      <p className="text-sm text-on-tertiary-fixed leading-relaxed">
                        {selectedGoal.expectedOutcomes}
                      </p>
                    )}
                  </div>
              </div>

              <div className="col-span-4 space-y-8">
                <div className="bg-surface-container-low p-6 rounded-2xl">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">
                    核心干系人
                  </label>
                  <div className="space-y-4">
                    {isEditing ? (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          {users.map((user) => {
                            const isSelected = (editForm.stakeholders || []).some(
                              (s) => s.id === user.id
                            )
                            return (
                              <button
                                key={user.id}
                                onClick={() => {
                                  let newStakeholders = [...(editForm.stakeholders || [])]
                                  if (isSelected) {
                                    newStakeholders = newStakeholders.filter((s) => s.id !== user.id)
                                  } else {
                                    newStakeholders.push(user)
                                  }
                                  setEditForm({ ...editForm, stakeholders: newStakeholders })
                                }}
                                className={`flex items-center gap-3 p-2 rounded-xl border transition-all ${
                                  isSelected
                                    ? 'border-primary bg-primary/5 shadow-sm ring-1 ring-primary/20'
                                    : 'border-outline-variant/30 hover:border-primary/30 hover:bg-surface-container-highest'
                                }`}
                              >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                                  isSelected ? 'bg-primary text-white' : 'bg-surface-container-highest text-on-surface-variant'
                                }`}>
                                  {user.name.charAt(0)}
                                </div>
                                <div className="text-left">
                                  <p className={`text-xs font-bold leading-none ${isSelected ? 'text-primary' : 'text-on-surface'}`}>
                                    {user.name}
                                  </p>
                                  <p className="text-[10px] text-on-surface-variant mt-1">{user.role}</p>
                                </div>
                                {isSelected && (
                                  <span className="material-symbols-outlined text-primary text-sm ml-auto">check_circle</span>
                                )}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    ) : selectedGoal.stakeholders.length === 0 ? (
                      <p className="text-sm text-on-surface-variant">暂无干系人</p>
                    ) : (
                      selectedGoal.stakeholders.map((s) => (
                        <div key={s.id} className="flex items-center gap-3">
                          <Avatar name={s.name} size="md" />
                          <div>
                            <p className="text-sm font-bold text-on-surface leading-tight">
                              {s.name}
                            </p>
                            <p className="text-[10px] text-on-surface-variant">{s.role}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  {!isEditing && (
                    <button className="mt-6 w-full flex items-center justify-center gap-2 text-xs font-semibold text-primary hover:underline">
                      <span className="material-symbols-outlined text-[16px]">person_add</span>
                      管理干系人
                    </button>
                  )}
                </div>

                <div className="bg-surface-container-low p-6 rounded-2xl">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">
                    调研窗口期
                  </label>
                  <div className="space-y-4">
                    <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/20">
                      <div className="flex justify-between items-center mb-1">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-primary text-[18px]">
                            calendar_today
                          </span>
                          <span className="text-xs font-bold text-on-surface">开始时间</span>
                        </div>
                        {!isEditing && (
                          <span className="text-xs text-on-surface-variant">
                            {selectedGoal.dateRange.start || '未设置'}
                          </span>
                        )}
                      </div>
                      {isEditing && (
                        <DatePicker
                          value={editForm.dateRange?.start || ''}
                          onChange={(v) =>
                            setEditForm({
                              ...editForm,
                              dateRange: { ...(editForm.dateRange || { start: '', end: '' }), start: v },
                            })
                          }
                          className="mt-2"
                        />
                      )}
                    </div>
                    <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/20">
                      <div className="flex justify-between items-center mb-1">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-error text-[18px]">
                            event_busy
                          </span>
                          <span className="text-xs font-bold text-on-surface">完成项目</span>
                        </div>
                        {!isEditing && (
                          <span className="text-xs text-on-surface-variant">
                            {selectedGoal.dateRange.end || '未设置'}
                          </span>
                        )}
                      </div>
                      {isEditing && (
                        <DatePicker
                          value={editForm.dateRange?.end || ''}
                          onChange={(v) =>
                            setEditForm({
                              ...editForm,
                              dateRange: { ...(editForm.dateRange || { start: '', end: '' }), end: v },
                            })
                          }
                          min={editForm.dateRange?.start}
                          className="mt-2"
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-low p-6 rounded-2xl">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">
                    预算与备注
                  </label>
                  <div className="space-y-4">
                    <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/20 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px]">
                          payments
                        </span>
                        <span className="text-xs font-bold text-on-surface">预算金额</span>
                      </div>
                      {isEditing ? (
                        <input
                          type="number"
                          className="bg-transparent border-b border-primary/30 outline-none text-xs text-right w-24"
                          value={editForm.budget || ''}
                          onChange={(e) =>
                            setEditForm({ ...editForm, budget: Number(e.target.value) })
                          }
                          placeholder="金额"
                        />
                      ) : (
                        <span className="text-xs text-on-surface-variant font-mono">
                          {selectedGoal.budget ? `¥${selectedGoal.budget.toLocaleString()}` : '未设置'}
                        </span>
                      )}
                    </div>
                    <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/20">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-secondary text-[18px]">
                          notes
                        </span>
                        <span className="text-xs font-bold text-on-surface">备注说明</span>
                      </div>
                      {isEditing ? (
                        <textarea
                          className="w-full bg-transparent border-none focus:ring-0 outline-none text-xs text-on-surface-variant resize-none"
                          rows={2}
                          value={editForm.remarks || ''}
                          onChange={(e) => setEditForm({ ...editForm, remarks: e.target.value })}
                          placeholder="请输入补充备注"
                        />
                      ) : (
                        <p className="text-xs text-on-surface-variant leading-relaxed">
                          {selectedGoal.remarks || '暂无备注'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-6">
                    审核进度表
                  </label>
                  <div className="relative pl-6 space-y-8 before:absolute before:left-[5px] before:top-1 before:h-[calc(100%-8px)] before:w-[2px] before:bg-outline-variant/20">
                    {selectedGoal.confirmationTimeline &&
                    selectedGoal.confirmationTimeline.length > 0 ? (
                      selectedGoal.confirmationTimeline.map((item, i) => (
                        <div key={i} className="relative">
                          <span
                            className={`absolute -left-[27px] top-0 w-3 h-3 rounded-full ring-4 ring-white ${
                              item.status === 'agreed'
                                ? 'bg-emerald-500'
                                : item.status === 'revision_requested'
                                  ? 'bg-error'
                                  : 'bg-surface-container-highest border-2 border-primary/20'
                            }`}
                          ></span>
                          <div>
                            <p className="text-xs font-bold text-on-surface leading-none">
                              {item.stakeholderName}
                            </p>
                            <p className="text-[10px] text-on-surface-variant mt-1">
                              {item.status === 'agreed'
                                ? '已确认'
                                : item.status === 'revision_requested'
                                  ? '待修改'
                                  : '审核中'}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-on-surface-variant">暂无确认进度</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
            )}

            {activeTab === 'execution' && (
              <div className="px-10 py-6 flex-1">
                <div className="bg-surface-container-low rounded-2xl border border-outline-variant/10 p-12 text-center mt-4">
                  <span className="material-symbols-outlined text-[48px] text-primary/30 mb-4">route</span>
                  <h3 className="text-lg font-bold text-on-surface mb-2">调研执行概览</h3>
                  <p className="text-on-surface-variant text-sm max-w-md mx-auto">
                    项目进入执行后，统一在此查看体验地图打点、问卷设计与分发回收的数据追踪。
                  </p>
                  <div className="mt-8 flex justify-center gap-4">
                    <button className="px-6 py-2.5 bg-primary text-white font-bold rounded-lg shadow-sm hover:opacity-90 transition-opacity">去设计问卷</button>
                    <button className="px-6 py-2.5 border border-outline-variant/30 text-on-surface font-bold rounded-lg hover:bg-surface-container-high transition-colors">关联体验地图</button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'deliverables' && (
              <div className="px-10 py-6 flex-1">
                <div className="bg-surface-container-low rounded-2xl border border-outline-variant/10 p-12 text-center mt-4">
                  <span className="material-symbols-outlined text-[48px] text-primary/30 mb-4">monitoring</span>
                  <h3 className="text-lg font-bold text-on-surface mb-2">研究成果与洞察报告</h3>
                  <p className="text-on-surface-variant text-sm max-w-md mx-auto">
                    当具备足够样本后，本页面将汇总 BI 数据看板和 AI 洞察报告的核心结论。
                  </p>
                  <div className="mt-8">
                    <button className="px-6 py-2.5 bg-surface-container-highest text-on-surface-variant font-bold rounded-lg opacity-60 cursor-not-allowed">图表数据筹备中</button>
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <span className="material-symbols-outlined text-[64px] text-on-surface-variant/30">
                inventory_2
              </span>
              <p className="mt-4 text-on-surface-variant">选择一个调研项目查看详情</p>
            </div>
          </div>
        )}
        <div className="h-10 w-full pointer-events-none bg-gradient-to-t from-surface to-transparent absolute bottom-0 left-0"></div>
      </section>

      <Modal
        open={showCreateModal}
        onOpenChange={setShowCreateModal}
        title="新建调研项目"
        description="填写以下信息创建新的调研项目"
        className="max-w-2xl"
      >
        <div className="space-y-4">
          <Input
            label="调研项目标题"
            required
            placeholder="请输入项目标题（最多100字符）"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            error={formErrors.title}
            maxLength={100}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              研究背景 <span className="text-red-500">*</span>
            </label>
            <textarea
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent"
              rows={4}
              placeholder="请详细描述研究背景（至少50字符）"
              value={formData.background}
              onChange={(e) => setFormData({ ...formData, background: e.target.value })}
            />
            {formErrors.background && (
              <p className="mt-1 text-sm text-red-500">{formErrors.background}</p>
            )}
            <p className="mt-1 text-xs text-gray-400">{formData.background.length}/50 字符</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              研究问题 <span className="text-red-500">*</span>
            </label>
            <p className="text-xs text-gray-500 mb-2">请至少填写3条研究问题，每条至少10字符</p>
            {formData.researchQuestions.map((q, i) => (
              <Input
                key={i}
                placeholder={`问题 ${i + 1}`}
                value={q}
                onChange={(e) => {
                  const newQuestions = [...formData.researchQuestions]
                  newQuestions[i] = e.target.value
                  setFormData({ ...formData, researchQuestions: newQuestions })
                }}
                className="mb-2"
              />
            ))}
            {formData.researchQuestions.length < 5 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  setFormData({
                    ...formData,
                    researchQuestions: [...formData.researchQuestions, ''],
                  })
                }
              >
                + 添加问题
              </Button>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">预期成果</label>
            <textarea
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent"
              rows={3}
              placeholder="请描述预期的调研成果"
              value={formData.expectedOutcomes}
              onChange={(e) => setFormData({ ...formData, expectedOutcomes: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <DatePicker
              label="调研开始日期"
              required
              value={formData.dateRange.start}
              onChange={(v) =>
                setFormData({ ...formData, dateRange: { ...formData.dateRange, start: v } })
              }
              min={new Date().toISOString().split('T')[0]}
            />
            <DatePicker
              label="调研结束日期"
              required
              value={formData.dateRange.end}
              onChange={(v) =>
                setFormData({ ...formData, dateRange: { ...formData.dateRange, end: v } })
              }
              min={formData.dateRange.start || undefined}
            />
          </div>
          {formErrors.dateRange && (
            <p className="text-sm text-red-500 -mt-2">{formErrors.dateRange}</p>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              干系人 <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {users.map((user) => (
                <button
                  key={user.id}
                  onClick={() => {
                    const ids = formData.stakeholderIds.includes(user.id)
                      ? formData.stakeholderIds.filter((id) => id !== user.id)
                      : [...formData.stakeholderIds, user.id]
                    setFormData({ ...formData, stakeholderIds: ids })
                  }}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-colors ${
                    formData.stakeholderIds.includes(user.id)
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Avatar name={user.name} size="sm" />
                  <span className="text-sm">{user.name}</span>
                </button>
              ))}
            </div>
            {formErrors.stakeholder && (
              <p className="mt-1 text-sm text-red-500">{formErrors.stakeholder}</p>
            )}
          </div>

          <Input
            label="预算金额"
            type="number"
            placeholder="请输入预算金额"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">备注</label>
            <textarea
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent"
              rows={2}
              placeholder="其他补充说明"
              value={formData.remarks}
              onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button
              variant="secondary"
              onClick={() => {
                setShowCreateModal(false)
                resetForm()
              }}
            >
              取消
            </Button>
            <Button onClick={handleCreateGoal}>创建项目</Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default ResearchGoalsPage
