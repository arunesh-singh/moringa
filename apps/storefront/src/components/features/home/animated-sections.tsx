'use client'

import {
   AnimateOnScroll,
   StaggerChildren,
   StaggerItem,
   fadeUp,
   scaleIn,
   slideFromLeft,
   slideFromRight,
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
import { motion, useScroll, useTransform } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { type ReactNode, useRef } from 'react'

// Collections Section
interface Collection {
   id: string
   title: string
   description: string
   image: string
   href: string
}

interface CollectionsSectionProps {
   collections: Collection[]
}

export function CollectionsSection({ collections }: CollectionsSectionProps) {
   const plugin = useRef(Autoplay({ delay: 2000, stopOnInteraction: true }))
   return (
      <section className="container mx-auto">
         <AnimateOnScroll>
            <div className="mb-8 text-center">
               <h2 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl">
                  Explore Our Collections
               </h2>
               <p className="mt-3 text-muted-foreground">
                  Curated selections for every occasion
               </p>
            </div>
         </AnimateOnScroll>

         <Carousel
            opts={{
               slidesToScroll: 1,
            }}
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
            plugins={[plugin.current]}
            className="w-full"
         >
            <CarouselContent className="-ml-2 md:-ml-4">
               {collections.map((collection) => (
                  <CarouselItem
                     key={collection.id}
                     className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                  >
                     <Link href={collection.href} className="group">
                        <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg py-0">
                           <div className="relative aspect-3/4 overflow-hidden">
                              <Image
                                 src={collection.image}
                                 alt={collection.title}
                                 fill
                                 className="object-cover transition-transform duration-300 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                 <h3 className="font-serif text-xl font-bold">
                                    {collection.title}
                                 </h3>
                                 <p className="mt-1 text-sm text-white/90">
                                    {collection.description}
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

// New Arrivals Section wrapper
interface NewArrivalsSectionProps {
   children: ReactNode
}

export function NewArrivalsSection({ children }: NewArrivalsSectionProps) {
   return (
      <section className="container mx-auto">
         <AnimateOnScroll>
            <div className="mb-8 flex items-end justify-between">
               <div>
                  <Badge className="mb-2 bg-luxury-red hover:bg-luxury-red text-white">
                     NEW
                  </Badge>
                  <h2 className="font-serif text-3xl font-bold md:text-4xl">
                     New Arrivals
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                     Discover our latest handcrafted pieces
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

         <StaggerChildren>{children}</StaggerChildren>

         <AnimateOnScroll className="mt-8 flex justify-center md:hidden">
            <Button asChild>
               <Link href="/products">
                  View All Products
                  <span className="ml-2">→</span>
               </Link>
            </Button>
         </AnimateOnScroll>
      </section>
   )
}

// Brand Story Section
export function BrandStorySection() {
   const sectionRef = useRef<HTMLDivElement>(null)
   const { scrollYProgress } = useScroll({
      target: sectionRef,
      offset: ['start end', 'end start'],
   })
   const imageY = useTransform(scrollYProgress, [0, 1], [-20, 20])

   return (
      <section
         ref={sectionRef}
         className="bg-luxury-bg-light dark:bg-luxury-bg-dark py-16"
      >
         <div className="container mx-auto">
            <div className="grid gap-12 md:grid-cols-2 items-center">
               <AnimateOnScroll variants={slideFromLeft}>
                  <motion.div
                     className="relative aspect-square overflow-hidden rounded-lg"
                     style={{ y: imageY }}
                  >
                     <Image
                        src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&h=800&fit=crop"
                        alt="Craftsmanship"
                        fill
                        className="object-cover"
                     />
                  </motion.div>
               </AnimateOnScroll>

               <AnimateOnScroll variants={slideFromRight}>
                  <div className="space-y-6">
                     <Badge
                        variant="outline"
                        className="border-luxury-bronze text-luxury-bronze"
                     >
                        Our Story
                     </Badge>
                     <h2 className="font-serif text-3xl font-bold md:text-4xl">
                        Crafted with Passion, Worn with Pride
                     </h2>
                     <p className="text-muted-foreground leading-relaxed">
                        Each piece in our collection is meticulously handcrafted
                        by master artisans who have honed their skills over
                        decades. We source only the finest ethically-sourced
                        materials, ensuring that every gem and precious metal
                        meets our exacting standards.
                     </p>
                     <p className="text-muted-foreground leading-relaxed">
                        Our commitment to sustainability and ethical practices
                        means you can wear our jewelry with confidence, knowing
                        it was created with respect for both people and planet.
                     </p>
                     <Button
                        asChild
                        className="bg-luxury-red hover:bg-luxury-red/90"
                     >
                        <Link href="/about">Learn More About Us</Link>
                     </Button>
                  </div>
               </AnimateOnScroll>
            </div>
         </div>
      </section>
   )
}

// Instagram Feed Section
interface InstagramSectionProps {
   images: string[]
}

export function InstagramSection({ images }: InstagramSectionProps) {
   return (
      <section className="container mx-auto">
         <AnimateOnScroll>
            <div className="mb-8 text-center">
               <h2 className="font-serif text-3xl font-bold md:text-4xl">
                  Follow Us @{'{'}yourhandle{'}'}
               </h2>
               <p className="mt-2 text-muted-foreground">
                  Join our community and get inspired
               </p>
            </div>
         </AnimateOnScroll>

         <StaggerChildren
            className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6"
            staggerDelay={0.08}
         >
            {images.map((image, index) => (
               <StaggerItem key={index} variants={scaleIn}>
                  <a
                     href="https://instagram.com"
                     target="_blank"
                     rel="noreferrer"
                     className="group relative aspect-square overflow-hidden rounded-lg block"
                  >
                     <Image
                        src={image}
                        alt={`Instagram post ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                     />
                     <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                  </a>
               </StaggerItem>
            ))}
         </StaggerChildren>
      </section>
   )
}

// Newsletter Section wrapper
interface NewsletterWrapperProps {
   children: ReactNode
}

export function NewsletterWrapper({ children }: NewsletterWrapperProps) {
   return (
      <section className="container mx-auto">
         <AnimateOnScroll variants={fadeUp}>{children}</AnimateOnScroll>
      </section>
   )
}
