import React from 'react'
import * as SliderPrimitive from '@radix-ui/react-slider'
import { cn } from '@/lib/utils'

interface SliderProps {
  value: number
  onValueChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  label?: string
  showValue?: boolean
  marks?: { value: number; label: string }[]
  className?: string
}

const Slider: React.FC<SliderProps> = ({
  value,
  onValueChange,
  min = 1,
  max = 10,
  step = 1,
  label,
  showValue = true,
  marks,
  className,
}) => {
  return (
    <div className={cn('w-full', className)}>
      {label && (
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-gray-700">{label}</label>
          {showValue && <span className="text-sm font-medium text-brand-600">{value}</span>}
        </div>
      )}
      <SliderPrimitive.Root
        value={[value]}
        onValueChange={([val]) => onValueChange(val)}
        min={min}
        max={max}
        step={step}
        className="relative flex items-center w-full h-5"
      >
        <SliderPrimitive.Track className="relative h-2 w-full grow rounded-full bg-gray-200">
          <SliderPrimitive.Range className="absolute h-full rounded-full bg-brand-600" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb className="block w-5 h-5 rounded-full bg-white border-2 border-brand-600 shadow-md focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 cursor-pointer" />
      </SliderPrimitive.Root>
      {marks && (
        <div className="flex justify-between mt-1">
          {marks.map((mark) => (
            <span key={mark.value} className="text-xs text-gray-500">
              {mark.label}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default Slider
