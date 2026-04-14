import type { ExperienceMapData, Stage } from '@/types'

export interface VersionDiff {
  added: string[]
  removed: string[]
  modified: string[]
}

function flattenStages(stages: Stage[]): string[] {
  const result: string[] = []
  const sortedStages = [...stages].sort((a, b) => a.order - b.order)

  for (const stage of sortedStages) {
    result.push(`阶段: ${stage.name}`)
    const sortedTouchpoints = [...stage.touchpoints].sort((a, b) => a.order - b.order)
    for (const tp of sortedTouchpoints) {
      result.push(`  触点: ${tp.name}`)
      for (const ann of tp.annotations) {
        result.push(`    标注: ${ann.type} - ${ann.description}`)
      }
    }
  }

  return result
}

export function computeVersionDiff(
  data1: ExperienceMapData,
  data2: ExperienceMapData
): VersionDiff {
  const flat1 = flattenStages(data1.stages)
  const flat2 = flattenStages(data2.stages)

  const set1 = new Set(flat1)
  const set2 = new Set(flat2)

  const added: string[] = []
  const removed: string[] = []
  const modified: string[] = []

  for (const item of flat2) {
    if (!set1.has(item)) {
      added.push(item)
    }
  }

  for (const item of flat1) {
    if (!set2.has(item)) {
      removed.push(item)
    }
  }

  const addedSet = new Set(added)
  const removedSet = new Set(removed)

  const potentialModified = flat1.filter((item) => !addedSet.has(item) && !removedSet.has(item))
  for (const item of potentialModified) {
    if (!set2.has(item)) {
      modified.push(item)
    }
  }

  return { added, removed, modified }
}
