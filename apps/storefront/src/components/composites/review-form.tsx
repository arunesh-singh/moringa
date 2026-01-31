'use client'

import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { Loader2, Star } from 'lucide-react'
import { useState } from 'react'

interface ReviewFormProps {
   productId: string
   existingReview?: {
      id: string
      rating: number
      text: string
   }
   onSuccess: () => void
   onCancel: () => void
}

export function ReviewForm({
   productId,
   existingReview,
   onSuccess,
   onCancel,
}: ReviewFormProps) {
   const [rating, setRating] = useState(existingReview?.rating || 0)
   const [hoverRating, setHoverRating] = useState(0)
   const [text, setText] = useState(existingReview?.text || '')
   const [loading, setLoading] = useState(false)
   const [error, setError] = useState('')

   const isEditing = !!existingReview

   const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault()
      setError('')

      if (rating === 0) {
         setError('Please select a rating')
         return
      }

      if (text.length < 10) {
         setError('Review must be at least 10 characters')
         return
      }

      if (text.length > 1000) {
         setError('Review must be 1000 characters or less')
         return
      }

      setLoading(true)

      try {
         const url = isEditing
            ? `/api/reviews/${existingReview.id}`
            : '/api/reviews'
         const method = isEditing ? 'PATCH' : 'POST'

         const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId, rating, text }),
         })

         if (!res.ok) {
            const data = await res.json()
            throw new Error(data.error || 'Failed to submit review')
         }

         onSuccess()
      } catch (err) {
         setError(err instanceof Error ? err.message : 'Something went wrong')
      } finally {
         setLoading(false)
      }
   }

   const displayRating = hoverRating || rating

   return (
      <form onSubmit={handleSubmit} className="space-y-4">
         <div>
            <label className="mb-2 block text-sm font-medium">Rating</label>
            <div className="flex items-center gap-1">
               {[1, 2, 3, 4, 5].map((star) => (
                  <button
                     key={star}
                     type="button"
                     onClick={() => setRating(star)}
                     onMouseEnter={() => setHoverRating(star)}
                     onMouseLeave={() => setHoverRating(0)}
                     className="p-1 transition-transform hover:scale-110"
                  >
                     <Star
                        className={cn(
                           'h-7 w-7 transition-colors',
                           star <= displayRating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'fill-gray-200 text-gray-200 hover:fill-yellow-200 hover:text-yellow-200'
                        )}
                     />
                  </button>
               ))}
               <span className="ml-2 text-sm text-muted-foreground">
                  {displayRating > 0 ? `${displayRating} star${displayRating !== 1 ? 's' : ''}` : ''}
               </span>
            </div>
         </div>

         <div>
            <label htmlFor="review-text" className="mb-2 block text-sm font-medium">
               Your Review
            </label>
            <Textarea
               id="review-text"
               value={text}
               onChange={(e) => setText(e.target.value)}
               placeholder="Share your experience with this product..."
               rows={4}
               maxLength={1000}
            />
            <p className="mt-1 text-xs text-muted-foreground">
               {text.length}/1000 characters (min 10)
            </p>
         </div>

         {error && <p className="text-sm text-red-500">{error}</p>}

         <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
               Cancel
            </Button>
            <Button
               type="submit"
               disabled={loading || rating === 0 || text.length < 10}
               className="bg-luxury-red hover:bg-luxury-red/90"
            >
               {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
               {isEditing ? 'Update Review' : 'Submit Review'}
            </Button>
         </div>
      </form>
   )
}
