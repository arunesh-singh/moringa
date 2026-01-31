'use client'

import {
   fadeUp,
   StaggerChildren,
   StaggerItem,
} from '@/components/animations/scroll-animations'
import { cn } from '@/lib/utils'
import { Award, Package, RefreshCw, Shield, Sparkles, Truck } from 'lucide-react'

interface TrustSignalProps {
   icon: React.ReactNode
   title: string
   description: string
}

function TrustSignal({ icon, title, description }: TrustSignalProps) {
   return (
      <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:items-start sm:text-left">
         <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            {icon}
         </div>
         <div className="flex-1 space-y-1">
            <h3 className="font-semibold text-sm sm:text-base">{title}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">{description}</p>
         </div>
      </div>
   )
}

interface TrustSignalsProps {
   className?: string
   variant?: 'default' | 'compact' | 'horizontal'
}

export function TrustSignals({ className, variant = 'default' }: TrustSignalsProps) {
   const signals = [
      {
         icon: <Truck className="h-6 w-6" />,
         title: 'Free Shipping',
         description: 'On orders over ₹500',
      },
      {
         icon: <Shield className="h-6 w-6" />,
         title: 'Purity Guarantee',
         description: '100% Lab-tested organic powder',
      },
      {
         icon: <RefreshCw className="h-6 w-6" />,
         title: '30-Day Returns',
         description: 'Hassle-free return policy',
      },
      {
         icon: <Sparkles className="h-6 w-6" />,
         title: 'Ethical Sourcing',
         description: 'Sustainably grown on family farms',
      },
   ]

   if (variant === 'compact') {
      return (
         <div className={cn('flex flex-wrap items-center justify-center gap-6', className)}>
            {signals.map((signal, index) => (
               <div key={index} className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                     {signal.icon}
                  </div>
                  <span className="text-sm font-medium">{signal.title}</span>
               </div>
            ))}
         </div>
      )
   }

   if (variant === 'horizontal') {
      return (
         <div className={cn('flex flex-wrap justify-center gap-8 md:gap-12', className)}>
            {signals.map((signal, index) => (
               <div key={index} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                     {signal.icon}
                  </div>
                  <div>
                     <h3 className="text-sm font-semibold">{signal.title}</h3>
                     <p className="text-xs text-muted-foreground">{signal.description}</p>
                  </div>
               </div>
            ))}
         </div>
      )
   }

   return (
      <StaggerChildren
         className={cn(
            'grid gap-6 sm:grid-cols-2 lg:grid-cols-4',
            className
         )}
         staggerDelay={0.1}
      >
         {signals.map((signal, index) => (
            <StaggerItem key={index} variants={fadeUp}>
               <TrustSignal {...signal} />
            </StaggerItem>
         ))}
      </StaggerChildren>
   )
}

// Individual trust badges for cart/checkout
export function TrustBadges({ className }: { className?: string }) {
   return (
      <div className={cn('space-y-3', className)}>
         <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-muted/20 p-3">
            <Package className="h-5 w-5 shrink-0 text-luxury-bronze" />
            <div className="text-sm">
               <p className="font-medium">Secure Packaging</p>
               <p className="text-xs text-muted-foreground">
                  Discreet, insured shipping
               </p>
            </div>
         </div>
         <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-muted/20 p-3">
            <Award className="h-5 w-5 shrink-0 text-luxury-bronze" />
            <div className="text-sm">
               <p className="font-medium">Authenticity Guaranteed</p>
               <p className="text-xs text-muted-foreground">
                  Certificate of authenticity included
               </p>
            </div>
         </div>
         <div className="flex items-start gap-3 rounded-lg border border-border/50 bg-muted/20 p-3">
            <Shield className="h-5 w-5 shrink-0 text-luxury-bronze" />
            <div className="text-sm">
               <p className="font-medium">Secure Checkout</p>
               <p className="text-xs text-muted-foreground">
                  SSL encrypted transactions
               </p>
            </div>
         </div>
      </div>
   )
}
