'use client'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'

interface ImageGalleryProps {
   images: { url: string; alt?: string }[]
   className?: string
}

export function ImageGallery({ images, className }: ImageGalleryProps) {
   const [selectedIndex, setSelectedIndex] = useState(0)
   const [mainViewportRef, emblaMainApi] = useEmblaCarousel()
   const [thumbViewportRef, emblaThumbsApi] = useEmblaCarousel({
      containScroll: 'keepSnaps',
      dragFree: true,
   })

   const onThumbClick = useCallback(
      (index: number) => {
         if (!emblaMainApi || !emblaThumbsApi) return
         emblaMainApi.scrollTo(index)
      },
      [emblaMainApi, emblaThumbsApi]
   )

   const onSelect = useCallback(() => {
      if (!emblaMainApi || !emblaThumbsApi) return
      setSelectedIndex(emblaMainApi.selectedScrollSnap())
      emblaThumbsApi.scrollTo(emblaMainApi.selectedScrollSnap())
   }, [emblaMainApi, emblaThumbsApi, setSelectedIndex])

   useEffect(() => {
      if (!emblaMainApi) return
      onSelect()
      emblaMainApi.on('select', onSelect)
      emblaMainApi.on('reInit', onSelect)
   }, [emblaMainApi, onSelect])

   const scrollPrev = useCallback(() => {
      if (emblaMainApi) emblaMainApi.scrollPrev()
   }, [emblaMainApi])

   const scrollNext = useCallback(() => {
      if (emblaMainApi) emblaMainApi.scrollNext()
   }, [emblaMainApi])

   if (!images || images.length === 0) {
      return (
         <div className="flex aspect-square items-center justify-center rounded-lg bg-muted">
            <p className="text-sm text-muted-foreground">No images available</p>
         </div>
      )
   }

   return (
      <div className={cn('flex flex-col gap-4', className)}>
         {/* Main Image Display */}
         <div className="relative overflow-hidden rounded-lg">
            <div className="overflow-hidden" ref={mainViewportRef}>
               <div className="flex">
                  {images.map((image, index) => (
                     <div
                        key={index}
                        className="relative min-w-0 flex-[0_0_100%]"
                     >
                        <div className="relative aspect-square w-full overflow-hidden bg-muted">
                           <Image
                              src={image.url}
                              alt={image.alt || `Product image ${index + 1}`}
                              fill
                              className="object-cover"
                              priority={index === 0}
                           />
                        </div>
                     </div>
                  ))}
               </div>
            </div>

            {/* Navigation Arrows */}
            {images.length > 1 && (
               <>
                  <Button
                     variant="ghost"
                     size="icon"
                     className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white/90 backdrop-blur-xs"
                     onClick={scrollPrev}
                     aria-label="Previous image"
                  >
                     <ChevronLeft className="h-6 w-6" />
                  </Button>
                  <Button
                     variant="ghost"
                     size="icon"
                     className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white/90 backdrop-blur-xs"
                     onClick={scrollNext}
                     aria-label="Next image"
                  >
                     <ChevronRight className="h-6 w-6" />
                  </Button>
               </>
            )}
         </div>

         {/* Thumbnail Selector */}
         {images.length > 1 && (
            <div className="overflow-hidden" ref={thumbViewportRef}>
               <div className="flex gap-2">
                  {images.map((image, index) => (
                     <button
                        key={index}
                        type="button"
                        onClick={() => onThumbClick(index)}
                        className={cn(
                           'relative h-20 w-20 min-w-0 flex-[0_0_80px] cursor-pointer overflow-hidden rounded-md border-2 transition-all',
                           index === selectedIndex
                              ? 'border-luxury-red opacity-100'
                              : 'border-transparent opacity-60 hover:opacity-100'
                        )}
                     >
                        <Image
                           src={image.url}
                           alt={image.alt || `Thumbnail ${index + 1}`}
                           fill
                           className="object-cover"
                        />
                     </button>
                  ))}
               </div>
            </div>
         )}
      </div>
   )
}

// Simpler variant with side thumbnails
export function ImageGallerySide({ images, className }: ImageGalleryProps) {
   const [selectedIndex, setSelectedIndex] = useState(0)

   if (!images || images.length === 0) {
      return (
         <div className="flex aspect-square items-center justify-center rounded-lg bg-muted">
            <p className="text-sm text-muted-foreground">No images available</p>
         </div>
      )
   }

   return (
      <div className={cn('flex flex-col-reverse gap-4 md:flex-row', className)}>
         {/* Thumbnail Column */}
         {images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 md:flex-col md:gap-4 md:overflow-y-auto md:pb-0">
               {images.map((image, index) => (
                  <button
                     key={index}
                     type="button"
                     onClick={() => setSelectedIndex(index)}
                     className={cn(
                        'relative h-24 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all',
                        index === selectedIndex
                           ? 'border-luxury-red opacity-100'
                           : 'border-transparent opacity-70 hover:opacity-100'
                     )}
                  >
                     <Image
                        src={image.url}
                        alt={image.alt || `Thumbnail ${index + 1}`}
                        fill
                        className="object-cover"
                     />
                  </button>
               ))}
            </div>
         )}

         {/* Main Image */}
         <div className="relative flex-1 overflow-hidden rounded-xl">
            <div className="relative aspect-square w-full overflow-hidden bg-muted">
               <Image
                  src={images[selectedIndex].url}
                  alt={images[selectedIndex].alt || `Product image ${selectedIndex + 1}`}
                  fill
                  className="object-cover"
                  priority
               />
            </div>
         </div>
      </div>
   )
}
