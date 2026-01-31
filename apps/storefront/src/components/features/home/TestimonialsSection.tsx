'use client'

import { AnimateOnScroll } from '@/components/animations/scroll-animations'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card } from '@/components/ui/card'
import {
   Carousel,
   CarouselContent,
   CarouselItem,
   CarouselNext,
   CarouselPrevious,
} from '@/components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'
import { Star } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'

interface Review {
   id: string
   text: string
   rating: number
   images?: string[]
   user: { name: string | null }
   product: { title: string; images: string[] }
}

interface TestimonialsSectionProps {
   reviews: Review[]
}

// Placeholder reviews for when no real reviews exist
const placeholderReviews = [
   {
      id: '1',
      text: "I replaced my second cup of coffee with a moringa latte and I don't get the afternoon crash anymore. The taste is earthy but pleasant.",
      rating: 5,
      images: [],
      user: { name: 'Sarah Jenkins' },
      product: {
         title: 'Moringa Leaf Powder',
         images: [
            '/img/moringa/hero.png',
         ],
      },
   },
   {
      id: '2',
      text: "Been adding this to my morning smoothie for 3 weeks. My skin looks clearer and feels more hydrated. Definitely subscribing.",
      rating: 5,
      images: [],
      user: { name: 'Marcus Lee' },
      product: {
         title: 'Moringa Leaf Powder',
         images: [
            '/img/moringa/hero.png',
         ],
      },
   },
   {
      id: '3',
      text: "I've struggled with bloating for years. This has been a game changer for my gut health. Highly recommend trying the subscription.",
      rating: 5,
      images: [],
      user: { name: 'Emily Ross' },
      product: {
         title: 'Moringa Leaf Powder',
         images: [
            '/img/moringa/hero.png',
         ],
      },
   },
   {
      id: '4',
      text: "Love that it's organic and sustainably sourced. The quality is noticeably better than other brands I've tried.",
      rating: 4,
      images: [],
      user: { name: 'Sneha Reddy' },
      product: {
         title: 'Organic Moringa Powder',
         images: [
            '/img/moringa/hero.png',
         ],
      },
   },
]

export function TestimonialsSection({ reviews }: TestimonialsSectionProps) {
   const plugin = useRef(Autoplay({ delay: 4000, stopOnInteraction: true }))
   const displayReviews = reviews.length > 0 ? reviews : placeholderReviews

   return (
      <section className="bg-luxury-bg-light dark:bg-luxury-bg-dark py-16">
         <div className="container mx-auto">
            <AnimateOnScroll>
               <div className="mb-8 text-center">
                  <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
                     What Our Customers Say
                  </h2>
                  <p className="mt-3 text-muted-foreground">
                     Real stories from our valued customers
                  </p>
               </div>
            </AnimateOnScroll>

            <Carousel
               opts={{ slidesToScroll: 1, loop: true }}
               onMouseEnter={plugin.current.stop}
               onMouseLeave={plugin.current.reset}
               plugins={[plugin.current]}
               className="w-full max-w-5xl mx-auto"
            >
               <CarouselContent className="-ml-2 md:-ml-4">
                  {displayReviews.map((review) => (
                     <CarouselItem
                        key={review.id}
                        className="pl-2 md:pl-4 basis-full md:basis-1/2"
                     >
                        <Card className="p-6 h-full">
                           <div className="flex items-start gap-4">
                              <Avatar className="h-12 w-12 shrink-0">
                                 <AvatarFallback className="bg-luxury-bronze text-white">
                                    {review.user.name
                                       ?.split(' ')
                                       .map((n) => n[0])
                                       .join('') || 'U'}
                                 </AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                 <div className="flex items-center gap-2 mb-1">
                                    <span className="font-semibold">
                                       {review.user.name || 'Customer'}
                                    </span>
                                    <div className="flex items-center">
                                       {Array.from({ length: 5 }).map((_, i) => (
                                          <Star
                                             key={i}
                                             className={`h-4 w-4 ${
                                                i < review.rating
                                                   ? 'fill-amber-400 text-amber-400'
                                                   : 'text-gray-300'
                                             }`}
                                          />
                                       ))}
                                    </div>
                                 </div>
                                 <p className="text-muted-foreground text-sm line-clamp-3">
                                    "{review.text}"
                                 </p>
                                 {review.images && review.images.length > 0 && (
                                    <div className="flex gap-2 mt-3">
                                       {review.images.slice(0, 3).map((img, i) => (
                                          <div
                                             key={i}
                                             className="relative h-16 w-16 rounded overflow-hidden"
                                          >
                                             <Image
                                                src={img}
                                                alt={`Review image ${i + 1}`}
                                                fill
                                                className="object-cover"
                                             />
                                          </div>
                                       ))}
                                    </div>
                                 )}
                                 <div className="flex items-center gap-2 mt-3 pt-3 border-t">
                                    {review.product.images[0] && (
                                       <div className="relative h-8 w-8 rounded overflow-hidden">
                                          <Image
                                             src={review.product.images[0]}
                                             alt={review.product.title}
                                             fill
                                             className="object-cover"
                                          />
                                       </div>
                                    )}
                                    <span className="text-xs text-muted-foreground truncate">
                                       {review.product.title}
                                    </span>
                                 </div>
                              </div>
                           </div>
                        </Card>
                     </CarouselItem>
                  ))}
               </CarouselContent>
               <CarouselPrevious className="left-0 lg:-left-12" />
               <CarouselNext className="right-0 lg:-right-12" />
            </Carousel>
         </div>
      </section>
   )
}
