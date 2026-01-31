'use client'

import Image from 'next/image'

const items = [
    {
        title: 'Bamboo Whisk',
        price: '₹12.99',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRLUWcP_zzQs0gbZieq_qq8tKDs_6CVHfm9jHXpHY6YYRSkvBztwMbwsuLHqXEGl7vgFB15lMwZT4I1TTS5Ag527QW5bxgFY_MMHqyBmiEPUU3gA2Fm9WX26mYjQvA52nTZYiXsZb-svg0zR0HdU76ze0lxy78GRr_pyd9dEnR8cVNLN4LqH8X9Qw-IIGUd3BLTbPE6bGsAkHJgTTqRiql9VbhMVg-dDFbH_g11bOE4Ca5HV5NCnwagW96oSBaoZhJ-6B7atSB5P0',
    },
    {
        title: 'Raw Organic Honey',
        price: '₹16.50',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrC2ynyEA6xbpMtk-XoedbInsi-0grvH6fmx3fwPpTkztrmmfpuUt8qyGlJaMeC_4WXEDtc6aActcub_yByDNIBZprH5uAT2MAg_0CS6_d5eIbGlcC0v-FZWX0SNG2A8c-yd4tbeY62Z29mqpOfeb9NXUkpjYETdBpfKDqyUOnM_RN83zIfM795kbabg7esiu301BdAR8D2LkWAqWc7dbRkiQ78Sw22_Hzb1neshfRz_LCBcaqKYn5z3tFaEa4w1CVuXxauq2fNmQ',
    }
]

export function CrossSellSection() {
    return (
        <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#111811] mb-8">Frequently Bought Together</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
                        <div className="w-20 h-20 shrink-0 bg-gray-100 rounded-lg overflow-hidden relative">
                            <Image 
                                src={item.image} 
                                alt={item.title} 
                                fill 
                                className="object-cover transition-transform group-hover:scale-110"
                            />
                        </div>
                        <div className="flex flex-col flex-1">
                            <h4 className="font-semibold text-[#111811]">{item.title}</h4>
                            <span className="text-sm text-gray-500 mb-2">{item.price}</span>
                            <button className="self-start text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full hover:bg-primary hover:text-white transition-colors">
                                + Add
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
