import React, { useState, memo } from 'react'
import Drawer from '@/components/ui/Drawer'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

interface VersionDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  versions: {
    id: string
    version: string
    status: string
    publishedAt?: string
    publishedBy?: string
    comment?: string
  }[]
  currentVersionId: string
  onPreview: (versionId: string) => void
  onCompare: (v1: string, v2: string) => void
  onRestore: (versionId: string) => void
}

const VersionDrawer: React.FC<VersionDrawerProps> = memo(({
  open,
  onOpenChange,
  versions,
  currentVersionId,
  onPreview,
  onCompare,
  onRestore,
}) => {
  const [compareMode, setCompareMode] = useState(false)
  const [selectedVersions, setSelectedVersions] = useState<string[]>([])

  const handleVersionClick = (versionId: string) => {
    if (!compareMode) {
      onPreview(versionId)
      return
    }
    if (selectedVersions.includes(versionId)) {
      setSelectedVersions(selectedVersions.filter((v) => v !== versionId))
    } else if (selectedVersions.length < 2) {
      const newSelected = [...selectedVersions, versionId]
      setSelectedVersions(newSelected)
      if (newSelected.length === 2) {
        onCompare(newSelected[0], newSelected[1])
        setCompareMode(false)
        setSelectedVersions([])
      }
    }
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange} title="版本历史" className="!max-w-md">
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-on-surface-variant">共 {versions.length} 个版本</p>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setCompareMode(!compareMode)
              setSelectedVersions([])
            }}
          >
            {compareMode ? '取消对比' : '版本对比'}
          </Button>
        </div>

        {compareMode && (
          <div className="p-3 bg-primary-container/10 rounded-lg text-sm text-primary mb-4">
            选择两个版本进行对比
          </div>
        )}

        <div className="space-y-2">
          {versions.map((version) => {
            const isCurrent = version.id === currentVersionId
            const isPublished = version.status === 'published'
            return (
              <div
                key={version.id}
                onClick={() => handleVersionClick(version.id)}
                className={cn(
                  'p-4 rounded-lg border transition-all cursor-pointer',
                  selectedVersions.includes(version.id)
                    ? 'border-primary bg-primary-container/10'
                    : isCurrent
                      ? 'border-primary/50 bg-primary-container/5'
                      : 'border-outline-variant/15 hover:bg-surface-container-low'
                )}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        'w-3 h-3 rounded-full',
                        isPublished ? 'bg-primary' : 'border-2 border-dashed border-outline'
                      )}
                    />
                    <span className="font-bold text-on-surface">{version.version}</span>
                    {isCurrent && <Badge variant="success">当前版本</Badge>}
                  </div>
                  {!isCurrent && !compareMode && (
                    <div className="flex gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onPreview(version.id)
                        }}
                        className="p-1.5 hover:bg-surface-container rounded transition-colors"
                        title="预览"
                      >
                        <span className="material-symbols-outlined w-4 h-4 text-on-surface-variant">
                          visibility
                        </span>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onRestore(version.id)
                        }}
                        className="p-1.5 hover:bg-surface-container rounded transition-colors"
                        title="恢复此版本"
                      >
                        <span className="material-symbols-outlined w-4 h-4 text-on-surface-variant">
                          restore
                        </span>
                      </button>
                    </div>
                  )}
                </div>
                {isPublished && (
                  <p className="text-xs text-on-surface-variant mt-2">
                    {version.publishedAt && new Date(version.publishedAt).toLocaleString('zh-CN')}
                    {version.publishedBy && ` · ${version.publishedBy}`}
                  </p>
                )}
                {version.comment && (
                  <p className="text-xs text-on-surface-variant mt-1">{version.comment}</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </Drawer>
  )
})

VersionDrawer.displayName = 'VersionDrawer'

export default VersionDrawer
