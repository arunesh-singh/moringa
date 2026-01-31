import { HealthBenefitsSection } from '@/components/features/home/HealthBenefitsSection'
import { MoringaHeroSection } from '@/components/features/home/MoringaHeroSection'
import { MoringaVsMatchaSection } from '@/components/features/home/MoringaVsMatchaSection'
import { NutritionalComparisonSection } from '@/components/features/home/NutritionalComparisonSection'
import { TestimonialsSection } from '@/components/features/home/TestimonialsSection'
import { UsageRecipesSection } from '@/components/features/home/UsageRecipesSection'
import {
   NewsletterWrapper,
} from '@/components/features/home/animated-sections'
import { Newsletter } from '@/components/native/newsletter'
import { getTopReviews } from '@/lib/cache/products'

export default async function Index() {
   const reviews = await getTopReviews(6)

   return (
      <div className="flex flex-col gap-0 pb-16">
         {/* Hero Section - The Miracle Tree */}
         <MoringaHeroSection />

         {/* Nutritional Comparison - 17x Calcium, 25x Iron, etc. */}
         <NutritionalComparisonSection />

         {/* Health Benefits - Glassmorphism Cards */}
         <HealthBenefitsSection />

         {/* Moringa vs Matcha Comparison Table */}
         <MoringaVsMatchaSection />

         {/* Usage & Recipes */}
         <UsageRecipesSection />

         {/* Customer Testimonials */}
         <TestimonialsSection reviews={reviews} />

         {/* Newsletter */}
         <NewsletterWrapper>
            <Newsletter />
         </NewsletterWrapper>

         {/* FDA Disclaimer Footer */}
         <section className="px-4 py-8 bg-gray-50 dark:bg-[#111811]">
            <div className="mx-auto max-w-[1200px]">
               <p className="text-xs text-gray-400 leading-relaxed text-justify">
                  *FDA Disclaimer: These statements have not been evaluated by
                  the Food and Drug Administration. This product is not intended
                  to diagnose, treat, cure, or prevent any disease. Consult your
                  physician before use if you are pregnant, nursing, or have a
                  medical condition.
               </p>
            </div>
         </section>
      </div>
   )
}
