'use client'

import Lenis from 'lenis'
import {
   createContext,
   useContext,
   useEffect,
   useRef,
   useState,
   type ReactNode,
} from 'react'

type LenisContextType = {
   lenis: Lenis | null
}

const LenisContext = createContext<LenisContextType>({ lenis: null })

export const useLenis = () => useContext(LenisContext)

interface LenisProviderProps {
   children: ReactNode
}

export function LenisProvider({ children }: LenisProviderProps) {
   const [lenis, setLenis] = useState<Lenis | null>(null)
   const rafRef = useRef<number | null>(null)

   useEffect(() => {
      // Check for reduced motion preference
      const prefersReducedMotion = window.matchMedia(
         '(prefers-reduced-motion: reduce)'
      ).matches

      if (prefersReducedMotion) {
         return
      }

      const lenisInstance = new Lenis({
         duration: 1.2,
         touchMultiplier: 2,
         easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
         orientation: 'vertical',
         gestureOrientation: 'vertical',
         smoothWheel: true,
      })

      setLenis(lenisInstance)

      function raf(time: number) {
         lenisInstance.raf(time)
         rafRef.current = requestAnimationFrame(raf)
      }

      rafRef.current = requestAnimationFrame(raf)

      return () => {
         if (rafRef.current) {
            cancelAnimationFrame(rafRef.current)
         }
         lenisInstance.destroy()
      }
   }, [])

   return (
      <LenisContext.Provider value={{ lenis }}>{children}</LenisContext.Provider>
   )
}
