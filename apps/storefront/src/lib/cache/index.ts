export const CACHE_TAGS = {
   products: 'products',
   product: (id: string) => `product-${id}`,
   productsRelated: (id: string) => `products-related-${id}`,
   categories: 'categories',
   brands: 'brands',
   banners: 'banners',
} as const

export const REVALIDATE = {
   products: 60, // 1 min
   productDetail: 60, // 1 min
   relatedProducts: 300, // 5 min
   categories: 3600, // 1 hr
   brands: 3600, // 1 hr
   banners: 3600, // 1 hr
} as const
