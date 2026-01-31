import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuGroup,
   DropdownMenuItem,
   DropdownMenuLabel,
   DropdownMenuPositioner,
   DropdownMenuSeparator,
   DropdownMenuShortcut,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { CreditCard, LogOut, PlusCircle, User } from 'lucide-react'

export function UserNav() {
   return (
      <DropdownMenu>
         <DropdownMenuTrigger
            render={
               <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
               />
            }
         >
            <Avatar className="h-8 w-8">
               <AvatarImage src="/avatars/01.png" alt="@shadcn" />
               <AvatarFallback>SC</AvatarFallback>
            </Avatar>
         </DropdownMenuTrigger>
         <DropdownMenuPositioner align="end">
            <DropdownMenuContent className="w-56">
               <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                     <p className="text-sm font-medium leading-none">shadcn</p>
                     <p className="text-xs leading-none text-muted-foreground">
                        m@example.com
                     </p>
                  </div>
               </DropdownMenuLabel>
               <DropdownMenuSeparator />
               <DropdownMenuGroup>
                  <DropdownMenuItem>
                     <User className="mr-2 h-4" />
                     <span>Profile</span>
                     <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                     <CreditCard className="mr-2 h-4" />
                     <span>Billing</span>
                     <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                     <PlusCircle className="mr-2 h-4" />
                     <span>New Team</span>
                  </DropdownMenuItem>
               </DropdownMenuGroup>
               <DropdownMenuSeparator />
               <DropdownMenuItem>
                  <LogOut className="mr-2 h-4" />
                  <span>Log out</span>
                  <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
               </DropdownMenuItem>
            </DropdownMenuContent>
         </DropdownMenuPositioner>
      </DropdownMenu>
   )
}
