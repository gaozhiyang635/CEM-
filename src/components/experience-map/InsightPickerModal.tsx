import React, { memo } from 'react'
import Modal from '@/components/ui/Modal'
import type { InsightProject } from '@/types'

interface InsightPickerModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  insightProjects: InsightProject[]
  onSelect: (projectId: string) => void
}

const InsightPickerModal: React.FC<InsightPickerModalProps> = memo(({
  open,
  onOpenChange,
  insightProjects,
  onSelect,
}) => {
  const publishedProjects = insightProjects.filter((p) => p.status === 'in_progress')

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="选择洞察项目"
      description="选择一个洞察项目进行绑定"
    >
      <div className="space-y-2 max-h-80 overflow-y-auto">
        {publishedProjects.length === 0 ? (
          <p className="text-sm text-on-surface-variant py-8 text-center">暂无可绑定的洞察项目</p>
        ) : (
          publishedProjects.map((project) => (
            <button
              key={project.id}
              onClick={() => {
                onSelect(project.id)
                onOpenChange(false)
              }}
              className="w-full p-4 text-left rounded-lg border border-outline-variant/15 hover:bg-surface-container-low transition-colors"
            >
              <p className="font-medium text-on-surface">{project.name}</p>
              <p className="text-xs text-on-surface-variant mt-1">{project.description}</p>
            </button>
          ))
        )}
      </div>
    </Modal>
  )
})

InsightPickerModal.displayName = 'InsightPickerModal'

export default InsightPickerModal
