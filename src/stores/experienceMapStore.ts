import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid'
import type {
  ExperienceMap,
  Stage,
  Touchpoint,
  Annotation,
  InsightProject,
  CreateExperienceMapInput,
  CreateStageInput,
  CreateTouchpointInput,
  UpdateAnnotationInput,
  BindTouchpointInput,
  PublishMapInput,
  MapVersion,
} from '@/types'
import { mockApi } from '@/lib/mockApi'

interface ExperienceMapState {
  maps: ExperienceMap[]
  currentMap: ExperienceMap | null
  currentVersion: MapVersion | null
  selectedStageId: string | null
  selectedTouchpointId: string | null
  selectedAnnotationId: string | null
  isLoading: boolean
  error: string | null
  insightProjects: InsightProject[]
  fetchMaps: () => Promise<void>
  fetchMap: (id: string) => Promise<void>
  createMap: (input: CreateExperienceMapInput) => Promise<ExperienceMap>
  updateMap: (id: string, input: Partial<ExperienceMap>) => Promise<void>
  deleteMap: (id: string) => Promise<void>
  cloneMap: (id: string) => Promise<ExperienceMap>
  addStage: (mapId: string, input: CreateStageInput) => Promise<Stage>
  updateStage: (mapId: string, stageId: string, input: Partial<Stage>) => Promise<void>
  deleteStage: (mapId: string, stageId: string) => Promise<void>
  reorderStages: (mapId: string, stageIds: string[]) => Promise<void>
  addTouchpoint: (mapId: string, input: CreateTouchpointInput) => Promise<Touchpoint>
  updateTouchpoint: (
    mapId: string,
    touchpointId: string,
    input: Partial<Touchpoint>
  ) => Promise<void>
  deleteTouchpoint: (mapId: string, touchpointId: string) => Promise<void>
  updateAnnotation: (
    mapId: string,
    touchpointId: string,
    input: UpdateAnnotationInput
  ) => Promise<void>
  removeAnnotation: (mapId: string, touchpointId: string, annotationId: string) => Promise<void>
  bindTouchpoint: (mapId: string, touchpointId: string, input: BindTouchpointInput) => Promise<void>
  unbindTouchpoint: (mapId: string, touchpointId: string) => Promise<void>
  publishMap: (mapId: string, input: PublishMapInput) => Promise<void>
  restoreVersion: (mapId: string, versionId: string) => Promise<void>
  selectStage: (stageId: string | null) => void
  selectTouchpoint: (touchpointId: string | null) => void
  selectAnnotation: (annotationId: string | null) => void
  fetchInsightProjects: () => Promise<void>
  setCurrentVersion: (version: MapVersion | null) => void
  clearError: () => void
}

