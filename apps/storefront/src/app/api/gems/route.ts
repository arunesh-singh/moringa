import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
   console.log('GEMS API Route Invoked')
   try {
      const { day, month, year, hour, min, lat, lon, tzone } = await req.json()

      const userId = process.env.ASTROLOGY_API_USER_ID
      const apiKey = process.env.ASTROLOGY_API_KEY

      if (!userId || !apiKey) {
         return NextResponse.json(
            { error: 'API credentials not configured' },
            { status: 500 }
         )
      }

      const auth = Buffer.from(`${userId}:${apiKey}`).toString('base64')

      const response = await fetch(
         'https://json.astrologyapi.com/v1/basic_gem_suggestion',
         {
            method: 'POST',
            headers: {
               Authorization: `Basic ${auth}`,
               'Content-Type': 'application/json',
            },
            body: JSON.stringify({
               day,
               month,
               year,
               hour,
               min,
               lat,
               lon,
               tzone,
            }),
         }
      )

      if (!response.ok) {
         const errorText = await response.text()
         console.error('[GEMS_API_ERROR]', errorText)
         return NextResponse.json(
            { error: 'Failed to fetch gem recommendations' },
            { status: response.status }
         )
      }

      const data = await response.json()

      // Extract all gem_keys from the response (LIFE, BENEFIC, LUCKY)
      const gemKeys: string[] = []
      if (data.LIFE?.gem_key) gemKeys.push(data.LIFE.gem_key.toLowerCase())
      if (data.BENEFIC?.gem_key)
         gemKeys.push(data.BENEFIC.gem_key.toLowerCase())
      if (data.LUCKY?.gem_key) gemKeys.push(data.LUCKY.gem_key.toLowerCase())

      // Query products that have matching keywords
      const products = await prisma.product.findMany({
         where: {
            keywords: { hasSome: gemKeys },
            isAvailable: true,
         },
         include: {
            brand: true,
         },
      })

      // Map gem_key to first matching product
      const gemProductMap: Record<
         string,
         {
            id: string
            title: string
            images: string[]
            price: number
            discount: number
            brand: { title: string } | null
         }
      > = {}

      gemKeys.forEach((gemKey) => {
         const matchingProduct = products.find((product) =>
            product.keywords.some((kw) => kw.toLowerCase() === gemKey)
         )
         if (matchingProduct) {
            gemProductMap[gemKey] = {
               id: matchingProduct.id,
               title: matchingProduct.title,
               images: matchingProduct.images,
               price: matchingProduct.price,
               discount: matchingProduct.discount,
               brand: matchingProduct.brand
                  ? { title: matchingProduct.brand.title }
                  : null,
            }
         }
      })

      // Merge product data into the response
      const enrichedData = {
         LIFE: data.LIFE
            ? {
                 ...data.LIFE,
                 product:
                    gemProductMap[data.LIFE.gem_key?.toLowerCase()] || null,
              }
            : undefined,
         BENEFIC: data.BENEFIC
            ? {
                 ...data.BENEFIC,
                 product:
                    gemProductMap[data.BENEFIC.gem_key?.toLowerCase()] || null,
              }
            : undefined,
         LUCKY: data.LUCKY
            ? {
                 ...data.LUCKY,
                 product:
                    gemProductMap[data.LUCKY.gem_key?.toLowerCase()] || null,
              }
            : undefined,
      }

      return NextResponse.json(enrichedData)
   } catch (error) {
      console.error('[GEMS_API_ERROR]', error)
      return NextResponse.json(
         { error: 'Internal server error' },
         { status: 500 }
      )
   }
}
