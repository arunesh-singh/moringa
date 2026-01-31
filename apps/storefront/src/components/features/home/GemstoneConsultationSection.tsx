'use client'

import { Button } from '@/components/ui/button'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MessageCircle, Star, Video } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'

export function GemstoneConsultationSection() {
   const sectionRef = useRef<HTMLDivElement>(null)
   const { scrollYProgress } = useScroll({
      target: sectionRef,
      offset: ['start end', 'end start'],
   })
   const imageY = useTransform(scrollYProgress, [0, 1], [-30, 30])

   return (
      <section ref={sectionRef} className="relative overflow-hidden py-24 bg-stone-50">
         {/* Subtle Background Accents */}
         <div className="absolute top-0 left-0 h-full w-full overflow-hidden">
            <div className="absolute top-[-20%] left-[-10%] h-[800px] w-[800px] bg-amber-100/50 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-20%] right-[-10%] h-[600px] w-[600px] bg-amber-200/30 blur-[100px] rounded-full" />
         </div>

         <div className="container relative mx-auto px-4">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
               {/* Visuals - Left Side on Desktop */}
               <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative order-2 lg:order-1"
                  style={{ y: imageY }}
               >
                  <div className="relative aspect-square w-full max-w-lg mx-auto">
                     {/* Main Astrologer Image */}
                     <div className="absolute inset-0 rounded-2xl overflow-hidden border border-amber-200 shadow-2xl">
                        <Image
                           src="/img/Asstrologer.png"
                           alt="Expert Astrologer"
                           fill
                           className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                     </div>

                     {/* Floating Elements */}
                     <div className="absolute -bottom-6 -right-6 bg-white backdrop-blur-md border border-amber-200 p-4 rounded-xl shadow-xl max-w-[200px]">
                        <div className="flex items-center gap-2 mb-2 text-amber-700">
                           <Star className="fill-amber-500 text-amber-500 h-4 w-4" />
                           <span className="font-bold text-sm">
                              4.9/5 Rating
                           </span>
                        </div>
                        <p className="text-xs text-stone-600">
                           "The guidance I received was transformative!"
                        </p>
                     </div>

                     {/* Circle Decoration */}
                     <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-amber-200/50 rounded-full border-dashed" />
                  </div>
               </motion.div>

               {/* Content - Right Side on Desktop */}
               <div className="order-1 lg:order-2 space-y-8 text-center lg:text-left">
                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6 }}
                  >
                     <h2 className="font-serif text-4xl font-bold leading-tight text-stone-900 md:text-5xl lg:text-6xl">
                        Consult with Expert <br />
                        <span className="text-amber-600">Astrologers</span>
                     </h2>
                     <p className="mt-6 text-lg text-stone-600 leading-relaxed">
                        Connect with certified Vedic astrologers to discover
                        which gemstones can harmonize your life. Get
                        personalized guidance through live video calls or chat
                        consultations.
                     </p>
                  </motion.div>

                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.2 }}
                     className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                  >
                     <Button
                        asChild
                        size="lg"
                        className="bg-amber-600 hover:bg-amber-700 text-white font-semibold h-14 px-8 rounded-full"
                     >
                        <Link href="/consult?type=video">
                           <Video className="mr-2 h-5 w-5" />
                           Video Consultation
                        </Link>
                     </Button>
                     <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="border-amber-400 text-amber-700 hover:bg-amber-50 hover:text-amber-800 h-14 px-8 rounded-full"
                     >
                        <Link href="/consult?type=chat">
                           <MessageCircle className="mr-2 h-5 w-5" />
                           Chat Now
                        </Link>
                     </Button>
                  </motion.div>

                  <div className="flex items-center justify-center lg:justify-start gap-8 pt-8 border-t border-stone-200">
                     <div className="text-center lg:text-left">
                        <p className="text-2xl font-bold text-amber-600">50+</p>
                        <p className="text-sm text-stone-500">
                           Expert Astrologers
                        </p>
                     </div>
                     <div className="text-center lg:text-left">
                        <p className="text-2xl font-bold text-amber-600">
                           10k+
                        </p>
                        <p className="text-sm text-stone-500">
                           Happy Clients
                        </p>
                     </div>
                     <div className="text-center lg:text-left">
                        <p className="text-2xl font-bold text-amber-600">
                           100%
                        </p>
                        <p className="text-sm text-stone-500">
                           Privacy Guaranteed
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   )
}
