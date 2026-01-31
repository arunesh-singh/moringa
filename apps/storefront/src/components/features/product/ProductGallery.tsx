'use client'

import { useState } from 'react'
import Image from 'next/image'
import { PlayCircle } from 'lucide-react'

const images = [
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjEGyWrVR2sCF5Zf5iL23fmB9bXz6abtUR3XhbTGELiKDDl45_WCTCLTckk7l_IoJ_ESqD383ImOOP2DraIhm-fBAi3G67t5Mm8vYTRHVG-z5Ju7k9OT4PhL_bpv7SWDbGLGj7RtaVpJIxd6ryIPz_NuRyQEvrwqyQnn6UYVdZQEPd6vRsTAE-BQe_aO8BNF-AEzQl3uURDBEJHJJkXnY5iI43FU_ijHV93vQVsHNIrSFjiIRjQnjEiATa87zVrnVoe6bTE96tZKg',
        alt: 'Ceramic bowl filled with vibrant green organic moringa powder',
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDh5v3DDyc6D1uYwYZgN61RU1C4OSoCIIWQRNR0J8Gf2MrYCPIjd18ME0uphwjSy0JJDs49oQ-GprpI9KRcblOrYGHc5FPCXa5SKrQk0oh7fbt5QcPfdBGCWyf_3K7ObMnMe4M4Ri-COUA1EP6A0NdR-B91--3bZZ3NXRXO85pu--pgUEG0OG7ySsnEwQxe4_l4ds_x-zvMvO8bqjKejP6FrxdGVNB7fxO6nQ-SYgWTLqR1kZx-FAdr8qsgjZfhUen-iyrcjagY-2g',
        alt: 'Moringa powder bowl thumbnail',
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9yjevCvvBGhnYfWcTcQecj_dL6NGlZEVxgHVLmsiY4E9BYwBXqfovZ5Lh6PcdF6mpzyaFohzjECRSH4-LKUY_PwPUPbb9RRjWIN-9jUbLavobCHpUwNf1ketvGjoEVyjl-l7RCTGk6P68mg-kE5vCJLZBWFgcvGazia_nLdrKhaSnFk0XiGhTqEqarBdfKX5tDSM11_BXdMlSZReL4S5ySG1cNhsSKoiCiW3fTvK-6tu7C5UHVZ2RTXW78LJGUR_vQqAexWPoyjs',
        alt: 'Minimal moringa packaging pouch',
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAn4B9qV-HY4vGE-7lghYJXwN1xup5-o79SGZk7TPMRbfQOTYdabLjca4MclWUYN7IXohD2ZOYocLHwFYLgpUEwOwi77NOeCrxMVayIGDeb1Sy8hXr21-mrwa_W8I0bVVI8iaWwGzcdby9ZE4xF31HY5uzaQGm-rF6Hbqk33xLlKOOgtkhivlwjmAjegqEEO071PdUSEY-qQTGRewCsyaWzUJbeC-4790kiojCp3f5M34GaQOtA7fa7yCVGfuQUsf3AzQhsnm2Al78',
        alt: 'Green smoothie with moringa',
    },
    {
        url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBw2h7pMgfJZcZJmx_u6V_L3C_L4NBltf6MEEaPnokLM_uyfysXwKJiErx-7vYa-USKQB8v6a0Iw5DiAT8cIE3HwveWubdsozOiP2nqlZnpBrkeVdg-RkIEUMDa5U29qajqd5hNjAYAMfAsgWK4dsJhJ7FYAX9mPCN-a6oa1eXf-eGx0BkVSEVSTngoeLnQrXfeJV4_arB7uFxbZ9sO7Gg5Av7QkXvnQPw3uhB5yM6cmtrISwer9KjHL_TdVEHP2KbRaH26-RFwCzk',
        alt: 'Moringa powder spoon',
        isVideo: true,
    },
]

export function ProductGallery() {
    const [activeIndex, setActiveIndex] = useState(0)

    return (
        <div className="flex flex-col gap-4">
            <div className="relative w-full aspect-square bg-white rounded-2xl overflow-hidden shadow-sm group">
                <Image
                    src={images[activeIndex].url}
                    alt={images[activeIndex].alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                />
                <div className="absolute top-4 left-4 z-10">
                    <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        Organic
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
                {images.slice(1).map((image, idx) => (
                    <div
                        key={idx + 1}
                        onClick={() => setActiveIndex(idx + 1)}
                        className={`aspect-square rounded-xl overflow-hidden cursor-pointer border-2 transition-all relative ${
                            activeIndex === idx + 1
                                ? 'border-primary'
                                : 'border-transparent hover:border-primary/50 opacity-70 hover:opacity-100'
                        }`}
                    >
                        <Image
                            src={image.url}
                            alt={image.alt}
                            fill
                            className="object-cover"
                        />
                        {image.isVideo && (
                            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                                <PlayCircle className="text-white w-8 h-8" />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}
