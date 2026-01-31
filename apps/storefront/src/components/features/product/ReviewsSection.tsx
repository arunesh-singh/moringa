'use client'

import { Star } from 'lucide-react'

const reviews = [
    {
        name: 'Sarah Jenkins',
        initials: 'SJ',
        title: 'My energy is back!',
        comment: '"I replaced my second cup of coffee with a moringa latte and I don\'t get the afternoon crash anymore. The taste is earthy but pleasant."',
        verified: true,
    },
    {
        name: 'Marcus Lee',
        initials: 'ML',
        title: 'Glowing skin',
        comment: '"Been adding this to my morning smoothie for 3 weeks. My skin looks clearer and feels more hydrated. Definitely subscribing."',
        verified: true,
    },
    {
        name: 'Emily Ross',
        initials: 'ER',
        title: 'Digestion savior',
        comment: '"I\'ve struggled with bloating for years. This has been a game changer for my gut health. Highly recommend trying the subscription."',
        verified: true,
    },
]

export function ReviewsSection() {
    return (
        <section className="mt-24 mb-20" id="reviews">
            <div className="flex items-end justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-[#111811] mb-2">What Our Community Says</h2>
                    <div className="flex items-center gap-2">
                        <div className="flex text-primary">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 fill-current" />
                            ))}
                        </div>
                        <span className="text-gray-600 font-medium">4.9/5 based on 542 reviews</span>
                    </div>
                </div>
                <button className="hidden sm:block text-primary font-bold hover:underline underline-offset-4">Write a review</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reviews.map((review, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
                        <div className="flex items-center gap-1 text-primary mb-3">
                            {[...Array(5)].map((_, j) => (
                                <Star key={j} className="w-4 h-4 fill-current" />
                            ))}
                        </div>
                        <h3 className="font-bold text-lg mb-2">{review.title}</h3>
                        <p className="text-gray-600 mb-6 flex-1">{review.comment}</p>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                                {review.initials}
                            </div>
                            <div>
                                <p className="text-sm font-bold text-[#111811]">{review.name}</p>
                                {review.verified && <p className="text-xs text-gray-400">Verified Buyer</p>}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
