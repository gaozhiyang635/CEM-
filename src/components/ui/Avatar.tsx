import React from 'react'
import * as AvatarPrimitive from '@radix-ui/react-avatar'
import { cn } from '@/lib/utils'

interface AvatarProps {
  src?: string
  name: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const Avatar: React.FC<AvatarProps> = ({ src, name, size = 'md', className }) => {
  const initials = name.slice(0, 1)

  const sizeStyles = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
  }

  return (
    <AvatarPrimitive.Root
      className={cn('relative inline-flex shrink-0 select-none', sizeStyles[size], className)}
    >
      <AvatarPrimitive.Image
        src={src}
        alt={name}
        className="w-full h-full object-cover rounded-full"
      />
      <AvatarPrimitive.Fallback
        className="w-full h-full flex items-center justify-center rounded-full bg-brand-100 text-brand-600 font-medium"
        delayMs={600}
      >
        {initials}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  )
}

export default Avatar
