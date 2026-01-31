'use client'

import { Button } from '@/components/ui/button'
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'
import { Loader2, Pencil, Star, ThumbsUp, Trash2 } from 'lucide-react'
import { useState } from 'react'

import { ReviewForm } from './review-form'

interface Review {
   id: string
   author: string
   rating: number
   date: string
   title: string
   content: string
   verified?: boolean
   helpful?: number
   isOwn?: boolean
}

interface UserReview {
   id: string
   rating: number
   text: string
}

interface ReviewSectionProps {
   productId: string
   reviews: Review[]
   averageRating: number
   totalReviews: number
   ratingDistribution: { rating: number; count: number; percentage: number }[]
   userReview?: UserReview | null
   canReview?: boolean
   isLoggedIn?: boolean
   onRefresh?: () => void
   className?: string
}

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
   const sizeClasses = {
      sm: 'h-4 w-4',
      md: 'h-5 w-5',
      lg: 'h-6 w-6',
   }

   return (
      <div className="flex items-center gap-0.5">
         {[1, 2, 3, 4, 5].map((star) => (
            <Star
               key={star}
               className={cn(
                  sizeClasses[size],
                  star <= rating
                     ? 'fill-yellow-400 text-yellow-400'
                     : 'fill-gray-200 text-gray-200'
               )}
            />
         ))}
      </div>
   )
}

function ReviewCard({
   review,
   onEdit,
   onDelete,
}: {
   review: Review
   onEdit?: () => void
   onDelete?: () => void
}) {
   const [helpful, setHelpful] = useState(review.helpful || 0)
   const [hasVoted, setHasVoted] = useState(false)

   const handleHelpful = () => {
      if (!hasVoted) {
         setHelpful(helpful + 1)
         setHasVoted(true)
      }
   }

   return (
      <div className="border-b border-border pb-6 last:border-0">
         <div className="flex items-start justify-between">
            <div className="space-y-1">
               <div className="flex items-center gap-2">
                  <p className="font-semibold">{review.author}</p>
                  {review.verified && (
                     <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-400">
                        Verified Purchase
                     </span>
                  )}
                  {review.isOwn && (
                     <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                        Your Review
                     </span>
                  )}
               </div>
               <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <StarRating rating={review.rating} size="sm" />
                  <span>•</span>
                  <time>{review.date}</time>
               </div>
            </div>
            {review.isOwn && (onEdit || onDelete) && (
               <div className="flex items-center gap-2">
                  {onEdit && (
                     <Button variant="ghost" size="sm" onClick={onEdit}>
                        <Pencil className="h-4 w-4" />
                     </Button>
                  )}
                  {onDelete && (
                     <Button variant="ghost" size="sm" onClick={onDelete}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                     </Button>
                  )}
               </div>
            )}
         </div>

         <div className="mt-3 space-y-2">
            <h4 className="font-semibold">{review.title}</h4>
            <p className="text-sm leading-relaxed text-muted-foreground">{review.content}</p>
         </div>

         <div className="mt-4 flex items-center gap-4">
            <button
               onClick={handleHelpful}
               disabled={hasVoted}
               className={cn(
                  'flex items-center gap-1 text-sm transition-colors',
                  hasVoted
                     ? 'cursor-not-allowed text-muted-foreground'
                     : 'text-muted-foreground hover:text-foreground'
               )}
            >
               <ThumbsUp className="h-4 w-4" />
               <span>Helpful ({helpful})</span>
            </button>
         </div>
      </div>
   )
}

