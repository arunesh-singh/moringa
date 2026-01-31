'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Loader } from '@/components/ui/loader'
import { useAuthenticated } from '@/hooks/useAuth'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { UserCombobox } from '../components/switcher'
import type { PaymentColumn } from './components/table'
import { PaymentsTable } from './components/table'

export default function PaymentsPage() {
   const { authenticated } = useAuthenticated()
   const [payments, setPayments] = useState(null)
   const pathname = usePathname()

   useEffect(() => {
      async function getPayments() {
         try {
            const response = await fetch(`/api/payments`, {
               method: 'GET',
               cache: 'no-store',
            })

            const json = await response.json()
            setPayments(json)
         } catch (error) {
            console.error({ error })
         }
      }

      if (authenticated) getPayments()
   }, [authenticated])

   return (
      <div className="flex-col">
         <div className="flex-1 ">
            <div className="flex items-center justify-between">
               <UserCombobox initialValue={pathname} />
            </div>
            {payments ? (
               <PaymentSection payments={payments} />
            ) : (
               <Card className="my-4 bg-muted-foreground/5">
                  <CardContent>
                     <div className="h-[20vh]">
                        <div className="my-4 flex h-full items-center justify-center">
                           <Loader />
                        </div>
                     </div>
                  </CardContent>
               </Card>
            )}
         </div>
      </div>
   )
}

function PaymentSection({ payments }) {
   const formattedPayments: PaymentColumn[] = payments.map((payment) => ({
      id: payment.id,
      number: `TXN #${payment.number}`,
      status: payment.status,
      payable: '₹' + payment.payable.toFixed(2),
      orderId: payment.orderId,
      orderNumber: `Order #${payment.order?.number}`,
      date: new Date(payment.createdAt).toLocaleDateString('en-IN', {
         day: 'numeric',
         month: 'short',
         year: 'numeric',
      }),
   }))

   return <PaymentsTable data={formattedPayments} />
}
