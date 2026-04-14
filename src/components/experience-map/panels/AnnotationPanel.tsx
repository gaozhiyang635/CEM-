import React, { useState, useEffect, memo } from 'react'
import Button from '@/components/ui/Button'
import Textarea from '@/components/ui/Textarea'
import toast from 'react-hot-toast'
import { cn } from '@/lib/utils'
import type { Annotation, AnnotationType, AnnotationSeverity, AnnotationImpact } from '@/types'

interface AnnotationPanelProps {
  annotation: Annotation | null
  mapId: string
  touchpointId: string
  onClose: () => void
  onSave: (
    mapId: string,
    touchpointId: string,
    input: {
      id?: string
      type: AnnotationType
      description: string
      severity?: AnnotationSeverity
      impact?: AnnotationImpact[]
    }
  ) => Promise<void>
  onRemove: (mapId: string, touchpointId: string, annotationId: string) => Promise<void>
}

const ANNOTATION_TYPES: { value: AnnotationType; label: string; icon: string; color: string }[] = [
  { value: 'pain_point', label: '痛点', icon: 'error', color: 'text-error' },
  { value: 'sweet_point', label: '爽点', icon: 'check_circle', color: 'text-green-500' },
  { value: 'opportunity', label: '机会', icon: 'lightbulb', color: 'text-primary' },
]

const SEVERITIES: AnnotationSeverity[] = [1, 2, 3, 4, 5]

const IMPACT_OPTIONS: { value: AnnotationImpact; label: string }[] = [
  { value: 'individual', label: '个人体验' },
  { value: 'department', label: '部门流程' },
  { value: 'organization', label: '组织架构' },
  { value: 'ecosystem', label: '生态系统' },
]

const AnnotationPanel: React.FC<AnnotationPanelProps> = memo(
  ({ annotation, mapId, touchpointId, onClose, onSave, onRemove }) => {
    const [type, setType] = useState<AnnotationType>('pain_point')
    const [description, setDescription] = useState('')
    const [severity, setSeverity] = useState<AnnotationSeverity>(3)
    const [selectedImpact, setSelectedImpact] = useState<AnnotationImpact[]>([])
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
      if (annotation) {
        setType(annotation.type)
        setDescription(annotation.description)
        setSeverity(annotation.severity || 3)
        setSelectedImpact(annotation.impact || [])
      } else {
        // Reset for new
        setType('pain_point')
        setDescription('')
        setSeverity(3)
        setSelectedImpact([])
      }
    }, [annotation])

    const handleSave = async () => {
      if (!description.trim()) {
        toast.error('请输入描述信息')
        return
      }
      setIsLoading(true)
      try {
        await onSave(mapId, touchpointId, {
          id: annotation?.id,
          type,
          description: description.trim(),
          severity: type === 'pain_point' ? severity : undefined,
          impact: selectedImpact,
        })
        toast.success(annotation ? '更新成功' : '添加成功')
        onClose()
      } catch {
        toast.error('操作失败')
      } finally {
        setIsLoading(false)
      }
    }

    const handleRemove = async () => {
      if (!annotation) return
      if (!confirm('确定要删除此标注吗？')) return
      try {
        await onRemove(mapId, touchpointId, annotation.id)
        toast.success('已删除')
        onClose()
      } catch {
        toast.error('删除失败')
      }
    }

    const toggleImpact = (impact: AnnotationImpact) => {
      setSelectedImpact((prev) =>
        prev.includes(impact) ? prev.filter((i) => i !== impact) : [...prev, impact]
      )
    }

    if (!annotation && !touchpointId) return null

    return (
      <aside className="fixed right-0 top-16 h-[calc(100vh-104px)] w-80 bg-surface flex flex-col p-4 border-l border-outline-variant/15 shadow-[-20px_0px_40px_rgba(13,28,45,0.04)] z-50">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-3">
              <div className={cn('w-2 h-6 rounded-full', 
                type === 'pain_point' ? 'bg-error' : 
                type === 'sweet_point' ? 'bg-green-500' : 'bg-primary'
              )}></div>
              <h2 className="text-lg font-bold text-on-surface font-headline">
                {annotation ? '编辑标注' : '添加标注'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 hover:bg-surface-container rounded transition-colors"
            >
              <span className="material-symbols-outlined w-5 h-5 text-on-surface-variant">
                close
              </span>
            </button>
          </div>
          <p className="text-xs text-on-surface-variant font-medium ml-5">维护痛点、爽点或机会点详情</p>
        </div>

        <div className="flex flex-col gap-6 flex-grow overflow-y-auto pb-4">
          {/* Type Selector */}
          <div>
            <label className="block text-sm font-bold text-on-surface mb-3">类型</label>
            <div className="grid grid-cols-3 gap-2">
              {ANNOTATION_TYPES.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setType(t.value)}
                  className={cn(
                    'flex flex-col items-center gap-2 py-3 px-1 rounded-xl border transition-all',
                    type === t.value
                      ? 'bg-surface-container-high border-primary shadow-sm'
                      : 'border-outline-variant/10 hover:border-outline-variant/30 grayscale opacity-60'
                  )}
                >
                  <span className={cn('material-symbols-outlined w-6 h-6', t.color)}>
                    {t.icon}
                  </span>
                  <span className="text-[11px] font-bold text-on-surface">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <Textarea
            label="描述"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="请详细描述此痛点或机会点..."
            rows={4}
            className="text-sm"
          />

          {/* Severity (Pain Point only) */}
          {type === 'pain_point' && (
            <div>
              <label className="block text-sm font-bold text-on-surface mb-3">
                严重程度
              </label>
              <div className="flex items-center justify-between px-1">
                {SEVERITIES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSeverity(s)}
                    className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center transition-all',
                      severity === s
                        ? 'bg-error text-white shadow-md scale-110'
                        : 'bg-error/5 text-error/40 hover:bg-error/10'
                    )}
                  >
                    <span className="text-sm font-bold">{s}</span>
                  </button>
                ))}
              </div>
              <div className="flex justify-between mt-2 px-1">
                <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider">轻微</span>
                <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider">严重</span>
              </div>
            </div>
          )}

          {/* Impact Range */}
          <div>
            <label className="block text-sm font-bold text-on-surface mb-3">影响范围</label>
            <div className="flex flex-wrap gap-2">
              {IMPACT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => toggleImpact(opt.value)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all',
                    selectedImpact.includes(opt.value)
                      ? 'bg-primary text-white border-primary'
                      : 'bg-surface border-outline-variant/15 text-on-surface-variant hover:border-primary/30'
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-outline-variant/10 flex flex-col gap-3">
          {annotation && (
            <button
              onClick={handleRemove}
              className="flex items-center justify-center gap-2 text-error text-xs font-bold py-2 hover:bg-error/5 rounded-lg transition-colors"
            >
              <span className="material-symbols-outlined w-4 h-4">delete</span>
              删除此标注
            </button>
          )}
          <Button onClick={handleSave} isLoading={isLoading} className="w-full">
            {annotation ? '保存修改' : '确认添加'}
          </Button>
        </div>
      </aside>
    )
  }
)

AnnotationPanel.displayName = 'AnnotationPanel'

export default AnnotationPanel
