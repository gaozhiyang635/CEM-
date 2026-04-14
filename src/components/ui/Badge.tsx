import React from 'react'
import { cn } from '@/lib/utils'

type BadgeVariant = 'default' | 'draft' | 'pending' | 'pending_review' | 'confirmed' | 'revision' | 'revision_required' | 'new' | 'inpool' | 'merged' | 'closed' | 'linked' | 'expired' | 'success' | 'warning' | 'danger'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  children: React.ReactNode
}

const Badge: React.FC<BadgeProps> = ({ className, variant = 'default', children, ...props }) => {
  const variantStyles: Record<BadgeVariant, string> = {
    default: 'bg-gray-100 text-gray-700',
    draft: 'bg-gray-100 text-gray-600',
    pending: 'bg-amber-100 text-amber-700',
    pending_review: 'bg-amber-100 text-amber-700',
    confirmed: 'bg-green-100 text-green-700',
    revision: 'bg-red-100 text-red-700',
    revision_required: 'bg-red-100 text-red-700',
    new: 'bg-blue-100 text-blue-700',
    inpool: 'bg-purple-100 text-purple-700',
    merged: 'bg-gray-100 text-gray-600',
    closed: 'bg-red-100 text-red-700',
    linked: 'bg-green-100 text-green-700',
    expired: 'bg-gray-100 text-gray-500',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-red-100 text-red-700',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

export default Badge
