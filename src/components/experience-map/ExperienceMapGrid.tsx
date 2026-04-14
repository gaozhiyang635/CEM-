import React, { memo } from 'react'
import { cn } from '@/lib/utils'
import type { ExperienceMap } from '@/types'
import EmotionCurve from './EmotionCurve'

const TOUCHPOINT_TYPE_LABELS: Record<string, string> = {
  online: '线上',
  offline: '线下',
  phone: '电话',
  app: 'APP',
  other: '其他',
}

interface ExperienceMapGridProps {
  currentMap: ExperienceMap
  editingCell: { stageId: string; field: string } | null
  editingValue: string
  setEditingValue: (val: string) => void
  startEditing: (stageId: string, field: string, currentValue: string) => void
  saveEdit: () => void
  handleDeleteStage: (id: string) => void
  handleDeleteBehaviors: (stageId: string, value: string) => Promise<void>
  setAddTouchpointStageId: (id: string | null) => void
  selectTouchpoint: (id: string | null) => void
  selectedTouchpointId: string | null
  setSelectedEmotionStageId: (id: string | null) => void
  selectedAnnotationId: string | null
  selectAnnotation: (id: string | null) => void
}

const ExperienceMapGrid: React.FC<ExperienceMapGridProps> = memo(
  ({
    currentMap,
    editingCell,
    editingValue,
    setEditingValue,
    startEditing,
    saveEdit,
    handleDeleteStage,
    handleDeleteBehaviors,
    setAddTouchpointStageId,
    selectTouchpoint,
    selectedTouchpointId,
    setSelectedEmotionStageId,
    selectedAnnotationId,
    selectAnnotation,
  }) => {
    return (
      <div className="border border-outline-variant/10 rounded-2xl overflow-hidden bg-surface-container-low/30">
        <div
          className="grid"
          style={{
            gridTemplateColumns: `180px repeat(${currentMap.stages.length}, minmax(180px, auto))`,
          }}
        >
          {/* Stages Header */}
          <div className="p-6 bg-surface-container flex items-center justify-center font-headline font-bold text-on-surface-variant text-sm border-r border-outline-variant/10">
            阶段
          </div>
          {currentMap.stages.map((stage) => (
            <div
              key={stage.id}
              className="p-8 text-center relative group border-l border-outline-variant/10"
            >
              <div className="text-xs uppercase tracking-[0.2em] font-bold text-primary/60 mb-2">
                阶段 0{stage.order + 1}
              </div>
              <div className="text-xl font-bold font-headline">{stage.name}</div>
              <div
                className="absolute bottom-0 left-0 w-full h-1 transition-transform origin-left"
                style={{ backgroundColor: stage.color }}
              />
              {currentMap.status === 'draft' && (
                <button
                  onClick={() => handleDeleteStage(stage.id)}
                  className="absolute top-2 right-2 p-1 opacity-0 group-hover:opacity-100 hover:bg-error-container rounded transition-all"
                >
                  <span className="material-symbols-outlined w-4 h-4 text-error">delete</span>
                </button>
              )}
            </div>
          ))}

          {/* Core Goal */}
          <div className="p-6 flex items-center gap-3 font-headline font-bold text-on-surface-variant text-sm border-r border-b border-outline-variant/10">
            <span className="material-symbols-outlined">flag</span>
            核心目标
          </div>
          {currentMap.stages.map((stage) => (
            <div key={stage.id} className="p-4 border-b border-l border-outline-variant/10">
              {editingCell?.stageId === stage.id && editingCell?.field === 'goal' ? (
                <div className="space-y-2">
                  <textarea
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    onBlur={saveEdit}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        saveEdit()
                      }
                    }}
                    className="w-full p-2 text-sm border border-primary rounded-lg focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none"
                    rows={2}
                    autoFocus
                    placeholder="输入核心目标..."
                  />
                </div>
              ) : (
                <div
                  onClick={() =>
                    currentMap.status === 'draft' &&
                    startEditing(stage.id, 'goal', stage.goal || '')
                  }
                  className={cn(
                    'text-sm font-medium leading-relaxed text-on-surface cursor-pointer hover:bg-surface-container-low rounded transition-colors p-1 -m-1',
                    currentMap.status === 'draft' && 'group'
                  )}
                >
                  {stage.goal || '点击添加核心目标'}
                  {currentMap.status === 'draft' && (
                    <span className="ml-1 opacity-0 group-hover:opacity-50 text-primary">✏️</span>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* User Behavior */}
          <div className="p-6 flex items-center gap-3 font-headline font-bold text-on-surface-variant text-sm border-r border-b border-outline-variant/10">
            <span className="material-symbols-outlined">directions_run</span>
            用户行为
          </div>
          {currentMap.stages.map((stage) => (
            <div key={stage.id} className="p-4 border-b border-l border-outline-variant/10">
              {editingCell?.stageId === stage.id && editingCell?.field === 'behaviors' ? (
                <div className="space-y-2">
                  <textarea
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    onBlur={async () => {
                      await handleDeleteBehaviors(stage.id, editingValue)
                      saveEdit()
                    }}
                    className="w-full p-2 text-xs border border-primary rounded-lg focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none"
                    rows={3}
                    autoFocus
                    placeholder="每行一个用户行为..."
                  />
                </div>
              ) : (
                <div
                  onClick={() => {
                    if (currentMap.status !== 'draft') return
                    const behaviorsStr = (stage.behaviors || []).join('\n')
                    startEditing(stage.id, 'behaviors', behaviorsStr)
                  }}
                  className="space-y-1"
                >
                  {stage.behaviors && stage.behaviors.length > 0 ? (
                    <ul className="space-y-1 text-xs text-on-surface-variant font-medium">
                      {stage.behaviors.slice(0, 3).map((b, i) => (
                        <li key={i} className="flex gap-2">
                          <span>•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                      {stage.behaviors.length > 3 && (
                        <li className="text-primary">+{stage.behaviors.length - 3} 更多</li>
                      )}
                    </ul>
                  ) : (
                    <p className="text-xs text-on-surface-variant">点击添加用户行为</p>
                  )}
                  {currentMap.status === 'draft' && (
                    <p className="text-[10px] text-primary opacity-70 hover:opacity-100 cursor-pointer mt-1">
                      ✏️ 编辑
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* Touchpoints */}
          <div className="p-6 flex items-center gap-3 font-headline font-bold text-on-surface-variant text-sm border-r border-b border-outline-variant/10">
            <span className="material-symbols-outlined">touch_app</span>
            关键触点
          </div>
          {currentMap.stages.map((stage) => (
            <div
              key={stage.id}
              className="p-6 border-b border-l border-outline-variant/10 flex flex-col justify-center gap-3"
            >
              {stage.touchpoints.length > 0
                ? stage.touchpoints.map((tp) => (
                    <div
                      key={tp.id}
                      onClick={() => {
                        selectTouchpoint(tp.id)
                        selectAnnotation(null)
                        setSelectedEmotionStageId(null)
                      }}
                      className={cn(
                        'flex items-center gap-3 p-3 bg-surface-container-lowest rounded-xl border transition-all cursor-pointer',
                        selectedTouchpointId === tp.id
                          ? 'border-primary shadow-card-hover'
                          : 'border-outline-variant/20 hover:border-primary/30'
                      )}
                    >
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${stage.color}10` }}
                      >
                        <span className="material-symbols-outlined" style={{ color: stage.color }}>
                          touch_app
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-semibold truncate block">{tp.name}</span>
                        <span className="text-xs text-on-surface-variant">
                          {TOUCHPOINT_TYPE_LABELS[tp.type]}
                        </span>
                      </div>
                      {tp.annotations.length > 0 && (
                        <div
                          className={cn(
                            'w-3 h-3 rounded-full',
                            tp.annotations[0].type === 'pain_point'
                              ? 'bg-error'
                              : tp.annotations[0].type === 'sweet_point'
                                ? 'bg-green-500'
                                : 'bg-primary'
                          )}
                        />
                      )}
                      {tp.binding && (
                        <span className="material-symbols-outlined w-4 h-4 text-primary">link</span>
                      )}
                    </div>
                  ))
                : currentMap.status === 'draft' && (
                    <button
                      onClick={() => setAddTouchpointStageId(stage.id)}
                      className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-outline-variant/30 rounded-xl text-sm text-on-surface-variant hover:border-primary/50 hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined w-4 h-4">add</span>
                      添加触点
                    </button>
                  )}
            </div>
          ))}

          {/* Inner Thought */}
          <div className="p-6 flex items-center gap-3 font-headline font-bold text-on-surface-variant text-sm border-r border-b border-outline-variant/10">
            <span className="material-symbols-outlined">psychology</span>
            内心独白
          </div>
          {currentMap.stages.map((stage) => (
            <div key={stage.id} className="p-4 border-b border-l border-outline-variant/10">
              {editingCell?.stageId === stage.id && editingCell?.field === 'innerThought' ? (
                <div className="space-y-2">
                  <textarea
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    onBlur={saveEdit}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        saveEdit()
                      }
                    }}
                    className="w-full p-2 text-xs border border-primary rounded-lg focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none italic"
                    rows={2}
                    autoFocus
                    placeholder="输入内心独白..."
                  />
                </div>
              ) : (
                <div
                  onClick={() =>
                    currentMap.status === 'draft' &&
                    startEditing(stage.id, 'innerThought', stage.innerThought || '')
                  }
                  className={cn(
                    'italic text-xs text-on-surface-variant opacity-80 cursor-pointer hover:bg-surface-container-low rounded transition-colors p-1 -m-1',
                    currentMap.status === 'draft' && 'group'
                  )}
                >
                  "{stage.innerThought || '点击添加内心独白...'}"
                  {currentMap.status === 'draft' && (
                    <span className="ml-1 opacity-0 group-hover:opacity-50 text-primary">✏️</span>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* Emotions */}
          <div className="p-6 flex items-center gap-3 font-headline font-bold text-on-surface-variant text-sm border-r border-b border-outline-variant/10">
            <span className="material-symbols-outlined">moving</span>
            情绪波动
          </div>
          <div
            className="relative border-b border-outline-variant/10 bg-surface-container-lowest/50"
            style={{ gridColumn: `2 / span ${currentMap.stages.length}` }}
          >
            <EmotionCurve stages={currentMap.stages} />
            <div className="flex h-full" style={{ minHeight: '120px' }}>
              {currentMap.stages.map((stage, i) => {
                const score = stage.emotionScore ?? 3
                const getEmotionIcon = (s: number) => {
                  if (s >= 4.5) return { icon: 'sentiment_very_satisfied', color: 'text-green-500' }
                  if (s >= 3.8) return { icon: 'sentiment_satisfied', color: 'text-lime-500' }
                  if (s >= 3.0) return { icon: 'sentiment_neutral', color: 'text-on-surface-variant' }
                  if (s >= 2.0) return { icon: 'sentiment_dissatisfied', color: 'text-amber-500' }
                  return { icon: 'sentiment_very_dissatisfied', color: 'text-error' }
                }
                const emotion = getEmotionIcon(score)
                const yPos = 120 - (score / 5) * 80 - 20

                return (
                  <div
                    key={stage.id}
                    className={cn(
                      'flex-1 flex flex-col items-center justify-start pt-4',
                      i > 0 && 'border-l border-outline-variant/10'
                    )}
                  >
                    <div
                      onClick={() => {
                        if (currentMap.status === 'draft') {
                          setSelectedEmotionStageId(stage.id)
                          selectTouchpoint(null)
                          selectAnnotation(null)
                        }
                      }}
                      className={cn(
                        'relative z-10 flex flex-col items-center gap-1 transition-all group',
                        currentMap.status === 'draft' && 'cursor-pointer hover:scale-105'
                      )}
                      style={{ transform: `translateY(${yPos - 40}px)` }}
                    >
                      <div className="w-8 h-8 rounded-full bg-white shadow-md border-2 border-white flex items-center justify-center">
                        <span className={cn('material-symbols-outlined w-5 h-5', emotion.color)}>
                          {emotion.icon}
                        </span>
                      </div>
                      <span className={cn('text-[10px] font-bold font-mono px-1.5 py-0.5 rounded-full bg-surface-container shadow-sm border border-outline-variant/30', emotion.color)}>
                        {score.toFixed(1)}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Pain Points / Opportunities */}
          <div className="p-6 flex items-center gap-3 font-headline font-bold text-on-surface-variant text-sm border-r border-outline-variant/10">
            <span className="material-symbols-outlined">lightbulb_circle</span>
            痛点/机会
          </div>
          {currentMap.stages.map((stage) => {
            const allAnnotations = stage.touchpoints.flatMap((tp) =>
              tp.annotations.map((ann) => ({ ...ann, touchpointId: tp.id }))
            )
            const painPoints = allAnnotations.filter((a) => a.type === 'pain_point')
            const sweetPoints = allAnnotations.filter((a) => a.type === 'sweet_point')
            const opportunities = allAnnotations.filter((a) => a.type === 'opportunity')
            const hasAnnotations = allAnnotations.length > 0
            return (
              <div key={stage.id} className="p-6 border-l border-outline-variant/10 space-y-2">
                {painPoints.map((ann) => (
                  <div
                    key={`${ann.touchpointId}-${ann.id}`}
                    onClick={() => {
                      selectTouchpoint(ann.touchpointId)
                      selectAnnotation(ann.id)
                      setSelectedEmotionStageId(null)
                    }}
                    className={cn(
                      'p-3 bg-error-container/20 border rounded-lg cursor-pointer transition-all hover:shadow-sm',
                      selectedAnnotationId === ann.id
                        ? 'border-error/40 shadow-sm ring-1 ring-error/20'
                        : 'border-error/10 hover:border-error/30'
                    )}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-[10px] font-extrabold uppercase text-error">痛点</p>
                      <span className="material-symbols-outlined w-3.5 h-3.5 text-error/50">
                        edit
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-on-surface line-clamp-2">
                      {ann.description}
                    </p>
                    {ann.severity && (
                      <div className="flex items-center gap-1 mt-1.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <div
                            key={s}
                            className={cn(
                              'w-1.5 h-1.5 rounded-full',
                              s <= (ann.severity || 0) ? 'bg-error' : 'bg-error/20'
                            )}
                          />
                        ))}
                        <span className="text-[9px] text-error/60 ml-1">严重度 {ann.severity}</span>
                      </div>
                    )}
                  </div>
                ))}
                {sweetPoints.map((ann) => (
                  <div
                    key={`${ann.touchpointId}-${ann.id}`}
                    onClick={() => {
                      selectTouchpoint(ann.touchpointId)
                      selectAnnotation(ann.id)
                      setSelectedEmotionStageId(null)
                    }}
                    className={cn(
                      'p-3 bg-green-50 border rounded-lg cursor-pointer transition-all hover:shadow-sm',
                      selectedAnnotationId === ann.id
                        ? 'border-green-500/40 shadow-sm ring-1 ring-green-500/20'
                        : 'border-green-500/10 hover:border-green-500/30'
                    )}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-[10px] font-extrabold uppercase text-green-600">
                        爽点
                      </p>
                      <span className="material-symbols-outlined w-3.5 h-3.5 text-green-500/50">
                        edit
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-on-surface line-clamp-2">
                      {ann.description}
                    </p>
                  </div>
                ))}
                {opportunities.map((ann) => (
                  <div
                    key={`${ann.touchpointId}-${ann.id}`}
                    onClick={() => {
                      selectTouchpoint(ann.touchpointId)
                      selectAnnotation(ann.id)
                      setSelectedEmotionStageId(null)
                    }}
                    className={cn(
                      'p-3 bg-primary-container/10 border rounded-lg cursor-pointer transition-all hover:shadow-sm',
                      selectedAnnotationId === ann.id
                        ? 'border-primary/40 shadow-sm ring-1 ring-primary/20'
                        : 'border-primary/10 hover:border-primary/30'
                    )}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-[10px] font-extrabold uppercase text-primary">
                        机会点
                      </p>
                      <span className="material-symbols-outlined w-3.5 h-3.5 text-primary/50">
                        edit
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-on-surface line-clamp-2">
                      {ann.description}
                    </p>
                  </div>
                ))}
                {!hasAnnotations &&
                  currentMap.status === 'draft' &&
                  stage.touchpoints.length > 0 && (
                    <button
                      onClick={() => {
                        const firstTp = stage.touchpoints[0]
                        selectTouchpoint(firstTp.id)
                        selectAnnotation('new') // Signal to add new
                        setSelectedEmotionStageId(null)
                      }}
                      className="flex items-center justify-center gap-2 w-full p-3 border-2 border-dashed border-outline-variant/30 rounded-lg text-xs text-on-surface-variant hover:border-primary/50 hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined w-4 h-4">add</span>
                      添加标注
                    </button>
                  )}
                {!hasAnnotations && stage.touchpoints.length === 0 && (
                  <p className="text-xs text-on-surface-variant/50 italic">暂无触点</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }
)

ExperienceMapGrid.displayName = 'ExperienceMapGrid'

export default ExperienceMapGrid
