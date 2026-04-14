import React, { useState, useEffect, memo } from 'react'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import type { Touchpoint } from '@/types'

const TOUCHPOINT_TYPE_LABELS: Record<string, string> = {
  online: '线上',
  offline: '线下',
  phone: '电话',
  app: 'APP',
  other: '其他',
}

interface AddTouchpointModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  stageId: string
  onAdd: (
    stageId: string,
    name: string,
    type: Touchpoint['type'],
    description?: string
  ) => Promise<void>
}

const AddTouchpointModal: React.FC<AddTouchpointModalProps> = memo(({
  open,
  onOpenChange,
  stageId,
  onAdd,
}) => {
  const [name, setName] = useState('')
  const [type, setType] = useState<Touchpoint['type']>('online')
  const [description, setDescription] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (open) {
      setName('')
      setType('online')
      setDescription('')
    }
  }, [open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setIsLoading(true)
    try {
      await onAdd(stageId, name.trim(), type, description.trim() || undefined)
      onOpenChange(false)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="添加触点"
      description="在此阶段添加一个新的触点"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="触点名称"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="例如：社交媒体广告、产品详情页"
          maxLength={50}
          required
        />
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-2">触点类型</label>
          <div className="grid grid-cols-5 gap-2">
            {(['online', 'offline', 'phone', 'app', 'other'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={cn(
                  'py-2 px-3 rounded-lg border text-sm font-medium transition-all',
                  type === t
                    ? 'border-primary bg-primary-container/20 text-primary'
                    : 'border-outline-variant/30 hover:border-primary/50'
                )}
              >
                {TOUCHPOINT_TYPE_LABELS[t]}
              </button>
            ))}
          </div>
        </div>
        <Textarea
          label="描述（选填）"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="描述用户在此触点的典型行为..."
          maxLength={200}
          rows={2}
        />
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button type="submit" isLoading={isLoading} disabled={!name.trim()}>
            添加
          </Button>
        </div>
      </form>
    </Modal>
  )
})

AddTouchpointModal.displayName = 'AddTouchpointModal'

export default AddTouchpointModal
