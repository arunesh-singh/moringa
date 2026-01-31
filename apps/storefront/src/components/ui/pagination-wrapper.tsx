'use client'

import {
   Pagination,
   PaginationContent,
   PaginationEllipsis,
   PaginationItem,
   PaginationLink,
   PaginationNext,
   PaginationPrevious,
} from '@/components/ui/pagination'

interface PaginationWrapperProps {
   currentPage: number
   totalPages: number
   onPageChange: (page: number) => void
   className?: string
}

export function PaginationWrapper({
   currentPage,
   totalPages,
   onPageChange,
   className,
}: PaginationWrapperProps) {
   const getPageNumbers = () => {
      const pages: (number | 'ellipsis')[] = []

      if (totalPages <= 7) {
         for (let i = 1; i <= totalPages; i++) {
            pages.push(i)
         }
      } else {
         pages.push(1)

         if (currentPage > 3) {
            pages.push('ellipsis')
         }

         const start = Math.max(2, currentPage - 1)
         const end = Math.min(totalPages - 1, currentPage + 1)

         for (let i = start; i <= end; i++) {
            pages.push(i)
         }

         if (currentPage < totalPages - 2) {
            pages.push('ellipsis')
         }

         pages.push(totalPages)
      }

      return pages
   }

   return (
      <Pagination className={className}>
         <PaginationContent>
            <PaginationItem>
               <PaginationPrevious
                  href="#"
                  onClick={(e) => {
                     e.preventDefault()
                     if (currentPage > 1) onPageChange(currentPage - 1)
                  }}
                  aria-disabled={currentPage === 1}
                  className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
               />
            </PaginationItem>

            {getPageNumbers().map((page, idx) =>
               page === 'ellipsis' ? (
                  <PaginationItem key={`ellipsis-${idx}`}>
                     <PaginationEllipsis />
                  </PaginationItem>
               ) : (
                  <PaginationItem key={page}>
                     <PaginationLink
                        href="#"
                        isActive={page === currentPage}
                        onClick={(e) => {
                           e.preventDefault()
                           onPageChange(page)
                        }}
                     >
                        {page}
                     </PaginationLink>
                  </PaginationItem>
               )
            )}

            <PaginationItem>
               <PaginationNext
                  href="#"
                  onClick={(e) => {
                     e.preventDefault()
                     if (currentPage < totalPages) onPageChange(currentPage + 1)
                  }}
                  aria-disabled={currentPage === totalPages}
                  className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
               />
            </PaginationItem>
         </PaginationContent>
      </Pagination>
   )
}
