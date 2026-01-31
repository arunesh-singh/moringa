'use client'

import { cn } from '@/lib/utils'
import { useStickToBottom } from 'use-stick-to-bottom'
import { ChevronDown } from 'lucide-react'

interface ChatContainerProps {
   children: React.ReactNode
   className?: string
}

export function ChatContainer({ children, className }: ChatContainerProps) {
   const { scrollRef, contentRef, isAtBottom, scrollToBottom } =
      useStickToBottom({
         resize: 'smooth',
         initial: 'smooth',
      })

   return (
      <div className={cn('relative flex-1', className)}>
         <div
            ref={scrollRef}
            className="h-full overflow-y-auto"
         >
            <div ref={contentRef} className="flex w-full flex-col">
               {children}
            </div>
         </div>
         {!isAtBottom && (
            <button
               onClick={() => scrollToBottom()}
               className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-[#161512] p-2 text-white shadow-lg transition-opacity hover:bg-[#2a2825]"
            >
               <ChevronDown className="h-4 w-4" />
            </button>
         )}
      </div>
   )
}
