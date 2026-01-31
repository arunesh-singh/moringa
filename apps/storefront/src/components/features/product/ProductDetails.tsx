'use client'

import { useState } from 'react'
import { Star, Heart, ShieldCheck, Leaf, Zap, Microscope, Sprout, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ProductDetails() {
    const [purchaseType, setPurchaseType] = useState('one-time')

    return (
        <div className="flex flex-col">
            {/* Header Info */}
            <div className="mb-6 border-b border-gray-200 pb-6">
                <div className="flex items-center justify-between mb-2">
                    <h1 className="text-3xl md:text-4xl font-bold text-[#111811] tracking-tight">
                        Organic Moringa Leaf Powder
                    </h1>
                    <button className="text-gray-400 hover:text-red-500 transition-colors">
                        <Heart className="w-6 h-6" />
                    </button>
                </div>
                <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                        ))}
                        <span className="ml-2 text-sm font-semibold text-[#111811]">4.9</span>
                    </div>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <a href="#reviews" className="text-sm font-medium text-primary hover:underline underline-offset-4">
                        Read 542 reviews
                    </a>
                </div>
                <p className="text-gray-600 leading-relaxed">
                    Nature’s ultimate multivitamin. Our 100% pure organic Moringa powder boosts energy, supports immunity, and promotes radiant skin. Sourced sustainably from family farms.
                </p>
            </div>

            {/* Subscription Box */}
            <div className="rounded-2xl p-5 mb-8 shadow-sm ring-1 ring-primary/20 bg-white/50 backdrop-blur-md">
                <div className="flex flex-col gap-3">
                    {/* One-time */}
                    <label 
                        className={`relative flex items-center p-4 rounded-xl border cursor-pointer transition-all ${
                            purchaseType === 'one-time' ? 'border-primary/40 bg-white' : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                        onClick={() => setPurchaseType('one-time')}
                    >
                        <input 
                            type="radio" 
                            name="purchase_type" 
                            checked={purchaseType === 'one-time'} 
                            onChange={() => {}}
                            className="h-5 w-5 text-primary focus:ring-primary" 
                        />
                        <div className="ml-4 flex flex-1 flex-col">
                            <span className="font-semibold text-text-main">One-time purchase</span>
                            <span className="text-sm text-gray-500">Single jar (30 servings)</span>
                        </div>
                        <div className="text-right">
                            <span className="block font-bold text-lg text-text-main">₹24.99</span>
                        </div>
                    </label>

                    {/* Subscription */}
                    <label 
                        className={`relative flex items-center p-4 rounded-xl border-2 cursor-pointer shadow-sm transition-all ${
                            purchaseType === 'subscription' ? 'border-primary bg-primary/5' : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                        onClick={() => setPurchaseType('subscription')}
                    >
                        <div className="absolute -top-3 right-4 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide shadow-sm">
                            Best Value
                        </div>
                        <input 
                            type="radio" 
                            name="purchase_type" 
                            checked={purchaseType === 'subscription'} 
                            onChange={() => {}}
                            className="h-5 w-5 text-primary focus:ring-primary" 
                        />
                        <div className="ml-4 flex flex-1 flex-col">
                            <span className="font-bold text-[#111811] flex items-center gap-2">
                                Subscribe & Save 
                                <span className="text-primary text-xs bg-white px-1.5 py-0.5 rounded border border-primary/20">15% OFF</span>
                            </span>
                            <span className="text-sm text-gray-600 mt-0.5">Flexible delivery every 30 days</span>
                        </div>
                        <div className="text-right">
                            <span className="block font-bold text-lg text-primary">₹21.24</span>
                            <span className="block text-xs text-gray-400 line-through">₹24.99</span>
                        </div>
                    </label>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                    <Button className="w-full py-6 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-lg shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 active:translate-y-0">
                        Add to Cart - {purchaseType === 'one-time' ? '₹24.99' : '₹21.24'}
                    </Button>
                    <Button variant="outline" className="w-full py-6 border-text-main text-[#111811] hover:bg-black/5 rounded-xl font-semibold">
                        Buy with <span className="font-bold ml-1">ShopPay</span>
                    </Button>
                </div>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
                    <ShieldCheck className="w-4 h-4 text-primary" />
                    <span>30-Day Money-Back Guarantee</span>
                    <span className="mx-1">•</span>
                    <span>Free Shipping over ₹500</span>
                </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-4 gap-2 mb-8 border-b border-gray-200 pb-8">
                {[
                    { icon: Leaf, label: '100% Organic' },
                    { icon: Zap, label: 'Caffeine Free' },
                    { icon: Microscope, label: 'Non GMO' },
                    { icon: Sprout, label: '100% Vegan' },
                ].map((badge, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 text-center">
                        <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-primary">
                            <badge.icon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-medium text-gray-600 uppercase tracking-tight leading-tight">
                            {badge.label.split(' ')[0]}<br/>{badge.label.split(' ')[1]}
                        </span>
                    </div>
                ))}
            </div>

            {/* Accordions */}
            <div className="flex flex-col gap-4">
                <details className="group border-b border-gray-200 pb-4">
                    <summary className="flex items-center justify-between cursor-pointer list-none py-2">
                        <span className="text-lg font-semibold text-[#111811]">Nutritional Comparison</span>
                        <ChevronDown className="text-gray-400 transition group-open:rotate-180 group-open:text-primary" />
                    </summary>
                    <div className="text-gray-600 mt-4 animate-in fade-in duration-300">
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                    <tr>
                                        <th className="px-4 py-2 rounded-l-lg">Nutrient</th>
                                        <th className="px-4 py-2 text-primary font-bold">Moringa</th>
                                        <th className="px-4 py-2 rounded-r-lg">Kale</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    <tr><td className="px-4 py-2 font-medium">Protein</td><td className="px-4 py-2 text-primary font-semibold">2x</td><td className="px-4 py-2 text-gray-400">1x</td></tr>
                                    <tr><td className="px-4 py-2 font-medium">Iron</td><td className="px-4 py-2 text-primary font-semibold">4x</td><td className="px-4 py-2 text-gray-400">1x</td></tr>
                                    <tr><td className="px-4 py-2 font-medium">Calcium</td><td className="px-4 py-2 text-primary font-semibold">3x</td><td className="px-4 py-2 text-gray-400">1x</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </details>

                <details className="group border-b border-gray-200 pb-4">
                    <summary className="flex items-center justify-between cursor-pointer list-none py-2">
                        <span className="text-lg font-semibold text-[#111811]">Usage Instructions</span>
                        <ChevronDown className="text-gray-400 transition group-open:rotate-180 group-open:text-primary" />
                    </summary>
                    <div className="text-gray-600 mt-4">
                        <p className="mb-2">Start with 1/2 teaspoon daily and gradually increase to 1 teaspoon.</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Mix into smoothies for a green boost.</li>
                            <li>Stir into hot water for a tea-like experience.</li>
                            <li>Sprinkle over salads or soups.</li>
                        </ul>
                    </div>
                </details>

                <details className="group pb-4">
                    <summary className="flex items-center justify-between cursor-pointer list-none py-2">
                        <span className="text-lg font-semibold text-[#111811]">Ingredients</span>
                        <ChevronDown className="text-gray-400 transition group-open:rotate-180 group-open:text-primary" />
                    </summary>
                    <div className="text-gray-600 mt-4">
                        <p><strong>Ingredients:</strong> 100% Certified Organic Moringa Oleifera Leaf Powder.</p>
                        <p className="mt-2 text-xs text-gray-500">Origin: Sustainably sourced from India.</p>
                    </div>
                </details>
            </div>
        </div>
    )
}
