import { CACHE_TAGS } from '@/lib/cache'
import prisma from '@/lib/prisma'
import { revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const updateReviewSchema = z.object({
   rating: z.number().int().min(1).max(5).optional(),
   text: z.string().min(10).max(1000).optional(),
})

export async function PATCH(
   req: Request,
   { params }: { params: Promise<{ reviewId: string }> }
) {
   try {
      const userId = req.headers.get('X-USER-ID')
      const { reviewId } = await params

      if (!userId) {
         return new NextResponse('Unauthorized', { status: 401 })
      }

      const review = await prisma.productReview.findUnique({
         where: { id: reviewId },
      })

      if (!review) {
         return NextResponse.json({ error: 'Review not found' }, { status: 404 })
      }

      if (review.userId !== userId) {
         return NextResponse.json(
            { error: 'You can only edit your own reviews' },
            { status: 403 }
         )
      }

      const body = await req.json()
      const parsed = updateReviewSchema.safeParse(body)

      if (!parsed.success) {
         return NextResponse.json(
            { error: 'Invalid input', details: parsed.error.flatten() },
            { status: 400 }
         )
      }

      const updated = await prisma.productReview.update({
         where: { id: reviewId },
         data: parsed.data,
         include: { user: { select: { name: true } } },
      })

      // Revalidate product cache
      revalidateTag(CACHE_TAGS.product(review.productId), 'default')

      return NextResponse.json(updated)
   } catch (error) {
      console.error('[REVIEW_PATCH]', error)
      return new NextResponse('Internal error', { status: 500 })
   }
}

export async function DELETE(
   req: Request,
   { params }: { params: Promise<{ reviewId: string }> }
) {
   try {
      const userId = req.headers.get('X-USER-ID')
      const { reviewId } = await params

      if (!userId) {
         return new NextResponse('Unauthorized', { status: 401 })
      }

      const review = await prisma.productReview.findUnique({
         where: { id: reviewId },
      })

      if (!review) {
         return NextResponse.json({ error: 'Review not found' }, { status: 404 })
      }

      if (review.userId !== userId) {
         return NextResponse.json(
            { error: 'You can only delete your own reviews' },
            { status: 403 }
         )
      }

      const productId = review.productId

      await prisma.productReview.delete({
         where: { id: reviewId },
      })

      // Revalidate product cache
      revalidateTag(CACHE_TAGS.product(productId), 'default')

      return NextResponse.json({ success: true })
   } catch (error) {
      console.error('[REVIEW_DELETE]', error)
      return new NextResponse('Internal error', { status: 500 })
   }
}
