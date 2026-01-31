'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { Tag } from 'lucide-react'
import { useState } from 'react'

interface OrderSummaryProps {
   subtotal: number
   shipping?: number
   tax?: number
   discount?: number
   pgCharges?: number
   total: number
   showPromoCode?: boolean
   onCheckout?: () => void
   checkoutText?: string
   className?: string
}

export function OrderSummary({
   subtotal,
   shipping = 0,
   tax = 0,
   discount = 0,
   pgCharges = 0,
   total,
   showPromoCode = true,
   onCheckout,
   checkoutText = 'Proceed to Checkout',
   className,
}: OrderSummaryProps) {
   const [promoCode, setPromoCode] = useState('')
   const [promoLoading, setPromoLoading] = useState(false)
   const [promoMessage, setPromoMessage] = useState('')

   const handleApplyPromo = async () => {
      if (!promoCode.trim()) return

      setPromoLoading(true)
      setPromoMessage('')

      // Simulate API call
      setTimeout(() => {
         // Mock validation
         if (promoCode.toUpperCase() === 'SAVE10') {
            setPromoMessage('✓ Promo code applied!')
         } else {
            setPromoMessage('Invalid promo code')
         }
         setPromoLoading(false)
      }, 500)
   }

   return (
      <div
         className={cn(
            'rounded-lg border border-border bg-card p-6',
            className
         )}
      >
         <h2 className="mb-4 text-lg font-bold">Order Summary</h2>

         <div className="space-y-3">
            {/* Subtotal */}
            <div className="flex items-center justify-between text-sm">
               <span className="text-muted-foreground">Subtotal</span>
               <span className="font-medium">₹{subtotal.toFixed(2)}</span>
            </div>

            {/* Shipping */}
            <div className="flex items-center justify-between text-sm">
               <span className="text-muted-foreground">Shipping</span>
               <span className="font-medium">
                  {shipping === 0 ? (
                     <span className="text-green-600 dark:text-green-400">
                        FREE
                     </span>
                  ) : (
                     `₹${shipping.toFixed(2)}`
                  )}
               </span>
            </div>

            {/* Tax */}
            {tax > 0 && (
               <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-medium">₹{tax.toFixed(2)}</span>
               </div>
            )}

            {/* Discount */}
            {discount > 0 && (
               <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Discount</span>
                  <span className="font-medium text-green-600 dark:text-green-400">
                     -₹{discount.toFixed(2)}
                  </span>
               </div>
            )}

            {/* PG Charges */}
            {pgCharges > 0 && (
               <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                     Payment Gateway Fee
                  </span>
                  <span className="font-medium">₹{pgCharges.toFixed(2)}</span>
               </div>
            )}

            <Separator />

            {/* Total */}
            <div className="flex items-center justify-between">
               <span className="text-base font-bold">Total</span>
               <span className="text-xl font-bold text-primary">
                  ₹{total.toFixed(2)}
               </span>
            </div>
         </div>

         {/* Promo Code */}
         {showPromoCode && (
            <div className="mt-4 space-y-2">
               <div className="flex gap-2">
                  <div className="relative flex-1">
                     <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                     <Input
                        placeholder="Promo code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        disabled={promoLoading}
                        className="pl-9"
                     />
                  </div>
                  <Button
                     onClick={handleApplyPromo}
                     disabled={promoLoading || !promoCode.trim()}
                     variant="outline"
                  >
                     {promoLoading ? 'Applying...' : 'Apply'}
                  </Button>
               </div>
               {promoMessage && (
                  <p
                     className={cn(
                        'text-xs',
                        promoMessage.includes('✓')
                           ? 'text-green-600 dark:text-green-400'
                           : 'text-destructive'
                     )}
                  >
                     {promoMessage}
                  </p>
               )}
            </div>
         )}

         {/* Checkout Button */}
         {onCheckout && (
            <Button
               onClick={onCheckout}
               className="mt-6 w-full bg-primary hover:bg-primary/90 font-semibold"
               size="lg"
            >
               {checkoutText}
            </Button>
         )}

         {/* Free Shipping Note */}
         {subtotal < 500 && (
            <p className="mt-4 rounded-md bg-muted/50 p-3 text-xs text-center text-muted-foreground">
               Add{' '}
               <span className="font-semibold text-foreground">
                  ₹{(500 - subtotal).toFixed(2)}
               </span>{' '}
               more to get FREE shipping!
            </p>
         )}
      </div>
   )
}

// Compact version for quick view
export function OrderSummaryCompact({
   subtotal,
   total,
   itemCount,
   onViewCart,
   className,
}: {
   subtotal: number
   total: number
   itemCount: number
   onViewCart?: () => void
   className?: string
}) {
   return (
      <div
         className={cn(
            'space-y-3 rounded-lg border border-border bg-card p-4',
            className
         )}
      >
         <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
               {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </span>
            <span className="font-medium">₹{subtotal.toFixed(2)}</span>
         </div>

         <Separator />

         <div className="flex items-center justify-between">
            <span className="font-semibold">Total</span>
            <span className="text-lg font-bold text-primary">
               ₹{total.toFixed(2)}
            </span>
         </div>

         {onViewCart && (
            <Button onClick={onViewCart} className="w-full" variant="outline">
               View Cart
            </Button>
         )}
      </div>
   )
}
