import { unstable_cache } from 'next/cache'
import prisma from '@/lib/prisma'
import { CACHE_TAGS, REVALIDATE } from './index'

export const getAllBrands = unstable_cache(
   async () => {
      return prisma.brand.findMany({
         orderBy: { title: 'asc' },
      })
   },
   ['all-brands'],
   {
      tags: [CACHE_TAGS.brands],
      revalidate: REVALIDATE.brands,
   }
)
