import { revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
   try {
      const { secret, tags } = await req.json()

      if (secret !== process.env.REVALIDATE_SECRET) {
         return NextResponse.json({ error: 'Invalid secret' }, { status: 401 })
      }

      if (!tags || !Array.isArray(tags)) {
         return NextResponse.json({ error: 'Tags required' }, { status: 400 })
      }

      for (const tag of tags) {
         revalidateTag(tag, 'default')
      }

      return NextResponse.json({ revalidated: true, tags })
   } catch (error) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
   }
}
