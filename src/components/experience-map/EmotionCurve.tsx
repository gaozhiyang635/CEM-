import React, { memo } from 'react'
import type { Stage } from '@/types'

interface EmotionCurveProps {
  stages: Stage[]
}

const EmotionCurve: React.FC<EmotionCurveProps> = memo(({ stages }) => {
  if (stages.length <= 1) return null

  const points = stages.map((stage, i) => {
    const score = stage.emotionScore ?? 3
    const x = i * 100 + 50
    const y = 120 - (score / 5) * 80 - 20
    return { x, y, score }
  })

  const pathD = points.reduce((acc, point, i) => {
    if (i === 0) return `M ${point.x} ${point.y}`
    const prev = points[i - 1]
    const cpX1 = prev.x + (point.x - prev.x) / 2
    const cpX2 = point.x - (point.x - prev.x) / 2
    return `${acc} C ${cpX1} ${prev.y}, ${cpX2} ${point.y}, ${point.x} ${point.y}`
  }, '')

  const areaD = `${pathD} L ${points[points.length - 1].x} 120 L ${points[0].x} 120 Z`

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      viewBox={`0 0 ${stages.length * 100} 120`}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="emotionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          {points.map((p, i) => (
            <stop
              key={i}
              offset={`${(i / (points.length - 1)) * 100}%`}
              stopColor={
                p.score >= 4.5
                  ? '#22c55e'
                  : p.score >= 3.8
                    ? '#84cc16'
                    : p.score >= 3.0
                      ? '#a3a3a3'
                      : p.score >= 2.0
                        ? '#f59e0b'
                        : '#ef4444'
              }
            />
          ))}
        </linearGradient>
      </defs>
      <path
        d={areaD}
        fill="url(#areaGradient)"
        className="text-primary/20"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={pathD}
        fill="none"
        stroke="url(#emotionGradient)"
        strokeWidth="3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
})

EmotionCurve.displayName = 'EmotionCurve'

export default EmotionCurve
