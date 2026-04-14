import React from 'react'
import { cn } from '@/lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  selected?: boolean
  children: React.ReactNode
}

const Card: React.FC<CardProps> = ({ className, hover = false, selected = false, children, ...props }) => {
  return (
    <div
      className={cn(
        'bg-white rounded-xl shadow-sm border border-gray-100 p-4',
        hover && 'hover:shadow-card-hover hover:-translate-y-0.5 transition-all cursor-pointer',
        selected && 'border-l-4 border-l-brand-600 bg-blue-50',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
