import { ProductGallery } from '@/components/features/product/ProductGallery'
import { ProductDetails } from '@/components/features/product/ProductDetails'
import { ReviewsSection } from '@/components/features/product/ReviewsSection'
import { CrossSellSection } from '@/components/features/product/CrossSellSection'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default function ProductPage() {
    return (
        <main className="max-w-[1280px] mx-auto py-6 pb-20">
            {/* Breadcrumbs */}
            <nav className="flex items-center text-sm font-medium text-muted-foreground mb-8">
                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                <ChevronRight className="mx-2 w-4 h-4 text-gray-400" />
                <Link href="/products" className="hover:text-primary transition-colors">Superfoods</Link>
                <ChevronRight className="mx-2 w-4 h-4 text-gray-400" />
                <span className="text-primary font-semibold">Moringa Powder</span>
            </nav>

            {/* Product Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
                {/* Left Column: Gallery */}
                <ProductGallery />

                {/* Right Column: Product Info */}
                <ProductDetails />
            </div>

            {/* Social Proof Section */}
            <ReviewsSection />

            {/* Cross Sell Section */}
            <CrossSellSection />
        </main>
    )
}
