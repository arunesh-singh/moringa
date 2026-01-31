import Link from 'next/link'

export function MoringaHeroSection() {
    return (
        <section className="relative px-4 py-10 md:px-10 lg:px-40 lg:py-20">
            <div className="mx-auto max-w-[1200px]">
                <div className="flex flex-col gap-10 lg:flex-row lg:items-center">
                    <div className="flex flex-col gap-6 lg:w-1/2">
                        <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] text-[#111811] dark:text-white md:text-5xl lg:text-6xl">
                            The Miracle Tree: <br />
                            <span className="text-primary">Caffeine-Free</span> Energy
                            Boost
                        </h1>
                        <p className="text-base text-[#5d895e] dark:text-gray-300 md:text-lg max-w-[500px]">
                            Experience the nutrient-dense superfood packed with
                            antioxidants and essential amino acids. 100% Organic,
                            Vegan, and Non-GMO.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link
                                href="/products"
                                className="flex items-center justify-center rounded-full bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/30 transition-transform hover:scale-105 hover:bg-[#43aa46]"
                            >
                                Shop Organic Moringa
                            </Link>
                            <Link
                                href="#benefits"
                                className="flex items-center justify-center rounded-full bg-white border border-[#d5e2d5] px-8 py-4 text-base font-bold text-[#111811] hover:bg-gray-50 dark:bg-transparent dark:text-white dark:border-gray-600 dark:hover:bg-white/5"
                            >
                                Learn More
                            </Link>
                        </div>
                    </div>
                    <div className="lg:w-1/2">
                        <div
                            className="aspect-square w-full rounded-2xl bg-center bg-cover shadow-2xl"
                            style={{
                                backgroundImage:
                                    'url("/img/moringa/hero.png")',
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
