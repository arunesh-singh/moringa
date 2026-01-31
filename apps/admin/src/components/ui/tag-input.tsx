'use client'

import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { X } from 'lucide-react'
import { KeyboardEvent, useState } from 'react'

interface TagInputProps {
   value: string[]
   onChange: (tags: string[]) => void
   placeholder?: string
   disabled?: boolean
   suggestions?: string[]
}

export function TagInput({
   value,
   onChange,
   placeholder = 'Add tag...',
   disabled,
   suggestions = [],
}: TagInputProps) {
   const [input, setInput] = useState('')

   const addTag = (tag: string) => {
      const trimmed = tag.trim().toLowerCase()
      if (trimmed && !value.includes(trimmed)) {
         onChange([...value, trimmed])
      }
      setInput('')
   }

   const removeTag = (tagToRemove: string) => {
      onChange(value.filter((tag) => tag !== tagToRemove))
   }

   const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' || e.key === ',') {
         e.preventDefault()
         addTag(input)
      } else if (e.key === 'Backspace' && !input && value.length > 0) {
         removeTag(value[value.length - 1])
      }
   }

   const unusedSuggestions = suggestions.filter((s) => !value.includes(s))

   return (
      <div className="space-y-2">
         <div className="flex flex-wrap gap-2 p-2 border rounded-md min-h-[42px]">
            {value.map((tag) => (
               <Badge key={tag} variant="secondary" className="gap-1">
                  {tag}
                  <button
                     type="button"
                     onClick={() => removeTag(tag)}
                     disabled={disabled}
                     className="hover:text-destructive"
                  >
                     <X className="h-3 w-3" />
                  </button>
               </Badge>
            ))}
            <Input
               value={input}
               onChange={(e) => setInput(e.target.value)}
               onKeyDown={handleKeyDown}
               placeholder={value.length === 0 ? placeholder : ''}
               disabled={disabled}
               className="border-0 shadow-none focus-visible:ring-0 flex-1 min-w-[120px] h-6 p-0"
            />
         </div>
         {unusedSuggestions.length > 0 && (
            <div className="flex flex-wrap gap-1">
               <span className="text-xs text-muted-foreground">Suggestions:</span>
               {unusedSuggestions.map((suggestion) => (
                  <button
                     key={suggestion}
                     type="button"
                     onClick={() => addTag(suggestion)}
                     disabled={disabled}
                     className="text-xs text-primary hover:underline"
                  >
                     {suggestion}
                  </button>
               ))}
            </div>
         )}
      </div>
   )
}
