'use client'

import {
   AnimateOnScroll,
   fadeUp,
} from '@/components/animations/scroll-animations'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Play, Volume2, VolumeX } from 'lucide-react'
import Link from 'next/link'
import { useRef, useState } from 'react'

interface VideoShowcaseSectionProps {
   brandVideoUrl?: string
}

export function VideoShowcaseSection({
   brandVideoUrl,
}: VideoShowcaseSectionProps) {
   const [isPlaying, setIsPlaying] = useState(false)
   const [isMuted, setIsMuted] = useState(true)
   const videoRef = useRef<HTMLVideoElement>(null)

   // Default brand video (can be replaced with actual video URL)
   const videoUrl =
      brandVideoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4' // Placeholder - replace with actual brand video

   const handlePlayPause = () => {
      if (videoRef.current) {
         if (isPlaying) {
            videoRef.current.pause()
         } else {
            videoRef.current.play()
         }
         setIsPlaying(!isPlaying)
      }
   }

   const handleMuteToggle = () => {
      if (videoRef.current) {
         videoRef.current.muted = !isMuted
         setIsMuted(!isMuted)
      }
   }

   return (
      <section className="container mx-auto">
         <AnimateOnScroll variants={fadeUp}>
            <Card className="relative overflow-hidden bg-black aspect-video">
               {/* Video */}
               <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  loop
                  muted={isMuted}
                  playsInline
                  poster="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1200&h=600&fit=crop"
               >
                  <source src={videoUrl} type="video/mp4" />
               </video>

               {/* Overlay */}
               <div
                  className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
                     isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'
                  }`}
               >
                  <div className="text-center text-white">
                     <Badge className="mb-4 bg-white/20 hover:bg-white/30 text-white">
                        OUR STORY
                     </Badge>
                     <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">
                        Crafted with Passion
                     </h2>
                     <p className="text-white/80 max-w-lg mx-auto mb-6 px-4">
                        Discover the artistry behind every piece. From raw
                        gemstones to stunning jewelry.
                     </p>
                     <div className="flex items-center justify-center gap-4">
                        <Button
                           onClick={handlePlayPause}
                           size="lg"
                           className="bg-white text-black hover:bg-white/90 rounded-full px-8"
                        >
                           <Play
                              className={`h-5 w-5 mr-2 ${isPlaying ? 'hidden' : ''}`}
                           />
                           {isPlaying ? 'Pause' : 'Watch Video'}
                        </Button>
                        <Button
                           onClick={handleMuteToggle}
                           size="icon"
                           variant="outline"
                           className="rounded-full border-white text-white hover:bg-white/20"
                        >
                           {isMuted ? (
                              <VolumeX className="h-5 w-5" />
                           ) : (
                              <Volume2 className="h-5 w-5" />
                           )}
                        </Button>
                     </div>
                  </div>
               </div>

               {/* Controls shown when playing */}
               {isPlaying && (
                  <div className="absolute bottom-4 right-4 flex gap-2">
                     <Button
                        onClick={handlePlayPause}
                        size="sm"
                        variant="secondary"
                        className="rounded-full"
                     >
                        Pause
                     </Button>
                     <Button
                        onClick={handleMuteToggle}
                        size="icon"
                        variant="secondary"
                        className="rounded-full"
                     >
                        {isMuted ? (
                           <VolumeX className="h-4 w-4" />
                        ) : (
                           <Volume2 className="h-4 w-4" />
                        )}
                     </Button>
                  </div>
               )}
            </Card>
         </AnimateOnScroll>
      </section>
   )
}
