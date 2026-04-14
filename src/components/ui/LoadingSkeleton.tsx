import React from 'react'
import { cn } from '@/lib/utils'

interface LoadingSkeletonProps {
  className?: string
  variant?: 'text' | 'circular' | 'rectangular'
  width?: string | number
  height?: string | number
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  className,
  variant = 'rectangular',
  width,
  height,
}) => {
  const style: React.CSSProperties = {
    width: width || '100%',
    height: height || (variant === 'text' ? '1em' : undefined),
  }

  if (variant === 'circular') {
    style.width = width || 40
    style.height = height || 40
    style.borderRadius = '50%'
  } else if (variant === 'rectangular') {
    style.borderRadius = '0.5rem'
  } else {
    style.borderRadius = '0.25rem'
  }

  return <div className={cn('skeleton', className)} style={style} />
}

export default LoadingSkeleton
