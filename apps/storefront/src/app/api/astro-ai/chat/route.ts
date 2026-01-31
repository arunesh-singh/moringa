import prisma from '@/lib/prisma'

const ASTRO_API_URL = process.env.ASTRO_AI_API_URL || 'http://localhost:8000'

export async function POST(req: Request) {
   try {
      const { message, chatId, anonymousId } = await req.json()

      if (!message) {
         return Response.json({ error: 'Message required' }, { status: 400 })
      }

      if (!anonymousId) {
         return Response.json({ error: 'Anonymous ID required' }, { status: 400 })
      }

      // Get or create chat
      let chat = chatId
         ? await prisma.astroChat.findUnique({ where: { id: chatId } })
         : null

      if (!chat) {
         chat = await prisma.astroChat.create({
            data: {
               anonymousId,
               title: message.slice(0, 50) || 'New Chat',
            },
         })
      }

      // Save user message
      await prisma.astroChatMessage.create({
         data: {
            chatId: chat.id,
            role: 'user',
            content: message,
         },
      })

      // Direct fetch to user's server
      const response = await fetch(`${ASTRO_API_URL}/v1/chat/completions`, {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({
            messages: [{ role: 'user', content: message }],
            thread_id: chat.id,
            stream: true,
         }),
      })

      if (!response.ok) {
         throw new Error(`API error: ${response.status}`)
      }

      // Transform stream to extract content and save to DB
      const reader = response.body?.getReader()
      if (!reader) {
         throw new Error('No response body')
      }

      let fullContent = ''
      const chatIdForSave = chat.id

      const stream = new ReadableStream({
         async start(controller) {
            const decoder = new TextDecoder()

            try {
               while (true) {
                  const { done, value } = await reader.read()
                  if (done) break

                  const chunk = decoder.decode(value, { stream: true })
                  controller.enqueue(value)

                  // Parse SSE to extract content for DB save
                  const lines = chunk.split('\n')
                  for (const line of lines) {
                     if (line.startsWith('data: ') && line !== 'data: [DONE]') {
                        try {
                           const data = JSON.parse(line.slice(6))
                           const content = data.choices?.[0]?.delta?.content
                           if (content) {
                              fullContent += content
                           }
                        } catch {
                           // Skip malformed JSON
                        }
                     }
                  }
               }

               // Save assistant message after stream ends
               if (fullContent) {
                  await prisma.astroChatMessage.create({
                     data: {
                        chatId: chatIdForSave,
                        role: 'assistant',
                        content: fullContent,
                     },
                  })
               }

               controller.close()
            } catch (error) {
               controller.error(error)
            }
         },
      })

      return new Response(stream, {
         headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            Connection: 'keep-alive',
            'X-Chat-Id': chat.id,
         },
      })
   } catch (error) {
      console.error('Chat API error:', error)
      return Response.json({ error: 'Internal server error' }, { status: 500 })
   }
}
