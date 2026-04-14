import React, { memo } from 'react'
import Button from '@/components/ui/Button'
import EmptyState from '@/components/ui/EmptyState'
import Badge from '@/components/ui/Badge'
import type { ExperienceMap } from '@/types'

interface ExperienceMapListProps {
  maps: ExperienceMap[]
  onSelect: (id: string) => void
  onCreateClick: () => void
}

const ExperienceMapList: React.FC<ExperienceMapListProps> = memo(({ maps, onSelect, onCreateClick }) => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline text-on-surface tracking-tight">
            体验地图
          </h1>
          <p className="text-on-surface-variant mt-1">管理和查看客户体验旅程地图</p>
        </div>
        <Button onClick={onCreateClick}>
          <span className="material-symbols-outlined mr-2">add</span>
          新建地图
        </Button>
      </div>

      {maps.length === 0 ? (
        <EmptyState
          icon={<span className="material-symbols-outlined text-2xl">map</span>}
          title="暂无体验地图"
          description="创建您的第一份客户体验地图，开始梳理用户旅程"
          action={{
            label: '新建地图',
            onClick: onCreateClick,
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {maps.map((map) => (
            <div
              key={map.id}
              onClick={() => onSelect(map.id)}
              className="p-6 bg-surface-container-lowest rounded-xl border border-outline-variant/15 hover:border-primary/30 hover:shadow-card-hover transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-on-surface">{map.name}</h3>
                <Badge
                  variant={
                    map.status === 'published'
                      ? 'success'
                      : map.status === 'draft'
                        ? 'warning'
                        : 'default'
                  }
                >
                  {map.status === 'published'
                    ? '已发布'
                    : map.status === 'draft'
                      ? '草稿'
                      : '已归档'}
                </Badge>
              </div>
              <p className="text-sm text-on-surface-variant line-clamp-2 mb-4">
                {map.description}
              </p>
              <div className="flex items-center justify-between text-xs text-on-surface-variant">
                <span>{map.stages.length} 个阶段</span>
                <span>{new Date(map.updatedAt).toLocaleDateString('zh-CN')}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
})

ExperienceMapList.displayName = 'ExperienceMapList'

export default ExperienceMapList
