import { LenisProvider } from '@/providers/lenis-provider'
import { ModalProvider } from '@/providers/modal-provider'
import { ThemeProvider } from '@/providers/theme-provider'
import { StoreInitializer } from '@/store/initializer'
import { Manrope, Playfair_Display } from 'next/font/google'
import { Toaster } from 'sonner'

import './globals.css'

const manrope = Manrope({
   subsets: ['latin'],
   weight: ['400', '500', '600', '700', '800'],
   variable: '--font-manrope',
   display: 'swap',
})

const playfair = Playfair_Display({
   subsets: ['latin'],
   weight: ['400', '600', '700'],
   variable: '--font-playfair',
   display: 'swap',
})

export const metadata = {
   title: 'Store',
   description: 'E-Commerce Store',
   keywords: ['E-Commerce', 'Store', 'Shop'],
   authors: [{ name: 'Sesto', url: 'https://github.com/sesto-dev' }],
   creator: 'Sesto',
   publisher: 'Sesto',
}

export default async function RootLayout({
   children,
}: {
   children: React.ReactNode
}) {
   return (
      <html lang="en" suppressHydrationWarning>
         <body className={`${manrope.variable} ${playfair.variable} font-sans`}>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
               <LenisProvider>
                  <StoreInitializer />
                  <Toaster />
                  <ModalProvider />
                  {children}
               </LenisProvider>
            </ThemeProvider>
         </body>
      </html>
   )
}
