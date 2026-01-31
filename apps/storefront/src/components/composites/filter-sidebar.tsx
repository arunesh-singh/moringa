'use client'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
   Sheet,
   SheetContent,
   SheetHeader,
   SheetTitle,
   SheetTrigger,
} from '@/components/ui/sheet'
import { Slider } from '@/components/ui/slider'
import { cn } from '@/lib/utils'
import { Filter, X } from 'lucide-react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useMemo, useState } from 'react'

interface FilterOption {
   id: string
   label: string
   count?: number
}

interface FilterGroup {
   id: string
   label: string
   options: FilterOption[]
}

interface FilterSidebarProps {
   filters: FilterGroup[]
   priceRange?: { min: number; max: number; step?: number }
   className?: string
}

export function FilterSidebar({
   filters,
   priceRange,
   className,
}: FilterSidebarProps) {
   const router = useRouter()
   const pathname = usePathname()
   const searchParams = useSearchParams()

   // Parse selected filters from URL
   const selectedFilters = useMemo(() => {
      const result: Record<string, string[]> = {}
      filters.forEach((group) => {
         const param = searchParams.get(group.id)
         if (param) {
            result[group.id] = param.split(',').filter(Boolean)
         }
      })
      return result
   }, [searchParams, filters])

   // Parse price from URL
   const price = useMemo((): [number, number] => {
      const minParam = searchParams.get('minPrice')
      const maxParam = searchParams.get('maxPrice')
      return [
         minParam ? Number(minParam) : priceRange?.min || 0,
         maxParam ? Number(maxParam) : priceRange?.max || 10000,
      ]
   }, [searchParams, priceRange])

   // Local price state for slider (to avoid URL updates on every drag)
   const [localPrice, setLocalPrice] = useState<[number, number]>(price)

   // Sync local price when URL changes
   const priceKey = JSON.stringify(price)
   useMemo(() => {
      setLocalPrice(JSON.parse(priceKey))
   }, [priceKey])

   // Helper to update URL
   const updateURL = useCallback(
      (updates: Record<string, string | null>) => {
         const params = new URLSearchParams(searchParams.toString())

         Object.entries(updates).forEach(([key, value]) => {
            if (value === null || value === '') {
               params.delete(key)
            } else {
               params.set(key, value)
            }
         })

         // Reset page when filters change
         params.delete('page')

         const queryString = params.toString()
         const url = queryString ? `${pathname}?${queryString}` : pathname
         router.push(url, { scroll: false })
      },
      [pathname, router, searchParams]
   )

   const handleFilterChange = useCallback(
      (groupId: string, optionId: string, checked: boolean) => {
         const current = selectedFilters[groupId] || []
         let newValues: string[]

         if (checked) {
            newValues = [...current, optionId]
         } else {
            newValues = current.filter((id) => id !== optionId)
         }

         updateURL({
            [groupId]: newValues.length > 0 ? newValues.join(',') : null,
         })
      },
      [selectedFilters, updateURL]
   )

   const handlePriceChange = useCallback(
      (newPrice: [number, number]) => {
         const isDefault =
            newPrice[0] === (priceRange?.min || 0) &&
            newPrice[1] === (priceRange?.max || 10000)

         updateURL({
            minPrice: isDefault ? null : String(newPrice[0]),
            maxPrice: isDefault ? null : String(newPrice[1]),
         })
      },
      [priceRange, updateURL]
   )

   const handleClear = useCallback(() => {
      const updates: Record<string, null> = {}
      filters.forEach((group) => {
         updates[group.id] = null
      })
      updates.minPrice = null
      updates.maxPrice = null
      updateURL(updates)
      setLocalPrice([priceRange?.min || 0, priceRange?.max || 10000])
   }, [filters, priceRange, updateURL])

   const hasActiveFilters =
      Object.values(selectedFilters).some((arr) => arr.length > 0) ||
      (priceRange &&
         (price[0] !== priceRange.min || price[1] !== priceRange.max))

   const FilterContent = () => (
      <div className="space-y-6">
         {/* Filter Groups */}
         {filters.map((group, index) => (
            <div
               key={group.id}
               className={cn(
                  'space-y-3',
                  index > 0 && 'border-t border-border pt-6'
               )}
            >
               <h4 className="font-semibold">{group.label}</h4>
               <div className="space-y-2">
                  {group.options.map((option) => (
                     <label
                        key={option.id}
                        className="flex items-center space-x-3 cursor-pointer"
                     >
                        <Checkbox
                           id={`${group.id}-${option.id}`}
                           checked={
                              selectedFilters[group.id]?.includes(option.id) ||
                              false
                           }
                           onCheckedChange={(checked) =>
                              handleFilterChange(
                                 group.id,
                                 option.id,
                                 checked as boolean
                              )
                           }
                           className="h-4 w-4"
                        />
                        <span className="text-sm">{option.label}</span>
                     </label>
                  ))}
               </div>
            </div>
         ))}

         {/* Price Range Filter */}
         {priceRange && (
            <div className="border-t border-border pt-6 space-y-3">
               <h4 className="font-semibold">Price Range</h4>
               <Slider
                  min={priceRange.min}
                  max={priceRange.max}
                  step={priceRange.step || 100}
                  value={localPrice}
                  onValueChange={(value) =>
                     setLocalPrice(value as [number, number])
                  }
                  onValueCommitted={(value) =>
                     handlePriceChange(value as [number, number])
                  }
                  className="w-full"
               />
               <div className="flex justify-between text-sm text-muted-foreground">
                  <span>₹{localPrice[0]}</span>
                  <span>₹{localPrice[1]}</span>
               </div>
            </div>
         )}
      </div>
   )

   return (
      <>
         {/* Desktop Sidebar */}
         <aside
            className={cn(
               'hidden lg:block w-full lg:w-1/4 xl:w-1/5',
               className
            )}
         >
            <div className="sticky top-28 space-y-6">
               <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold">Filters</h3>
                  {hasActiveFilters && (
                     <button
                        onClick={handleClear}
                        className="text-sm font-medium text-primary hover:underline"
                     >
                        Clear All
                     </button>
                  )}
               </div>
               <FilterContent />
            </div>
         </aside>

         {/* Mobile Filter Drawer */}
         <Sheet>
            <SheetTrigger
               render={<Button variant="outline" className="lg:hidden" />}
            >
               <Filter className="mr-2 h-4 w-4" />
               Filters
               {hasActiveFilters && (
                  <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-white">
                     Active
                  </span>
               )}
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
               <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
               </SheetHeader>
               <ScrollArea className="h-[calc(100vh-100px)] pr-4 mt-6">
                  <FilterContent />
               </ScrollArea>
            </SheetContent>
         </Sheet>
      </>
   )
}

// Active Filters Display (chips)
export function ActiveFilters({
   filters,
   onRemove,
   onClearAll,
   className,
}: {
   filters: { group: string; option: string; label: string }[]
   onRemove: (group: string, option: string) => void
   onClearAll: () => void
   className?: string
}) {
   if (filters.length === 0) return null

   return (
      <div className={cn('flex flex-wrap items-center gap-2', className)}>
         <span className="text-sm font-medium">Active filters:</span>
         {filters.map((filter, index) => (
            <button
               key={`${filter.group}-${filter.option}-${index}`}
               onClick={() => onRemove(filter.group, filter.option)}
               className="flex items-center gap-1 rounded-full bg-luxury-red/10 px-3 py-1 text-sm hover:bg-luxury-red/20"
            >
               <span>{filter.label}</span>
               <X className="h-3 w-3" />
            </button>
         ))}
         <Button
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="h-auto p-0 text-xs hover:bg-transparent"
         >
            Clear all
         </Button>
      </div>
   )
}
