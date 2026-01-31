'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
   Card,
   CardContent,
   CardHeader,
   CardTitle,
} from '@/components/ui/card'
import { Loader } from '@/components/ui/loader'
import { Separator } from '@/components/ui/separator'
import { useAuthenticated } from '@/hooks/useAuth'
import { cn } from '@/lib/utils'
import {
   CreditCard,
   ExternalLink,
   Hash,
   RefreshCw,
   Receipt,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { use, useEffect, useState } from 'react'
import { toast } from 'sonner'

import { UserCombobox } from '../../components/switcher'

type Payment = {
   id: string
   number: number
   status: string
   refId: string
   cardPan: string | null
   cardHash: string | null
   fee: number | null
   isSuccessful: boolean
   payable: number
   orderId: string
   createdAt: string
   order: {
      id: string
      number: number
      isPaid: boolean
   }
   provider: {
      title: string
   }
}

const PaymentDetailPage = (props: {
   params: Promise<{ paymentId: string }>
}) => {
   const params = use(props.params)
   const { authenticated } = useAuthenticated()
   const [payment, setPayment] = useState<Payment | null>(null)
   const [loading, setLoading] = useState(true)
   const [retrying, setRetrying] = useState(false)
   const pathname = usePathname()

   useEffect(() => {
      async function getPayment() {
         try {
            const response = await fetch(`/api/payments/${params.paymentId}`, {
               method: 'GET',
               cache: 'no-store',
            })

            if (response.ok) {
               const json = await response.json()
               setPayment(json)
            }
         } catch (error) {
            console.error({ error })
         } finally {
            setLoading(false)
         }
      }

      if (authenticated) getPayment()
   }, [authenticated, params.paymentId])

   async function retryPayment() {
      if (!payment) return

      setRetrying(true)
      try {
         const res = await fetch('/api/payments/initiate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
               orderId: payment.orderId,
               paymentMode: 'UPI',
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
         case 'Paid':
            return 'bg-green-500'
         case 'Processing':
            return 'bg-yellow-500'
         case 'Failed':
         case 'Denied':
            return 'bg-red-500'
         default:
            return 'bg-gray-500'
      }
   }

   const canRetry =
      payment && (payment.status === 'Failed' || payment.status === 'Processing')

   return (
      <div className="flex-col">
         <div className="flex-1">
            <div className="flex items-center justify-between">
               <UserCombobox initialValue={pathname} />
            </div>

            <Card className="my-4">
               <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                     <span className="flex items-center gap-2">
                        <Receipt className="h-5 w-5" />
                        Payment Details
                     </span>
                     {payment && (
                        <Badge className={cn(getStatusColor(payment.status))}>
                           {payment.status}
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
                  ) : payment ? (
                     <div className="space-y-6">
                        {/* Transaction Info */}
                        <div className="flex flex-wrap items-center gap-4 text-sm">
                           <div>
                              <span className="text-muted-foreground">
                                 Transaction #
                              </span>
                              <span className="ml-1 font-medium">
                                 {payment.number}
                              </span>
                           </div>
                           <Separator orientation="vertical" className="h-4" />
                           <div>
                              <span className="text-muted-foreground">Date</span>
                              <span className="ml-1 font-medium">
                                 {new Date(payment.createdAt).toLocaleDateString(
                                    'en-IN',
                                    {
                                       day: 'numeric',
                                       month: 'short',
                                       year: 'numeric',
                                    }
                                 )}
                              </span>
                           </div>
                        </div>

                        <Separator />

                        {/* Payment Details */}
                        <div>
                           <h3 className="mb-3 font-semibold">Details</h3>
                           <div className="space-y-3">
                              <div className="flex items-center justify-between rounded-lg border p-3">
                                 <div className="flex items-center gap-2">
                                    <Hash className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-muted-foreground">
                                       Reference ID
                                    </span>
                                 </div>
                                 <span className="font-mono text-sm">
                                    {payment.refId}
                                 </span>
                              </div>

                              <div className="flex items-center justify-between rounded-lg border p-3">
                                 <span className="text-muted-foreground">
                                    Amount Paid
                                 </span>
                                 <span className="font-semibold text-luxury-red">
                                    ₹{payment.payable.toFixed(2)}
                                 </span>
                              </div>

                              {payment.fee !== null && (
                                 <div className="flex items-center justify-between rounded-lg border p-3">
                                    <span className="text-muted-foreground">
                                       PG Fees
                                    </span>
                                    <span>₹{payment.fee.toFixed(2)}</span>
                                 </div>
                              )}

                              <div className="flex items-center justify-between rounded-lg border p-3">
                                 <span className="text-muted-foreground">
                                    Provider
                                 </span>
                                 <span>{payment.provider.title}</span>
                              </div>

                              {payment.cardPan && (
                                 <div className="flex items-center justify-between rounded-lg border p-3">
                                    <div className="flex items-center gap-2">
                                       <CreditCard className="h-4 w-4 text-muted-foreground" />
                                       <span className="text-muted-foreground">
                                          Card
                                       </span>
                                    </div>
                                    <span className="font-mono">
                                       {payment.cardPan}
                                    </span>
                                 </div>
                              )}
                           </div>
                        </div>

                        <Separator />

                        {/* Related Order */}
                        <div>
                           <h3 className="mb-3 font-semibold">Related Order</h3>
                           <Link
                              href={`/profile/orders/${payment.order.id}`}
                              className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/50"
                           >
                              <span>Order #{payment.order.number}</span>
                              <ExternalLink className="h-4 w-4 text-muted-foreground" />
                           </Link>
                        </div>

                        {/* Retry Payment */}
                        {canRetry && !payment.order.isPaid && (
                           <>
                              <Separator />
                              <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
                                 <div className="flex items-start gap-3">
                                    <CreditCard className="mt-0.5 h-5 w-5 text-yellow-600" />
                                    <div className="flex-1">
                                       <p className="font-medium text-yellow-800">
                                          Payment {payment.status}
                                       </p>
                                       <p className="mt-1 text-sm text-yellow-700">
                                          You can retry the payment to complete your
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
                                                Retry Payment
                                             </>
                                          )}
                                       </Button>
                                    </div>
                                 </div>
                              </div>
                           </>
                        )}
                     </div>
                  ) : (
                     <p className="text-center text-muted-foreground">
                        Payment not found
                     </p>
                  )}
               </CardContent>
            </Card>
         </div>
      </div>
   )
}

export default PaymentDetailPage
