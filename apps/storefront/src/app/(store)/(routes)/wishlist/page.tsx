'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useUser } from '@/hooks/useUser'
import { useWishlist } from '@/hooks/useWishlist'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function Wishlist() {
   const { user, loading: userLoading } = useUser()
   const { wishlist, loading, removeFromWishlist } = useWishlist()
   const [removingId, setRemovingId] = useState<string | null>(null)
   const router = useRouter()

   useEffect(() => {
      if (!userLoading && !user) router.push('/')
   }, [user, userLoading, router])

   async function handleRemove(productId: string) {
      setRemovingId(productId)
      await removeFromWishlist(productId)
      setRemovingId(null)
   }

   if (loading || userLoading) {
      return (
         <div className="space-y-4">
            <h1 className="font-serif text-3xl font-bold">My Wishlist</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
               {[...Array(3)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                     <CardContent className="p-4">
                        <div className="aspect-square bg-muted rounded-lg mb-4" />
                        <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                        <div className="h-4 bg-muted rounded w-1/2" />
                     </CardContent>
                  </Card>
               ))}
            </div>
         </div>
      )
   }

   if (!wishlist || wishlist.length === 0) {
      return (
         <div className="space-y-4">
            <h1 className="font-serif text-3xl font-bold">My Wishlist</h1>
            <Card>
               <CardContent className="p-8 text-center">
                  <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-lg font-medium">Your wishlist is empty</p>
                  <p className="text-muted-foreground mb-4">
                     Save items you love by clicking the heart icon
                  </p>
                  <Button asChild>
                     <Link href="/products">Browse Products</Link>
                  </Button>
               </CardContent>
            </Card>
         </div>
      )
   }

   return (
      <div className="space-y-4">
         <h1 className="font-serif text-3xl font-bold">My Wishlist</h1>
         <p className="text-muted-foreground">
            {wishlist.length} item{wishlist.length !== 1 ? 's' : ''}
         </p>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {wishlist.map((product) => (
               <Card key={product.id} className="overflow-hidden">
                  <Link href={`/products/${product.id}`}>
                     <div className="aspect-square relative bg-muted">
                        {product.images?.[0] && (
                           <Image
                              src={product.images[0]}
                              alt={product.title}
                              fill
                              className="object-cover"
                           />
                        )}
                     </div>
                  </Link>
                  <CardContent className="p-4">
                     <Link href={`/products/${product.id}`}>
                        <h3 className="font-medium hover:underline line-clamp-1">
                           {product.title}
                        </h3>
                     </Link>
                     <p className="text-lg font-bold mt-1">
                        ₹{product.price - product.discount}
                        {product.discount > 0 && (
                           <span className="text-sm text-muted-foreground line-through ml-2">
                              ₹{product.price}
                           </span>
                        )}
                     </p>
                     <div className="flex gap-2 mt-3">
                        <Button
                           variant="outline"
                           size="sm"
                           className="flex-1"
                           onClick={() => handleRemove(product.id)}
                           disabled={removingId === product.id}
                        >
                           <Trash2 className="h-4 w-4 mr-1" />
                           {removingId === product.id
                              ? 'Removing...'
                              : 'Remove'}
                        </Button>
                        <Button asChild size="sm" className="flex-1">
                           <Link href={`/products/${product.id}`}>
                              <ShoppingBag className="h-4 w-4 mr-1" />
                              View
                           </Link>
                        </Button>
                     </div>
                  </CardContent>
               </Card>
            ))}
         </div>
      </div>
   )
}
