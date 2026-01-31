import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function GET(
   req: Request,
   props: { params: Promise<{ paymentId: string }> }
) {
   try {
      const userId = req.headers.get('X-USER-ID')

      if (!userId) {
         return new NextResponse('Unauthorized', { status: 401 })
      }

      const { paymentId } = await props.params

      const payment = await prisma.payment.findUnique({
         where: {
            id: paymentId,
            userId,
         },
         include: {
            order: {
               select: {
                  id: true,
                  number: true,
                  isPaid: true,
               },
            },
            provider: {
               select: {
                  title: true,
               },
            },
         },
      })

      if (!payment) {
         return new NextResponse('Payment not found', { status: 404 })
      }

      return NextResponse.json(payment)
   } catch (error) {
      console.error('[PAYMENT_GET]', error)
      return new NextResponse('Internal error', { status: 500 })
   }
}
