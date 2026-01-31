import prisma from '@/lib/prisma'

export async function GET(
   req: Request,
   { params }: { params: Promise<{ chatId: string }> }
) {
   const { chatId } = await params

   const chat = await prisma.astroChat.findUnique({
      where: { id: chatId },
      include: {
         messages: {
            orderBy: { createdAt: 'asc' },
         },
      },
   })

   if (!chat) {
      return Response.json({ error: 'Chat not found' }, { status: 404 })
   }

   return Response.json(chat)
}

export async function DELETE(
   req: Request,
   { params }: { params: Promise<{ chatId: string }> }
) {
   const { chatId } = await params

   await prisma.astroChat.delete({
      where: { id: chatId },
   })

   return Response.json({ success: true })
}
