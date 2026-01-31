'use client'

import { useStore } from '@/store'

export function useAuthenticated() {
   const authenticated = useStore((state) => state.authenticated)
   const loading = useStore((state) => state.authLoading)

   return {
      authenticated: authenticated ?? false,
      loading,
      isReady: !loading,
   }
}
