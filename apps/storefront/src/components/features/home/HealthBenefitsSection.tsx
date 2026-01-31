import { Activity, Heart, Shield, Sparkles } from 'lucide-react'

export function HealthBenefitsSection() {
    const benefits = [
        {
            icon: Activity,
            title: 'Blood Sugar',
            description:
                'Helps regulate glucose levels naturally and prevents spikes.',
            color: 'text-primary',
        },
        {
            icon: Heart,
            title: 'Heart Health',
            description:
                'Supports cardiovascular function and healthy cholesterol.',
            color: 'text-red-500',
        },
        {
            icon: Shield,
            title: 'Immune Boost',
            description:
                "Rich in antioxidants to fortify your body's natural defenses.",
            color: 'text-blue-500',
        },
        {
            icon: Sparkles,
            title: 'Radiant Skin',
            description: 'Detoxifies from within for a healthy, youthful glow.',
            color: 'text-pink-500',
        },
    ]

    return (
        <section className="relative px-4 py-20 bg-background-light dark:bg-background-dark overflow-hidden">
            {/* Background decoration */}
            <div className="absolute -left-20 top-20 h-96 w-96 rounded-full bg-primary/20 blur-[100px]" />
            <div className="absolute -right-20 bottom-20 h-96 w-96 rounded-full bg-yellow-400/20 blur-[100px]" />

            <div className="relative mx-auto max-w-[1200px]">
                <div className="mb-10 text-center">
                    <h2 className="text-3xl font-bold leading-tight text-[#111811] dark:text-white md:text-4xl">
                        Unlock Your Best Self
                    </h2>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {benefits.map((benefit, index) => (
                        <div
                            key={index}
                            className="glass-card flex flex-col gap-4 rounded-xl p-6 shadow-sm backdrop-blur-md bg-white/40 border border-white/60"
                        >
                            <div className={benefit.color}>
                                <benefit.icon className="w-10 h-10" />
                            </div>
                            <div>
                                <h3 className="mb-2 text-lg font-bold text-[#111811] dark:text-white">
                                    {benefit.title}
                                </h3>
                                <p className="text-sm text-gray-700 dark:text-gray-300">
                                    {benefit.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
