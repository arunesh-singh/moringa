import { useStore } from '@/store'

export const useUser = () => {
   const user = useStore((state) => state.user)
   const loading = useStore((state) => state.userLoading)
   const refreshUser = useStore((state) => state.refreshUser)

   return { user, loading, refreshUser }
}

// Alias for backward compatibility
export const useUserContext = useUser
