import type { StoreState, User } from '../types'

type SetState = (
   partial:
      | StoreState
      | Partial<StoreState>
      | ((state: StoreState) => StoreState | Partial<StoreState>),
   replace?: boolean
) => void

type GetState = () => StoreState

export const createUserSlice = (set: SetState, get: GetState) => ({
   user: null as User | null,
   userLoading: true,

   fetchUser: async () => {
      const { authenticated } = get()
      if (!authenticated) {
         set((state) => ({ ...state, userLoading: false }))
         return
      }

      set((state) => ({ ...state, userLoading: true }))

      try {
         const response = await fetch('/api/profile', { cache: 'no-store' })
         const json = await response.json()

         if (json && typeof json === 'object' && json.id) {
            set((state) => ({
               ...state,
               user: json,
               userLoading: false,
            }))

            // Sync wishlist from user if available
            if (json.wishlist) {
               set((state) => ({
                  ...state,
                  wishlist: json.wishlist,
               }))
            }

            // Sync cart from user if available
            if (json.cart) {
               set((state) => ({
                  ...state,
                  cart: json.cart,
                  cartLoading: false,
               }))
            }
         } else {
            set((state) => ({ ...state, userLoading: false }))
         }
      } catch (error) {
         console.error('Failed to fetch user:', error)
         set((state) => ({ ...state, userLoading: false }))
      }
   },

   refreshUser: async () => {
      await get().fetchUser()
   },

   setUser: (user: User | null) => {
      set((state) => ({ ...state, user }))
   },

   clearUser: () => {
      set((state) => ({
         ...state,
         user: null,
         userLoading: false,
      }))
   },
})
