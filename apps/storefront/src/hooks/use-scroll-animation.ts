'use client'

import { MotionValue, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

type UseParallaxReturn = {
   ref: React.RefObject<HTMLDivElement | null>
   y: MotionValue<number>
}

export function useParallax(speed: number = 50): UseParallaxReturn {
   const ref = useRef<HTMLDivElement>(null)

   const { scrollYProgress } = useScroll({
      target: ref,
      offset: ['start end', 'end start'],
   })

   const y = useTransform(scrollYProgress, [0, 1], [-speed, speed])

   return { ref, y }
}

type UseScrollProgressReturn = {
   ref: React.RefObject<HTMLDivElement | null>
   progress: MotionValue<number>
}

export function useScrollProgress(): UseScrollProgressReturn {
   const ref = useRef<HTMLDivElement>(null)

   const { scrollYProgress: progress } = useScroll({
      target: ref,
      offset: ['start end', 'end start'],
   })

   return { ref, progress }
}
