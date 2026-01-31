// Product type (from Prisma schema)
export interface Product {
   id: string
   title: string
   description?: string | null
   images: string[]
   keywords: string[]
   price: number
   discount: number
   stock: number
   isPhysical: boolean
   isAvailable: boolean
   isFeatured: boolean
   brandId: string
   createdAt: Date
   updatedAt: Date
   brand?: {
      id: string
      title: string
      description?: string | null
      logo?: string | null
   }
   categories?: {
      id: string
      title: string
      description?: string | null
   }[]
}

// Cart types
export interface CartItem {
   productId: string
   count: number
   product?: Product
}

export interface Cart {
   userId?: string
   items: CartItem[]
   createdAt?: Date
   updatedAt?: Date
}

// User type (from Prisma schema)
export interface User {
   id: string
   email?: string | null
   phone?: string | null
   name?: string | null
   birthday?: string | null
   isBanned: boolean
   isEmailVerified: boolean
   isPhoneVerified: boolean
   isEmailSubscribed: boolean
   isPhoneSubscribed: boolean
   createdAt: Date
   updatedAt: Date
   cart?: Cart | null
   wishlist?: Product[]
}

// Auth slice
export interface AuthState {
   authenticated: boolean | null
   authLoading: boolean
}

export interface AuthActions {
   checkAuth: () => void
   setAuthenticated: (value: boolean) => void
}

export type AuthSlice = AuthState & AuthActions

// User slice
export interface UserState {
   user: User | null
   userLoading: boolean
}

export interface UserActions {
   fetchUser: () => Promise<void>
   refreshUser: () => Promise<void>
   setUser: (user: User | null) => void
   clearUser: () => void
}

export type UserSlice = UserState & UserActions

// Cart slice
export interface CartState {
   cart: Cart | null
   cartLoading: boolean
   hasSyncedLocalCart: boolean
}

export interface CartActions {
   fetchCart: () => Promise<void>
   refreshCart: () => Promise<void>
   updateCart: (cart: Cart) => void
   syncLocalCartToDb: () => Promise<void>
   clearCart: () => Promise<void>
   startCartSync: () => void
   stopCartSync: () => void
}

export type CartSlice = CartState & CartActions

// Wishlist slice
export interface WishlistState {
   wishlist: Product[]
   wishlistLoading: boolean
}

export interface WishlistActions {
   fetchWishlist: () => Promise<void>
   addToWishlist: (productId: string) => Promise<void>
   removeFromWishlist: (productId: string) => Promise<void>
   isInWishlist: (productId: string) => boolean
   setWishlist: (wishlist: Product[]) => void
   clearWishlist: () => void
}

export type WishlistSlice = WishlistState & WishlistActions

// Gems types
export interface GemProduct {
   id: string
   title: string
   images: string[]
   price: number
   discount: number
   brand: { title: string } | null
}

export interface GemRecommendation {
   name: string
   gem_key?: string
   semi_gem?: string
   wear_finger?: string
   weight_caret?: string
   wear_metal?: string
   wear_day?: string
   gem_deity?: string
   product?: GemProduct | null
}

export interface GemsApiResponse {
   LIFE?: GemRecommendation
   BENEFIC?: GemRecommendation
   LUCKY?: GemRecommendation
}

export interface GemsFormInput {
   birthdate: string // ISO string for serialization
   birthTime: string
   latitude: string
   longitude: string
   timezone: string
   locationName?: string
}

export interface GemsState {
   recommendations: GemsApiResponse | null
   lastFetchedAt: number | null
   hasHydrated: boolean
   formInput: GemsFormInput | null
}

export interface GemsActions {
   setRecommendations: (data: GemsApiResponse) => void
   clearRecommendations: () => void
   isRecent: () => boolean
   getTimeSinceLastFetch: () => number | null
   setHasHydrated: (value: boolean) => void
   setFormInput: (input: GemsFormInput) => void
}

export type GemsSlice = GemsState & GemsActions

// Combined store state
export type StoreState = AuthSlice & UserSlice & CartSlice & WishlistSlice & GemsSlice
