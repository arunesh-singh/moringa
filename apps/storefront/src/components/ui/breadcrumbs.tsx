import { cn } from '@/lib/utils'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export interface BreadcrumbItem {
   label: string
   href?: string
}

interface BreadcrumbsProps {
   items: BreadcrumbItem[]
   className?: string
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
   return (
      <nav aria-label="Breadcrumb" className={cn('flex flex-wrap gap-2', className)}>
         <ol className="flex items-center gap-2 text-sm font-medium">
            {items.map((item, index) => {
               const isLast = index === items.length - 1

               return (
                  <React.Fragment key={index}>
                     {index > 0 && (
                        <span className="text-muted-foreground">/</span>
                     )}
                     <li className="flex items-center">
                        {item.href && !isLast ? (
                           <Link
                              href={item.href}
                              className="text-muted-foreground transition-colors hover:text-luxury-red"
                           >
                              {item.label}
                           </Link>
                        ) : (
                           <span
                              className={cn(
                                 isLast
                                    ? 'text-foreground'
                                    : 'text-muted-foreground'
                              )}
                              aria-current={isLast ? 'page' : undefined}
                           >
                              {item.label}
                           </span>
                        )}
                     </li>
                  </React.Fragment>
               )
            })}
         </ol>
      </nav>
   )
}
