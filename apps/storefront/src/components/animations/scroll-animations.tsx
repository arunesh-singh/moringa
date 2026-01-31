'use client'

import { cn } from '@/lib/utils'
import { motion, useScroll, useTransform, type Variants } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

// Animation variants
export const fadeUp: Variants = {
   hidden: { opacity: 0, y: 40 },
   visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
   },
}

export const slideFromLeft: Variants = {
   hidden: { opacity: 0, x: -60 },
   visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
   },
}

export const slideFromRight: Variants = {
   hidden: { opacity: 0, x: 60 },
   visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
   },
}

export const scaleIn: Variants = {
   hidden: { opacity: 0, scale: 0.85 },
   visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
   },
}

// Parallax Section
interface ParallaxSectionProps {
   children: ReactNode
   speed?: number
   className?: string
}

export function ParallaxSection({
   children,
   speed = -30,
   className,
}: ParallaxSectionProps) {
   const ref = useRef<HTMLDivElement>(null)

   const { scrollYProgress } = useScroll({
      target: ref,
      offset: ['start end', 'end start'],
   })

   const y = useTransform(scrollYProgress, [0, 1], [speed, -speed])

   return (
      <div ref={ref} className={cn('relative overflow-hidden', className)}>
         <motion.div style={{ y }}>{children}</motion.div>
      </div>
   )
}

// AnimateOnScroll wrapper
interface AnimateOnScrollProps {
   children: ReactNode
   variants?: Variants
   className?: string
   delay?: number
}

export function AnimateOnScroll({
   children,
   variants = fadeUp,
   className,
   delay = 0,
}: AnimateOnScrollProps) {
   return (
      <motion.div
         initial="hidden"
         whileInView="visible"
         viewport={{ once: true, margin: '-50px' }}
         variants={variants}
         transition={{ delay }}
         className={className}
      >
         {children}
      </motion.div>
   )
}

// Stagger container
interface StaggerChildrenProps {
   children: ReactNode
   className?: string
   staggerDelay?: number
}

const staggerContainer: Variants = {
   hidden: { opacity: 0 },
   visible: {
      opacity: 1,
      transition: {
         staggerChildren: 0.1,
         delayChildren: 0.1,
      },
   },
}

export function StaggerChildren({
   children,
   className,
   staggerDelay = 0.1,
}: StaggerChildrenProps) {
   const containerVariants: Variants = {
      hidden: { opacity: 0 },
      visible: {
         opacity: 1,
         transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.1,
         },
      },
   }

   return (
      <motion.div
         initial="hidden"
         whileInView="visible"
         viewport={{ once: true, margin: '-50px' }}
         variants={containerVariants}
         className={className}
      >
         {children}
      </motion.div>
   )
}

// Stagger item (must be child of StaggerChildren)
interface StaggerItemProps {
   children: ReactNode
   variants?: Variants
   className?: string
}

export function StaggerItem({
   children,
   variants = fadeUp,
   className,
}: StaggerItemProps) {
   return (
      <motion.div variants={variants} className={className}>
         {children}
      </motion.div>
   )
}

// Parallax background image
interface ParallaxBackgroundProps {
   src: string
   speed?: number
   className?: string
}

export function ParallaxBackground({
   src,
   speed = -30,
   className,
}: ParallaxBackgroundProps) {
   const ref = useRef<HTMLDivElement>(null)

   const { scrollYProgress } = useScroll({
      target: ref,
      offset: ['start end', 'end start'],
   })

   const y = useTransform(scrollYProgress, [0, 1], [`${speed}%`, `${-speed}%`])

   return (
      <div ref={ref} className={cn('absolute inset-0 overflow-hidden', className)}>
         <motion.div
            className="absolute inset-[-20%] bg-cover bg-center"
            style={{
               backgroundImage: `url(${src})`,
               y,
            }}
         />
      </div>
   )
}
