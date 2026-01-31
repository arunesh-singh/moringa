import { verifyCallbackHash, EasebuzzCallbackData } from '@/lib/easebuzz'
import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
   try {
      // Parse form-urlencoded body
      const formData = await req.formData()
      const data: EasebuzzCallbackData = {
         txnid: formData.get('txnid') as string,
         amount: formData.get('amount') as string,
         productinfo: formData.get('productinfo') as string,
         firstname: formData.get('firstname') as string,
         email: formData.get('email') as string,
         phone: formData.get('phone') as string,
         status: formData.get('status') as EasebuzzCallbackData['status'],
         hash: formData.get('hash') as string,
         error_Message: formData.get('error_Message') as string,
         bank_ref_num: formData.get('bank_ref_num') as string,
         bankcode: formData.get('bankcode') as string,
         cardnum: formData.get('cardnum') as string,
         easepayid: formData.get('easepayid') as string,
         mode: formData.get('mode') as string,
         udf1: formData.get('udf1') as string, // orderId
         udf2: formData.get('udf2') as string, // paymentId
         udf3: formData.get('udf3') as string, // userId
         udf4: formData.get('udf4') as string,
         udf5: formData.get('udf5') as string,
         udf6: formData.get('udf6') as string,
         udf7: formData.get('udf7') as string,
         udf8: formData.get('udf8') as string,
         udf9: formData.get('udf9') as string,
         udf10: formData.get('udf10') as string,
      }

      // Verify hash - fail silently if invalid (security)
      if (!verifyCallbackHash(data)) {
         console.error('[PAYMENT_CALLBACK] Hash verification failed', {
            txnid: data.txnid,
         })
         return NextResponse.redirect(
            new URL('/profile/orders?payment=failed&reason=invalid', req.url),
            { status: 303 }
         )
      }

      // Find Payment by refId (txnid)
      const payment = await prisma.payment.findUnique({
         where: { refId: data.txnid },
         include: { order: true },
      })

      if (!payment) {
         console.error('[PAYMENT_CALLBACK] Payment not found', {
            txnid: data.txnid,
         })
         return NextResponse.redirect(
            new URL('/profile/orders?payment=failed&reason=notfound', req.url),
            { status: 303 }
         )
      }

      // Validate amount matches (security against tampering)
      const callbackAmount = parseFloat(data.amount)
      if (Math.abs(callbackAmount - payment.payable) > 0.01) {
         console.error('[PAYMENT_CALLBACK] Amount mismatch', {
            expected: payment.payable,
            received: callbackAmount,
         })
         return NextResponse.redirect(
            new URL(`/profile/orders/${payment.orderId}?payment=failed&reason=amount`, req.url),
            { status: 303 }
         )
      }

      // Validate userId (IDOR protection)
      if (data.udf3 !== payment.userId) {
         console.error('[PAYMENT_CALLBACK] User mismatch', {
            expected: payment.userId,
            received: data.udf3,
         })
         return NextResponse.redirect(
            new URL('/profile/orders?payment=failed&reason=invalid', req.url),
            { status: 303 }
         )
      }

      // Idempotency: only update if currently Processing
      if (payment.status !== 'Processing') {
         // Already processed, just redirect
         const redirectStatus = payment.isSuccessful ? 'success' : 'failed'
         return NextResponse.redirect(
            new URL(`/profile/orders/${payment.orderId}?payment=${redirectStatus}`, req.url),
            { status: 303 }
         )
      }

      // Map Easebuzz status to our PaymentStatusEnum
      const isSuccess = data.status === 'success'
      const newStatus = isSuccess ? 'Paid' : 'Failed'

      // Update Payment and Order in transaction
      await prisma.$transaction(async (tx) => {
         // Update Payment
         await tx.payment.update({
            where: { id: payment.id },
            data: {
               status: newStatus,
               isSuccessful: isSuccess,
               cardPan: data.cardnum || null,
               cardHash: data.bank_ref_num || null,
            },
         })

         // Update Order isPaid status
         if (isSuccess) {
            await tx.order.update({
               where: { id: payment.orderId },
               data: { isPaid: true },
            })

            // Clear cart after successful payment (items first due to FK)
            await tx.cartItem.deleteMany({
               where: { cartId: payment.userId },
            })
            await tx.cart.deleteMany({
               where: { userId: payment.userId },
            })
         }
      })

      // Redirect to order page with status (303 forces GET)
      const redirectStatus = isSuccess ? 'success' : 'failed'
      return NextResponse.redirect(
         new URL(`/profile/orders/${payment.orderId}?payment=${redirectStatus}`, req.url),
         { status: 303 }
      )
   } catch (error) {
      console.error('[PAYMENT_CALLBACK]', error)
      return NextResponse.redirect(
         new URL('/profile/orders?payment=failed&reason=error', req.url),
         { status: 303 }
      )
   }
}
