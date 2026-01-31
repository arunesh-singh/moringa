'use client'

import { Button } from '@/components/ui/button'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'

export function AIGemstoneRecommendationSection() {
   const sectionRef = useRef<HTMLDivElement>(null)
   const { scrollYProgress } = useScroll({
      target: sectionRef,
      offset: ['start end', 'end start'],
   })
   const imageY = useTransform(scrollYProgress, [0, 1], [-30, 30])

   return (
      <section ref={sectionRef} className="relative overflow-hidden px-4 py-24 bg-stone-50">
         {/* Background Elements */}
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-indigo-100/60 via-stone-50 to-stone-50" />
         <div className="absolute top-0 right-0 h-[500px] w-[500px] bg-purple-200/30 blur-[100px] rounded-full" />
         <div className="absolute bottom-0 left-0 h-[500px] w-[500px] bg-blue-200/30 blur-[100px] rounded-full" />

         <div className="container relative mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
               {/* Content */}
               <div className="space-y-8">
                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6 }}
                  >
                     <div className="inline-flex items-center gap-2 rounded-full border border-indigo-300 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 backdrop-blur-md">
                        <Sparkles className="h-4 w-4" />
                        <span>AI-Powered Recommendations</span>
                     </div>
                     <h2 className="mt-6 font-serif text-4xl font-bold leading-tight text-stone-900 md:text-5xl lg:text-6xl">
                        Find Your Perfect <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600">
                           Gemstone Match
                        </span>
                     </h2>
                     <p className="mt-6 text-lg text-stone-600 leading-relaxed max-w-xl">
                        Our advanced AI analyzes your astrological profile and
                        life goals to suggest the perfect gemstone for your
                        journey. Experience the harmony of cosmic wisdom and
                        modern technology.
                     </p>
                  </motion.div>

                  <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ duration: 0.6, delay: 0.2 }}
                     className="flex flex-wrap gap-4"
                  >
                     <Button
                        asChild
                        size="lg"
                        className="bg-stone-900 text-white hover:bg-stone-800 font-semibold tracking-wide h-12 px-8 rounded-full"
                     >
                        <Link href="/astro-ai">
                           Discover Your Gem
                           <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                     </Button>
                  </motion.div>
               </div>

               {/* Visual Visualization */}
               <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative"
                  style={{ y: imageY }}
               >
                  {/* Glass Card */}
                  <div className="relative z-10 w-full max-w-md mx-auto aspect-4/5 rounded-3xl border border-stone-200 bg-white p-2 backdrop-blur-xl shadow-2xl">
                     <div className="absolute inset-0 rounded-3xl overflow-hidden">
                        <div className="relative w-full h-full">
                           <Image
                              src="/img/Gem.png"
                              alt="Cosmic Gemstone"
                              fill
                              className="object-cover hover:scale-110 transition-transform duration-1000"
                              sizes="(max-width: 768px) 100vw, 50vw"
                           />
                           <div className="absolute inset-0 bg-linear-to-br from-indigo-500/20 via-purple-500/10 to-transparent opacity-30" />
                        </div>
                     </div>

                     <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-stone-200 shadow-lg">
                        <div className="flex items-center gap-3 mb-3">
                           <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                           <span className="text-xs font-mono text-indigo-600">
                              ANALYZING COSMIC ALIGNMENT
                           </span>
                        </div>
                        <div className="space-y-2">
                           <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden">
                              <div className="h-full w-3/4 bg-indigo-500 rounded-full" />
                           </div>
                           <div className="flex justify-between text-xs text-stone-500">
                              <span>Compatibility</span>
                              <span>98%</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Orbital Rings Decorations */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-indigo-200/50 rounded-full" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] border border-indigo-200/30 rounded-full" />
               </motion.div>
            </div>
         </div>
      </section>
   )
}