export const useExperienceMapStore = create<ExperienceMapState>((set, get) => ({
  maps: [],
  currentMap: null,
  currentVersion: null,
  selectedStageId: null,
  selectedTouchpointId: null,
  selectedAnnotationId: null,
  isLoading: false,
  error: null,
  insightProjects: [],

  fetchMaps: async () => {
    set({ isLoading: true, error: null })
    try {
      const maps = await mockApi.experienceMaps.list()
      set({ maps })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  fetchMap: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const map = await mockApi.experienceMaps.get(id)
      if (map) {
        set({
          currentMap: map,
          selectedStageId: null,
          selectedTouchpointId: null,
          selectedAnnotationId: null,
        })
      } else {
        set({ error: '地图不存在', currentMap: null })
      }
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  createMap: async (input) => {
    set({ isLoading: true, error: null })
    try {
      const map = await mockApi.experienceMaps.create(input)
      set((state) => ({
        maps: [map, ...state.maps],
        currentMap: map,
      }))
      return map
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  updateMap: async (id, input) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await mockApi.experienceMaps.update(id, input)
      set((state) => ({
        maps: state.maps.map((m) => (m.id === id ? updated : m)),
        currentMap: state.currentMap?.id === id ? updated : state.currentMap,
      }))
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  deleteMap: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.experienceMaps.delete(id)
      set((state) => ({
        maps: state.maps.filter((m) => m.id !== id),
        currentMap: state.currentMap?.id === id ? null : state.currentMap,
      }))
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  cloneMap: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const cloned = await mockApi.experienceMaps.clone(id)
      set((state) => ({ maps: [cloned, ...state.maps] }))
      return cloned
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  addStage: async (mapId, input) => {
    set({ isLoading: true, error: null })
    try {
      const stage = await mockApi.experienceMaps.addStage(mapId, input)
      const { currentMap } = get()
      if (currentMap && currentMap.id === mapId) {
        set({ currentMap: { ...currentMap } })
      }
      return stage
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  updateStage: async (mapId, stageId, input) => {
    set({ isLoading: true, error: null })
    try {
      const updated = await mockApi.experienceMaps.updateStage(mapId, stageId, input)
      const { currentMap } = get()
      if (currentMap && currentMap.id === mapId) {
        set({
          currentMap: {
            ...currentMap,
            stages: currentMap.stages.map((s) => (s.id === stageId ? updated : s)),
          },
        })
      }
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  deleteStage: async (mapId, stageId) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.experienceMaps.deleteStage(mapId, stageId)
      const { currentMap } = get()
      if (currentMap && currentMap.id === mapId) {
        set({
          currentMap,
          selectedStageId: get().selectedStageId === stageId ? null : get().selectedStageId,
        })
      }
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  reorderStages: async (mapId, stageIds) => {
    const { currentMap } = get()
    if (!currentMap || currentMap.id !== mapId) return

    const reorderedStages = stageIds
      .map((id) => currentMap.stages.find((s) => s.id === id))
      .filter((s): s is Stage => s !== undefined)
      .map((s, idx) => ({ ...s, order: idx }))

    set((state) => ({
      currentMap: state.currentMap ? { ...state.currentMap, stages: reorderedStages } : null,
    }))

    try {
      await mockApi.experienceMaps.reorderStages(mapId, stageIds)
    } catch (e) {
      set({ error: (e as Error).message })
      await get().fetchMap(mapId)
    }
  },

  addTouchpoint: async (mapId, input) => {
    set({ isLoading: true, error: null })
    try {
      const touchpoint = await mockApi.experienceMaps.addTouchpoint(mapId, input)
      const { currentMap } = get()
      if (currentMap && currentMap.id === mapId) {
        set({ currentMap: { ...currentMap } })
      }
      return touchpoint
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  updateTouchpoint: async (mapId, touchpointId, input) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.experienceMaps.updateTouchpoint(mapId, touchpointId, input)
      const { currentMap } = get()
      if (currentMap && currentMap.id === mapId) {
        set({ currentMap: { ...currentMap } })
      }
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  deleteTouchpoint: async (mapId, touchpointId) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.experienceMaps.deleteTouchpoint(mapId, touchpointId)
      const { currentMap } = get()
      if (currentMap && currentMap.id === mapId) {
        set({
          currentMap: { ...currentMap },
          selectedTouchpointId:
            get().selectedTouchpointId === touchpointId ? null : get().selectedTouchpointId,
        })
      }
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  updateAnnotation: async (mapId, touchpointId, input) => {
    set({ isLoading: true, error: null })
    try {
      const annotation: Annotation = {
        id: input.id || uuidv4(),
        type: input.type,
        description: input.description,
        severity: input.severity,
        impact: input.impact,
        relatedInsightId: input.relatedInsightId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: '1',
      }
      await mockApi.experienceMaps.updateAnnotation(mapId, touchpointId, annotation)
      const { currentMap } = get()
      if (currentMap && currentMap.id === mapId) {
        set({ currentMap: { ...currentMap } })
      }
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  removeAnnotation: async (mapId: string, touchpointId: string, annotationId: string) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.experienceMaps.removeAnnotation(mapId, touchpointId, annotationId)
      const { currentMap } = get()
      if (currentMap && currentMap.id === mapId) {
        set({ currentMap: { ...currentMap } })
      }
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  bindTouchpoint: async (mapId, touchpointId, input) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.experienceMaps.bindTouchpoint(mapId, touchpointId, input)
      const { currentMap } = get()
      if (currentMap && currentMap.id === mapId) {
        set({ currentMap: { ...currentMap } })
      }
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  unbindTouchpoint: async (mapId, touchpointId) => {
    set({ isLoading: true, error: null })
    try {
      await mockApi.experienceMaps.unbindTouchpoint(mapId, touchpointId)
      const { currentMap } = get()
      if (currentMap && currentMap.id === mapId) {
        set({ currentMap: { ...currentMap } })
      }
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  publishMap: async (mapId, input) => {
    set({ isLoading: true, error: null })
    try {
      const published = await mockApi.experienceMaps.publish(mapId, input)
      const { currentMap } = get()
      if (currentMap && currentMap.id === mapId) {
        set({
          currentMap: published,
        })
      }
      set((state) => ({
        maps: state.maps.map((m) => (m.id === mapId ? published : m)),
      }))
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  restoreVersion: async (mapId, versionId) => {
    set({ isLoading: true, error: null })
    try {
      const restored = await mockApi.experienceMaps.restoreVersion(mapId, versionId)
      const { currentMap } = get()
      if (currentMap && currentMap.id === mapId) {
        set({
          currentMap: restored,
        })
      }
      set((state) => ({
        maps: state.maps.map((m) => (m.id === mapId ? restored : m)),
      }))
    } catch (e) {
      set({ error: (e as Error).message })
      throw e
    } finally {
      set({ isLoading: false })
    }
  },

  selectStage: (stageId) => set({ selectedStageId: stageId }),

  selectTouchpoint: (touchpointId) =>
    set({ selectedTouchpointId: touchpointId, selectedAnnotationId: null }),

  selectAnnotation: (annotationId) => set({ selectedAnnotationId: annotationId }),

  fetchInsightProjects: async () => {
    set({ isLoading: true, error: null })
    try {
      const projects = await mockApi.insightProjects.list()
      set({ insightProjects: projects })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ isLoading: false })
    }
  },

  setCurrentVersion: (version) => set({ currentVersion: version }),

  clearError: () => set({ error: null }),
}))
