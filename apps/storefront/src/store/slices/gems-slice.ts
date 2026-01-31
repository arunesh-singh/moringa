import type { GemsSlice, GemsState } from '../types'

const CACHE_DURATION = 24 * 60 * 60 * 1000 // 24 hours in milliseconds

const initialState: GemsState = {
   recommendations: null,
   lastFetchedAt: null,
   hasHydrated: false,
   formInput: null,
}

export const createGemsSlice = (set: any, get: any): GemsSlice => ({
   ...initialState,

   setRecommendations: (data) => {
      set({
         recommendations: data,
         lastFetchedAt: Date.now(),
      })
   },

   clearRecommendations: () => {
      set({
         recommendations: null,
         lastFetchedAt: null,
      })
   },

   isRecent: () => {
      const { lastFetchedAt } = get()
      if (!lastFetchedAt) return false
      return Date.now() - lastFetchedAt < CACHE_DURATION
   },

   getTimeSinceLastFetch: () => {
      const { lastFetchedAt } = get()
      if (!lastFetchedAt) return null
      return Date.now() - lastFetchedAt
   },

   setHasHydrated: (value) => set({ hasHydrated: value }),

   setFormInput: (input) => set({ formInput: input }),
})
