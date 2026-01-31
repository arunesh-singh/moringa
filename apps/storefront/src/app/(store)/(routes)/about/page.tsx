import { Hero } from '@/components/native/hero'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Award, Heart, Leaf, Sparkles } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function About() {
   const values = [
      {
         icon: Sparkles,
         title: 'Exceptional Craftsmanship',
         description:
            'Each piece is meticulously handcrafted by master artisans with decades of experience, ensuring unparalleled quality and attention to detail.',
      },
      {
         icon: Leaf,
         title: 'Ethical Sourcing',
         description:
            'We source only conflict-free diamonds and ethically mined precious metals, supporting fair trade practices and sustainable mining.',
      },
      {
         icon: Heart,
         title: 'Customer First',
         description:
            'Your satisfaction is our priority. We offer personalized service, lifetime warranties, and expert guidance every step of the way.',
      },
      {
         icon: Award,
         title: 'Timeless Design',
         description:
            'Our designs blend classic elegance with contemporary style, creating pieces that transcend trends and become cherished heirlooms.',
      },
   ]

   const team = [
      {
         name: 'Sarah Anderson',
         role: 'Founder & Creative Director',
         image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
         bio: 'With over 20 years in fine jewelry design, Sarah founded our atelier with a vision to create timeless pieces that celebrate life\'s precious moments.',
      },
      {
         name: 'Michael Chen',
         role: 'Master Jeweler',
         image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
         bio: 'A third-generation jeweler, Michael brings traditional techniques and modern innovation to every piece he crafts.',
      },
      {
         name: 'Elena Rodriguez',
         role: 'Gemologist',
         image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
         bio: 'Elena\'s expertise in gemology ensures every stone we use meets our exacting standards for quality and ethical sourcing.',
      },
   ]

   return (
      <div className="space-y-20 pb-16">
         {/* Hero Section with Gold Theme */}
         <div className="bg-luxury-about-bg-light dark:bg-luxury-about-bg-dark -mx-[1.4rem] md:-mx-16 lg:-mx-24 xl:-mx-32 2xl:-mx-48 px-[1.4rem] md:px-16 lg:px-24 xl:px-32 2xl:px-48">
            <div className="py-16">
               <Hero
                  title="Our Story"
                  subtitle="Where artistry meets excellence. Discover the passion and craftsmanship behind every piece we create."
                  backgroundImage="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1920&h=1080&fit=crop"
                  ctaText="Explore Our Collection"
                  ctaHref="/products"
                  className="[&>div]:border-luxury-gold [&>div]:shadow-luxury-gold/20"
               />
            </div>
         </div>

         {/* Our Philosophy */}
         <section className="container mx-auto">
            <div className="grid gap-12 md:grid-cols-2 items-center">
               <div className="relative aspect-4/3 overflow-hidden rounded-lg">
                  <Image
                     src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&h=600&fit=crop"
                     alt="Jewelry workshop"
                     fill
                     className="object-cover"
                  />
               </div>
               <div className="space-y-6">
                  <Badge className="bg-luxury-gold hover:bg-luxury-gold text-white">
                     Our Philosophy
                  </Badge>
                  <h2 className="font-serif text-3xl font-bold md:text-4xl">
                     Crafting Moments That Last Forever
                  </h2>
                  <p className="leading-relaxed text-muted-foreground">
                     Founded in 2010, our atelier has been dedicated to creating exceptional
                     fine jewelry that celebrates life's most precious moments. We believe that
                     jewelry is more than adornment—it's a tangible expression of love, a
                     marker of milestones, and a legacy passed through generations.
                  </p>
                  <p className="leading-relaxed text-muted-foreground">
                     Every piece that leaves our workshop carries with it our commitment to
                     excellence, from the selection of ethically sourced materials to the final
                     polish that makes each creation shine. We don't just make jewelry; we craft
                     heirlooms.
                  </p>
               </div>
            </div>
         </section>

         {/* Our Values */}
         <section className="bg-luxury-about-bg-light dark:bg-luxury-about-bg-dark -mx-[1.4rem] md:-mx-16 lg:-mx-24 xl:-mx-32 2xl:-mx-48 px-[1.4rem] md:px-16 lg:px-24 xl:px-32 2xl:px-48 py-16">
            <div className="container mx-auto">
               <div className="mb-12 text-center">
                  <Badge className="mb-4 bg-luxury-gold hover:bg-luxury-gold text-white">
                     Our Values
                  </Badge>
                  <h2 className="font-serif text-3xl font-bold md:text-4xl">
                     What We Stand For
                  </h2>
               </div>

               <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                  {values.map((value, index) => (
                     <div key={index} className="text-center space-y-4">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-luxury-gold/10">
                           <value.icon className="h-8 w-8 text-luxury-gold" />
                        </div>
                        <h3 className="font-semibold text-lg">{value.title}</h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                           {value.description}
                        </p>
                     </div>
                  ))}
               </div>
            </div>
         </section>

         {/* Craftsmanship */}
         <section id="craft" className="container mx-auto">
            <div className="grid gap-12 md:grid-cols-2 items-center">
               <div className="space-y-6 order-2 md:order-1">
                  <Badge className="bg-luxury-gold hover:bg-luxury-gold text-white">
                     Craftsmanship
                  </Badge>
                  <h2 className="font-serif text-3xl font-bold md:text-4xl">
                     The Art of Fine Jewelry Making
                  </h2>
                  <p className="leading-relaxed text-muted-foreground">
                     Our master jewelers blend time-honored techniques passed down through
                     generations with cutting-edge technology. Each piece undergoes countless
                     hours of meticulous work, from initial sketches to the final setting of
                     each precious stone.
                  </p>
                  <p className="leading-relaxed text-muted-foreground">
                     We use traditional hand-forging methods alongside modern precision tools,
                     ensuring that every detail is perfect. Our workshop is where artistry meets
                     excellence, and where your dreams take tangible form.
                  </p>
                  <div className="grid grid-cols-3 gap-4 pt-4">
                     <div className="text-center">
                        <p className="font-serif text-3xl font-bold text-luxury-gold">20+</p>
                        <p className="text-sm text-muted-foreground">Years Experience</p>
                     </div>
                     <div className="text-center">
                        <p className="font-serif text-3xl font-bold text-luxury-gold">5000+</p>
                        <p className="text-sm text-muted-foreground">Pieces Crafted</p>
                     </div>
                     <div className="text-center">
                        <p className="font-serif text-3xl font-bold text-luxury-gold">100%</p>
                        <p className="text-sm text-muted-foreground">Satisfaction</p>
                     </div>
                  </div>
               </div>
               <div className="relative aspect-4/3 overflow-hidden rounded-lg order-1 md:order-2">
                  <Image
                     src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=600&fit=crop"
                     alt="Artisan crafting jewelry"
                     fill
                     className="object-cover"
                  />
               </div>
            </div>
         </section>

         {/* Ethical Sourcing */}
         <section id="ethical" className="container mx-auto">
            <div className="grid gap-12 md:grid-cols-2 items-center">
               <div className="relative aspect-4/3 overflow-hidden rounded-lg">
                  <Image
                     src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=600&fit=crop"
                     alt="Ethically sourced gems"
                     fill
                     className="object-cover"
                  />
               </div>
               <div className="space-y-6">
                  <Badge className="bg-luxury-gold hover:bg-luxury-gold text-white">
                     Ethical Sourcing
                  </Badge>
                  <h2 className="font-serif text-3xl font-bold md:text-4xl">
                     Responsible & Sustainable
                  </h2>
                  <p className="leading-relaxed text-muted-foreground">
                     We are deeply committed to ethical practices in every aspect of our
                     business. All our diamonds are certified conflict-free, and we work
                     exclusively with suppliers who share our values of fair labor practices and
                     environmental responsibility.
                  </p>
                  <div className="space-y-3">
                     <div className="flex items-start gap-3">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-luxury-gold/10">
                           <Leaf className="h-4 w-4 text-luxury-gold" />
                        </div>
                        <div>
                           <h4 className="font-semibold">Conflict-Free Diamonds</h4>
                           <p className="text-sm text-muted-foreground">
                              Every diamond is certified through the Kimberley Process
                           </p>
                        </div>
                     </div>
                     <div className="flex items-start gap-3">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-luxury-gold/10">
                           <Leaf className="h-4 w-4 text-luxury-gold" />
                        </div>
                        <div>
                           <h4 className="font-semibold">Recycled Precious Metals</h4>
                           <p className="text-sm text-muted-foreground">
                              We use recycled gold and platinum when possible
                           </p>
                        </div>
                     </div>
                     <div className="flex items-start gap-3">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-luxury-gold/10">
                           <Leaf className="h-4 w-4 text-luxury-gold" />
                        </div>
                        <div>
                           <h4 className="font-semibold">Fair Trade Practices</h4>
                           <p className="text-sm text-muted-foreground">
                              Supporting artisan communities and fair wages
                           </p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Meet Our Team */}
         <section className="container mx-auto">
            <div className="mb-12 text-center">
               <Badge className="mb-4 bg-luxury-gold hover:bg-luxury-gold text-white">
                  Our Team
               </Badge>
               <h2 className="font-serif text-3xl font-bold md:text-4xl">The Artists Behind Our Craft</h2>
               <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                  Meet the passionate individuals who bring our jewelry to life
               </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
               {team.map((member, index) => (
                  <div key={index} className="text-center space-y-4">
                     <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-full">
                        <Image
                           src={member.image}
                           alt={member.name}
                           fill
                           className="object-cover"
                        />
                     </div>
                     <div>
                        <h3 className="font-serif text-xl font-bold">{member.name}</h3>
                        <p className="text-sm text-luxury-gold">{member.role}</p>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                           {member.bio}
                        </p>
                     </div>
                  </div>
               ))}
            </div>
         </section>

         {/* CTA Section */}
         <section className="bg-luxury-gold text-white -mx-[1.4rem] md:-mx-16 lg:-mx-24 xl:-mx-32 2xl:-mx-48 px-[1.4rem] md:px-16 lg:px-24 xl:px-32 2xl:px-48 py-16">
            <div className="container mx-auto text-center space-y-6">
               <h2 className="font-serif text-3xl font-bold md:text-4xl">
                  Ready to Find Your Perfect Piece?
               </h2>
               <p className="text-white/90 max-w-2xl mx-auto">
                  Explore our curated collections or schedule a consultation with our experts
                  to create something truly unique.
               </p>
               <div className="flex flex-wrap justify-center gap-4">
                  <Button asChild size="lg" className="bg-white text-luxury-gold hover:bg-white/90">
                     <Link href="/products">Browse Collections</Link>
                  </Button>
                  <Button
                     asChild
                     size="lg"
                     variant="outline"
                     className="border-white text-white hover:bg-white/10 hover:text-white"
                  >
                     <Link href="/contact">Schedule Consultation</Link>
                  </Button>
               </div>
            </div>
         </section>
      </div>
   )
}
