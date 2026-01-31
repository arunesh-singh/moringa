'use client'

import { cn } from '@/lib/utils'
import { memo } from 'react'
import ReactMarkdown, { Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface MarkdownProps {
   children: string
   className?: string
}

const components: Components = {
   p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
   ul: ({ children }) => <ul className="mb-2 list-disc pl-4">{children}</ul>,
   ol: ({ children }) => <ol className="mb-2 list-decimal pl-4">{children}</ol>,
   li: ({ children }) => <li className="mb-1">{children}</li>,
   strong: ({ children }) => (
      <strong className="font-semibold">{children}</strong>
   ),
   em: ({ children }) => <em className="italic">{children}</em>,
   code: ({ children, className }) => {
      const isInline = !className
      if (isInline) {
         return (
            <code className="rounded bg-[#e3e2dd] px-1 py-0.5 font-mono text-sm">
               {children}
            </code>
         )
      }
      return (
         <code className="block overflow-x-auto rounded bg-[#e3e2dd] p-3 font-mono text-sm">
            {children}
         </code>
      )
   },
   pre: ({ children }) => <pre className="mb-2">{children}</pre>,
   a: ({ href, children }) => (
      <a
         href={href}
         target="_blank"
         rel="noopener noreferrer"
         className="text-[#c8a85f] underline hover:text-[#b39650]"
      >
         {children}
      </a>
   ),
   h1: ({ children }) => (
      <h1 className="mb-2 text-xl font-bold">{children}</h1>
   ),
   h2: ({ children }) => (
      <h2 className="mb-2 text-lg font-bold">{children}</h2>
   ),
   h3: ({ children }) => (
      <h3 className="mb-2 text-base font-bold">{children}</h3>
   ),
   blockquote: ({ children }) => (
      <blockquote className="mb-2 border-l-2 border-[#c8a85f] pl-3 italic">
         {children}
      </blockquote>
   ),
}

function MarkdownComponent({ children, className }: MarkdownProps) {
   return (
      <div className={cn('text-base leading-relaxed', className)}>
         <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
            {children}
         </ReactMarkdown>
      </div>
   )
}

export const Markdown = memo(
   MarkdownComponent,
   (prev, next) => prev.children === next.children
)
