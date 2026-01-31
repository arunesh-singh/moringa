'use client'

import { OrderSummary } from '@/components/composites/order-summary'
import { useAuthenticated } from '@/hooks/useAuth'
import { useCart } from '@/hooks/useCart'
import { isVariableValid } from '@/lib/utils'
import { useRouter } from 'next/navigation'

export function Receipt() {
   const { authenticated } = useAuthenticated()
   const { loading, cart } = useCart()
   const router = useRouter()

   function calculatePayableCost() {
      let totalAmount = 0,
         discountAmount = 0

      if (isVariableValid(cart?.items)) {
         for (const item of cart?.items) {
            totalAmount += item?.count * item?.product?.price
            discountAmount += item?.count * item?.product?.discount
         }
      }

      const subtotal = totalAmount
      const discount = discountAmount
      const afterDiscountAmount = totalAmount - discountAmount
      const taxAmount = afterDiscountAmount * 0.09
      const shipping = afterDiscountAmount >= 200 ? 0 : 50
      const payableAmount = afterDiscountAmount + taxAmount + shipping

      return {
         subtotal,
         discount,
         tax: taxAmount,
         shipping,
         total: payableAmount,
      }
   }

   const handleCheckout = () => {
      if (authenticated) {
         router.push('/checkout')
      } else {
         router.push('/login')
      }
   }

   const costs = calculatePayableCost()
   const hasItems = isVariableValid(cart?.items) && cart.items.length > 0

   return (
      <div className={loading ? 'animate-pulse' : ''}>
         <OrderSummary
            subtotal={costs.subtotal}
            shipping={costs.shipping}
            tax={costs.tax}
            discount={costs.discount}
            total={costs.total}
            showPromoCode={true}
            onCheckout={hasItems ? handleCheckout : undefined}
            checkoutText={
               authenticated ? 'Proceed to Checkout' : 'Login to Checkout'
            }
         />
      </div>
   )
}
