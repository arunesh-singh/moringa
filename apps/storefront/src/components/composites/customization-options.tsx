'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

interface CustomizationOption {
   id: string
   label: string
   type: 'select' | 'input' | 'textarea'
   options?: { value: string; label: string; price?: number }[]
   placeholder?: string
   maxLength?: number
   required?: boolean
}

interface CustomizationOptionsProps {
   options: CustomizationOption[]
   values: Record<string, string>
   onChange: (optionId: string, value: string) => void
   className?: string
}

export function CustomizationOptions({
   options,
   values,
   onChange,
   className,
}: CustomizationOptionsProps) {
   return (
      <div className={cn('space-y-4', className)}>
         {options.map((option) => (
            <div key={option.id} className="space-y-2">
               <Label htmlFor={option.id}>
                  {option.label}
                  {option.required && <span className="text-destructive ml-1">*</span>}
               </Label>

               {option.type === 'select' && option.options && (
                  <Select
                     value={values[option.id] || ''}
                     onValueChange={(value) => onChange(option.id, value)}
                  >
                     <SelectTrigger id={option.id}>
                        <SelectValue placeholder={option.placeholder || 'Select an option'} />
                     </SelectTrigger>
                     <SelectContent>
                        {option.options.map((opt) => (
                           <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                              {opt.price !== undefined && opt.price > 0 && (
                                 <span className="ml-2 text-xs text-muted-foreground">
                                    +${opt.price}
                                 </span>
                              )}
                           </SelectItem>
                        ))}
                     </SelectContent>
                  </Select>
               )}

               {option.type === 'input' && (
                  <Input
                     id={option.id}
                     value={values[option.id] || ''}
                     onChange={(e) => onChange(option.id, e.target.value)}
                     placeholder={option.placeholder}
                     maxLength={option.maxLength}
                     required={option.required}
                  />
               )}

               {option.type === 'textarea' && (
                  <Textarea
                     id={option.id}
                     value={values[option.id] || ''}
                     onChange={(e) => onChange(option.id, e.target.value)}
                     placeholder={option.placeholder}
                     maxLength={option.maxLength}
                     required={option.required}
                     rows={3}
                  />
               )}

               {option.maxLength && (
                  <p className="text-xs text-muted-foreground">
                     {(values[option.id] || '').length}/{option.maxLength} characters
                  </p>
               )}
            </div>
         ))}
      </div>
   )
}

// Pre-built customization for jewelry products
export function JewelryCustomization({
   values,
   onChange,
   className,
}: {
   values: Record<string, string>
   onChange: (optionId: string, value: string) => void
   className?: string
}) {
   const metalOptions: CustomizationOption = {
      id: 'metal',
      label: 'Metal Type',
      type: 'select',
      required: true,
      options: [
         { value: '14k-yellow', label: '14K Yellow Gold', price: 0 },
         { value: '14k-white', label: '14K White Gold', price: 50 },
         { value: '14k-rose', label: '14K Rose Gold', price: 50 },
         { value: '18k-yellow', label: '18K Yellow Gold', price: 200 },
         { value: '18k-white', label: '18K White Gold', price: 250 },
         { value: 'platinum', label: 'Platinum', price: 500 },
      ],
   }

   const sizeOptions: CustomizationOption = {
      id: 'size',
      label: 'Ring Size',
      type: 'select',
      required: true,
      options: Array.from({ length: 11 }, (_, i) => {
         const size = 4 + i * 0.5
         return { value: size.toString(), label: size.toString() }
      }),
   }

   const engravingOption: CustomizationOption = {
      id: 'engraving',
      label: 'Engraving (Optional)',
      type: 'input',
      placeholder: 'Enter text to engrave',
      maxLength: 20,
      required: false,
   }

   const options = [metalOptions, sizeOptions, engravingOption]

   return <CustomizationOptions options={options} values={values} onChange={onChange} className={className} />
}

// Preview display for selected customizations
export function CustomizationPreview({
   customizations,
   className,
}: {
   customizations: { label: string; value: string; price?: number }[]
   className?: string
}) {
   const totalAdditionalCost = customizations.reduce((sum, item) => sum + (item.price || 0), 0)

   return (
      <div className={cn('rounded-lg border border-border bg-muted/30 p-4', className)}>
         <h4 className="mb-3 font-semibold">Your Customizations</h4>
         <dl className="space-y-2 text-sm">
            {customizations.map((item, index) => (
               <div key={index} className="flex justify-between">
                  <dt className="text-muted-foreground">{item.label}:</dt>
                  <dd className="font-medium">
                     {item.value}
                     {item.price !== undefined && item.price > 0 && (
                        <span className="ml-2 text-xs text-muted-foreground">
                           +${item.price}
                        </span>
                     )}
                  </dd>
               </div>
            ))}
         </dl>
         {totalAdditionalCost > 0 && (
            <div className="mt-3 border-t border-border pt-3">
               <div className="flex justify-between font-semibold">
                  <span>Additional Cost:</span>
                  <span className="text-luxury-red">+${totalAdditionalCost}</span>
               </div>
            </div>
         )}
      </div>
   )
}
