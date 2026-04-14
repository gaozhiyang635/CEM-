import React from 'react'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CheckboxProps {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
  label?: string
  disabled?: boolean
  className?: string
}

const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onCheckedChange,
  label,
  disabled,
  className,
}) => {
  return (
    <div className={cn('flex items-center', className)}>
      <CheckboxPrimitive.Root
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        id={`checkbox-${Math.random().toString(36).slice(2, 9)}`}
        className={cn(
          'w-5 h-5 border-2 rounded flex items-center justify-center transition-colors',
          checked ? 'bg-brand-600 border-brand-600' : 'border-gray-300 bg-white',
          disabled && 'opacity-50 cursor-not-allowed',
          !disabled && !checked && 'hover:border-brand-400'
        )}
      >
        <CheckboxPrimitive.Indicator>
          <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label && (
        <label
          htmlFor={`checkbox-${Math.random().toString(36).slice(2, 9)}`}
          className={cn('ml-2 text-sm text-gray-700', !disabled && 'cursor-pointer')}
        >
          {label}
        </label>
      )}
    </div>
  )
}

export default Checkbox
