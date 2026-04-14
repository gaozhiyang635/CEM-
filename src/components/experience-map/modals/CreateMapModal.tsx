import React, { useState, memo } from 'react'
import Modal from '@/components/ui/Modal'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'

interface CreateMapModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreate: (name: string, description: string) => Promise<void>
}

const CreateMapModal: React.FC<CreateMapModalProps> = memo(({ open, onOpenChange, onCreate }) => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    setIsLoading(true)
    try {
      await onCreate(name.trim(), description.trim())
      setName('')
      setDescription('')
      onOpenChange(false)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="新建体验地图"
      description="创建一个新的客户体验旅程地图"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="地图名称"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="例如：电商平台用户旅程"
          maxLength={50}
          required
        />
        <Textarea
          label="描述"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="描述此地图的用途和范围..."
          maxLength={200}
          rows={3}
        />
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button type="submit" isLoading={isLoading} disabled={!name.trim()}>
            创建
          </Button>
        </div>
      </form>
    </Modal>
  )
})

CreateMapModal.displayName = 'CreateMapModal'

export default CreateMapModal
