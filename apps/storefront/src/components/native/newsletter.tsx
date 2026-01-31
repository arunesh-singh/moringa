'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { Mail } from 'lucide-react'
import { useState } from 'react'

interface NewsletterProps {
   className?: string
   variant?: 'default' | 'compact' | 'inline'
}

export function Newsletter({ className, variant = 'default' }: NewsletterProps) {
   const [email, setEmail] = useState('')
   const [isLoading, setIsLoading] = useState(false)
   const [message, setMessage] = useState('')

   const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      setIsLoading(true)
      setMessage('')

      try {
         const response = await fetch('/api/newsletter', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email }),
         })

         const data = await response.json()

         if (response.ok) {
            setMessage('Thank you for subscribing!')
            setEmail('')
         } else {
            setMessage(data.error || 'Something went wrong. Please try again.')
         }
      } catch (error) {
         setMessage('Something went wrong. Please try again.')
      } finally {
         setIsLoading(false)
      }
   }

   if (variant === 'compact') {
      return (
         <div className={cn('space-y-3', className)}>
            <h3 className="text-lg font-semibold">Stay Updated</h3>
            <p className="text-sm text-muted-foreground">
               Get the latest on new arrivals and exclusive offers
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2">
               <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                  className="flex-1"
               />
               <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Subscribing...' : 'Subscribe'}
               </Button>
            </form>
            {message && (
               <p
                  className={cn(
                     'text-sm',
                     message.includes('Thank you')
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-destructive'
                  )}
               >
                  {message}
               </p>
            )}
         </div>
      )
   }

   if (variant === 'inline') {
      return (
         <form onSubmit={handleSubmit} className={cn('w-full max-w-md', className)}>
            <div className="flex gap-2">
               <Input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                  className="flex-1"
               />
               <Button
                  type="submit"
                  disabled={isLoading}
                  className="bg-primary hover:bg-primary/90"
               >
                  <Mail className="mr-2 h-4 w-4" />
                  {isLoading ? 'Subscribing...' : 'Subscribe'}
               </Button>
            </div>
            {message && (
               <p
                  className={cn(
                     'mt-2 text-sm',
                     message.includes('Thank you')
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-destructive'
                  )}
               >
                  {message}
               </p>
            )}
         </form>
      )
   }

   return (
      <div id="subscribe" className={cn('rounded-lg bg-luxury-bg-light dark:bg-luxury-bg-dark p-8', className)}>
         <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
               <Mail className="h-6 w-6 text-primary" />
            </div>
            <h2 className="mb-3 text-2xl font-bold sm:text-3xl">
               Stay in the Know
            </h2>
            <p className="mb-6 text-sm text-muted-foreground sm:text-base">
               Be the first to discover health tips, new recipes, and special offers.
               Subscribe to our newsletter and receive 10% off your first purchase.
            </p>

            <form onSubmit={handleSubmit} className="mx-auto max-w-md">
               <div className="flex flex-col gap-3 sm:flex-row">
                  <Input
                     type="email"
                     placeholder="Enter your email address"
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     required
                     disabled={isLoading}
                     className="flex-1"
                  />
                  <Button
                     type="submit"
                     disabled={isLoading}
                     size="lg"
                     className="bg-primary hover:bg-primary/90 font-semibold"
                  >
                     {isLoading ? 'Subscribing...' : 'Subscribe'}
                  </Button>
               </div>
               {message && (
                  <p
                     className={cn(
                        'mt-3 text-sm',
                        message.includes('Thank you')
                           ? 'text-green-600 dark:text-green-400'
                           : 'text-destructive'
                     )}
                  >
                     {message}
                  </p>
               )}
            </form>

            <p className="mt-4 text-xs text-muted-foreground">
               We respect your privacy. Unsubscribe at any time.
            </p>
         </div>
      </div>
   )
}
