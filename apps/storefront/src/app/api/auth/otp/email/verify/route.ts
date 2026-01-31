import { signJWT } from '@/lib/jwt'
import prisma from '@/lib/prisma'
import { getErrorResponse } from '@/lib/utils'
import { NextRequest, NextResponse } from 'next/server'
import { ZodError } from 'zod'

export async function POST(req: NextRequest) {
   try {
      const expiryMinutes = 30 * 24 * 60
      const tokenMaxAge = expiryMinutes * 60

      const { email, OTP, cart } = await req.json()

      console.log('Verifying OTP for email:', email)
      const user = await prisma.user.update({
         where: { email: email.toString().toLowerCase(), OTP },
         data: { isEmailVerified: true },
      })

      console.log('Authenticated user:', user)

      if (cart?.items?.length > 0) {
         for (const item of cart.items) {
            const { count, productId } = item

            await prisma.cart.upsert({
               where: {
                  userId: user.id,
               },
               create: {
                  user: {
                     connect: {
                        id: user.id,
                     },
                  },
               },
               update: {
                  items: {
                     upsert: {
                        where: {
                           UniqueCartItem: {
                              cartId: user.id,
                              productId,
                           },
                        },
                        update: {
                           count,
                        },
                        create: {
                           productId,
                           count,
                        },
                     },
                  },
               },
            })
         }
      }
      console.log('Cart synchronized for user:', user.email)
      const token = await signJWT(
         { sub: user.id },
         { exp: `${expiryMinutes}m` }
      )

      console.log('Generated JWT token for user:', user.email)

      const cookieOptions = {
         name: 'token',
         value: token,
         httpOnly: true,
         path: '/',
         secure: process.env.NODE_ENV !== 'development',
         maxAge: tokenMaxAge,
      }

      const response = new NextResponse(
         JSON.stringify({
            status: 'success',
            token,
         }),
         {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
         }
      )

      await Promise.all([
         response.cookies.set(cookieOptions),
         response.cookies.set({
            name: 'logged-in',
            value: 'true',
            path: '/',
            maxAge: tokenMaxAge,
         }),
      ])

      return response
   } catch (error: any) {
      if (error instanceof ZodError) {
         return getErrorResponse(400, 'failed validations', error)
      }

      return getErrorResponse(500, error.message)
   }
}