export function ReviewSection({
   productId,
   reviews,
   averageRating,
   totalReviews,
   ratingDistribution,
   userReview,
   canReview = false,
   isLoggedIn = false,
   onRefresh,
   className,
}: ReviewSectionProps) {
   const [showAll, setShowAll] = useState(false)
   const [dialogOpen, setDialogOpen] = useState(false)
   const [editingReview, setEditingReview] = useState<UserReview | null>(null)
   const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
   const [deleting, setDeleting] = useState(false)

   const displayedReviews = showAll ? reviews : reviews.slice(0, 3)

   const handleWriteReview = () => {
      setEditingReview(null)
      setDialogOpen(true)
   }

   const handleEditReview = () => {
      if (userReview) {
         setEditingReview(userReview)
         setDialogOpen(true)
      }
   }

   const handleDeleteReview = async () => {
      if (!userReview) return

      setDeleting(true)
      try {
         const res = await fetch(`/api/reviews/${userReview.id}`, {
            method: 'DELETE',
         })

         if (res.ok) {
            setDeleteConfirmOpen(false)
            onRefresh?.()
         }
      } catch (error) {
         console.error('Delete error:', error)
      } finally {
         setDeleting(false)
      }
   }

   const handleFormSuccess = () => {
      setDialogOpen(false)
      setEditingReview(null)
      onRefresh?.()
   }

   // Determine what message to show for write review
   const getReviewCTA = () => {
      if (!isLoggedIn) {
         return { canShow: false, message: 'Sign in to write a review' }
      }
      if (userReview) {
         return { canShow: false, message: null }
      }
      if (!canReview) {
         return { canShow: false, message: 'Purchase this product to leave a review' }
      }
      return { canShow: true, message: null }
   }

   const reviewCTA = getReviewCTA()

   return (
      <div className={cn('space-y-6', className)}>
         {/* Rating Summary */}
         <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-2xl font-bold">Customer Reviews</h2>

            <div className="grid gap-6 md:grid-cols-2">
               {/* Average Rating */}
               <div className="flex flex-col items-center justify-center space-y-2 border-b pb-6 md:border-b-0 md:border-r md:pb-0">
                  <div className="text-5xl font-bold">
                     {totalReviews > 0 ? averageRating.toFixed(1) : '—'}
                  </div>
                  <StarRating rating={Math.round(averageRating)} size="lg" />
                  <p className="text-sm text-muted-foreground">
                     {totalReviews === 0
                        ? 'No reviews yet'
                        : `Based on ${totalReviews} ${totalReviews === 1 ? 'review' : 'reviews'}`}
                  </p>
               </div>

               {/* Rating Distribution */}
               <div className="space-y-2">
                  {ratingDistribution.map((dist) => (
                     <div key={dist.rating} className="flex items-center gap-3">
                        <span className="flex w-12 items-center gap-1 text-sm">
                           {dist.rating}
                           <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        </span>
                        <Progress value={dist.percentage} className="flex-1" />
                        <span className="w-12 text-right text-sm text-muted-foreground">
                           {dist.count}
                        </span>
                     </div>
                  ))}
               </div>
            </div>

            {/* Write Review CTA */}
            <div className="mt-6 flex flex-col items-center gap-2">
               {reviewCTA.canShow ? (
                  <Button
                     onClick={handleWriteReview}
                     variant="outline"
                     className="border-luxury-red text-luxury-red hover:bg-luxury-red hover:text-white"
                  >
                     {totalReviews === 0 ? 'Be the First to Review' : 'Write a Review'}
                  </Button>
               ) : reviewCTA.message ? (
                  <p className="text-sm text-muted-foreground">{reviewCTA.message}</p>
               ) : null}
            </div>
         </div>

         {/* Reviews List */}
         {displayedReviews.length > 0 ? (
            <div className="space-y-6">
               {displayedReviews.map((review) => (
                  <ReviewCard
                     key={review.id}
                     review={review}
                     onEdit={review.isOwn ? handleEditReview : undefined}
                     onDelete={review.isOwn ? () => setDeleteConfirmOpen(true) : undefined}
                  />
               ))}
            </div>
         ) : (
            <div className="py-8 text-center">
               <p className="text-muted-foreground">
                  No reviews yet. {canReview && 'Be the first to share your experience!'}
               </p>
            </div>
         )}

         {/* Show More Button */}
         {reviews.length > 3 && (
            <div className="flex justify-center">
               <Button onClick={() => setShowAll(!showAll)} variant="outline">
                  {showAll ? 'Show Less' : `Show All ${reviews.length} Reviews`}
               </Button>
            </div>
         )}

         {/* Review Form Dialog */}
         <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogContent>
               <DialogHeader>
                  <DialogTitle>
                     {editingReview ? 'Edit Your Review' : 'Write a Review'}
                  </DialogTitle>
                  <DialogDescription>
                     {editingReview
                        ? 'Update your review below.'
                        : 'Share your experience with this product.'}
                  </DialogDescription>
               </DialogHeader>
               <ReviewForm
                  productId={productId}
                  existingReview={editingReview ?? undefined}
                  onSuccess={handleFormSuccess}
                  onCancel={() => setDialogOpen(false)}
               />
            </DialogContent>
         </Dialog>

         {/* Delete Confirmation Dialog */}
         <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
            <DialogContent>
               <DialogHeader>
                  <DialogTitle>Delete Review</DialogTitle>
                  <DialogDescription>
                     Are you sure you want to delete your review? This action cannot be undone.
                  </DialogDescription>
               </DialogHeader>
               <div className="flex justify-end gap-3">
                  <Button
                     variant="outline"
                     onClick={() => setDeleteConfirmOpen(false)}
                     disabled={deleting}
                  >
                     Cancel
                  </Button>
                  <Button
                     variant="destructive"
                     onClick={handleDeleteReview}
                     disabled={deleting}
                  >
                     {deleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                     Delete
                  </Button>
               </div>
            </DialogContent>
         </Dialog>
      </div>
   )
}

// Compact version for product cards
export function ReviewSummary({
   averageRating,
   totalReviews,
   className,
}: {
   averageRating: number
   totalReviews: number
   className?: string
}) {
   return (
      <div className={cn('flex items-center gap-2', className)}>
         <StarRating rating={Math.round(averageRating)} size="sm" />
         <span className="text-sm text-muted-foreground">
            {averageRating.toFixed(1)} ({totalReviews})
         </span>
      </div>
   )
}
