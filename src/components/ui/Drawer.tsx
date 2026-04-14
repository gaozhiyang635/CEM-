import React from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  children: React.ReactNode
  className?: string
}

const Drawer: React.FC<DrawerProps> = ({ open, onOpenChange, title, children, className }) => {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/30 animate-in fade-in" />
        <Dialog.Content
          className={cn(
            'fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl animate-in slide-in-from-right duration-300',
            className
          )}
        >
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            {title && (
              <Dialog.Title className="text-lg font-semibold text-gray-900">
                {title}
              </Dialog.Title>
            )}
            <Dialog.Close className="p-1 rounded-lg hover:bg-gray-100 transition-colors ml-auto">
              <X className="w-5 h-5 text-gray-500" />
            </Dialog.Close>
          </div>
          <div className="p-4 overflow-y-auto h-[calc(100%-64px)]">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export default Drawer
