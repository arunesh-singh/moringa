'use client'

import { AnimateOnScroll } from '@/components/animations/scroll-animations'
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

const occasions = [
   {
      id: 'wedding',
      title: 'Wedding',
      image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=400&h=500&fit=crop',
      description: 'Bridal & wedding jewelry',
   },
   {
      id: 'engagement',
      title: 'Engagement',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=500&fit=crop',
      description: 'Rings & proposal sets',
   },
   {
      id: 'birthday',
      title: 'Birthday',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop',
      description: 'Perfect birthday gifts',
   },
   {
      id: 'anniversary',
      title: 'Anniversary',
      image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=400&h=500&fit=crop',
      description: 'Celebrate milestones',
   },
   {
      id: 'daily-wear',
      title: 'Daily Wear',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop',
      description: 'Everyday elegance',
   },
   {
      id: 'gifting',
      title: 'Gifting',
      image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=400&h=500&fit=crop',
      description: 'Thoughtful presents',
   },
]

export function ShopByOccasionSection() {
   const plugin = useRef(Autoplay({ delay: 2500, stopOnInteraction: true }))

   return (
      <section className="container mx-auto">
         <AnimateOnScroll>
            <div className="mb-8 text-center">
               <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
                  Shop by Occasion
               </h2>
               <p className="mt-3 text-muted-foreground">
                  Find the perfect piece for every moment
               </p>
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
               {occasions.map((occasion) => (
                  <CarouselItem
                     key={occasion.id}
                     className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                  >
                     <Link
                        href={`/products?occasion=${occasion.id}`}
                        className="group block"
                     >
                        <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg py-0">
                           <div className="relative aspect-4/5 overflow-hidden">
                              <Image
                                 src={occasion.image}
                                 alt={occasion.title}
                                 fill
                                 className="object-cover w-full h-full  transition-transform duration-300 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                                 <h3 className="font-serif text-lg font-bold">
                                    {occasion.title}
                                 </h3>
                                 <p className="mt-0.5 text-xs text-white/80">
                                    {occasion.description}
                                 </p>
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
      </section>
   )
}
