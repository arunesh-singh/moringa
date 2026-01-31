'use client'

import config from '@/config/site'
import { Leaf } from 'lucide-react'
import Link from 'next/link'

export function MainNav() {
   return (
      <>
         <Link href="/" className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold tracking-tight">
               Moringa Co.
            </h2>
         </Link>
         <nav className="hidden md:flex items-center gap-8">
            <Link
               href="/products"
               className="text-sm font-medium hover:text-primary transition-colors"
            >
               Shop
            </Link>
            <Link
               href="/#recipes"
               className="text-sm font-medium hover:text-primary transition-colors"
            >
               Recipes
            </Link>
            <Link
               href="/#subscribe"
               className="text-sm font-medium hover:text-primary transition-colors"
            >
               Subscribe
            </Link>
         </nav>
      </>
   )
}
