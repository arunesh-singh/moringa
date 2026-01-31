'use client'

import {
   AnimateOnScroll,
   StaggerChildren,
   StaggerItem,
   fadeUp,
   slideFromLeft,
   slideFromRight,
} from '@/components/animations/scroll-animations'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Crown, Gift, Heart, Sparkles, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const recipients = [
   {
      id: 'for-her',
      title: 'For Her',
      image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=300&h=400&fit=crop',
      icon: Heart,
      color: 'text-pink-500',
   },
   {
      id: 'for-him',
      title: 'For Him',
      image: 'https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=300&h=400&fit=crop',
      icon: Crown,
      color: 'text-blue-500',
   },
   {
      id: 'for-mom',
      title: 'For Mom',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&h=400&fit=crop',
      icon: Heart,
      color: 'text-rose-500',
   },
   {
      id: 'for-dad',
      title: 'For Dad',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=300&h=400&fit=crop',
      icon: Crown,
      color: 'text-amber-600',
   },
   {
      id: 'for-friends',
      title: 'For Friends',
      image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=300&h=400&fit=crop',
      icon: Users,
      color: 'text-purple-500',
   },
]

const priceTiers = [
   {
      id: 'under-5k',
      title: 'Under ₹5,000',
      subtitle: 'Thoughtful gifts',
      maxPrice: 5000,
      gradient: 'from-emerald-400 to-teal-500',
   },
   {
      id: 'under-10k',
      title: 'Under ₹10,000',
      subtitle: 'Special occasions',
      maxPrice: 10000,
      gradient: 'from-blue-400 to-indigo-500',
   },
   {
      id: 'luxury',
      title: 'Luxury Gifts',
      subtitle: 'Premium collection',
      minPrice: 50000,
      gradient: 'from-amber-400 to-orange-500',
   },
]

export function GiftingGuideSection() {
   return (
      <section className="container mx-auto">
         <AnimateOnScroll>
            <div className="mb-8 text-center">
               <Badge className="mb-3 bg-luxury-red hover:bg-luxury-red text-white">
                  <Gift className="h-3 w-3 mr-1" />
                  GIFTING GUIDE
               </Badge>
               <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
                  Find the Perfect Gift
               </h2>
               <p className="mt-3 text-muted-foreground">
                  Curated collections for everyone special
               </p>
            </div>
         </AnimateOnScroll>

         <StaggerChildren
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-8"
            staggerDelay={0.1}
         >
            {recipients.map((recipient) => (
               <StaggerItem key={recipient.id} variants={fadeUp}>
                  <Link
                     href={`/products?giftFor=${recipient.id}`}
                     className="group block"
                  >
                     <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg py-0">
                        <div className="relative aspect-3/4 overflow-hidden">
                           <Image
                              src={recipient.image}
                              alt={recipient.title}
                              fill
                              className="object-cover transition-transform duration-300 group-hover:scale-110"
                           />
                           <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                           <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                              <recipient.icon
                                 className={`h-5 w-5 mb-1 ${recipient.color}`}
                              />
                              <h4 className="font-semibold">
                                 {recipient.title}
                              </h4>
                           </div>
                        </div>
                     </Card>
                  </Link>
               </StaggerItem>
            ))}
         </StaggerChildren>
      </section>
   )
}
