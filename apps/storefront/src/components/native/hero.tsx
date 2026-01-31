'use client'

import { Button } from '@/components/ui/button'
import {
   Carousel,
   CarouselContent,
   CarouselItem,
   CarouselNext,
   CarouselPrevious,
} from '@/components/ui/carousel'
import { cn } from '@/lib/utils'
import Autoplay from 'embla-carousel-autoplay'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { useRef } from 'react'

interface HeroProps {
   title: string
   subtitle?: string
   backgroundImage: string
   ctaText?: string
   ctaHref?: string
   secondaryCtaText?: string
   secondaryCtaHref?: string
   className?: string
   minHeight?: string
   titleClassName?: string
   subtitleClassName?: string
   contentAlignment?: 'left' | 'center' | 'right'
}

export function Hero({
   title,
   subtitle,
   backgroundImage,
   ctaText,
   ctaHref,
   secondaryCtaText,
   secondaryCtaHref,
   className,
   minHeight = 'min-h-[60vh]',
   titleClassName,
   subtitleClassName,
   contentAlignment = 'center',
}: HeroProps) {
   const ref = useRef<HTMLDivElement>(null)
   const { scrollYProgress } = useScroll({
      target: ref,
      offset: ['start start', 'end start'],
   })
   const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

   const alignmentClasses = {
      left: 'items-start text-left',
      center: 'items-center text-center',
      right: 'items-end text-right',
   }

   return (
      <section ref={ref} className={cn('w-full relative overflow-hidden', className)}>
         {/* Parallax Background */}
         <motion.div
            className="absolute inset-0 -z-10"
            style={{ y }}
         >
            <div
               className="absolute inset-[-20%] bg-cover bg-center bg-no-repeat"
               style={{
                  backgroundImage: `url("${backgroundImage}")`,
               }}
            />
            <div className="absolute inset-0 bg-linear-to-b from-black/20 to-black/50" />
         </motion.div>

         <div
            className={cn(
               'flex max-h-[720px] flex-col gap-6 rounded-xl p-6 sm:p-8 md:p-12',
               minHeight,
               alignmentClasses[contentAlignment],
               'justify-center'
            )}
         >
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, ease: 'easeOut' }}
               className="flex flex-col gap-4 max-w-4xl"
            >
               <h1
                  className={cn(
                     'font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl',
                     titleClassName
                  )}
               >
                  {title}
               </h1>
               {subtitle && (
                  <p
                     className={cn(
                        'text-sm font-normal leading-normal text-white/90 sm:text-base md:text-lg max-w-2xl',
                        contentAlignment === 'center' && 'mx-auto',
                        subtitleClassName
                     )}
                  >
                     {subtitle}
                  </p>
               )}

               {(ctaText || secondaryCtaText) && (
                  <div
                     className={cn(
                        'flex flex-wrap gap-4 mt-2',
                        contentAlignment === 'center' && 'justify-center',
                        contentAlignment === 'right' && 'justify-end'
                     )}
                  >
                     {ctaText && ctaHref && (
                        <Button
                           asChild
                           size="lg"
                           className="bg-luxury-bronze hover:bg-luxury-bronze/90 text-white font-bold tracking-wide"
                        >
                           <Link href={ctaHref}>{ctaText}</Link>
                        </Button>
                     )}
                     {secondaryCtaText && secondaryCtaHref && (
                        <Button
                           asChild
                           variant="outline"
                           size="lg"
                           className="border-white/50 bg-white/10 text-white hover:bg-white/20 hover:text-white font-bold tracking-wide backdrop-blur-xs"
                        >
                           <Link href={secondaryCtaHref}>{secondaryCtaText}</Link>
                        </Button>
                     )}
                  </div>
               )}
            </motion.div>
         </div>
      </section>
   )
}

// Simplified version for smaller hero sections
export function HeroCompact({
   title,
   subtitle,
   backgroundImage,
   className,
}: Pick<HeroProps, 'title' | 'subtitle' | 'backgroundImage' | 'className'>) {
   return (
      <div
         className={cn(
            'flex min-h-[40vh] max-h-[480px] flex-col items-center justify-center gap-4 rounded-lg bg-cover bg-center bg-no-repeat p-8 text-center',
            className
         )}
         style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 100%), url("${backgroundImage}")`,
         }}
      >
         <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            {title}
         </h2>
         {subtitle && (
            <p className="max-w-xl text-sm font-normal leading-normal text-white/90 sm:text-base">
               {subtitle}
            </p>
         )}
      </div>
   )
}

// Carousel for multiple banners
type Banner = {
   id: string
   label: string
   image: string
}

export function HeroCarousel({
   banners,
   defaultTitle = 'Discover Our Collection',
   defaultSubtitle = 'Exquisite jewelry crafted with passion',
   ctaText = 'Shop Now',
   ctaHref = '/products',
}: {
   banners: Banner[]
   defaultTitle?: string
   defaultSubtitle?: string
   ctaText?: string
   ctaHref?: string
}) {
   if (!banners?.length) {
      return (
         <Hero
            title={defaultTitle}
            subtitle={defaultSubtitle}
            backgroundImage="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&h=1080&fit=crop"
            ctaText={ctaText}
            ctaHref={ctaHref}
         />
      )
   }

   if (banners.length === 1) {
      return (
         <Hero
            title={banners[0].label || defaultTitle}
            subtitle={defaultSubtitle}
            backgroundImage={banners[0].image}
            ctaText={ctaText}
            ctaHref={ctaHref}
         />
      )
   }

   return (
      <Carousel
         opts={{ loop: true }}
         plugins={[Autoplay({ delay: 5000, stopOnInteraction: false })]}
         className="w-full"
      >
         <CarouselContent>
            {banners.map((banner) => (
               <CarouselItem key={banner.id}>
                  <Hero
                     title={banner.label || defaultTitle}
                     subtitle={defaultSubtitle}
                     backgroundImage={banner.image}
                     ctaText={ctaText}
                     ctaHref={ctaHref}
                  />
               </CarouselItem>
            ))}
         </CarouselContent>
         <CarouselPrevious className="left-4 h-12 w-12 border-white/30 bg-black/30 text-white hover:bg-black/50 hover:text-white" />
         <CarouselNext className="right-4 h-12 w-12 border-white/30 bg-black/30 text-white hover:bg-black/50 hover:text-white" />
      </Carousel>
   )
}
