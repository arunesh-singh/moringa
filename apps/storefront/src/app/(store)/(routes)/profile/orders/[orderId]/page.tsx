'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
   Card,
   CardContent,
   CardFooter,
   CardHeader,
   CardTitle,
} from '@/components/ui/card'
import { Loader } from '@/components/ui/loader'
import { Separator } from '@/components/ui/separator'
import { useAuthenticated } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import {
   AlertCircle,
   CheckCircle2,
   CreditCard,
   MapPin,
   Package,
   RefreshCw,
} from 'lucide-react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { use, useEffect, useState } from 'react'
import { toast } from 'sonner'

import { UserCombobox } from '../../components/switcher'

type Order = {
   id: string
   number: number
   status: string
   total: number
   shipping: number
   payable: number
   tax: number
   discount: number
   isPaid: boolean
   createdAt: string
   address?: {
      address: string
      city: string
      postalCode: string
      phone: string
   }
   orderItems: {
      productId: string
      count: number
      price: number
      discount: number
      product?: {
         title: string
         images: string[]
      }
   }[]
   payments?: {
      id: string
      status: string
      payable: number
      isSuccessful: boolean
      createdAt: string
   }[]
}

const OrderDetailPage = (props: { params: Promise<{ orderId: string }> }) => {
   const params = use(props.params)
   const { authenticated } = useAuthenticated()
   const [order, setOrder] = useState<Order | null>(null)
   const [loading, setLoading] = useState(true)
   const [retrying, setRetrying] = useState(false)
   const pathname = usePathname()
   const searchParams = useSearchParams()
   const router = useRouter()

   // Show toast based on payment query param
   useEffect(() => {
      const paymentStatus = searchParams.get('payment')
      if (paymentStatus === 'success') {
         toast.success('Payment successful!', {
            description: 'Your order has been confirmed.',
         })
         // Clear the query param
         router.replace(pathname)
      } else if (paymentStatus === 'failed') {
         const reason = searchParams.get('reason')
         toast.error('Payment failed', {
            description:
               reason === 'invalid'
                  ? 'Invalid payment response'
                  : reason === 'amount'
                    ? 'Amount verification failed'
                    : 'Please try again or use a different payment method.',
         })
         router.replace(pathname)
      }
   }, [searchParams, pathname, router])

   useEffect(() => {
      async function getOrder() {
         try {
            const response = await fetch(`/api/orders/${params.orderId}`, {
               method: 'GET',
               cache: 'no-store',
            })

            if (response.ok) {
               const json = await response.json()
               setOrder(json)
            }
         } catch (error) {
            console.error({ error })
         } finally {
            setLoading(false)
         }
      }

      if (authenticated) getOrder()
   }, [authenticated, params.orderId])

   async function retryPayment() {
      if (!order) return

      setRetrying(true)
      try {
         const res = await fetch('/api/payments/initiate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
               orderId: order.id,
               paymentMode: 'UPI', // Default to UPI for retry
            }),
         })

         if (!res.ok) {
            const errText = await res.text()
            toast.error('Failed to initiate payment', {
               description: errText,
            })
            setRetrying(false)
            return
         }

         const data = await res.json()
         window.location.href = data.paymentUrl
      } catch (err) {
         console.error('Retry payment error:', err)
         toast.error('Something went wrong')
         setRetrying(false)
      }
   }

   const getStatusColor = (status: string) => {
      switch (status) {
         case 'Processing':
            return 'bg-yellow-500'
         case 'Shipped':
            return 'bg-blue-500'
         case 'Delivered':
            return 'bg-green-500'
         case 'Cancelled':
         case 'Denied':
            return 'bg-red-500'
         default:
            return 'bg-gray-500'
      }
   }

   return (
      <div className="flex-col">
         <div className="flex-1">
            <div className="flex items-center justify-between">
               <div className="flex items-center justify-between">
                  <UserCombobox initialValue={pathname} />
               </div>
            </div>

            <Card className="my-4">
               <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                     <span className="flex items-center gap-2">
                        <Package className="h-5 w-5" />
                        Order Details
                     </span>
                     {order && (
                        <Badge className={cn(getStatusColor(order.status))}>
                           {order.status}
                        </Badge>
                     )}
                  </CardTitle>
               </CardHeader>
               <CardContent>
                  {loading ? (
                     <div className="h-[20vh]">
                        <div className="my-4 flex h-full items-center justify-center">
                           <Loader />
                        </div>
                     </div>
                  ) : order ? (
                     <div className="space-y-6">
                        {/* Order Info */}
                        <div className="flex flex-wrap items-center gap-4 text-sm">
                           <div>
                              <span className="text-muted-foreground">
                                 Order #
                              </span>
                              <span className="ml-1 font-medium">
                                 {order.number}
                              </span>
                           </div>
                           <Separator orientation="vertical" className="h-4" />
                           <div>
                              <span className="text-muted-foreground">
                                 Placed on
                              </span>
                              <span className="ml-1 font-medium">
                                 {new Date(order.createdAt).toLocaleDateString(
                                    'en-IN',
                                    {
                                       day: 'numeric',
                                       month: 'short',
                                       year: 'numeric',
                                    }
                                 )}
                              </span>
                           </div>
                           <Separator orientation="vertical" className="h-4" />
                           <div className="flex items-center gap-1">
                              {order.isPaid ? (
                                 <>
                                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                                    <span className="font-medium text-green-600">
                                       Paid
                                    </span>
                                 </>
                              ) : (
                                 <>
                                    <AlertCircle className="h-4 w-4 text-yellow-500" />
                                    <span className="font-medium text-yellow-600">
                                       Payment Pending
                                    </span>
                                 </>
                              )}
                           </div>
                        </div>

                        <Separator />

                        {/* Order Items */}
                        <div>
                           <h3 className="mb-3 font-semibold">Items</h3>
                           <div className="space-y-3">
                              {order.orderItems.map((item, idx) => (
                                 <div
                                    key={idx}
                                    className="flex items-center justify-between rounded-lg border p-3"
                                 >
                                    <div>
                                       <p className="font-medium">
                                          {item.product?.title ||
                                             `Product ${item.productId.slice(0, 8)}`}
                                       </p>
                                       <p className="text-sm text-muted-foreground">
                                          Qty: {item.count} × ₹{item.price}
                                       </p>
                                    </div>
                                    <p className="font-medium">
                                       ₹{(item.count * item.price).toFixed(2)}
                                    </p>
                                 </div>
                              ))}
                           </div>
                        </div>

                        <Separator />

                        {/* Address */}
                        {order.address && (
                           <div>
                              <h3 className="mb-3 flex items-center gap-2 font-semibold">
                                 <MapPin className="h-4 w-4" />
                                 Shipping Address
                              </h3>
                              <div className="rounded-lg bg-muted/50 p-3 text-sm">
                                 <p>{order.address.address}</p>
                                 <p>
                                    {order.address.city},{' '}
                                    {order.address.postalCode}
                                 </p>
                                 <p className="text-muted-foreground">
                                    {order.address.phone}
                                 </p>
                              </div>
                           </div>
                        )}

                        <Separator />

                        {/* Order Summary */}
                        <div>
                           <h3 className="mb-3 font-semibold">Summary</h3>
                           <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                 <span className="text-muted-foreground">
                                    Subtotal
                                 </span>
                                 <span>₹{order.total.toFixed(2)}</span>
                              </div>
                              {order.discount > 0 && (
                                 <div className="flex justify-between">
                                    <span className="text-muted-foreground">
                                       Discount
                                    </span>
                                    <span className="text-green-600">
                                       -₹{order.discount.toFixed(2)}
                                    </span>
                                 </div>
                              )}
                              <div className="flex justify-between">
                                 <span className="text-muted-foreground">
                                    Tax
                                 </span>
                                 <span>₹{order.tax.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between">
                                 <span className="text-muted-foreground">
                                    Shipping
                                 </span>
                                 <span>
                                    {order.shipping === 0
                                       ? 'Free'
                                       : `₹${order.shipping.toFixed(2)}`}
                                 </span>
                              </div>
                              <Separator />
                              <div className="flex justify-between font-semibold">
                                 <span>Total</span>
                                 <span className="text-luxury-red">
                                    ₹{order.payable.toFixed(2)}
                                 </span>
                              </div>
                           </div>
                        </div>

                        {/* Retry Payment Button */}
                        {!order.isPaid && (
                           <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
                              <div className="flex items-start gap-3">
                                 <CreditCard className="mt-0.5 h-5 w-5 text-yellow-600" />
                                 <div className="flex-1">
                                    <p className="font-medium text-yellow-800">
                                       Payment Incomplete
                                    </p>
                                    <p className="mt-1 text-sm text-yellow-700">
                                       Complete your payment to confirm this
                                       order.
                                    </p>
                                    <Button
                                       onClick={retryPayment}
                                       disabled={retrying}
                                       className="mt-3 bg-luxury-red hover:bg-luxury-red/90"
                                    >
                                       {retrying ? (
                                          <>
                                             <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                                             Processing...
                                          </>
                                       ) : (
                                          <>
                                             <CreditCard className="mr-2 h-4 w-4" />
                                             Pay Now
                                          </>
                                       )}
                                    </Button>
                                 </div>
                              </div>
                           </div>
                        )}
                     </div>
                  ) : (
                     <p className="text-center text-muted-foreground">
                        Order not found
                     </p>
                  )}
               </CardContent>
            </Card>
         </div>
      </div>
   )
}

export default OrderDetailPage
