import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Button, Card, Badge, Modal, EmptyState, LoadingSkeleton } from '@/components/ui'
import { useAssessmentStore, useDemandStore, useResearchGoalStore } from '@/stores'
import { formatDate } from '@/lib/utils'
import type { Assessment, HistoricalAssessment } from '@/types'

interface AssessmentTarget {
  type: 'demand' | 'research_goal'
  id: string
  title: string
  status: string
}

const AssessmentPage: React.FC = () => {
  const { assessments, isLoading, fetchAssessments, createAssessment, findSimilar } =
    useAssessmentStore()
  const { demands, fetchDemands } = useDemandStore()
  const { goals: researchGoals, fetchGoals } = useResearchGoalStore()

  const [viewMode, setViewMode] = useState<'LIST' | 'FORM' | 'RESULT'>('LIST')
  const [selectedTarget, setSelectedTarget] = useState<AssessmentTarget | null>(null)
  const [similarHistory, setSimilarHistory] = useState<HistoricalAssessment[]>([])
  const [assessmentResult, setAssessmentResult] = useState<Assessment | null>(null)
  const [showResultModal, setShowResultModal] = useState(false)
  const [showAssessModal, setShowAssessModal] = useState(false)

  const [formData, setFormData] = useState({
    dimensions: {
      importance: { score: 5, rationale: '' },
      urgency: { score: 5, rationale: '' },
      feasibility: { score: 5, rationale: '' },
    },
    remarks: '',
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    fetchAssessments()
    fetchDemands({ status: 'in_pool' })
    fetchGoals({ status: 'confirmed' })
  }, [])

  const availableTargets: AssessmentTarget[] = researchGoals.map((g) => ({
    type: 'research_goal' as const,
    id: g.id,
    title: g.title,
    status: g.status,
  }))

  const handleStartAssessment = async (target: AssessmentTarget) => {
    setSelectedTarget(target)
    setFormData({
      dimensions: {
        importance: { score: 5, rationale: '' },
        urgency: { score: 5, rationale: '' },
        feasibility: { score: 5, rationale: '' },
      },
      remarks: '',
    })
    setFormErrors({})

    const similar = await findSimilar(target.type, target.title)
    setSimilarHistory(similar as HistoricalAssessment[])
    setViewMode('FORM')
  }

  const handleSubmitAssessment = async () => {
    const errors: Record<string, string> = {}
    const { dimensions } = formData

    if (!dimensions.importance.rationale || dimensions.importance.rationale.length < 20) {
      errors['importance.rationale'] = '判断依据过短，请至少填写20字符'
    }
    if (!dimensions.urgency.rationale || dimensions.urgency.rationale.length < 20) {
      errors['urgency.rationale'] = '判断依据过短，请至少填写20字符'
    }
    if (!dimensions.feasibility.rationale || dimensions.feasibility.rationale.length < 20) {
      errors['feasibility.rationale'] = '判断依据过短，请至少填写20字符'
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      toast.error('请完善评估依据')
      return
    }

    if (!selectedTarget) return

    try {
      const result = await createAssessment({
        targetType: selectedTarget.type,
        targetId: selectedTarget.id,
        targetTitle: selectedTarget.title,
        dimensions: formData.dimensions,
        remarks: formData.remarks,
      })
      setSelectedTarget(null)
      setAssessmentResult(result)
      setViewMode('RESULT')
      toast.success('评估完成')
    } catch {
      toast.error('评估失败')
    }
  }

  // Helper colors/labels remain the same...
  const getZoneColor = (zone: string) => { /* ... */ }
  const getZoneBgColor = (zone: string) => { /* ... */ }
  const getZoneLabel = (zone: string) => { /* ... */ }
  const getMatchLevelColor = (level: string) => { /* ... */ }
  const getMatchLevelBorder = (level: string) => { /* ... */ }

  const calculateRadarPoints = (dimensions: Assessment['dimensions']) => {
    // Correcting to 4-point diamond calculation for 100x100 viewBox
    const centerX = 50, centerY = 50, radius = 40;
    const p1 = { x: centerX, y: centerY - radius * (dimensions.importance.score / 10) };
    const p2 = { x: centerX + radius * (dimensions.urgency.score / 10), y: centerY };
    const p3 = { x: centerX, y: centerY + radius * (dimensions.feasibility.score / 10) };
    const p4 = { x: centerX - radius * (5 / 10), y: centerY }; // 5 for uncertainty
    return `${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y} ${p4.x},${p4.y}`;
  }

  return (
    <div className="space-y-10 pb-20 max-w-[1400px] mx-auto animate-fade-in">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary font-bold tracking-widest text-[10px] uppercase">
            <span className="w-8 h-[2px] bg-primary"></span>
            Intelligence Architect • Step 03
          </div>
          <h1 className="text-4xl font-headline font-black text-on-surface flex items-center gap-3">
            {viewMode === 'FORM' ? '正在进行调研项目评估' : '调研项目必要性评估'}
            {viewMode === 'RESULT' && <Badge variant="success" className="text-xs">已评估</Badge>}
          </h1>
          <p className="text-on-surface-variant font-medium text-lg">
            {viewMode === 'FORM' ? `评估项目：${selectedTarget?.title}` : '评估拟定调研项目的战略紧迫性与执行确定性。'}
          </p>
        </div>
        
        {viewMode !== 'LIST' && (
          <Button variant="ghost" onClick={() => setViewMode('LIST')} className="bg-surface-container-low hover:bg-surface-container transition-all gap-2 px-6 rounded-2xl border border-outline-variant/10">
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
            返回项目池
          </Button>
        )}
      </div>

      {viewMode === 'LIST' && (
        <div className="space-y-10">
          {/* Waiting Pool Section */}
          <section className="bg-surface-container-low/30 rounded-3xl p-10 border border-outline-variant/5">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-primary/10 rounded-2xl">
                <span className="material-symbols-outlined text-primary">analytics</span>
              </div>
              <h2 className="text-2xl font-headline font-bold text-on-surface">待评估调研项目</h2>
            </div>
            
            {availableTargets.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {availableTargets.map((target) => (
                  <div key={`${target.type}-${target.id}`} className="bg-white p-6 rounded-[2rem] border border-outline-variant/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="material-symbols-outlined text-6xl">target</span>
                    </div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-purple-50 text-purple-600">
                        <span className="material-symbols-outlined text-[32px]">target</span>
                      </div>
                      <div>
                        <Badge variant="outline" className="text-[9px] mb-1">{target.id}</Badge>
                        <h3 className="font-headline font-black text-on-surface line-clamp-1">{target.title}</h3>
                      </div>
                    </div>
                    <Button onClick={() => handleStartAssessment(target)} className="w-full h-12 bg-primary text-on-primary rounded-2xl font-bold gap-2">
                      开始智能评估
                      <span className="material-symbols-outlined text-[18px]">bolt</span>
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState title="项目池已清空" description="暂无待评估的调研项目（请先在前置流程中确认调研项目）" />
            )}
          </section>

          {/* Records History List */}
          <section className="space-y-6">
            <h2 className="text-xl font-headline font-bold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-outline">history</span>
              评估记录归档
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {assessments.map((item) => (
                <div key={item.id} onClick={() => { setAssessmentResult(item); setViewMode('RESULT'); }} className="p-5 bg-white rounded-2xl border border-outline-variant/10 hover:border-primary/50 cursor-pointer shadow-sm transition-all group">
                  <div className="flex justify-between items-start mb-3">
                    <Badge variant={item.recommendationIndex >= 70 ? 'success' : 'warning'}>{item.recommendationIndex}</Badge>
                    <span className="text-[10px] text-outline font-bold">{formatDate(item.createdAt)}</span>
                  </div>
                  <h4 className="text-sm font-bold text-on-surface line-clamp-2 group-hover:text-primary transition-colors">{item.targetTitle}</h4>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {viewMode === 'FORM' && selectedTarget && (
        <div className="grid grid-cols-12 gap-10 items-start">
          {/* Left: Input Form */}
          <div className="col-span-12 lg:col-span-8 space-y-10 animate-fade-in">
            <div className="bg-white rounded-[2.5rem] p-12 border border-outline-variant/10 shadow-2xl shadow-slate-200/50">
              <div className="space-y-12">
                {[
                  { key: 'importance', label: '战略重要性', description: '与季度核心目标、核心价值主张的对齐程度。', weight: '40%' },
                  { key: 'urgency', label: '市场紧急度', description: '竞争压力及洞察窗口的有效周期。', weight: '35%' },
                  { key: 'feasibility', label: '执行可行性', description: '由于数据可用性、团队能力的执行确定性。', weight: '25%' }
                ].map((dim) => (
                  <div key={dim.key} className="space-y-6 group">
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-headline font-black text-on-surface">{dim.label}</h3>
                          <span className="px-2 py-0.5 bg-primary/5 text-primary text-[10px] font-bold rounded">权重 {dim.weight}</span>
                        </div>
                        <p className="text-sm text-on-surface-variant">{dim.description}</p>
                      </div>
                      <div className="text-4xl font-headline font-black text-primary bg-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center border border-primary/10">
                        {formData.dimensions[dim.key as keyof typeof formData.dimensions].score}
                      </div>
                    </div>
                    
                    <input
                      type="range" min="1" max="10"
                      className="w-full h-2 bg-outline-variant/20 rounded-lg appearance-none cursor-pointer accent-primary"
                      value={formData.dimensions[dim.key as keyof typeof formData.dimensions].score}
                      onChange={(e) => setFormData({
                        ...formData,
                        dimensions: {
                          ...formData.dimensions,
                          [dim.key]: { ...formData.dimensions[dim.key as keyof typeof formData.dimensions], score: parseInt(e.target.value) }
                        }
                      })}
                    />

                    <div className="space-y-2">
                      <label className="text-xs font-black text-on-surface-variant uppercase tracking-widest flex items-center gap-2">
                        <span className="material-symbols-outlined text-[14px]">edit_note</span>
                        评估依据及理由 (必填)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="请阐述该维度的定级理由，包含数据支撑或业务逻辑..."
                        className={`w-full p-5 bg-surface-container-lowest border rounded-2xl text-sm focus:ring-4 focus:ring-primary/10 transition-all ${formErrors[`${dim.key}.rationale`] ? 'border-error ring-error/10' : 'border-outline-variant/20 focus:border-primary'}`}
                        value={formData.dimensions[dim.key as keyof typeof formData.dimensions].rationale}
                        onChange={(e) => setFormData({
                          ...formData,
                          dimensions: {
                            ...formData.dimensions,
                            [dim.key]: { ...formData.dimensions[dim.key as keyof typeof formData.dimensions], rationale: e.target.value }
                          }
                        })}
                      />
                      {formErrors[`${dim.key}.rationale`] && <p className="text-xs text-error font-medium">{formErrors[`${dim.key}.rationale`]}</p>}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-16 pt-8 border-t border-outline-variant/10 flex justify-end gap-4">
                <Button variant="ghost" size="lg" onClick={() => setViewMode('LIST')} className="rounded-2xl px-10 h-14 font-bold">暂时放弃</Button>
                <Button size="lg" onClick={handleSubmitAssessment} className="rounded-2xl px-12 h-14 bg-primary text-on-primary font-black shadow-xl shadow-primary/20 hover:-translate-y-1 transition-all">提交智能评估</Button>
              </div>
            </div>
          </div>

          {/* Right: Context Assist */}
          <div className="col-span-12 lg:col-span-4 space-y-8 animate-slide-in-bottom">
            <div className="bg-surface-container-high/20 rounded-[2.5rem] p-8 border border-white/50 space-y-8">
              <h3 className="text-sm font-black uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
                <span className="material-symbols-outlined text-tertiary">history</span>
                类似调研历史参考
              </h3>
              {similarHistory.length > 0 ? (
                <div className="space-y-4">
                  {similarHistory.map((item) => (
                    <div key={item.id} className="bg-white p-5 rounded-2xl shadow-sm border border-outline-variant/5">
                      <div className="flex justify-between items-center mb-2">
                        <Badge variant="outline" className="text-[10px]">{item.similarity}% 相似</Badge>
                        <span className="text-[10px] text-outline">{item.date}</span>
                      </div>
                      <h4 className="text-sm font-bold text-on-surface">{item.title}</h4>
                      <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">维度参考：重要性 08，紧急度 07</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-on-surface-variant italic text-sm">暂无高度关联的历史记录</div>
              )}
            </div>

            <div className="bg-on-surface rounded-[2.5rem] p-8 text-white space-y-4 relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary opacity-10 group-hover:opacity-20 transition-opacity"></div>
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2 text-primary-fixed">
                  <span className="material-symbols-outlined">auto_awesome</span>
                  <span className="text-xs font-bold uppercase tracking-widest">智能决策支持</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  根据当前指标体系，完成评估后，Insight Architect 将自动生成的战略优先级建议与执行风险预警。
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {viewMode === 'RESULT' && assessmentResult && (
        <div className="grid grid-cols-12 gap-10 items-start">
          {/* Content from the Dashboard Refactor (same as previous optimized dashboard) */}
          <div className="col-span-12 lg:col-span-8 space-y-10">
            {/* Top Cards (Gauge & Radar) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Gauge */}
              <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-outline-variant/5 flex items-center justify-between relative overflow-hidden group">
                <div className="relative z-10 space-y-4">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant">推荐执行指数</h3>
                  <div className="flex items-baseline">
                    <span className="text-7xl font-headline font-black text-on-surface">{assessmentResult.recommendationIndex}</span>
                    <span className="text-xl font-bold text-outline-variant ml-2">/100</span>
                  </div>
                  <div className={`flex items-center gap-2 px-4 py-2 rounded-full w-fit bg-opacity-10 font-black text-[10px] uppercase tracking-widest ${getZoneColor(assessmentResult.zone)}`}>
                    <span className={`w-2 h-2 rounded-full animate-pulse ${getZoneBgColor(assessmentResult.zone)}`}></span>
                    {getZoneLabel(assessmentResult.zone)}
                  </div>
                </div>
                <div className="relative w-40 h-40">
                  <svg className="w-full h-full -rotate-90">
                    <circle cx="80" cy="80" r="70" fill="transparent" stroke="#f1f5f9" strokeWidth="12" />
                    <circle cx="80" cy="80" r="70" fill="transparent" stroke="var(--color-primary)" strokeWidth="12" strokeDasharray="440" strokeDashoffset={440 - (440 * assessmentResult.recommendationIndex / 100)} strokeLinecap="round" className="transition-all duration-[1.5s]" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  </div>
                </div>
              </div>

              {/* Radar */}
              <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-outline-variant/5">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant mb-8">三维度平衡模型</h3>
                <div className="aspect-square max-h-[160px] mx-auto relative flex items-center justify-center">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100">
                    <path d="M50 10 L50 90 M10 50 L90 50" stroke="#f1f5f9" strokeWidth="1" />
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f1f5f9" strokeWidth="1" />
                    <polygon points={calculateRadarPoints(assessmentResult.dimensions)} fill="var(--color-primary)" fillOpacity="0.15" stroke="var(--color-primary)" strokeWidth="2" />
                    <text className="text-[8px] font-bold fill-on-surface-variant" x="50" y="5" textAnchor="middle">战略相关性</text>
                    <text className="text-[8px] font-bold fill-on-surface-variant" x="98" y="53" textAnchor="start">市场紧迫</text>
                    <text className="text-[8px] font-bold fill-on-surface-variant" x="50" y="102" textAnchor="middle">执行确定</text>
                    <text className="text-[8px] font-bold fill-on-surface-variant" x="2" y="53" textAnchor="end">风险控制</text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Slider Details */}
            <div className="bg-surface-container-low/30 rounded-[3rem] p-12 border border-white/50 space-y-12">
              <h3 className="text-2xl font-headline font-black text-on-surface border-b border-outline-variant/10 pb-6">评估依据详情</h3>
              <div className="space-y-16">
                {Object.entries(assessmentResult.dimensions).map(([key, dim]) => (
                  <div key={key} className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xl font-headline font-black text-on-surface">{key === 'importance' ? '战略重要性' : key === 'urgency' ? '市场紧急度' : '执行可行性'}</h4>
                      <div className="text-3xl font-headline font-black text-primary px-6 py-2 bg-white rounded-2xl shadow-sm border border-outline-variant/10">{dim.score}</div>
                    </div>
                    <div className="h-2 w-full bg-outline-variant/10 rounded-full relative">
                      <div className="absolute h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${dim.score * 10}%` }} />
                    </div>
                    <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl border border-outline-variant/10 shadow-sm relative italic text-on-surface-variant leading-relaxed">
                      <span className="material-symbols-outlined absolute -top-4 -left-2 text-primary text-4xl opacity-20">format_quote</span>
                      {dim.rationale}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Bottom Action */}
            <div className="flex flex-col md:flex-row items-center justify-between p-10 bg-on-surface rounded-[2.5rem] shadow-2xl relative overflow-hidden">
               <div className="absolute inset-0 bg-primary opacity-5"></div>
               <div className="relative z-10 space-y-2 mb-6 md:mb-0">
                 <h4 className="text-xl font-headline font-black text-white">确认开展调研项目？</h4>
                 <p className="text-slate-400 text-sm">点击按钮将基于当前评估结果直接进入调研方案设计流程。</p>
               </div>
               <Button onClick={() => toast.success('方案设计模块开发中...')} className="relative z-10 h-16 px-12 bg-primary text-on-primary font-black rounded-2xl gap-3 shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                 生成调研全链路方案
                 <span className="material-symbols-outlined">rocket_launch</span>
               </Button>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-span-12 lg:col-span-4 space-y-10">
            {/* Historical */}
            <div className="bg-white rounded-[2.5rem] p-10 border border-outline-variant/10 shadow-sm space-y-8">
              <h3 className="text-sm font-black uppercase tracking-widest text-on-surface-variant">智能知识图谱关联</h3>
              <div className="space-y-6">
                {assessmentResult.similarHistoricalAssessments?.map((item) => (
                  <div key={item.id} className="p-6 bg-surface-container-low/40 rounded-3xl border border-transparent hover:border-primary/20 transition-all cursor-pointer">
                    <div className="flex justify-between items-center mb-3">
                      <Badge variant="outline" className={`${getMatchLevelColor(item.matchLevel)} border-current font-black`}>{item.similarity}% 匹配</Badge>
                      <span className="text-[10px] text-outline">{item.date}</span>
                    </div>
                    <h5 className="font-bold text-on-surface leading-snug">{item.title}</h5>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Summary */}
            <div className="bg-gradient-to-br from-on-surface to-slate-800 rounded-[2.5rem] p-10 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-20 -rotate-12 group-hover:rotate-0 transition-all">
                <span className="material-symbols-outlined text-8xl">verified_user</span>
              </div>
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/20 rounded-xl"><span className="material-symbols-outlined text-primary">auto_awesome</span></div>
                  <span className="text-xs font-black uppercase tracking-widest">专家共识建议</span>
                </div>
                <p className="text-lg font-medium leading-relaxed italic text-slate-200">
                  “{assessmentResult.aiSummary || '系统生成的战略洞察报告...'}”
                </p>
                <div className="pt-6 border-t border-white/10 flex items-center justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest">
                   <span>Architect Engine v2.0</span>
                   <span className="text-primary font-black tracking-tighter">Verified Result</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Legacy Result Modal (Optional) */}
      <Modal open={showResultModal} onOpenChange={setShowResultModal} title="评估简读" className="max-w-md">
        {/* Simplified modal content for quick view */}
      </Modal>
    </div>
  )
}

export default AssessmentPage
