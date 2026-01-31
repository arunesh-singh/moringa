import { useStore } from '@/store'

export const useWishlist = () => {
   const wishlist = useStore((state) => state.wishlist)
   const loading = useStore((state) => state.wishlistLoading)
   const addToWishlist = useStore((state) => state.addToWishlist)
   const removeFromWishlist = useStore((state) => state.removeFromWishlist)
   const isInWishlist = useStore((state) => state.isInWishlist)
   const fetchWishlist = useStore((state) => state.fetchWishlist)

   return {
      wishlist,
      loading,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      fetchWishlist,
   }
}
