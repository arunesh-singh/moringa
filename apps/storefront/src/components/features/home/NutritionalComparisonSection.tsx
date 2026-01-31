import { Droplets, Leaf, Sun, Activity } from 'lucide-react'

export function NutritionalComparisonSection() {
    const stats = [
        {
            icon: Droplets,
            multiplier: '17x Calcium',
            comparison: 'Compared to Milk',
            color: 'blue',
        },
        {
            icon: Leaf,
            multiplier: '25x Iron',
            comparison: 'Compared to Spinach',
            color: 'green',
        },
        {
            icon: Sun,
            multiplier: '7x Vitamin C',
            comparison: 'Compared to Oranges',
            color: 'orange',
        },
        {
            icon: Activity,
            multiplier: '9x Protein',
            comparison: 'Compared to Yogurt',
            color: 'purple',
        },
    ]

    return (
        <section className="px-4 py-16 bg-white dark:bg-[#1a261b]">
            <div className="mx-auto max-w-[1200px] text-center">
                <div className="mb-12 flex flex-col items-center gap-4">
                    <span className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary uppercase tracking-wider">
                        Superfood Stats
                    </span>
                    <h2 className="text-3xl font-bold leading-tight text-[#111811] dark:text-white md:text-4xl">
                        Nutritional Powerhouse
                    </h2>
                    <p className="max-w-[700px] text-gray-600 dark:text-gray-300">
                        See how Moringa stacks up against common nutrient sources.
                        It's nature's multivitamin.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center gap-4 rounded-xl border border-gray-100 bg-[#f9fbf9] p-8 transition-shadow hover:shadow-lg dark:bg-[#223023] dark:border-gray-700"
                        >
                            <div
                                className={`flex h-16 w-16 items-center justify-center rounded-full bg-${stat.color}-100 text-${stat.color}-600`}
                            >
                                <stat.icon className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-[#111811] dark:text-white">
                                    {stat.multiplier}
                                </h3>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    {stat.comparison}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
