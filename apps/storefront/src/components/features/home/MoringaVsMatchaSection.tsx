import { Zap } from 'lucide-react'

export function MoringaVsMatchaSection() {
    const comparisons = [
        {
            benefit: 'Caffeine Content',
            moringa: '0mg (Caffeine-Free)',
            matcha: '~35-70mg',
            highlight: true,
        },
        {
            benefit: 'Key Effect',
            moringa: 'Sustained Vitality',
            matcha: 'Alertness + Jitters',
        },
        { benefit: 'Fiber', moringa: 'High Fiber', matcha: 'Low Fiber' },
        {
            benefit: 'Best For',
            moringa: 'Anytime Wellness',
            matcha: 'Morning Boost',
        },
    ]

    return (
        <section className="px-4 py-16 bg-white dark:bg-[#1a261b]">
            <div className="mx-auto max-w-[900px]">
                <h2 className="mb-10 text-center text-3xl font-bold text-[#111811] dark:text-white">
                    Moringa vs. Matcha
                </h2>
                <div className="overflow-hidden rounded-xl border border-[#eaf1ea] dark:border-[#2a382a] shadow-sm">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-[#f9fbf9] dark:bg-[#223023]">
                            <tr>
                                <th className="p-4 text-sm font-semibold text-gray-500 uppercase tracking-wider dark:text-gray-400">
                                    Benefit
                                </th>
                                <th className="p-4 text-lg font-bold text-primary w-1/3">
                                    Moringa
                                </th>
                                <th className="p-4 text-lg font-bold text-gray-400 w-1/3">
                                    Matcha
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#eaf1ea] dark:divide-[#2a382a] bg-white dark:bg-[#1a261b]">
                            {comparisons.map((row, index) => (
                                <tr key={index}>
                                    <td className="p-4 font-medium dark:text-white">
                                        {row.benefit}
                                    </td>
                                    <td
                                        className={`p-4 ${row.highlight ? 'font-bold text-primary flex items-center gap-2' : 'text-[#111811] dark:text-gray-200'}`}
                                    >
                                        {row.highlight && (
                                            <Zap className="w-4 h-4 fill-current" />
                                        )}
                                        {row.moringa}
                                    </td>
                                    <td className="p-4 text-gray-500 dark:text-gray-400">
                                        {row.matcha}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}
