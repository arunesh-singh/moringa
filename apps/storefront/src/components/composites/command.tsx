'use client'

import { Button } from '@/components/ui/button'
import {
   CommandDialog,
   CommandEmpty,
   CommandGroup,
   CommandInput,
   CommandItem,
   CommandList,
   CommandSeparator,
} from '@/components/ui/command'
import { docsConfig } from '@/config/docs'
import { cn } from '@/lib/utils'
import { CircleIcon, LaptopIcon, MoonIcon, SearchIcon, SunIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useRouter } from 'next/navigation'
import * as React from 'react'

export function CommandMenu({ ...props }: any) {
   const router = useRouter()
   const [open, setOpen] = React.useState(false)
   const { setTheme } = useTheme()

   React.useEffect(() => {
      const down = (e: KeyboardEvent) => {
         if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
            e.preventDefault()
            setOpen((open) => !open)
         }
      }

      document.addEventListener('keydown', down)
      return () => document.removeEventListener('keydown', down)
   }, [])

   const runCommand = React.useCallback((command: () => unknown) => {
      setOpen(false)
      command()
   }, [])

   return (
      <>
         <Button
            variant="ghost"
            size="icon"
            className="h-10 min-w-0 px-2.5 hover:bg-black/5 dark:hover:bg-white/5 lg:hidden"
            onClick={() => setOpen(true)}
            {...props}
         >
            <SearchIcon className="h-5 w-5" />
         </Button>
         <label className="hidden lg:flex flex-col min-w-40 h-10! max-w-64">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
               <div className="flex bg-black/5 dark:bg-white/5 items-center justify-center pl-3 rounded-l-lg">
                  <SearchIcon className="h-4 w-4 text-muted-foreground" />
               </div>
               <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-0 border-none bg-black/5 dark:bg-white/5 focus:border-none h-full placeholder:text-muted-foreground/50 px-4 rounded-l-none pl-2 text-sm font-normal"
                  placeholder="Search"
                  onClick={() => setOpen(true)}
                  readOnly
               />
            </div>
         </label>
         <CommandDialog open={open} onOpenChange={setOpen}>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
               <CommandEmpty>No results found.</CommandEmpty>

               <CommandGroup heading="Links">
                  {docsConfig.sidebarNav.map((navItem) => (
                     <CommandItem
                        key={navItem.href}
                        value={navItem.title}
                        onSelect={() => {
                           runCommand(() => router.push(navItem.href as string))
                        }}
                     >
                        <div className="mr-2 flex h-4 items-center justify-center">
                           <CircleIcon className="h-3" />
                        </div>
                        {navItem.title}
                     </CommandItem>
                  ))}
               </CommandGroup>
               <CommandSeparator />
               <CommandGroup heading="Theme">
                  <CommandItem
                     onSelect={() => runCommand(() => setTheme('light'))}
                  >
                     <SunIcon className="mr-2 h-4" />
                     Light
                  </CommandItem>
                  <CommandItem
                     onSelect={() => runCommand(() => setTheme('dark'))}
                  >
                     <MoonIcon className="mr-2 h-4" />
                     Dark
                  </CommandItem>
                  <CommandItem
                     onSelect={() => runCommand(() => setTheme('system'))}
                  >
                     <LaptopIcon className="mr-2 h-4" />
                     System
                  </CommandItem>
               </CommandGroup>
            </CommandList>
         </CommandDialog>
      </>
   )
}
