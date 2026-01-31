import prisma from '@/lib/prisma'
import { unstable_cache } from 'next/cache'

import { CACHE_TAGS, REVALIDATE } from './index'

export const getAllCategories = unstable_cache(
   async () => {
      return prisma.category.findMany({
         orderBy: { title: 'asc' },
      })
   },
   ['all-categories'],
   {
      tags: [CACHE_TAGS.categories],
      revalidate: REVALIDATE.categories,
   }
)

export const getCategoriesWithProducts = unstable_cache(
   async (limit = 6) => {
      return prisma.category.findMany({
         where: {
            products: {
               some: {
                  images: { isEmpty: false },
               },
            },
         },
         include: {
            products: {
               where: {
                  images: { isEmpty: false },
               },
               take: 1,
               orderBy: { createdAt: 'desc' },
               select: {
                  images: true,
                  id: true,
               },
            },
            _count: {
               select: { products: true },
            },
         },
         take: limit,
         orderBy: {
            products: { _count: 'desc' },
         },
      })
   },
   ['categories-with-products'],
   {
      tags: [CACHE_TAGS.categories, CACHE_TAGS.products],
      revalidate: REVALIDATE.categories,
   }
)
