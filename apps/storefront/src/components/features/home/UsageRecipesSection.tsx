import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function UsageRecipesSection() {
    const recipes = [
        {
            title: 'Morning Latte',
            description: 'Froth with almond milk and honey for a cozy start.',
            image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&h=450&fit=crop',
        },
        {
            title: 'Super Green Smoothie',
            description: 'Blend with banana, spinach, and pineapple.',
            image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=600&h=450&fit=crop',
        },
        {
            title: 'Savory Boost',
            description: 'Sprinkle over soups, salads, or roasted veggies.',
            image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=450&fit=crop',
        },
    ]

    return (
        <section id="recipes" className="px-4 py-16 bg-background-light dark:bg-background-dark">
            <div className="mx-auto max-w-[1200px]">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-[#111811] dark:text-white">
                            Easy Ways to Enjoy
                        </h2>
                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                            Versatile and delicious in your daily routine.
                        </p>
                    </div>
                    <Link
                        href="/recipes"
                        className="hidden md:flex items-center gap-1 text-primary font-bold hover:underline"
                    >
                        View All Recipes{' '}
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {recipes.map((recipe, index) => (
                        <div
                            key={index}
                            className="group cursor-pointer flex flex-col gap-3"
                        >
                            <div className="overflow-hidden rounded-lg aspect-[4/3]">
                                <div
                                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                    style={{ backgroundImage: `url("${recipe.image}")` }}
                                />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-[#111811] dark:text-white group-hover:text-primary transition-colors">
                                    {recipe.title}
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {recipe.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-8 flex justify-center md:hidden">
                    <Link
                        href="/recipes"
                        className="w-full rounded-lg border border-[#d5e2d5] bg-white py-3 font-bold text-[#111811] text-center"
                    >
                        View All Recipes
                    </Link>
                </div>
            </div>
        </section>
    )
}
