import React, { useState, useEffect, memo } from 'react'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'
import { cn } from '@/lib/utils'
import type { Touchpoint, TouchpointType } from '@/types'

interface TouchpointEditPanelProps {
  touchpoint: Touchpoint | null
  mapId: string
  onClose: () => void
  onSave: (
    mapId: string,
    touchpointId: string,
    input: Partial<Pick<Touchpoint, 'name' | 'type' | 'description'>>
  ) => Promise<void>
  onBindInsight: (mapId: string, touchpointId: string) => void
}

const TOUCHPOINT_TYPES: { value: TouchpointType; label: string; icon: string }[] = [
  { value: 'online', label: '线上', icon: 'language' },
  { value: 'offline', label: '线下', icon: 'store' },
  { value: 'phone', label: '电话', icon: 'phone' },
  { value: 'app', label: 'APP', icon: 'smartphone' },
  { value: 'other', label: '其他', icon: 'more_horiz' },
]

const TouchpointEditPanel: React.FC<TouchpointEditPanelProps> = memo(
  ({ touchpoint, mapId, onClose, onSave, onBindInsight }) => {
    const [name, setName] = useState('')
    const [type, setType] = useState<TouchpointType>('online')
    const [description, setDescription] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
      if (touchpoint) {
        setName(touchpoint.name)
        setType(touchpoint.type)
        setDescription(touchpoint.description || '')
      }
    }, [touchpoint])

    if (!touchpoint) return null

    const handleSave = async () => {
      if (!name.trim()) {
        toast.error('请输入触点名称')
        return
      }
      setIsLoading(true)
      try {
        await onSave(mapId, touchpoint.id, {
          name: name.trim(),
          type,
          description: description.trim() || undefined,
        })
        toast.success('触点已保存')
      } catch {
        toast.error('保存失败')
      } finally {
        setIsLoading(false)
      }
    }

    const isValid = name.trim().length > 0

    return (
      <aside className="fixed right-0 top-16 h-[calc(100vh-104px)] w-80 bg-surface flex flex-col p-4 border-l border-outline-variant/15 shadow-[-20px_0px_40px_rgba(13,28,45,0.04)] z-40">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-3">
              <div className="w-2 h-6 bg-primary rounded-full"></div>
              <h2 className="text-lg font-bold text-on-surface font-headline">编辑触点</h2>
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
          <p className="text-xs text-on-surface-variant font-medium ml-5">修改触点信息</p>
        </div>

        <div className="flex flex-col gap-4 flex-grow overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-on-surface-variant mb-2">
              触点名称
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="请输入触点名称"
              className={cn(
                'w-full px-3 py-2 rounded-lg border text-sm bg-surface-container-lowest',
                'border-outline-variant/15 focus:border-primary focus:ring-1 focus:ring-primary',
                'outline-none transition-colors'
              )}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-on-surface-variant mb-2">
              触点类型
            </label>
            <div className="grid grid-cols-5 gap-2">
              {TOUCHPOINT_TYPES.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setType(t.value)}
                  className={cn(
                    'flex flex-col items-center gap-1 p-2 rounded-lg border transition-all',
                    type === t.value
                      ? 'bg-primary-container/20 border-primary/20'
                      : 'border-outline-variant/15 hover:bg-surface-container-low'
                  )}
                >
                  <span className="material-symbols-outlined w-5 h-5 text-on-surface">
                    {t.icon}
                  </span>
                  <span className="text-[10px] font-medium text-on-surface">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <Textarea
            label="描述"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="描述此触点的详细情况..."
            rows={4}
          />

          <div className="pt-4 border-t border-outline-variant/10">
            <button
              onClick={() => onBindInsight(mapId, touchpoint.id)}
              className="w-full py-2.5 mb-3 bg-surface-container-high text-primary font-bold rounded-lg hover:bg-surface-container transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined w-4 h-4">link</span>
              关联洞察项目
            </button>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-outline-variant/10">
          <Button onClick={handleSave} isLoading={isLoading} disabled={!isValid} className="w-full">
            保存修改
          </Button>
        </div>
      </aside>
    )
  }
)

TouchpointEditPanel.displayName = 'TouchpointEditPanel'

export default TouchpointEditPanel
