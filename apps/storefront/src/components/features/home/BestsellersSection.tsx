'use client'

import {
   AnimateOnScroll,
   StaggerChildren,
   StaggerItem,
} from '@/components/animations/scroll-animations'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
   Carousel,
   CarouselContent,
   CarouselItem,
   CarouselNext,
   CarouselPrevious,
} from '@/components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'
import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'

interface Product {
   id: string
   title: string
   images: string[]
   price: number
   discount: number
   brand: { title: string }
}

interface BestsellersSectionProps {
   products: Product[]
}

export function BestsellersSection({ products }: BestsellersSectionProps) {
   const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: true }))

   if (products.length === 0) return null

   const formatPrice = (price: number) =>
      new Intl.NumberFormat('en-IN', {
         style: 'currency',
         currency: 'INR',
         maximumFractionDigits: 0,
      }).format(price)

   return (
      <section className="container mx-auto">
         <AnimateOnScroll>
            <div className="mb-8 flex items-end justify-between">
               <div>
                  <Badge className="mb-2 bg-amber-500 hover:bg-amber-500 text-white">
                     BESTSELLERS
                  </Badge>
                  <h2 className="font-serif text-3xl font-bold md:text-4xl">
                     Customer Favorites
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                     Our most loved pieces, chosen by you
                  </p>
               </div>
               <Button asChild variant="ghost" className="hidden md:flex">
                  <Link href="/products">
                     View All
                     <span className="ml-2">→</span>
                  </Link>
               </Button>
            </div>
         </AnimateOnScroll>

         <Carousel
            opts={{ slidesToScroll: 1 }}
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
            plugins={[plugin.current]}
            className="w-full"
         >
            <CarouselContent className="-ml-2 md:-ml-4">
               {products.map((product) => (
                  <CarouselItem
                     key={product.id}
                     className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                  >
                     <Link href={`/products/${product.id}`} className="group">
                        <Card className="overflow-hidden p-0 transition-all duration-300 hover:shadow-lg">
                           <div className="relative aspect-3/4 overflow-hidden">
                              <Image
                                 src={product.images[0] || '/placeholder.jpg'}
                                 alt={product.title}
                                 fill
                                 className="object-cover transition-transform duration-300 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                              <Badge className="absolute top-3 left-3 bg-amber-500 text-white text-xs">
                                 BESTSELLER
                              </Badge>
                              {product.discount > 0 && (
                                 <Badge className="absolute top-3 right-3 bg-luxury-red text-white text-xs">
                                    {formatPrice(product.discount)} OFF
                                 </Badge>
                              )}
                              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                                 <p className="text-xs uppercase tracking-wide text-white/80">
                                    {product.brand.title}
                                 </p>
                                 <h3 className="mt-1 font-serif text-lg font-bold line-clamp-2">
                                    {product.title}
                                 </h3>
                                 <div className="mt-2 flex items-center gap-2">
                                    <span className="font-semibold">
                                       {formatPrice(product.price - product.discount)}
                                    </span>
                                    {product.discount > 0 && (
                                       <span className="text-sm text-white/70 line-through">
                                          {formatPrice(product.price)}
                                       </span>
                                    )}
                                 </div>
                              </div>
                           </div>
                        </Card>
                     </Link>
                  </CarouselItem>
               ))}
            </CarouselContent>
            <CarouselPrevious className="left-0 lg:-left-12" />
            <CarouselNext className="right-0 lg:-right-12" />
         </Carousel>

         <AnimateOnScroll className="mt-8 flex justify-center md:hidden">
            <Button asChild>
               <Link href="/products">
                  View All Bestsellers
                  <span className="ml-2">→</span>
               </Link>
            </Button>
         </AnimateOnScroll>
      </section>
   )
}
