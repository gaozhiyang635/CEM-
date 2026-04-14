import React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cn } from '@/lib/utils'

interface ProgressProps {
  value: number
  max?: number
  variant?: 'default' | 'success' | 'warning' | 'danger'
  showLabel?: boolean
  className?: string
}

const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  variant = 'default',
  showLabel = false,
  className,
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))

  const variantStyles = {
    default: 'bg-brand-600',
    success: 'bg-green-600',
    warning: 'bg-amber-600',
    danger: 'bg-red-600',
  }

  return (
    <div className={cn('w-full', className)}>
      <ProgressPrimitive.Root
        value={value}
        max={max}
        className="relative h-2 w-full overflow-hidden rounded-full bg-gray-200"
      >
        <ProgressPrimitive.Indicator
          className={cn('h-full transition-all rounded-full', variantStyles[variant])}
          style={{ width: `${percentage}%` }}
        />
      </ProgressPrimitive.Root>
      {showLabel && (
        <span className="text-xs text-gray-500 mt-1">{Math.round(percentage)}%</span>
      )}
    </div>
  )
}

export default Progress
