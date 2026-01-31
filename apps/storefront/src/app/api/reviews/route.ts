import { CACHE_TAGS } from '@/lib/cache'
import prisma from '@/lib/prisma'
import { revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'
import { z } from 'zod'

const createReviewSchema = z.object({
   productId: z.string().min(1),
   rating: z.number().int().min(1).max(5),
   text: z.string().min(10).max(1000),
})

export async function POST(req: Request) {
   try {
      const userId = req.headers.get('X-USER-ID')

      if (!userId) {
         return new NextResponse('Unauthorized', { status: 401 })
      }

      const body = await req.json()
      const parsed = createReviewSchema.safeParse(body)

      if (!parsed.success) {
         return NextResponse.json(
            { error: 'Invalid input', details: parsed.error.flatten() },
            { status: 400 }
         )
      }

      const { productId, rating, text } = parsed.data

      // Check if user has purchased this product
      const hasPurchased = await prisma.orderItem.findFirst({
         where: {
            productId,
            order: {
               userId,
               isPaid: true,
            },
         },
      })

      if (!hasPurchased) {
         return NextResponse.json(
            { error: 'You must purchase this product to leave a review' },
            { status: 403 }
         )
      }

      // Check if user already reviewed this product
      const existingReview = await prisma.productReview.findUnique({
         where: {
            UniqueProductProductReview: { productId, userId },
         },
      })

      if (existingReview) {
         return NextResponse.json(
            { error: 'You have already reviewed this product' },
            { status: 409 }
         )
      }

      const review = await prisma.productReview.create({
         data: {
            product: { connect: { id: productId } },
            user: { connect: { id: userId } },
            rating,
            text,
         },
         include: { user: { select: { name: true } } },
      })

      // Revalidate product cache
      revalidateTag(CACHE_TAGS.product(productId), 'default')

      return NextResponse.json(review, { status: 201 })
   } catch (error) {
      console.error('[REVIEWS_POST]', error)
      return new NextResponse('Internal error', { status: 500 })
   }
}

export async function GET(req: Request) {
   try {
      const userId = req.headers.get('X-USER-ID')
      const { searchParams } = new URL(req.url)
      const productId = searchParams.get('productId')

      if (!productId) {
         return NextResponse.json({ error: 'productId required' }, { status: 400 })
      }

      // Get user's review if logged in
      let userReview = null
      if (userId) {
         userReview = await prisma.productReview.findUnique({
            where: {
               UniqueProductProductReview: { productId, userId },
            },
            include: { user: { select: { name: true } } },
         })
      }

      // Check if user can review (has purchased)
      let canReview = false
      if (userId) {
         const hasPurchased = await prisma.orderItem.findFirst({
            where: {
               productId,
               order: {
                  userId,
                  isPaid: true,
               },
            },
         })
         canReview = !!hasPurchased && !userReview
      }

      return NextResponse.json({ userReview, canReview })
   } catch (error) {
      console.error('[REVIEWS_GET]', error)
      return new NextResponse('Internal error', { status: 500 })
   }
}
