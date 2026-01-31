import type { StoreState } from '../types'

type SetState = (
   partial:
      | StoreState
      | Partial<StoreState>
      | ((state: StoreState) => StoreState | Partial<StoreState>),
   replace?: boolean
) => void

type GetState = () => StoreState

export const createAuthSlice = (set: SetState, get: GetState) => ({
   authenticated: null as boolean | null,
   authLoading: true,

   checkAuth: () => {
      try {
         if (typeof window !== 'undefined') {
            const cookies = document.cookie.split(';')
            const loggedInCookie = cookies.find((cookie) =>
               cookie.trim().startsWith('logged-in')
            )
            const isLoggedIn = loggedInCookie?.split('=')[1] === 'true'

            set((state) => ({
               ...state,
               authenticated: isLoggedIn ?? false,
               authLoading: false,
            }))
         }
      } catch (error) {
         console.error('Auth check failed:', error)
         set((state) => ({
            ...state,
            authenticated: false,
            authLoading: false,
         }))
      }
   },

   setAuthenticated: (value: boolean) => {
      set((state) => ({
         ...state,
         authenticated: value,
         authLoading: false,
      }))
   },
})
