import { create } from 'zustand'
import { devtools, persist, subscribeWithSelector } from 'zustand/middleware'

import { createAuthSlice } from './slices/auth-slice'
import { createCartSlice } from './slices/cart-slice'
import { createGemsSlice } from './slices/gems-slice'
import { createUserSlice } from './slices/user-slice'
import { createWishlistSlice } from './slices/wishlist-slice'
import type { StoreState } from './types'

export const useStore = create<StoreState>()(
   devtools(
      persist(
         subscribeWithSelector((set, get, api) => ({
            ...createAuthSlice(set, get),
            ...createUserSlice(set, get),
            ...createCartSlice(set, get),
            ...createWishlistSlice(set, get),
            ...createGemsSlice(set, get),
         })),
         {
            name: 'app-store',
            partialize: (state) => ({
               // Only persist cart for guests (not authenticated users)
               cart: state.authenticated ? undefined : state.cart,
               // Persist gems recommendations and form input
               recommendations: state.recommendations,
               lastFetchedAt: state.lastFetchedAt,
               formInput: state.formInput,
            }),
            onRehydrateStorage: () => (state) => {
               if (state) state.setHasHydrated(true)
            },
         }
      ),
      { enabled: process.env.NODE_ENV === 'development' }
   )
)

// Subscribe to auth changes
useStore.subscribe(
   (state) => state.authenticated,
   (authenticated, prevAuthenticated) => {
      if (authenticated && !prevAuthenticated) {
         // User just logged in
         useStore.getState().fetchUser()
         useStore.getState().fetchWishlist()
         useStore.getState().startCartSync()
      } else if (!authenticated && prevAuthenticated) {
         // User just logged out
         useStore.getState().clearUser()
         useStore.getState().clearCart()
         useStore.getState().clearWishlist()
         useStore.getState().stopCartSync()
      }
   }
)

// Subscribe to user changes to sync cart
useStore.subscribe(
   (state) => state.user,
   (user) => {
      if (user?.cart) {
         useStore.getState().updateCart(user.cart)
      }
      if (user?.wishlist) {
         useStore.getState().setWishlist(user.wishlist)
      }
   }
)

// Re-export types
export type { StoreState } from './types'
