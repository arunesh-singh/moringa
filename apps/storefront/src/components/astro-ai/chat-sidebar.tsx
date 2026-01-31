'use client'

import { cn } from '@/lib/utils'
import { MessageSquarePlus, Trash2 } from 'lucide-react'

interface Chat {
   id: string
   title: string | null
   createdAt: string
}

interface ChatSidebarProps {
   chats: Chat[]
   activeChatId: string | null
   onSelectChat: (chatId: string) => void
   onNewChat: () => void
   onDeleteChat: (chatId: string) => void
   className?: string
}

export function ChatSidebar({
   chats,
   activeChatId,
   onSelectChat,
   onNewChat,
   onDeleteChat,
   className,
}: ChatSidebarProps) {
   return (
      <div
         className={cn(
            'flex w-64 flex-col border-r border-[#e3e2dd] bg-[#fafaf9]',
            className
         )}
      >
         <div className="flex items-center justify-between border-b border-[#e3e2dd] p-4">
            <h3 className="text-sm font-semibold text-[#161512]">
               Chat History
            </h3>
            <button
               onClick={onNewChat}
               className="rounded p-1.5 text-[#817a6a] transition-colors hover:bg-[#e3e2dd] hover:text-[#161512]"
               title="New chat"
            >
               <MessageSquarePlus className="h-4 w-4" />
            </button>
         </div>
         <div className="flex-1 overflow-y-auto p-2">
            {chats.length === 0 ? (
               <p className="px-2 py-4 text-center text-sm text-[#817a6a]">
                  No chats yet
               </p>
            ) : (
               <div className="space-y-1">
                  {chats.map((chat) => (
                     <div
                        key={chat.id}
                        className={cn(
                           'group flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 transition-colors',
                           activeChatId === chat.id
                              ? 'bg-[#e3e2dd]'
                              : 'hover:bg-[#e3e2dd]/50'
                        )}
                        onClick={() => onSelectChat(chat.id)}
                     >
                        <span className="flex-1 truncate text-sm text-[#161512]">
                           {chat.title || 'New Chat'}
                        </span>
                        <button
                           onClick={(e) => {
                              e.stopPropagation()
                              onDeleteChat(chat.id)
                           }}
                           className="opacity-0 transition-opacity group-hover:opacity-100"
                           title="Delete chat"
                        >
                           <Trash2 className="h-3.5 w-3.5 text-[#817a6a] hover:text-red-500" />
                        </button>
                     </div>
                  ))}
               </div>
            )}
         </div>
      </div>
   )
}
