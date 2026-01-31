'use client'

import { ImageSkeleton } from '@/components/native/icons'
import { Badge } from '@/components/ui/badge'
import { ProductWithIncludes } from '@/types/prisma'
import Image from 'next/image'
import Link from 'next/link'

export const ProductGrid = ({
   products,
}: {
   products: ProductWithIncludes[]
}) => {
   return (
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
         {products.map((product) => (
            <Product product={product} key={product.id} />
         ))}
      </div>
   )
}

export const ProductSkeletonGrid = () => {
   return (
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
         {[...Array(12)].map(() => (
            <ProductSkeleton key={Math.random()} />
         ))}
      </div>
   )
}

export const Product = ({ product }: { product: ProductWithIncludes }) => {
   const finalPrice = product?.discount > 0 ? product.price - product.discount : product.price

   return (
      <Link href={`/products/${product.id}`} className="flex flex-col gap-3 group">
         <div className="w-full bg-center bg-no-repeat aspect-3/4 bg-cover rounded-xl overflow-hidden relative">
            <Image
               src={product?.images[0]}
               alt={product.title}
               fill
               sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
               style={{ objectFit: 'cover' }}
               className="transition-transform duration-300 group-hover:scale-105"
            />
            {!product?.isAvailable && (
               <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-xs">
                  <Badge variant="secondary" className="text-sm">
                     Out of Stock
                  </Badge>
               </div>
            )}
         </div>
         <div>
            <p className="text-base font-medium group-hover:text-primary transition-colors">
               {product.title}
            </p>
            <p className="text-sm text-muted-foreground">₹{finalPrice.toFixed(2)}</p>
         </div>
      </Link>
   )
}

export function ProductSkeleton() {
   return (
      <div className="flex flex-col gap-3 animate-pulse">
         <div className="w-full aspect-3/4 bg-muted rounded-xl overflow-hidden flex items-center justify-center">
            <ImageSkeleton />
         </div>
         <div className="space-y-2">
            <div className="h-4 w-3/4 rounded bg-muted"></div>
            <div className="h-3 w-20 rounded bg-muted"></div>
         </div>
      </div>
   )
}
