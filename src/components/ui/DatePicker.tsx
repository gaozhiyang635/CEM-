import React from 'react'
import { cn } from '@/lib/utils'

interface DatePickerProps {
  value?: string
  onChange?: (date: string) => void
  label?: string
  error?: string
  min?: string
  max?: string
  placeholder?: string
  required?: boolean
  className?: string
}

const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  label,
  error,
  min,
  max,
  placeholder = '选择日期',
  required,
  className,
}) => {
  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        type="date"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        min={min}
        max={max}
        placeholder={placeholder}
        required={required}
        className={cn(
          'w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:border-transparent transition-colors',
          error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-brand-500'
        )}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  )
}

export default DatePicker
