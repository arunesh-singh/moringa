'use client'

import { cn } from '@/lib/utils'
import { SendHorizonal, Square } from 'lucide-react'
import { useEffect, useRef } from 'react'

interface PromptInputProps {
   value: string
   onChange: (value: string) => void
   onSubmit: () => void
   onStop?: () => void
   isLoading?: boolean
   placeholder?: string
   className?: string
}

export function PromptInput({
   value,
   onChange,
   onSubmit,
   onStop,
   isLoading = false,
   placeholder = 'Type your message...',
   className,
}: PromptInputProps) {
   const textareaRef = useRef<HTMLTextAreaElement>(null)

   useEffect(() => {
      if (textareaRef.current) {
         textareaRef.current.style.height = 'auto'
         textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
      }
   }, [value])

   const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
         e.preventDefault()
         if (!isLoading && value.trim()) {
            onSubmit()
         }
      }
   }

   const handleClick = () => {
      if (isLoading && onStop) {
         onStop()
      } else if (value.trim()) {
         onSubmit()
      }
   }

   return (
      <div
         className={cn('flex max-w-3xl items-end gap-2 px-4 py-3', className)}
      >
         <div className="flex min-w-40 flex-1 items-stretch rounded-lg border border-[#e3e2dd] bg-white">
            <textarea
               ref={textareaRef}
               value={value}
               onChange={(e) => onChange(e.target.value)}
               onKeyDown={handleKeyDown}
               placeholder={placeholder}
               rows={1}
               className="flex-1 resize-none bg-transparent px-4 py-3 text-base placeholder:text-[#817a6a] focus:outline-hidden"
               style={{ minHeight: '48px', maxHeight: '200px' }}
            />
            <button
               type="button"
               onClick={handleClick}
               disabled={!isLoading && !value.trim()}
               className={cn(
                  'flex items-center justify-center px-3 transition-colors',
                  isLoading
                     ? 'text-red-500 hover:text-red-600'
                     : 'text-[#817a6a] hover:text-[#161512] disabled:opacity-50'
               )}
            >
               {isLoading ? (
                  <Square className="h-5 w-5 fill-current" />
               ) : (
                  <SendHorizonal className="h-5 w-5" />
               )}
            </button>
         </div>
      </div>
   )
}
