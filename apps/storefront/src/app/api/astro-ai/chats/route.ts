import prisma from '@/lib/prisma'

export async function GET(req: Request) {
   const { searchParams } = new URL(req.url)
   const anonymousId = searchParams.get('anonymousId')

   if (!anonymousId) {
      return Response.json({ error: 'Anonymous ID required' }, { status: 400 })
   }

   const chats = await prisma.astroChat.findMany({
      where: { anonymousId },
      orderBy: { updatedAt: 'desc' },
      select: {
         id: true,
         title: true,
         createdAt: true,
         updatedAt: true,
      },
   })

   return Response.json(chats)
}

export async function POST(req: Request) {
   const { anonymousId, title } = await req.json()

   if (!anonymousId) {
      return Response.json({ error: 'Anonymous ID required' }, { status: 400 })
   }

   const chat = await prisma.astroChat.create({
      data: {
         anonymousId,
         title: title || 'New Chat',
      },
   })

   return Response.json(chat)
}
