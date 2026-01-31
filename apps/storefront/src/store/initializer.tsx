'use client'

import { useStore } from '@/store'
import { useEffect } from 'react'

export function StoreInitializer() {
   const checkAuth = useStore((state) => state.checkAuth)
   const fetchCart = useStore((state) => state.fetchCart)
   const authenticated = useStore((state) => state.authenticated)

   useEffect(() => {
      checkAuth()
   }, [checkAuth])

   // Only fetch cart for guests - authenticated users get cart from fetchUser
   useEffect(() => {
      if (authenticated === false) {
         fetchCart()
      }
   }, [authenticated, fetchCart])

   return null
}
