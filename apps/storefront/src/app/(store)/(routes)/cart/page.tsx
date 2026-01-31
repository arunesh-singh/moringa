'use client'

import { TrustBadges } from '@/components/native/trust-signals'
import { Button } from '@/components/ui/button'
import { ShoppingBag } from 'lucide-react'
import Link from 'next/link'

import { CartGrid } from './components/grid'

export default function Cart() {
   return (
      <div className="space-y-6">
         {/* Header */}
         <div className="flex items-center justify-between">
            <div>
               <h1 className="font-serif text-3xl font-bold md:text-4xl">
                  Shopping Cart
               </h1>
               <p className="mt-2 text-sm text-muted-foreground">
                  Review your items before checkout
               </p>
            </div>
            <Button asChild variant="ghost">
               <Link href="/products">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Continue Shopping
               </Link>
            </Button>
         </div>

         {/* Cart Content */}
         <CartGrid />

         {/* Trust Badges */}
         <div className="mx-auto max-w-3xl">
            <TrustBadges />
         </div>
      </div>
   )
}
