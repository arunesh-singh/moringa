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
         udf1: formData.get('udf1') as string,
         udf2: formData.get('udf2') as string,
         udf3: formData.get('udf3') as string,
         udf4: formData.get('udf4') as string,
         udf5: formData.get('udf5') as string,
         udf6: formData.get('udf6') as string,
         udf7: formData.get('udf7') as string,
         udf8: formData.get('udf8') as string,
         udf9: formData.get('udf9') as string,
         udf10: formData.get('udf10') as string,
      }

      // Verify hash - always return 200 to webhook but log error
      if (!verifyCallbackHash(data)) {
         console.error('[PAYMENT_WEBHOOK] Hash verification failed', {
            txnid: data.txnid,
         })
         return NextResponse.json({ success: true })
      }

      // Find Payment by refId
      const payment = await prisma.payment.findUnique({
         where: { refId: data.txnid },
      })

      if (!payment) {
         console.error('[PAYMENT_WEBHOOK] Payment not found', {
            txnid: data.txnid,
         })
         return NextResponse.json({ success: true })
      }

      // Validate amount
      const callbackAmount = parseFloat(data.amount)
      if (Math.abs(callbackAmount - payment.payable) > 0.01) {
         console.error('[PAYMENT_WEBHOOK] Amount mismatch', {
            expected: payment.payable,
            received: callbackAmount,
         })
         return NextResponse.json({ success: true })
      }

      // Idempotency check
      if (payment.status !== 'Processing') {
         return NextResponse.json({ success: true })
      }

      const isSuccess = data.status === 'success'
      const newStatus = isSuccess ? 'Paid' : 'Failed'

      await prisma.$transaction(async (tx) => {
         await tx.payment.update({
            where: { id: payment.id },
            data: {
               status: newStatus,
               isSuccessful: isSuccess,
               cardPan: data.cardnum || null,
               cardHash: data.bank_ref_num || null,
            },
         })

         if (isSuccess) {
            await tx.order.update({
               where: { id: payment.orderId },
               data: { isPaid: true },
            })

            await tx.cart.deleteMany({
               where: { userId: payment.userId },
            })
         }
      })

      // Always return 200 OK to webhook
      return NextResponse.json({ success: true })
   } catch (error) {
      console.error('[PAYMENT_WEBHOOK]', error)
      // Always return 200 OK to prevent retries
      return NextResponse.json({ success: true })
   }
}
