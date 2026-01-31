'use client'

import { cn } from '@/lib/utils'

import { Markdown } from './markdown'

interface MessageProps {
   role: 'user' | 'assistant'
   content: string
}

const AI_AVATAR =
   'https://lh3.googleusercontent.com/aida-public/AB6AXuBovVN7UtsVUyAC6eaF1q1xcrwFSdqWgFA35XCJoivsLtNIyUeGCsB5jeGMLf6PKW6OJ-dVJaWsFa99AIoVTAbarmJphlAopuJ_XixB5T31iWD4YVXwb5u3l4oyEh9KSZAGBxSIbC6i-y6jUHLOgMcSadtg3DwLOVLDPHVN8y6392dNN3jnJAn1pQel24IBhkyo5uKqfxeAFeHLF85qyfXQswA29M55PegpzPyRt3rRBYieLWwVuNmJMsyJz163ieDDnhWSZEbKhvE9'

const USER_AVATAR =
   'https://lh3.googleusercontent.com/aida-public/AB6AXuABoMtmmiyTQ5sphoeGb5lUGffQyJQ1_6aovzdsM27Kt-hlzj-ZE3UQVRg_XBsaWjXK3T7bW7O9-C0PxQDyPhzllWsLEoIIkJRD0P0aP3J4ugn0aAKTdDQlisgK0IrVZvhJS_tyS48z_iS4dOoba3jtMcM_kqlcTX0ErxDzIjjsSdYOJduim2vZcG4XOqLLMZnL1L9gn0qS-CD9lJKg2orOBKONm00fV0aimnnaYo5mBhLi6iHwUerwYKRYQE8MKQviC91YfU_pxIa5'

export function Message({ role, content }: MessageProps) {
   const isUser = role === 'user'

   return (
      <div className={cn('flex items-end gap-3 p-4', isUser && 'justify-end')}>
         {!isUser && (
            <div
               className="aspect-square w-10 shrink-0 rounded-full bg-cover bg-center bg-no-repeat"
               style={{ backgroundImage: `url("${AI_AVATAR}")` }}
            />
         )}
         <div
            className={cn(
               'flex flex-1 flex-col gap-1',
               isUser ? 'items-end' : 'items-start'
            )}
         >
            <p
               className={cn(
                  'max-w-[360px] text-[13px] font-normal leading-normal text-[#817a6a]',
                  isUser && 'text-right'
               )}
            >
               {isUser ? 'You' : 'Aethelred AI'}
            </p>
            <div
               className={cn(
                  'max-w-xl rounded-lg px-4 py-3',
                  isUser
                     ? 'bg-[#c8a85f] text-[#161512]'
                     : 'bg-[#f4f3f1] text-[#161512]'
               )}
            >
               {isUser ? (
                  <p className="text-base font-normal leading-normal">
                     {content}
                  </p>
               ) : (
                  <Markdown>{content}</Markdown>
               )}
            </div>
         </div>
         {isUser && (
            <div
               className="aspect-square w-10 shrink-0 rounded-full bg-cover bg-center bg-no-repeat"
               style={{ backgroundImage: `url("${USER_AVATAR}")` }}
            />
         )}
      </div>
   )
}

export function MessageLoading() {
   return (
      <div className="flex items-end gap-3 p-4">
         <div
            className="aspect-square w-10 shrink-0 rounded-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url("${AI_AVATAR}")` }}
         />
         <div className="flex flex-1 flex-col gap-1 items-start">
            <p className="max-w-[360px] text-[13px] font-normal leading-normal text-[#817a6a]">
               Aethelred AI
            </p>
            <p className="flex max-w-[360px] rounded-lg bg-[#f4f3f1] px-4 py-3 text-base font-normal leading-normal text-[#161512]">
               <span className="animate-pulse">Consulting the stars...</span>
            </p>
         </div>
      </div>
   )
}
