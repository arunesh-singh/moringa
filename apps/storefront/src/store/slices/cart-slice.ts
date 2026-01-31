import { getLocalCart, writeLocalCart } from '@/lib/cart'

import type { Cart, StoreState } from '../types'

type SetState = (
   partial:
      | StoreState
      | Partial<StoreState>
      | ((state: StoreState) => StoreState | Partial<StoreState>),
   replace?: boolean
) => void

type GetState = () => StoreState

let cartSyncInterval: ReturnType<typeof setInterval> | null = null

export const createCartSlice = (set: SetState, get: GetState) => ({
   cart: null as Cart | null,
   cartLoading: true,
   hasSyncedLocalCart: false,

   fetchCart: async () => {
      const { user, authenticated } = get()

      // If authenticated, fetch from API
      if (authenticated) {
         // If user already has cart (from fetchUser), use it
         if (user?.cart) {
            set((state) => ({
               ...state,
               cart: user.cart,
               cartLoading: false,
            }))
            writeLocalCart(user.cart)
            return
         }

         // Otherwise fetch from API
         try {
            const response = await fetch('/api/cart', { cache: 'no-store' })
            if (response.ok) {
               const cart = await response.json()
               set((state) => ({
                  ...state,
                  cart,
                  cartLoading: false,
               }))
               writeLocalCart(cart)
               return
            }
         } catch (err) {
            console.error('Failed to fetch cart:', err)
         }
      }

      // Guest: use localStorage
      const localCart = getLocalCart()
      if (!localCart) {
         writeLocalCart({ items: [] })
         set((state) => ({
            ...state,
            cart: { items: [] },
            cartLoading: false,
         }))
      } else {
         set((state) => ({
            ...state,
            cart: localCart,
            cartLoading: false,
         }))
      }
   },

   refreshCart: async () => {
      const { authenticated, refreshUser, fetchCart } = get()

      if (authenticated) {
         await refreshUser()
      }
      fetchCart()
   },

   updateCart: (cart: Cart) => {
      set((state) => ({ ...state, cart }))
      writeLocalCart(cart)
   },

   syncLocalCartToDb: async () => {
      const { authenticated, hasSyncedLocalCart } = get()

      if (!authenticated) return

      const localCart = getLocalCart()
      if (!localCart?.items?.length) return

      // Only sync items that haven't been synced
      for (const item of localCart.items) {
         if (item.productId && item.count > 0) {
            try {
               await fetch('/api/cart', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                     productId: item.productId,
                     count: item.count,
                  }),
               })
            } catch (err) {
               console.error('Failed to sync cart item:', err)
            }
         }
      }

      // Refresh user to get updated cart from DB
      await get().refreshUser()

      if (!hasSyncedLocalCart) {
         set((state) => ({ ...state, hasSyncedLocalCart: true }))
      }
   },

   clearCart: async () => {
      const { authenticated } = get()

      // Clear DB cart if authenticated
      if (authenticated) {
         try {
            await fetch('/api/cart', { method: 'DELETE' })
         } catch (err) {
            console.error('Failed to clear DB cart:', err)
         }
      }

      set((state) => ({
         ...state,
         cart: { items: [] },
         cartLoading: false,
         hasSyncedLocalCart: false,
      }))
      writeLocalCart({ items: [] })
   },

   startCartSync: () => {
      if (cartSyncInterval) return // Already running

      const { authenticated, hasSyncedLocalCart, syncLocalCartToDb } = get()

      if (authenticated) {
         // Initial sync if not done yet
         if (!hasSyncedLocalCart) {
            const localCart = getLocalCart()
            if (localCart?.items?.length > 0) {
               syncLocalCartToDb()
            } else {
               set((state) => ({ ...state, hasSyncedLocalCart: true }))
            }
         }

         // Start interval (every 60 seconds)
         cartSyncInterval = setInterval(() => {
            get().syncLocalCartToDb()
         }, 60000)
      }
   },

   stopCartSync: () => {
      if (cartSyncInterval) {
         clearInterval(cartSyncInterval)
         cartSyncInterval = null
      }
   },
})
