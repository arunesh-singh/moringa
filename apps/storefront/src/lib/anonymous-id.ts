const STORAGE_KEY = 'astro-ai-anonymous-id'

export function getAnonymousId(): string {
   if (typeof window === 'undefined') return ''

   let id = localStorage.getItem(STORAGE_KEY)
   if (!id) {
      id = crypto.randomUUID()
      localStorage.setItem(STORAGE_KEY, id)
   }
   return id
}

export function clearAnonymousId(): void {
   if (typeof window === 'undefined') return
   localStorage.removeItem(STORAGE_KEY)
}
