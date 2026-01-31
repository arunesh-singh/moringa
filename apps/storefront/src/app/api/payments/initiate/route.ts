import {
   PaymentMode,
   calculatePgCharges,
   generateTxnId,
   initiatePayment,
} from '@/lib/easebuzz'
import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:7777'

export async function POST(req: Request) {
   try {
      const userId = req.headers.get('X-USER-ID')

      if (!userId) {
         return new NextResponse('Unauthorized', { status: 401 })
      }

      const { orderId, paymentMode = 'UPI' } = (await req.json()) as {
         orderId: string
         paymentMode?: PaymentMode
      }

      if (!orderId) {
         return new NextResponse('Order ID required', { status: 400 })
      }

      // Validate order belongs to user & is unpaid
      const order = await prisma.order.findFirst({
         where: {
            id: orderId,
            userId,
            isPaid: false,
         },
         include: {
            user: true,
         },
      })

      if (!order) {
         return new NextResponse('Order not found or already paid', {
            status: 404,
         })
      }

      // Calculate PG charges
      const pgCharges = calculatePgCharges(order.payable, paymentMode)
      const totalWithPgCharges = parseFloat(
         (order.payable + pgCharges).toFixed(2)
      )

      // Generate transaction ID
      const txnid = generateTxnId(orderId)

      // Get or create Easebuzz provider
      let provider = await prisma.paymentProvider.findFirst({
         where: { title: 'Easebuzz' },
      })

      if (!provider) {
         provider = await prisma.paymentProvider.create({
            data: {
               title: 'Easebuzz',
               description: 'Easebuzz Payment Gateway',
               websiteUrl: 'https://easebuzz.in',
               isActive: true,
            },
         })
      }

      // Create Payment record
      const payment = await prisma.payment.create({
         data: {
            refId: txnid,
            status: 'Processing',
            payable: totalWithPgCharges,
            fee: pgCharges,
            user: { connect: { id: userId } },
            order: { connect: { id: orderId } },
            provider: { connect: { id: provider.id } },
         },
      })

      // Prepare user details
      const firstname = order.user.name || 'Customer'
      const email = order.user.email || 'customer@example.com'
      const phone = order.user.phone || '9999999999'

      // Initiate payment with Easebuzz
      const result = await initiatePayment({
         txnid,
         amount: totalWithPgCharges,
         productinfo: `Order ${order.number}`,
         firstname,
         email,
         phone,
         surl: `${APP_URL}/api/payments/callback`,
         furl: `${APP_URL}/api/payments/callback`,
         udf1: orderId,
         udf2: payment.id,
         udf3: userId,
      })

      if (!result.success) {
         // Update payment status to failed
         await prisma.payment.update({
            where: { id: payment.id },
            data: { status: 'Failed' },
         })

         console.error('[PAYMENT_INITIATE] Easebuzz initiation failed', result)

         return new NextResponse(result.error || 'Payment initiation failed', {
            status: 500,
         })
      }

      return NextResponse.json({
         paymentUrl: result.paymentUrl,
         paymentId: payment.id,
         amount: totalWithPgCharges,
         pgCharges,
      })
   } catch (error) {
      console.error('[PAYMENT_INITIATE]', error)
      return new NextResponse('Internal error', { status: 500 })
   }
}
