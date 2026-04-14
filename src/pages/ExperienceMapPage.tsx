import React, { useState, useEffect, useMemo, Suspense, lazy } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useExperienceMapStore } from '@/stores/experienceMapStore'
import Button from '@/components/ui/Button'
import LoadingSkeleton from '@/components/ui/LoadingSkeleton'
import toast from 'react-hot-toast'
import { cn } from '@/lib/utils'
import type { Touchpoint } from '@/types'

// Dynamic imports for best practices
const CreateMapModal = lazy(() => import('@/components/experience-map/modals/CreateMapModal'))
const AddStageModal = lazy(() => import('@/components/experience-map/modals/AddStageModal'))
const AddTouchpointModal = lazy(
  () => import('@/components/experience-map/modals/AddTouchpointModal')
)
const TouchpointEditPanel = lazy(
  () => import('@/components/experience-map/panels/TouchpointEditPanel')
)
const StageEmotionPanel = lazy(() => import('@/components/experience-map/panels/StageEmotionPanel'))
const VersionDrawer = lazy(() => import('@/components/experience-map/VersionDrawer'))
const InsightPickerModal = lazy(() => import('@/components/experience-map/InsightPickerModal'))
const ExperienceMapList = lazy(() => import('@/components/experience-map/ExperienceMapList'))
const ExperienceMapGrid = lazy(() => import('@/components/experience-map/ExperienceMapGrid'))
const AnnotationPanel = lazy(() => import('@/components/experience-map/panels/AnnotationPanel'))

