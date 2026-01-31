'use client'

import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import Config from '@/config/site'
import { cn } from '@/lib/utils'
import { MenuIcon, Leaf } from 'lucide-react'
import Link, { LinkProps } from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const navItems = [
   { title: 'Shop', href: '/products' },
   { title: 'Recipes', href: '/#recipes' },
   { title: 'Subscribe', href: '/#subscribe' },
]

export function MobileNav() {
   const [open, setOpen] = useState(false)

   return (
      <Sheet open={open} onOpenChange={setOpen}>
         <SheetTrigger
            render={
               <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 min-w-0 px-2.5 hover:bg-black/5 dark:hover:bg-white/5 md:hidden"
               />
            }
         >
            <MenuIcon className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
         </SheetTrigger>
         <SheetContent side="left" className="pr-0">
            <MobileLink
               href="/"
               className="flex items-center gap-3"
               onOpenChange={setOpen}
            >
               <Leaf className="w-6 h-6 text-primary" />
               <h2 className="text-xl font-bold tracking-tight">
                  Moringa Co.
               </h2>
            </MobileLink>
            <ScrollArea className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
               <div className="flex flex-col space-y-4">
                  {navItems.map((item) => (
                     <MobileLink
                        key={item.href}
                        href={item.href}
                        onOpenChange={setOpen}
                        className="text-sm font-medium"
                     >
                        {item.title}
                     </MobileLink>
                  ))}
               </div>
            </ScrollArea>
         </SheetContent>
      </Sheet>
   )
}

interface MobileLinkProps extends LinkProps {
   onOpenChange?: (open: boolean) => void
   children: React.ReactNode
   className?: string
}

function MobileLink({
   href,
   onOpenChange,
   className,
   children,
   ...props
}: MobileLinkProps) {
   const router = useRouter()
   return (
      <Link
         href={href}
         onClick={() => {
            router.push(href.toString())
            onOpenChange?.(false)
         }}
         className={cn(className)}
         {...props}
      >
         {children}
      </Link>
   )
}
