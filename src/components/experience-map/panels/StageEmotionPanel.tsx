import React, { useState, useEffect, useMemo, memo } from 'react'
import Slider from '@/components/ui/Slider'
import Button from '@/components/ui/Button'
import { useExperienceMapStore } from '@/stores/experienceMapStore'
import toast from 'react-hot-toast'
import { cn } from '@/lib/utils'

interface StageEmotionPanelProps {
  stageId: string | null
  mapId: string
  onClose: () => void
  onSave: (mapId: string, stageId: string, emotionScore: number) => Promise<void>
}

const StageEmotionPanel: React.FC<StageEmotionPanelProps> = memo(({
  stageId,
  mapId,
  onClose,
  onSave,
}) => {
  const { currentMap } = useExperienceMapStore()
  const [emotionScore, setEmotionScore] = useState(3)
  const [isLoading, setIsLoading] = useState(false)

  const stage = useMemo(() => {
    if (!currentMap || !stageId) return null
    return currentMap.stages.find((s) => s.id === stageId) || null
  }, [currentMap, stageId])

  useEffect(() => {
    if (stage) {
      setEmotionScore(stage.emotionScore ?? 3)
    }
  }, [stage])

  if (!stageId || !stage) return null

  const getEmotionIcon = (score: number) => {
    if (score >= 5)
      return { icon: 'sentiment_very_satisfied', color: 'text-green-500', label: '非常满意' }
    if (score >= 4) return { icon: 'sentiment_satisfied', color: 'text-lime-500', label: '满意' }
    if (score >= 3)
      return { icon: 'sentiment_neutral', color: 'text-on-surface-variant', label: '一般' }
    if (score >= 2)
      return { icon: 'sentiment_dissatisfied', color: 'text-amber-500', label: '不满意' }
    return { icon: 'sentiment_very_dissatisfied', color: 'text-error', label: '非常不满意' }
  }

  const handleSave = async () => {
    setIsLoading(true)
    try {
      await onSave(mapId, stageId, emotionScore)
      toast.success('情绪评分已保存')
    } catch {
      toast.error('保存失败')
    } finally {
      setIsLoading(false)
    }
  }

  const currentEmotion = getEmotionIcon(emotionScore)

  return (
    <aside className="fixed right-0 top-16 h-[calc(100vh-104px)] w-80 bg-surface flex flex-col p-4 border-l border-outline-variant/15 shadow-[-20px_0px_40px_rgba(13,28,45,0.04)] z-40">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-3">
            <div className="w-2 h-6 bg-primary rounded-full"></div>
            <h2 className="text-lg font-bold text-on-surface font-headline">情绪波动</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-surface-container rounded transition-colors"
          >
            <span className="material-symbols-outlined w-5 h-5 text-on-surface-variant">close</span>
          </button>
        </div>
        <p className="text-xs text-on-surface-variant font-medium ml-5">{stage.name}</p>
      </div>

      <div className="flex flex-col gap-6 flex-grow">
        <div className="flex flex-col items-center py-6 bg-surface-container-low rounded-xl">
          <span
            className={cn('material-symbols-outlined w-20 h-20 mb-3', currentEmotion.color)}
            style={{ fontSize: '72px', fontVariationSettings: 'FILL 1' }}
          >
            {currentEmotion.icon}
          </span>
          <p className="text-lg font-bold text-on-surface">{currentEmotion.label}</p>
          <p className="text-sm text-on-surface-variant">情绪指数：{emotionScore}/5</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-2">
            情绪评分：{emotionScore}
          </label>
          <Slider
            value={emotionScore}
            onValueChange={(v) => setEmotionScore(v)}
            min={1}
            max={5}
            step={1}
          />
          <div className="flex justify-between text-xs text-on-surface-variant mt-1">
            <span>非常不满意</span>
            <span>非常满意</span>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((score) => {
            const emotion = getEmotionIcon(score)
            return (
              <button
                key={score}
                onClick={() => setEmotionScore(score)}
                className={cn(
                  'flex flex-col items-center p-2 rounded-lg border transition-all',
                  emotionScore === score
                    ? 'border-primary bg-primary-container/10'
                    : 'border-outline-variant/15 hover:bg-surface-container-low'
                )}
              >
                <span className={cn('material-symbols-outlined w-6 h-6', emotion.color)}>
                  {emotion.icon}
                </span>
                <span className="text-[10px] text-on-surface-variant mt-1">{score}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-outline-variant/10">
        <Button onClick={handleSave} isLoading={isLoading} className="w-full">
          保存
        </Button>
      </div>
    </aside>
  )
})

StageEmotionPanel.displayName = 'StageEmotionPanel'

export default StageEmotionPanel
