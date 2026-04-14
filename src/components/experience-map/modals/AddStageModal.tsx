import React, { useState, useEffect, memo } from 'react'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const STAGE_COLORS = [
  '#6366F1',
  '#8B5CF6',
  '#EC4899',
  '#F59E0B',
  '#10B981',
  '#3B82F6',
  '#EF4444',
  '#14B8A6',
  '#F97316',
  '#8B5CF6',
]

interface AddStageModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAdd: (name: string, color: string) => Promise<void>
}

const AddStageModal: React.FC<AddStageModalProps> = memo(({ open, onOpenChange, onAdd }) => {
  const [name, setName] = useState('')
  const [color, setColor] = useState(STAGE_COLORS[0])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (open) {
      setName('')
      setColor(STAGE_COLORS[Math.floor(Math.random() * STAGE_COLORS.length)])
    }
  }, [open])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setIsLoading(true)
    try {
      await onAdd(name.trim(), color)
      onOpenChange(false)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="添加阶段"
      description="在旅程中添加一个新的阶段"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="阶段名称"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="例如：认知、考虑、购买"
          maxLength={20}
          required
        />
        <div>
          <label className="block text-sm font-medium text-on-surface-variant mb-2">阶段颜色</label>
          <div className="flex gap-2 flex-wrap">
            {STAGE_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={cn(
                  'w-8 h-8 rounded-full transition-all',
                  color === c ? 'ring-2 ring-offset-2 ring-primary scale-110' : 'hover:scale-105'
                )}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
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

AddStageModal.displayName = 'AddStageModal'

export default AddStageModal
