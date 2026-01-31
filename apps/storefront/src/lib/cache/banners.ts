import { unstable_cache } from 'next/cache'
import prisma from '@/lib/prisma'
import { CACHE_TAGS, REVALIDATE } from './index'

export const getAllBanners = unstable_cache(
   async () => {
      return prisma.banner.findMany()
   },
   ['all-banners'],
   {
      tags: [CACHE_TAGS.banners],
      revalidate: REVALIDATE.banners,
   }
)
