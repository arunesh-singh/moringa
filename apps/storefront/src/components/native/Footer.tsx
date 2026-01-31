import { Newsletter } from '@/components/native/newsletter'
import { TrustSignals } from '@/components/native/trust-signals'
import { Separator } from '@/components/ui/separator'
import config from '@/config/site'
import {
   Facebook,
   GithubIcon,
   InstagramIcon,
   Leaf,
   Mail,
   MapPin,
   Phone,
   TwitterIcon,
} from 'lucide-react'
import Link from 'next/link'

const footerLinks = [
   {
      label: 'SHOP',
      links: [
         { label: 'Moringa Powder', url: '/products/moringa-powder' },
         { label: 'Capsules', url: '/products/capsules' },
         { label: 'Bundles', url: '/products/bundles' },
      ],
   },
   {
      label: 'COMPANY',
      links: [
         { label: 'Sourcing', url: '/about#sourcing' },
         { label: 'Contact', url: '/contact' },
      ],
   },
   {
      label: 'LEGAL',
      links: [
         { label: 'Privacy Policy', url: '/privacy' },
         { label: 'Terms & Conditions', url: '/terms' },
         { label: 'Cookie Policy', url: '/cookies' },
      ],
   },
]

export default function Footer() {
   return (
      <footer className="mt-20 w-full border-t border-border bg-luxury-bg-light dark:bg-moringa-bg-dark">
         <div className="px-[1.4rem] md:px-16 lg:px-24 xl:px-32 2xl:px-48">
            {/* Trust Signals */}
            <div className="py-12">
               <TrustSignals variant="horizontal" />
            </div>

            <Separator />

            {/* Main Footer Content */}
            <div className="grid gap-8 py-12 md:grid-cols-2 lg:grid-cols-5">
               {/* Brand Section */}
               <div className="lg:col-span-2">
                  <Link href="/" className="mb-4 inline-block">
                     <div className="flex items-center gap-2">
                        <Leaf className="w-6 h-6 text-primary" />
                        <h2 className="text-xl font-bold tracking-tight">
                           Moringa Co.
                        </h2>
                     </div>
                  </Link>
                  <p className="mb-4 text-sm text-muted-foreground max-w-md">
                     Nourishing your body with nature's finest superfood. 100% Organic, Ethically Sourced.
                  </p>

                  <Newsletter />
               </div>

               {/* Footer Links */}
               {footerLinks.map(({ label, links }) => (
                  <div key={label}>
                     <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">
                        {label}
                     </h3>
                     <ul className="space-y-2">
                        {links.map(({ label, url }) => (
                           <li key={label}>
                              <Link
                                 href={url}
                                 className="text-sm text-muted-foreground transition-colors hover:text-primary"
                              >
                                 {label}
                              </Link>
                           </li>
                        ))}
                     </ul>
                  </div>
               ))}
            </div>

            <Separator />

            {/* FDA Disclaimer */}
            <div className="py-8">
               <p className="text-xs text-gray-400 leading-relaxed text-justify">
                  *FDA Disclaimer: These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease. Consult your physician before use if you are pregnant, nursing, or have a medical condition.
               </p>
            </div>

            <Separator />

            {/* Bottom Footer */}
            <div className="flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
               {/* Copyright */}
               <p className="text-sm text-muted-foreground">
                  © {new Date().getFullYear()} Moringa Co. All Rights Reserved.
               </p>

               {/* Social Links */}
               <div className="flex items-center gap-4">
                  <a
                     href="https://instagram.com"
                     target="_blank"
                     rel="noreferrer"
                     className="text-muted-foreground transition-colors hover:text-primary"
                     aria-label="Instagram"
                  >
                     <InstagramIcon className="h-5 w-5" />
                  </a>
                  <a
                     href="https://facebook.com"
                     target="_blank"
                     rel="noreferrer"
                     className="text-muted-foreground transition-colors hover:text-primary"
                     aria-label="Facebook"
                  >
                     <Facebook className="h-5 w-5" />
                  </a>
               </div>
            </div>
         </div>
      </footer>
   )
}
