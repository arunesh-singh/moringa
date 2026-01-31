'use client'

import { CommandMenu } from '@/components/composites/command'
import { MobileNav } from '@/components/native//nav/mobile'
import { UserNav } from '@/components/native//nav/user'
import { MainNav } from '@/components/native/nav/desktop'
import { Button } from '@/components/ui/button'
import { useAuthenticated } from '@/hooks/useAuth'
import { LogInIcon, MoonIcon, ShoppingBasketIcon, SunIcon } from 'lucide-react'
import { useTheme } from 'next-themes'
import Link from 'next/link'

export default function Header() {
   const { authenticated } = useAuthenticated()

   return (
      <header className="sticky top-0 z-50 flex w-full items-center justify-center border-b border-border/10 bg-background/80 backdrop-blur-md">
         <div className="flex w-full max-w-7xl items-center justify-between whitespace-nowrap px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center gap-8">
               <MainNav />
            </div>
            <div className="flex flex-1 justify-end gap-2 sm:gap-4">
               <CommandMenu />
               <MobileNav />
               <CartNav />
               <ThemeToggle />
               {authenticated ? <UserNav /> : <LoginDialog />}
            </div>
         </div>
      </header>
   )
}

export function CartNav() {
   return (
      <Link href="/cart">
         <Button
            size="icon"
            variant="ghost"
            className="h-10 min-w-0 px-2.5 hover:bg-black/5 dark:hover:bg-white/5"
         >
            <ShoppingBasketIcon className="h-5 w-5" />
         </Button>
      </Link>
   )
}

function LoginDialog() {
   return (
      <Link href="/login" className="hidden sm:flex">
         <Button
            variant="ghost"
            className="h-10 px-2.5 hover:bg-black/5 dark:hover:bg-white/5"
         >
            Login <LogInIcon className="h-5 w-5" />
         </Button>
      </Link>
   )
}

function ThemeToggle() {
   const { resolvedTheme, setTheme } = useTheme()

   return (
      <Button
         variant="ghost"
         size="icon"
         className="h-10 min-w-0 px-2.5 hover:bg-black/5 dark:hover:bg-white/5"
         onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      >
         {resolvedTheme === 'dark' ? (
            <SunIcon className="h-5 w-5" />
         ) : (
            <MoonIcon className="h-5 w-5" />
         )}
      </Button>
   )
}
