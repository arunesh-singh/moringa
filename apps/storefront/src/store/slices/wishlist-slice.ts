import type { Product, StoreState } from '../types'

type SetState = (
   partial:
      | StoreState
      | Partial<StoreState>
      | ((state: StoreState) => StoreState | Partial<StoreState>),
   replace?: boolean
) => void

type GetState = () => StoreState

export const createWishlistSlice = (set: SetState, get: GetState) => ({
   wishlist: [] as Product[],
   wishlistLoading: false,

   fetchWishlist: async () => {
      const { authenticated } = get()
      if (!authenticated) {
         set((state) => ({
            ...state,
            wishlist: [],
            wishlistLoading: false,
         }))
         return
      }

      set((state) => ({ ...state, wishlistLoading: true }))

      try {
         const response = await fetch('/api/wishlist', {
            method: 'GET',
            cache: 'no-store',
         })

         const json = await response.json()

         set((state) => ({
            ...state,
            wishlist: Array.isArray(json) ? json : [],
            wishlistLoading: false,
         }))
      } catch (error) {
         console.error('Failed to fetch wishlist:', error)
         set((state) => ({
            ...state,
            wishlist: [],
            wishlistLoading: false,
         }))
      }
   },

   addToWishlist: async (productId: string) => {
      const { authenticated } = get()
      if (!authenticated) return

      set((state) => ({ ...state, wishlistLoading: true }))

      try {
         const response = await fetch('/api/wishlist', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId }),
            cache: 'no-store',
         })

         const json = await response.json()

         set((state) => ({
            ...state,
            wishlist: Array.isArray(json) ? json : state.wishlist,
            wishlistLoading: false,
         }))
      } catch (error) {
         console.error('Failed to add to wishlist:', error)
         set((state) => ({ ...state, wishlistLoading: false }))
      }
   },

   removeFromWishlist: async (productId: string) => {
      const { authenticated, wishlist } = get()
      if (!authenticated) return

      // Optimistic update - remove immediately
      const previousWishlist = wishlist
      set((state) => ({
         ...state,
         wishlist: state.wishlist.filter((p) => p.id !== productId),
      }))

      try {
         const response = await fetch('/api/wishlist', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId }),
            cache: 'no-store',
         })

         const json = await response.json()

         set((state) => ({
            ...state,
            wishlist: Array.isArray(json) ? json : state.wishlist,
         }))
      } catch (error) {
         console.error('Failed to remove from wishlist:', error)
         // Revert optimistic update on error
         set((state) => ({
            ...state,
            wishlist: previousWishlist,
         }))
      }
   },

   isInWishlist: (productId: string) => {
      return get().wishlist.some((p) => p.id === productId)
   },

   setWishlist: (wishlist: Product[]) => {
      set((state) => ({ ...state, wishlist }))
   },

   clearWishlist: () => {
      set((state) => ({
         ...state,
         wishlist: [],
         wishlistLoading: false,
      }))
   },
})
