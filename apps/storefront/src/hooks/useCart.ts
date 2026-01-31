import { useStore } from '@/store'

export const useCart = () => {
   const cart = useStore((state) => state.cart)
   const loading = useStore((state) => state.cartLoading)
   const refreshCart = useStore((state) => state.refreshCart)
   const updateCart = useStore((state) => state.updateCart)

   // Alias for backward compatibility
   const dispatchCart = updateCart

   return { cart, loading, refreshCart, dispatchCart, updateCart }
}

// Alias for backward compatibility
export const useCartContext = useCart
