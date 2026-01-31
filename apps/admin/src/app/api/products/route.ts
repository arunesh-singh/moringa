import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
   try {
      const userId = req.headers.get('X-USER-ID')

      if (!userId) {
         return new NextResponse('Unauthorized', { status: 401 })
      }

      const body = await req.json()
      const data = body.data ?? body

      const {
         title,
         description,
         images,
         price,
         discount,
         stock,
         categoryId,
         brandId,
         keywords,
         isFeatured,
         isAvailable,
      } = data

      if (!title) {
         return new NextResponse('Title is required', { status: 400 })
      }

      if (!brandId) {
         return new NextResponse('Brand is required', { status: 400 })
      }

      if (!categoryId) {
         return new NextResponse('Category is required', { status: 400 })
      }

      const product = await prisma.product.create({
         data: {
            title,
            description: description || '',
            images: images || [],
            price: price || 0,
            discount: discount || 0,
            stock: stock || 0,
            keywords: keywords || [],
            isFeatured: isFeatured || false,
            isAvailable: isAvailable || false,
            brand: {
               connect: { id: brandId },
            },
            categories: {
               connect: [{ id: categoryId }],
            },
         },
      })

      return NextResponse.json(product)
   } catch (error) {
      console.error('[PRODUCTS_POST]', error)
      return new NextResponse('Internal error', { status: 500 })
   }
}

export async function GET(req: Request) {
   try {
      const userId = req.headers.get('X-USER-ID')

      if (!userId) {
         return new NextResponse('Unauthorized', { status: 401 })
      }

      const { searchParams } = new URL(req.url)
      const categoryId = searchParams.get('categoryId') || undefined
      const isFeatured = searchParams.get('isFeatured')

      const products = await prisma.product.findMany({
         include: {
            orders: true,
            categories: true,
            brand: true,
         },
         where: {
            ...(categoryId && {
               categories: {
                  some: { id: categoryId },
               },
            }),
            ...(isFeatured !== null && {
               isFeatured: isFeatured === 'true',
            }),
         },
         orderBy: {
            createdAt: 'desc',
         },
      })

      return NextResponse.json(products)
   } catch (error) {
      console.error('[PRODUCTS_GET]', error)
      return new NextResponse('Internal error', { status: 500 })
   }
}