const ExperienceMapPage: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const {
    maps,
    currentMap,
    isLoading,
    error,
    insightProjects,
    fetchMaps,
    fetchMap,
    createMap,
    addStage,
    updateStage,
    deleteStage,
    addTouchpoint,
    updateTouchpoint,
    bindTouchpoint,
    publishMap,
    restoreVersion,
    selectTouchpoint,
    selectedTouchpointId,
    selectedAnnotationId,
    selectAnnotation,
    updateAnnotation,
    removeAnnotation,
    fetchInsightProjects,
  } = useExperienceMapStore()

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showAddStageModal, setShowAddStageModal] = useState(false)
  const [addTouchpointStageId, setAddTouchpointStageId] = useState<string | null>(null)
  const [showVersionDrawer, setShowVersionDrawer] = useState(false)
  const [showInsightPicker, setShowInsightPicker] = useState(false)
  const [bindTouchpointId, setBindTouchpointId] = useState<string | null>(null)
  const [editingCell, setEditingCell] = useState<{ stageId: string; field: string } | null>(null)
  const [editingValue, setEditingValue] = useState('')
  const [selectedEmotionStageId, setSelectedEmotionStageId] = useState<string | null>(null)

  useEffect(() => {
    fetchMaps()
    fetchInsightProjects()
  }, [])

  useEffect(() => {
    if (id) {
      fetchMap(id)
    }
  }, [id])

  const selectedTouchpoint = useMemo(() => {
    if (!currentMap || !selectedTouchpointId) return null
    for (const stage of currentMap.stages) {
      const tp = stage.touchpoints.find((t) => t.id === selectedTouchpointId)
      if (tp) return tp
    }
    return null
  }, [currentMap, selectedTouchpointId])

  const selectedAnnotation = useMemo(() => {
    if (!currentMap || !selectedAnnotationId || !selectedTouchpointId) return null
    for (const stage of currentMap.stages) {
      const tp = stage.touchpoints.find((t) => t.id === selectedTouchpointId)
      if (tp) {
        return tp.annotations.find((a) => a.id === selectedAnnotationId) || null
      }
    }
    return null
  }, [currentMap, selectedAnnotationId, selectedTouchpointId])

  const handleCreateMap = async (name: string, description: string) => {
    const map = await createMap({ name, description })
    toast.success('地图创建成功')
    navigate(`/experience-map/${map.id}`)
  }

  const handlePublish = async () => {
    if (!currentMap) return
    try {
      await publishMap(currentMap.id, { comment: '发布版本' })
      toast.success('地图发布成功')
    } catch {
      toast.error('发布失败')
    }
  }

  const handleAddStage = async (name: string, color: string) => {
    if (!currentMap) return
    if (currentMap.stages.length >= 15) {
      toast.error('阶段数量已达上限（15个）')
      return
    }
    if (currentMap.stages.some((s) => s.name === name)) {
      toast.error('该阶段名称已存在')
      return
    }
    try {
      await addStage(currentMap.id, { name, color })
      toast.success('阶段添加成功')
    } catch {
      toast.error('添加失败')
    }
  }

  const handleDeleteStage = async (stageId: string) => {
    if (!currentMap) return
    if (!confirm('确定要删除此阶段吗？')) return
    try {
      await deleteStage(currentMap.id, stageId)
      toast.success('阶段已删除')
    } catch {
      toast.error('删除失败')
    }
  }

  const startEditing = (stageId: string, field: string, currentValue: string) => {
    if (currentMap?.status !== 'draft') return
    setEditingCell({ stageId, field })
    setEditingValue(currentValue)
  }

  const saveEdit = async () => {
    if (!currentMap || !editingCell) return
    const { stageId, field } = editingCell
    try {
      if (field === 'goal') {
        await updateStage(currentMap.id, stageId, { goal: editingValue })
      } else if (field === 'innerThought') {
        await updateStage(currentMap.id, stageId, { innerThought: editingValue })
      } else if (field === 'behaviors') {
        const behaviors = editingValue.split('\n').filter((b) => b.trim())
        await updateStage(currentMap.id, stageId, { behaviors })
      }
      toast.success('保存成功')
    } catch {
      toast.error('保存失败')
    } finally {
      setEditingCell(null)
      setEditingValue('')
    }
  }

  const handleAddTouchpoint = async (
    stageId: string,
    name: string,
    type: Touchpoint['type'],
    description?: string
  ) => {
    if (!currentMap) return
    try {
      await addTouchpoint(currentMap.id, { stageId, name, type, description })
      toast.success('触点添加成功')
    } catch {
      toast.error('添加失败')
    }
  }

  const handleUpdateTouchpoint = async (
    mapId: string,
    touchpointId: string,
    input: Partial<{ name: string; type: Touchpoint['type']; description: string }>
  ) => {
    await updateTouchpoint(mapId, touchpointId, input)
  }

  const handleSaveEmotion = async (mapId: string, stageId: string, emotionScore: number) => {
    await updateStage(mapId, stageId, { emotionScore })
  }

  const handleBindInsight = (_mapId: string, touchpointId: string) => {
    setBindTouchpointId(touchpointId)
    setShowInsightPicker(true)
  }

  const handleSelectInsight = async (projectId: string) => {
    if (!currentMap || !bindTouchpointId) return
    try {
      await bindTouchpoint(currentMap.id, bindTouchpointId, { projectId, insightIds: [] })
      toast.success('绑定成功')
    } catch {
      toast.error('绑定失败')
    }
  }

  const handleRestoreVersion = async (versionId: string) => {
    if (!currentMap) return
    if (!confirm('确定要恢复此版本吗？将创建新的草稿版本。')) return
    try {
      await restoreVersion(currentMap.id, versionId)
      toast.success('版本已恢复')
      setShowVersionDrawer(false)
    } catch {
      toast.error('恢复失败')
    }
  }

  if (isLoading && !currentMap) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSkeleton className="w-64 h-8" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-error mb-4">{error}</p>
        <Button onClick={() => fetchMaps()}>重试</Button>
      </div>
    )
  }

  if (!id || !currentMap) {
    return (
      <Suspense fallback={<LoadingSkeleton className="w-full h-64" />}>
        <ExperienceMapList
          maps={maps}
          onSelect={(id) => navigate(`/experience-map/${id}`)}
          onCreateClick={() => setShowCreateModal(true)}
        />
        {showCreateModal && (
          <CreateMapModal
            open={showCreateModal}
            onOpenChange={setShowCreateModal}
            onCreate={handleCreateMap}
          />
        )}
      </Suspense>
    )
  }

  return (
    <div className="min-h-screen">
      <Suspense fallback={<LoadingSkeleton className="w-full h-full" />}>
        <main
          className={cn(
            selectedTouchpoint || selectedEmotionStageId || selectedAnnotationId ? 'mr-80' : '',
            'min-h-screen p-8 bg-surface overflow-x-auto pb-20'
          )}
        >
          <header className="mb-10 flex justify-between items-end">
            <div>
              <nav className="flex items-center gap-2 text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-2">
                <span>体验地图</span>
                <span className="material-symbols-outlined text-xs">chevron_right</span>
                <span className="text-primary">{currentMap.name}</span>
              </nav>
              <h1 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight leading-tight">
                {currentMap.name}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              {currentMap.status === 'draft' && (
                <Button variant="secondary" onClick={() => setShowAddStageModal(true)}>
                  <span className="material-symbols-outlined mr-2">add</span>
                  添加阶段
                </Button>
              )}
              {currentMap.status === 'draft' && (
                <Button onClick={handlePublish}>
                  <span className="material-symbols-outlined mr-2">ios_share</span>
                  发布
                </Button>
              )}
            </div>
          </header>

          <ExperienceMapGrid
            currentMap={currentMap}
            editingCell={editingCell}
            editingValue={editingValue}
            setEditingValue={setEditingValue}
            startEditing={startEditing}
            saveEdit={saveEdit}
            handleDeleteStage={handleDeleteStage}
            handleDeleteBehaviors={async (_stageId, val) => {
              setEditingValue(val)
            }}
            setAddTouchpointStageId={setAddTouchpointStageId}
            selectTouchpoint={selectTouchpoint}
            selectedTouchpointId={selectedTouchpointId}
            setSelectedEmotionStageId={setSelectedEmotionStageId}
            selectedAnnotationId={selectedAnnotationId}
            selectAnnotation={selectAnnotation}
          />
        </main>

        {selectedTouchpoint && !selectedAnnotationId && (
          <TouchpointEditPanel
            touchpoint={selectedTouchpoint}
            mapId={currentMap.id}
            onClose={() => {
              selectTouchpoint(null)
            }}
            onSave={handleUpdateTouchpoint}
            onBindInsight={handleBindInsight}
          />
        )}

        {selectedEmotionStageId && (
          <StageEmotionPanel
            stageId={selectedEmotionStageId}
            mapId={currentMap.id}
            onClose={() => setSelectedEmotionStageId(null)}
            onSave={handleSaveEmotion}
          />
        )}

        {selectedAnnotationId && selectedTouchpointId && (
          <AnnotationPanel
            annotation={selectedAnnotationId === 'new' ? null : selectedAnnotation}
            mapId={currentMap.id}
            touchpointId={selectedTouchpointId}
            onClose={() => selectAnnotation(null)}
            onSave={updateAnnotation}
            onRemove={removeAnnotation}
          />
        )}

        {/* Footer */}
        <footer
          className={cn(
            'fixed bottom-0 left-64 flex justify-start items-center px-4 overflow-x-auto bg-white/90 backdrop-blur-md h-10 z-50 border-t border-outline-variant/10 shadow-[0px_-4px_12px_rgba(0,0,0,0.03)]',
            selectedTouchpoint || selectedEmotionStageId || selectedAnnotationId
              ? 'right-80'
              : 'right-0'
          )}
        >
          <div className="flex items-center h-full">
            <button
              onClick={() => setShowVersionDrawer(true)}
              className="flex items-center gap-2 text-on-surface-variant px-4 h-full hover:bg-surface transition-colors group"
            >
              <span className="material-symbols-outlined w-[18px] h-[18px]">edit_note</span>
              <span className="font-body text-[11px] uppercase tracking-wider font-bold">
                当前草稿
              </span>
            </button>
            {currentMap.versions
              .filter((v) => v.status === 'published')
              .map((version) => (
                <button
                  key={version.id}
                  onClick={() => setShowVersionDrawer(true)}
                  className="flex items-center gap-2 text-primary bg-primary-container/10 px-4 h-full cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined w-[18px] h-[18px]"
                    style={{ fontVariationSettings: 'FILL 1' }}
                  >
                    verified
                  </span>
                  <span className="font-body text-[11px] uppercase tracking-wider font-bold">
                    {version.version} - 已发布
                  </span>
                </button>
              ))}
          </div>
          <div className="ml-auto flex items-center gap-4 px-6">
            <span className="text-[10px] text-on-surface-variant/50 font-bold tracking-tighter">
              最后同步: 刚刚
            </span>
            <button className="hover:text-primary transition-colors">
              <span className="material-symbols-outlined w-4 h-4">keyboard_arrow_up</span>
            </button>
          </div>
        </footer>

        {/* Modals & Drawers */}
        {showAddStageModal && (
          <AddStageModal
            open={showAddStageModal}
            onOpenChange={setShowAddStageModal}
            onAdd={handleAddStage}
          />
        )}

        {addTouchpointStageId && (
          <AddTouchpointModal
            open={!!addTouchpointStageId}
            onOpenChange={(open) => !open && setAddTouchpointStageId(null)}
            stageId={addTouchpointStageId || ''}
            onAdd={handleAddTouchpoint}
          />
        )}

        {showVersionDrawer && (
          <VersionDrawer
            open={showVersionDrawer}
            onOpenChange={setShowVersionDrawer}
            versions={currentMap.versions}
            currentVersionId={currentMap.currentVersionId}
            onPreview={(v) => toast.success(`预览版本: ${v}`)}
            onCompare={(v1, v2) => toast.success(`对比版本: ${v1} vs ${v2}`)}
            onRestore={handleRestoreVersion}
          />
        )}

        {showInsightPicker && (
          <InsightPickerModal
            open={showInsightPicker}
            onOpenChange={setShowInsightPicker}
            insightProjects={insightProjects}
            onSelect={handleSelectInsight}
          />
        )}
      </Suspense>
    </div>
  )
}

export default ExperienceMapPage
