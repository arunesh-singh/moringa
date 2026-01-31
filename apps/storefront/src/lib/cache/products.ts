import { unstable_cache } from 'next/cache'
import prisma from '@/lib/prisma'
import { CACHE_TAGS, REVALIDATE } from './index'

const productInclude = {
   brand: true,
   categories: true,
} as const

// Featured products for home page (8 items)
export const getFeaturedProducts = unstable_cache(
   async () => {
      return prisma.product.findMany({
         include: productInclude,
         take: 8,
         orderBy: { createdAt: 'desc' },
      })
   },
   ['featured-products'],
   {
      tags: [CACHE_TAGS.products],
      revalidate: REVALIDATE.products,
   }
)

// Products listing with pagination and filters
interface ProductFilters {
   category?: string
   occasion?: string
   minPrice?: number
   maxPrice?: number
   page?: number
   limit?: number
}

export const getAvailableProducts = unstable_cache(
   async (filters: ProductFilters = {}) => {
      const { category, occasion, minPrice, maxPrice, page = 1, limit = 20 } = filters
      const skip = (page - 1) * limit

      const where: any = {
         isAvailable: true,
      }

      if (category) {
         where.categories = { some: { title: category } }
      }

      if (occasion) {
         where.keywords = { has: occasion }
      }

      if (minPrice !== undefined || maxPrice !== undefined) {
         where.price = {}
         if (minPrice !== undefined) where.price.gte = minPrice
         if (maxPrice !== undefined) where.price.lte = maxPrice
      }

      const [products, total] = await Promise.all([
         prisma.product.findMany({
            where,
            include: productInclude,
            orderBy: { createdAt: 'desc' },
            skip,
            take: limit,
         }),
         prisma.product.count({ where }),
      ])

      return {
         products,
         total,
         page,
         totalPages: Math.ceil(total / limit),
      }
   },
   ['available-products'],
   {
      tags: [CACHE_TAGS.products],
      revalidate: REVALIDATE.products,
   }
)

// Single product by ID - shared between generateMetadata and page
export const getCachedProductById = (productId: string) =>
   unstable_cache(
      async () => {
         return prisma.product.findUnique({
            where: { id: productId },
            include: {
               ...productInclude,
               productReviews: {
                  include: { user: true },
                  take: 10,
               },
            },
         })
      },
      [`product-${productId}`],
      {
         tags: [CACHE_TAGS.products, CACHE_TAGS.product(productId)],
         revalidate: REVALIDATE.productDetail,
      }
   )()

// Related products
export const getRelatedProducts = (
   productId: string,
   categoryIds: string[],
   relatedProductIds: string[]
) =>
   unstable_cache(
      async () => {
         return prisma.product.findMany({
            where: {
               OR: [
                  { id: { in: relatedProductIds } },
                  {
                     categories: { some: { id: { in: categoryIds } } },
                     id: { not: productId },
                  },
               ],
            },
            take: 4,
            include: productInclude,
         })
      },
      [`related-${productId}`],
      {
         tags: [CACHE_TAGS.products, CACHE_TAGS.productsRelated(productId)],
         revalidate: REVALIDATE.relatedProducts,
      }
   )()

// Bestseller products based on order count
export const getBestsellers = unstable_cache(
   async (limit = 8) => {
      // Group OrderItems by productId and count
      const bestsellers = await prisma.orderItem.groupBy({
         by: ['productId'],
         _sum: { count: true },
         orderBy: { _sum: { count: 'desc' } },
         take: limit,
      })

      if (bestsellers.length === 0) {
         // Fallback to featured products if no orders
         return prisma.product.findMany({
            where: { isAvailable: true, isFeatured: true },
            include: productInclude,
            take: limit,
            orderBy: { createdAt: 'desc' },
         })
      }

      const productIds = bestsellers.map((b) => b.productId)
      const products = await prisma.product.findMany({
         where: { id: { in: productIds }, isAvailable: true },
         include: productInclude,
      })

      // Sort by bestseller order
      return productIds
         .map((id) => products.find((p) => p.id === id))
         .filter(Boolean) as typeof products
   },
   ['bestseller-products'],
   {
      tags: [CACHE_TAGS.products],
      revalidate: REVALIDATE.products,
   }
)

// Top reviews with photos for testimonials
export const getTopReviews = unstable_cache(
   async (limit = 6) => {
      return prisma.productReview.findMany({
         where: {
            rating: { gte: 4 },
         },
         include: {
            user: { select: { name: true } },
            product: { select: { title: true, images: true } },
         },
         orderBy: [{ rating: 'desc' }, { createdAt: 'desc' }],
         take: limit,
      })
   },
   ['top-reviews'],
   {
      tags: [CACHE_TAGS.products],
      revalidate: REVALIDATE.products,
   }
)
