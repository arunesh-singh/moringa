import { PrismaClient } from '@prisma/client'

// Helper Functions
function getRandomFloat(min: number, max: number, precision: number) {
   if (min >= max || precision < 0) {
      throw new Error(
         'Invalid input: min should be less than max and precision should be non-negative.'
      )
   }

   const range = max - min
   const randomValue = Math.random() * range + min

   return parseFloat(randomValue.toFixed(precision))
}

function getRandomIntInRange(min: number, max: number) {
   return Math.floor(Math.random() * (max - min) + min)
}

function getRandomDate(start: Date, end: Date) {
   return new Date(
      start.getTime() + Math.random() * (end.getTime() - start.getTime())
   )
}

function getRandomBoolean() {
   return getRandomIntInRange(0, 2) == 0 ? false : true
}

function getRandomItem<T>(array: T[]): T {
   return array[getRandomIntInRange(0, array.length)]
}

function getRandomIndianCity() {
   const cities = [
      'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad',
      'Chennai', 'Kolkata', 'Pune', 'Ahmedabad'
   ]
   return getRandomItem(cities)
}

function getRandomIndianAddress() {
   const streets = ['MG Road', 'Park Street', 'Brigade Road', 'Linking Road',
                    'Commercial Street', 'FC Road', 'Connaught Place']
   const city = getRandomIndianCity()
   const street = getRandomItem(streets)
   const number = getRandomIntInRange(1, 999)

   const postalCodes: Record<string, string> = {
      'Mumbai': '400001',
      'Delhi': '110001',
      'Bangalore': '560001',
      'Hyderabad': '500001',
      'Chennai': '600001',
      'Kolkata': '700001',
      'Pune': '411001',
      'Ahmedabad': '380001'
   }

   return {
      address: `${number}, ${street}, ${city}`,
      city,
      postalCode: postalCodes[city],
      phone: `+91-${getRandomIntInRange(7000000000, 9999999999)}`
   }
}

const prisma = new PrismaClient()

async function main() {
   let createdProducts = []
   let createdBrands = []
   let createdCategories = []
   let createdUsers = []
   let createdProviders = []

   // Brands
   const brands = [
      'Tiffany & Co.',
      'Cartier',
      'Bvlgari',
      'Van Cleef & Arpels',
      'Harry Winston',
      'Chopard',
      'Graff',
      'Piaget',
      'De Beers',
      'Mikimoto',
      'David Yurman',
      'Tacori',
      'Pandora',
      'Swarovski',
      'Alex and Ani'
   ]

   // Categories
   const categories = [
      'Engagement Rings',
      'Wedding Bands',
      'Necklaces',
      'Earrings',
      'Bracelets',
      'Pendants',
      'Gemstones',
      'Luxury Watches',
      'Fine Jewelry',
      'Fashion Jewelry'
   ]

   // Products from stitch_homepage design
   const designProducts = [
     {
       title: 'The Alexandria Diamond Ring',
       brand: 'Tiffany & Co.',
       categories: ['Engagement Rings'],
       keywords: ['diamond', 'engagement', 'ring', 'luxury', 'solitaire'],
       price: 375000,
       description: 'Stunning solitaire engagement ring featuring a brilliant center diamond set in 14K gold.',
       images: [
         'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800',
         'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800',
         'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800'
       ],
       customizationOptions: {
         metalTypes: ['14k Yellow Gold', '14k White Gold', '18k Rose Gold', 'Platinum'],
         sizes: [5, 6, 7, 8, 9],
         engraving: true
       },
       stock: 5
     },
     {
       title: 'The Seraphina Sapphire Ring',
       brand: 'Cartier',
       categories: ['Engagement Rings'],
       keywords: ['sapphire', 'engagement', 'ring', 'luxury'],
       price: 430000,
       description: 'Exquisite sapphire engagement ring with a deep blue center stone.',
       images: [
         'https://images.unsplash.com/photo-1612404731925-d6c7ab1875a6?w=800',
         'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
         'https://images.unsplash.com/photo-1600721391776-b5cd0e0048a9?w=800',
         'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Rose Gold', 'Platinum'],
         sizes: [5, 6, 7, 8, 9],
         engraving: true
       },
       stock: 3
     },
     {
       title: 'The Elara Vintage Ring',
       brand: 'Van Cleef & Arpels',
       categories: ['Engagement Rings'],
       keywords: ['vintage', 'ring', 'classic'],
       price: 315000,
       description: 'Vintage-inspired ring with intricate filigree work.',
       images: [
         'https://images.unsplash.com/photo-1602751584552-8ba73aad10e0?w=800',
         'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?w=800',
         'https://images.unsplash.com/photo-1590858593211-f8a3286e90c7?w=800',
         'https://images.unsplash.com/photo-1588444837495-c6c01f1676af?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Yellow Gold', 'White Gold'],
         sizes: [5, 6, 7, 8, 9],
         engraving: true
       },
       stock: 7
     },
     {
       title: 'The Orion Halo Ring',
       brand: 'Harry Winston',
       categories: ['Engagement Rings'],
       keywords: ['halo', 'diamond', 'ring'],
       price: 505000,
       description: 'Magnificent halo engagement ring encircled by smaller diamonds.',
       images: [
         'https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800',
         'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=800',
         'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800',
         'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Platinum'],
         sizes: [5, 6, 7, 8, 9],
         engraving: true
       },
       stock: 4
     },
     {
       title: 'The Lyra Solitaire Ring',
       brand: 'De Beers',
       categories: ['Engagement Rings'],
       keywords: ['solitaire', 'diamond'],
       price: 325000,
       description: 'Classic solitaire diamond ring with a delicate band.',
       images: [
         'https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=800',
         'https://images.unsplash.com/photo-1612404731960-e5b48e1d423f?w=800',
         'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800',
         'https://images.unsplash.com/photo-1573408895161-106f6f08e3e6?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Yellow Gold', 'White Gold', 'Platinum'],
         sizes: [5, 6, 7, 8, 9],
         engraving: true
       },
       stock: 8
     },
     {
       title: 'The Caspian Emerald Cut Ring',
       brand: 'Graff',
       categories: ['Engagement Rings'],
       keywords: ['emerald cut', 'diamond'],
       price: 620000,
       description: 'Stunning emerald-cut diamond ring with exceptional clarity.',
       images: [
         'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800',
         'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800',
         'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800',
         'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Platinum'],
         sizes: [5, 6, 7, 8, 9],
         engraving: true
       },
       stock: 2
     },
     {
       title: 'The Nova Art Deco Ring',
       brand: 'Chopard',
       categories: ['Engagement Rings'],
       keywords: ['art deco', 'vintage'],
       price: 398000,
       description: 'Art deco inspired design with geometric beauty.',
       images: [
         'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
         'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800',
         'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Yellow Gold', 'White Gold', 'Rose Gold'],
         sizes: [5, 6, 7, 8, 9],
         engraving: true
       },
       stock: 6
     },
     {
       title: 'The Aurelia Rose Gold Ring',
       brand: 'Piaget',
       categories: ['Engagement Rings'],
       keywords: ['rose gold', 'romantic'],
       price: 352000,
       description: 'Romantic rose gold ring crafted for brilliance.',
       images: [
         'https://images.unsplash.com/photo-1612404731960-e5b48e1d423f?w=800',
         'https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=800',
         'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800',
         'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Rose Gold'],
         sizes: [5, 6, 7, 8, 9],
         engraving: true
       },
       stock: 9
     },

     {
       title: 'Eternal Promise Ring I',
       brand: 'Tiffany & Co.',
       categories: ['Engagement Rings'],
       keywords: ['eternal', 'promise', 'diamond', 'ring'],
       price: 320000,
       description: 'A timeless promise ring crafted with a brilliant center diamond, symbolizing everlasting love.',
       images: [
         'https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800',
         'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=800',
         'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800',
         'https://images.unsplash.com/photo-1600721391776-b5cd0e0048a9?w=800'
       ],
       customizationOptions: {
         metalTypes: ['14k Yellow Gold', '14k White Gold', '18k Rose Gold', 'Platinum'],
         sizes: [5, 6, 7, 8, 9],
         engraving: true
       },
       stock: 12
     },

     {
       title: 'Eternal Promise Ring II',
       brand: 'Cartier',
       categories: ['Engagement Rings'],
       keywords: ['eternal', 'diamond', 'solitaire'],
       price: 410000,
       description: 'A brilliant diamond solitaire ring designed to celebrate pure commitment.',
       images: [
         'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800',
         'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800',
         'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Platinum'],
         sizes: [5, 6, 7, 8],
         engraving: true
       },
       stock: 7
     },

     {
       title: 'Royal Sapphire Halo I',
       brand: 'Bvlgari',
       categories: ['Engagement Rings'],
       keywords: ['sapphire', 'halo', 'royal'],
       price: 455000,
       description: 'A majestic sapphire surrounded by a sparkling halo of diamonds.',
       images: [
         'https://images.unsplash.com/photo-1612404731925-d6c7ab1875a6?w=800',
         'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
         'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800',
         'https://images.unsplash.com/photo-1600721391776-b5cd0e0048a9?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Rose Gold'],
         sizes: [6, 7, 8],
         engraving: true
       },
       stock: 5
     },

     {
       title: 'Royal Sapphire Halo II',
       brand: 'Van Cleef & Arpels',
       categories: ['Engagement Rings'],
       keywords: ['halo', 'blue', 'gemstone'],
       price: 375000,
       description: 'A radiant blue sapphire centerpiece encircled by precision-cut diamonds.',
       images: [
         'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800',
         'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800',
         'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800',
         'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Platinum'],
         sizes: [5, 6, 7],
         engraving: true
       },
       stock: 6
     },

     {
       title: 'Diamond Crown Ring',
       brand: 'Harry Winston',
       categories: ['Engagement Rings'],
       keywords: ['crown', 'diamond', 'luxury'],
       price: 330000,
       description: 'A regal diamond crown ring designed for bold, timeless elegance.',
       images: [
         'https://images.unsplash.com/photo-1590858593211-f8a3286e90c7?w=800',
         'https://images.unsplash.com/photo-1588444837495-c6c01f1676af?w=800',
         'https://images.unsplash.com/photo-1602751584552-8ba73aad10e0?w=800',
         'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Yellow Gold', 'White Gold'],
         sizes: [5, 6, 7, 8],
         engraving: true
       },
       stock: 10
     },

     {
       title: 'Oval Cut Halo Ring',
       brand: 'Chopard',
       categories: ['Engagement Rings'],
       keywords: ['oval', 'halo', 'diamond'],
       price: 490000,
       description: 'A captivating oval-cut diamond surrounded by an elegant halo.',
       images: [
         'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800',
         'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800',
         'https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800',
         'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Platinum'],
         sizes: [5, 6, 7, 8],
         engraving: true
       },
       stock: 4
     },

     {
       title: 'Princess Cut Elegance',
       brand: 'Graff',
       categories: ['Engagement Rings'],
       keywords: ['princess', 'cut', 'diamond'],
       price: 445000,
       description: 'A modern princess-cut diamond ring with a luxurious polished band.',
       images: [
         'https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=800',
         'https://images.unsplash.com/photo-1573408895161-106f6f08e3e6?w=800',
         'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800',
         'https://images.unsplash.com/photo-1612404731960-e5b48e1d423f?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Platinum'],
         sizes: [5, 6, 7],
         engraving: true
       },
       stock: 9
     },

     // ----------------- WEDDING BANDS -----------------

     {
       title: 'Classic Gold Wedding Band Deluxe',
       brand: 'De Beers',
       categories: ['Wedding Bands'],
       keywords: ['classic', 'gold', 'band'],
       price: 105000,
       description: 'A beautifully polished solid gold band crafted for everyday wear.',
       images: [
         'https://images.unsplash.com/photo-1609131906150-c8e8eb67b112?w=800',
         'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800',
         'https://images.unsplash.com/photo-1603561596676-9a0a-a3f7d1f6?w=800',
         'https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Yellow Gold', 'White Gold'],
         sizes: [5, 6, 7, 8, 9],
         engraving: true
       },
       stock: 25
     },

     {
       title: 'Diamond Eternity Band I',
       brand: 'Mikimoto',
       categories: ['Wedding Bands'],
       keywords: ['eternity', 'diamond', 'band'],
       price: 260000,
       description: 'A continuous circle of premium diamonds symbolizing eternity.',
       images: [
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800',
         'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
         'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800',
         'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Platinum'],
         sizes: [5, 6, 7, 8],
         engraving: false
       },
       stock: 14
     },

     {
       title: 'Diamond Eternity Band II',
       brand: 'Piaget',
       categories: ['Wedding Bands'],
       keywords: ['diamond', 'eternity', 'circle'],
       price: 225000,
       description: 'A luxurious eternity band showcasing shimmering diamonds in perfect harmony.',
       images: [
         'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800',
         'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800',
         'https://images.unsplash.com/photo-1612404731960-e5b48e1d423f?w=800',
         'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Rose Gold', 'White Gold'],
         sizes: [5, 6, 7],
         engraving: false
       },
       stock: 11
     },

     {
       title: 'Platinum Comfort Fit Band',
       brand: 'Tacori',
       categories: ['Wedding Bands'],
       keywords: ['platinum', 'comfort', 'band'],
       price: 180000,
       description: 'A premium comfort-fit platinum band made for exceptional durability.',
       images: [
         'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800',
         'https://images.unsplash.com/photo-1603561596112-0a132b757442?w=800',
         'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=800',
         'https://images.unsplash.com/photo-1609131906150-c8e8eb67b112?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Platinum'],
         sizes: [6, 7, 8],
         engraving: true
       },
       stock: 17
     },

     {
       title: 'His & Her Wedding Band Set',
       brand: 'Swarovski',
       categories: ['Wedding Bands'],
       keywords: ['wedding', 'band', 'couple'],
       price: 240000,
       description: 'A matching His & Her set representing unity and timeless design.',
       images: [
         'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800',
         'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800',
         'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800',
         'https://images.unsplash.com/photo-1603561596676-9a0a-a3f7d1f6?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Yellow Gold', 'White Gold'],
         sizes: [5, 6, 7, 8, 9],
         engraving: true
       },
       stock: 13
     },

     // ----------------- NECKLACES -----------------

     {
       title: 'Diamond Solitaire Pendant I',
       brand: 'Alex and Ani',
       categories: ['Necklaces'],
       keywords: ['solitaire', 'diamond', 'pendant'],
       price: 260000,
       description: 'A timeless diamond pendant suspended delicately on a fine gold chain.',
       images: [
         'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
         'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800',
         'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800',
         'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Rose Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 9
     },

     {
       title: 'Diamond Solitaire Pendant II',
       brand: 'Graff',
       categories: ['Necklaces'],
       keywords: ['diamond', 'pendant'],
       price: 295000,
       description: 'A brilliant solitaire diamond pendant for those who appreciate simplicity and grace.',
       images: [
         'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800',
         'https://images.unsplash.com/photo-1612404731960-e5b48e1d423f?w=800',
         'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800',
         'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Yellow Gold', 'White Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 10
     },

     {
       title: 'Pearl Strand Necklace',
       brand: 'Harry Winston',
       categories: ['Necklaces'],
       keywords: ['pearl', 'strand', 'necklace'],
       price: 150000,
       description: 'A classic strand of premium ocean pearls with an elegant finish.',
       images: [
         'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800',
         'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
         'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800',
         'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Silver', 'White Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 18
     },

     {
       title: 'Emerald Drop Necklace',
       brand: 'Chopard',
       categories: ['Necklaces'],
       keywords: ['emerald', 'drop', 'necklace'],
       price: 340000,
       description: 'A mesmerizing emerald gemstone suspended in a stunning drop setting.',
       images: [
         'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
         'https://images.unsplash.com/photo-1612404731925-d6c7ab1875a6?w=800',
         'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800',
         'https://images.unsplash.com/photo-1600721391776-b5cd0e0048a9?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Platinum'],
         sizes: [null],
         engraving: false
       },
       stock: 7
     },

     {
       title: 'Heart Shaped Ruby Necklace',
       brand: 'Bvlgari',
       categories: ['Necklaces'],
       keywords: ['ruby', 'heart', 'necklace'],
       price: 210000,
       description: 'A romantic ruby heart pendant set on a delicate gold chain.',
       images: [
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800',
         'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800',
         'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800',
         'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Yellow Gold', 'Rose Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 14
     },

     // ----------------- PENDANTS -----------------

     {
       title: 'Ruby Heart Pendant',
       brand: 'Cartier',
       categories: ['Pendants'],
       keywords: ['ruby', 'heart', 'pendant'],
       price: 150000,
       description: 'A striking ruby heart pendant crafted for elegance and passion.',
       images: [
         'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800',
         'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800',
         'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800',
         'https://images.unsplash.com/photo-1612404731960-e5b48e1d423f?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Yellow Gold', 'Rose Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 11
     },

     {
       title: 'Pearl Drop Pendant',
       brand: 'Mikimoto',
       categories: ['Pendants'],
       keywords: ['pearl', 'drop', 'pendant'],
       price: 120000,
       description: 'A delicately crafted pearl pendant offering timeless charm.',
       images: [
         'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800',
         'https://images.unsplash.com/photo-1573408895161-106f6f08e3e6?w=800',
         'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800',
         'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Silver', 'White Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 16
     },

     {
       title: 'Infinity Loop Pendant',
       brand: 'Pandora',
       categories: ['Pendants'],
       keywords: ['infinity', 'loop', 'pendant'],
       price: 90000,
       description: 'A symbolic infinity pendant representing unending connection.',
       images: [
         'https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=800',
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800',
         'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800',
         'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Rose Gold', 'Yellow Gold'],
         sizes: [null],
         engraving: true
       },
       stock: 19
     },

     // ----------------- EARRINGS -----------------

     {
       title: 'Diamond Stud Earrings I',
       brand: 'Tacori',
       categories: ['Earrings'],
       keywords: ['diamond', 'stud', 'earrings'],
       price: 180000,
       description: 'Elegant diamond stud earrings crafted to shine with brilliance.',
       images: [
         'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800',
         'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800',
         'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Yellow Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 22
     },

     {
       title: 'Diamond Stud Earrings II',
       brand: 'Piaget',
       categories: ['Earrings'],
       keywords: ['diamond', 'stud', 'classic'],
       price: 240000,
       description: 'Premium diamond studs crafted for everyday elegance.',
       images: [
         'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800',
         'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800',
         'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
         'https://images.unsplash.com/photo-1612404731925-d6c7ab1875a6?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Platinum'],
         sizes: [null],
         engraving: false
       },
       stock: 14
     },

     {
       title: 'Pearl Drop Earrings',
       brand: 'De Beers',
       categories: ['Earrings'],
       keywords: ['pearl', 'drop', 'earrings'],
       price: 90000,
       description: 'Graceful pearl drop earrings for a sophisticated look.',
       images: [
         'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800',
         'https://images.unsplash.com/photo-1600721391776-b5cd0e0048a9?w=800',
         'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800',
         'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Silver', 'White Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 13
     },

     {
       title: 'Gold Hoop Earrings',
       brand: 'Alex and Ani',
       categories: ['Earrings'],
       keywords: ['gold', 'hoop', 'earrings'],
       price: 55000,
       description: 'Classic hoop earrings crafted from high-polish gold.',
       images: [
         'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800',
         'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800',
         'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800',
         'https://images.unsplash.com/photo-1573408895161-106f6f08e3e6?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Yellow Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 18
     },

     {
       title: 'Emerald Stud Earrings',
       brand: 'Chopard',
       categories: ['Earrings'],
       keywords: ['emerald', 'stud', 'earrings'],
       price: 225000,
       description: 'Brilliant emerald studs that radiate luxury and refinement.',
       images: [
         'https://images.unsplash.com/photo-1612404731925-d6c7ab1875a6?w=800',
         'https://images.unsplash.com/photo-1612404731960-e5b48e1d423f?w=800',
         'https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=800',
         'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Rose Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 11
     },

     // ----------------- BRACELETS -----------------

     {
       title: 'Diamond Tennis Bracelet',
       brand: 'Bvlgari',
       categories: ['Bracelets'],
       keywords: ['diamond', 'tennis', 'bracelet'],
       price: 560000,
       description: 'An exquisite diamond tennis bracelet crafted with unmatched finesse.',
       images: [
         'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800',
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800',
         'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
         'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold', 'Platinum'],
         sizes: [null],
         engraving: false
       },
       stock: 6
     },

     {
       title: 'Gold Bangle Set',
       brand: 'Tiffany & Co.',
       categories: ['Bracelets'],
       keywords: ['gold', 'bangle', 'set'],
       price: 130000,
       description: 'A trio of beautifully textured gold bangles for timeless charm.',
       images: [
         'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
         'https://images.unsplash.com/photo-1612404731925-d6c7ab1875a6?w=800',
         'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800',
         'https://images.unsplash.com/photo-1600721391776-b5cd0e0048a9?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Yellow Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 20
     },

     {
       title: 'Pearl Bracelet',
       brand: 'Mikimoto',
       categories: ['Bracelets'],
       keywords: ['pearl', 'bracelet'],
       price: 70000,
       description: 'A graceful bracelet featuring hand-selected pearls.',
       images: [
         'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800',
         'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800',
         'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800',
         'https://images.unsplash.com/photo-1573408895161-106f6f08e3e6?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Silver', 'White Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 24
     },

     {
       title: 'Sapphire Tennis Bracelet',
       brand: 'Graff',
       categories: ['Bracelets'],
       keywords: ['sapphire', 'bracelet'],
       price: 390000,
       description: 'A stunning sapphire tennis bracelet showcasing exceptional blue stones.',
       images: [
         'https://images.unsplash.com/photo-1612404731960-e5b48e1d423f?w=800',
         'https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=800',
         'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800',
         'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800'
       ],
       customizationOptions: {
         metalTypes: ['White Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 9
     },

     {
       title: 'Charm Bracelet Premium',
       brand: 'Van Cleef & Arpels',
       categories: ['Bracelets'],
       keywords: ['charm', 'bracelet', 'premium'],
       price: 85000,
       description: 'A customizable charm bracelet featuring unique artisanal motifs.',
       images: [
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800',
         'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
         'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800',
         'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Silver', 'Gold'],
         sizes: [null],
         engraving: true
       },
       stock: 16
     },

     // ----------------- GEMSTONES -----------------

     {
       title: 'Loose Sapphire Gemstone',
       brand: 'Cartier',
       categories: ['Gemstones'],
       keywords: ['sapphire', 'gemstone', 'blue'],
       price: 200000,
       description: 'A radiant loose sapphire gemstone perfect for custom designs.',
       images: [
         'https://images.unsplash.com/photo-1612404731925-d6c7ab1875a6?w=800',
         'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
         'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800',
         'https://images.unsplash.com/photo-1600721391776-b5cd0e0048a9?w=800'
       ],
       customizationOptions: {
         metalTypes: [],
         sizes: [],
         engraving: false
       },
       stock: 10
     },

     {
       title: 'Loose Ruby Gemstone',
       brand: 'Harry Winston',
       categories: ['Gemstones'],
       keywords: ['ruby', 'gemstone'],
       price: 175000,
       description: 'A fiery loose ruby gemstone ideal for bespoke jewelry.',
       images: [
         'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800',
         'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800',
         'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800',
         'https://images.unsplash.com/photo-1612404731960-e5b48e1d423f?w=800'
       ],
       customizationOptions: {
         metalTypes: [],
         sizes: [],
         engraving: false
       },
       stock: 12
     },

     {
       title: 'Loose Emerald Gemstone',
       brand: 'De Beers',
       categories: ['Gemstones'],
       keywords: ['emerald', 'gemstone', 'green'],
       price: 260000,
       description: 'A premium loose emerald gemstone known for vivid color clarity.',
       images: [
         'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800',
         'https://images.unsplash.com/photo-1573408895161-106f6f08e3e6?w=800',
         'https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=800',
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800'
       ],
       customizationOptions: {
         metalTypes: [],
         sizes: [],
         engraving: false
       },
       stock: 8
     },

     // ----------------- LUXURY WATCHES -----------------

     {
       title: 'Heritage Mechanical Watch I',
       brand: 'Piaget',
       categories: ['Luxury Watches'],
       keywords: ['mechanical', 'watch', 'heritage'],
       price: 890000,
       description: 'A finely crafted heritage mechanical watch built with precision.',
       images: [
         'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800',
         'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800',
         'https://images.unsplash.com/photo-1511370235399-1802cae1d32f?w=800',
         'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Stainless Steel', '18k Rose Gold', 'Platinum'],
         sizes: [38, 40, 42],
         engraving: true
       },
       stock: 4
     },

     {
       title: 'Heritage Mechanical Watch II',
       brand: 'Chopard',
       categories: ['Luxury Watches'],
       keywords: ['watch', 'mechanical', 'luxury'],
       price: 455000,
       description: 'A contemporary mechanical timepiece blending elegance and engineering.',
       images: [
         'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800',
         'https://images.unsplash.com/photo-1511370235399-1802cae1d32f?w=800',
         'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800',
         'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Steel', 'Gold'],
         sizes: [40, 42],
         engraving: false
       },
       stock: 6
     },

     {
       title: 'Elegance Quartz Watch',
       brand: 'Tiffany & Co.',
       categories: ['Luxury Watches'],
       keywords: ['quartz', 'watch', 'elegance'],
       price: 120000,
       description: 'A refined quartz watch designed for precision and beauty.',
       images: [
         'https://images.unsplash.com/photo-1511370235399-1802cae1d32f?w=800',
         'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800',
         'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800',
         'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Steel', 'Rose Gold'],
         sizes: [36, 38, 40],
         engraving: false
       },
       stock: 12
     },

     // ----------------- FINE JEWELRY -----------------

     {
       title: 'Golden Leaf Brooch',
       brand: 'Pandora',
       categories: ['Fine Jewelry'],
       keywords: ['brooch', 'golden', 'leaf'],
       price: 95000,
       description: 'A handcrafted golden leaf brooch with intricate detailing.',
       images: [
         'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800',
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800',
         'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
         'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Gold', 'Silver'],
         sizes: [null],
         engraving: true
       },
       stock: 18
     },

     {
       title: 'Diamond Floral Brooch',
       brand: 'Alex and Ani',
       categories: ['Fine Jewelry'],
       keywords: ['diamond', 'floral', 'brooch'],
       price: 165000,
       description: 'A luxurious floral brooch featuring sparkling diamonds.',
       images: [
         'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
         'https://images.unsplash.com/photo-1612404731925-d6c7ab1875a6?w=800',
         'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800',
         'https://images.unsplash.com/photo-1600721391776-b5cd0e0048a9?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Platinum', 'White Gold'],
         sizes: [null],
         engraving: true
       },
       stock: 9
     },

     {
       title: 'Rose Gold Choker',
       brand: 'Swarovski',
       categories: ['Fine Jewelry'],
       keywords: ['choker', 'rose gold'],
       price: 210000,
       description: 'A premium rose-gold choker with shimmering accents.',
       images: [
         'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800',
         'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800',
         'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800',
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Rose Gold'],
         sizes: [null],
         engraving: false
       },
       stock: 10
     },

     // ----------------- FASHION JEWELRY -----------------

     {
       title: 'Fashion Statement Necklace',
       brand: 'Tacori',
       categories: ['Fashion Jewelry'],
       keywords: ['fashion', 'statement', 'necklace'],
       price: 45000,
       description: 'A bold fashion statement necklace designed to elevate any outfit.',
       images: [
         'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800',
         'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=800',
         'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800',
         'https://images.unsplash.com/photo-1573408895161-106f6f08e3e6?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Alloy'],
         sizes: [null],
         engraving: false
       },
       stock: 30
     },

     {
       title: 'Premium Silver Plated Set',
       brand: 'Bvlgari',
       categories: ['Fashion Jewelry'],
       keywords: ['silver', 'plated', 'set'],
       price: 38000,
       description: 'A beautifully crafted silver-plated jewelry set for modern style.',
       images: [
         'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800',
         'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800',
         'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
         'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800'
       ],
       customizationOptions: {
         metalTypes: ['Silver'],
         sizes: [null],
         engraving: false
       },
       stock: 28
     }
   ]

   // Banners
   const banners = [
      // {
      //    image: 'https://marketplace.canva.com/EAFgoIbXL34/1/0/1600w/canva-beige-minimalist-mother%27s-day-sale-promotional-banner-YpclZeIn87Q.jpg',
      //    label: 'New Arrivals - Engagement Collection',
      //    categories: ['Engagement Rings']
      // },
      // {
      //    image: 'https://marketplace.canva.com/EAFhXw50O8Q/1/0/1600w/canva-beige-minimalist-fashion-collection-photo-collage-banner-VTuOcmKhSd4.jpg',
      //    label: 'Wedding Season Sale',
      //    categories: ['Wedding Bands']
      // },
      {
         image: 'https://marketplace.canva.com/EAFOMzwkPtk/1/0/1600w/canva-chic-website-homepage-fashion-collage-banner-QtOtaBX5FCE.jpg',
         label: 'Luxury Gemstone Collection',
         categories: ['Gemstones']
      },
      {
         image: 'https://globaltv.es/wp-content/uploads/2022/10/bang-olufsen-salon.webp',
         label: 'Rose Gold Exclusives',
         categories: ['Fine Jewelry']
      },
      {
         image: 'https://marketplace.canva.com/EAFgoIbXL34/1/0/1600w/canva-beige-minimalist-mother%27s-day-sale-promotional-banner-YpclZeIn87Q.jpg',
         label: 'Diamond Necklace Collection',
         categories: ['Necklaces']
      }
   ]

   // Blog posts
   const blogPosts = [
      {
         slug: 'ultimate-guide-engagement-rings',
         title: 'Ultimate Guide to Choosing the Perfect Engagement Ring',
         description: 'Everything you need to know about selecting the ideal engagement ring for your special someone.',
         image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800',
         categories: ['engagement', 'guide', 'jewelry'],
         content: 'Choosing an engagement ring is one of the most important decisions you\'ll make. This comprehensive guide covers everything from understanding the 4Cs of diamonds to selecting the right metal and style for your partner.'
      },
      {
         slug: 'diamond-4cs-explained',
         title: 'Understanding Diamond 4Cs: Cut, Color, Clarity, Carat',
         description: 'A detailed explanation of the four characteristics that determine a diamond\'s quality and value.',
         image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800',
         categories: ['diamonds', 'education', 'guide'],
         content: 'Learn about the 4Cs - Cut, Color, Clarity, and Carat weight - and how they affect diamond quality and pricing.'
      },
      {
         slug: 'caring-for-fine-jewelry',
         title: 'How to Care for Your Fine Jewelry',
         description: 'Expert tips on maintaining and protecting your precious jewelry pieces.',
         image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
         categories: ['care', 'maintenance', 'tips'],
         content: 'Proper care ensures your jewelry lasts a lifetime. Learn the best practices for cleaning, storing, and maintaining your precious pieces.'
      }
   ]

   try {
      // Create Owner
      await prisma.owner.create({
         data: {
            email: 'admin@jwellery.com',
            name: 'Store Administrator',
            phone: '+91-9876543210'
         }
      })
      console.log('✓ Created Owner')

      // Create Categories
      for (const category of categories) {
         const created = await prisma.category.create({
            data: {
               title: category,
               description: `Explore our collection of ${category.toLowerCase()}`
            }
         })
         createdCategories.push(created)
      }
      console.log('✓ Created Categories')

      // Create Brands
      for (const brand of brands) {
         const created = await prisma.brand.create({
            data: {
               title: brand,
               description: `${brand} - Luxury jewelry craftsmanship`,
               logo: 'https://cdn.logojoy.com/wp-content/uploads/20221122125557/morridge-coffee-vintage-logo-600x392.png'
            }
         })
         createdBrands.push(created)
      }
      console.log('✓ Created Brands')

      // Create Products from design
      for (const product of designProducts) {
         const created = await prisma.product.create({
            data: {
               title: product.title,
               price: product.price,
               stock: product.stock,
               discount: 0,
               isAvailable: true,
               isFeatured: true,
               description: product.description,
               images: product.images,
               keywords: product.keywords,
               customizationOptions: product.customizationOptions,
               brand: {
                  connect: {
                     title: product.brand
                  }
               },
               categories: {
                  connect: {
                     title: product.categories[0]
                  }
               }
            }
         })
         createdProducts.push(created)
      }
      console.log('✓ Created Products')

      // Set related products
      for (const product of createdProducts) {
         const relatedIds = createdProducts
            .filter(p => p.id !== product.id)
            .sort(() => Math.random() - 0.5)
            .slice(0, 4)
            .map(p => p.id)

         await prisma.product.update({
            where: { id: product.id },
            data: { relatedProductIds: relatedIds }
         })
      }
      console.log('✓ Set Related Products')

      // Create Banners
      for (const banner of banners) {
         await prisma.banner.create({
            data: {
               image: banner.image,
               label: banner.label,
               categories: {
                  connect: banner.categories.map(cat => ({ title: cat }))
               }
            }
         })
      }
      console.log('✓ Created Banners')

      // Create Payment Providers
      const providers = [
         { title: 'Razorpay', isActive: true },
         { title: 'Paytm', isActive: true },
         { title: 'Bank Transfer', isActive: true }
      ]

      for (const provider of providers) {
         const created = await prisma.paymentProvider.create({
            data: provider
         })
         createdProviders.push(created)
      }
      console.log('✓ Created Payment Providers')

      // Create Author and Blogs
      await prisma.author.create({
         data: {
            name: 'Priya Sharma',
            email: 'priya@jwellery.com',
            phone: '+91-9876543211',
            blogs: {
               create: blogPosts
            }
         }
      })
      console.log('✓ Created Author & Blogs')

      // Create Test Users with Indian addresses
      const indianNames = [
         { name: 'Rahul Kumar', email: 'rahul@test.com' },
         { name: 'Priya Singh', email: 'priya@test.com' },
         { name: 'Amit Patel', email: 'amit@test.com' },
         { name: 'Sneha Reddy', email: 'sneha@test.com' },
         { name: 'Vikram Sharma', email: 'vikram@test.com' }
      ]

      for (const userData of indianNames) {
         const address = getRandomIndianAddress()

         const user = await prisma.user.create({
            data: {
               email: userData.email,
               name: userData.name,
               phone: address.phone,
               isEmailVerified: true,
               cart: {
                  create: {
                     items: {
                        create: {
                           productId: getRandomItem(createdProducts).id,
                           count: getRandomIntInRange(1, 3)
                        }
                     }
                  }
               },
               addresses: {
                  create: {
                     country: 'IND',
                     address: address.address,
                     city: address.city,
                     postalCode: address.postalCode,
                     phone: address.phone
                  }
               },
               wishlist: {
                  connect: createdProducts.slice(0, 5).map(p => ({ id: p.id }))
               }
            }
         })
         createdUsers.push(user)
      }
      console.log('✓ Created Test Users')

      // Create Product Reviews
      const reviewTexts = [
         'Absolutely stunning! The craftsmanship is exceptional.',
         'Beautiful piece. My wife loves it!',
         'Perfect for our engagement. Highly recommend!',
         'The diamond sparkles brilliantly. Worth every rupee.',
         'Excellent quality and fast delivery.',
         'Gorgeous design. Exceeded my expectations!',
         'Classic and elegant. Perfect fit.',
         'The engraving turned out beautifully.'
      ]

      for (let i = 0; i < 30; i++) {
         const product = getRandomItem(createdProducts)
         const user = getRandomItem(createdUsers)

         try {
            await prisma.productReview.create({
               data: {
                  text: getRandomItem(reviewTexts),
                  rating: getRandomIntInRange(4, 6),
                  productId: product.id,
                  userId: user.id
               }
            })
         } catch (e) {
            // Skip if duplicate review (user already reviewed this product)
         }
      }
      console.log('✓ Created Product Reviews')

      // Create Orders
      const orderStatuses = ['Processing', 'Shipped', 'Delivered', 'Cancelled']

      for (let i = 0; i < 20; i++) {
         const user = getRandomItem(createdUsers)
         const product = getRandomItem(createdProducts)
         const provider = getRandomItem(createdProviders)
         const status = getRandomItem(orderStatuses) as any
         const isPaid = status !== 'Cancelled'
         const productPrice = product.price - (product.discount || 0)
         const shipping = 500
         const total = productPrice + shipping

         await prisma.order.create({
            data: {
               status,
               isPaid,
               total,
               shipping,
               payable: total,
               discount: product.discount || 0,
               userId: user.id,
               createdAt: getRandomDate(new Date(2024, 0, 1), new Date()),
               orderItems: {
                  create: {
                     productId: product.id,
                     count: 1,
                     price: product.price,
                     discount: product.discount || 0
                  }
               },
               payments: isPaid ? {
                  create: {
                     status: 'Paid',
                     isSuccessful: true,
                     payable: total,
                     refId: `REF${Date.now()}${getRandomIntInRange(1000, 9999)}`,
                     userId: user.id,
                     providerId: provider.id
                  }
               } : undefined
            }
         })
      }
      console.log('✓ Created Orders')

      // Create Discount Codes
      const discountCodes = [
         {
            code: 'WELCOME10',
            percent: 10,
            maxDiscountAmount: 5000,
            stock: 100,
            description: 'Welcome offer - 10% off',
            startDate: new Date(),
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
         },
         {
            code: 'WEDDING25',
            percent: 25,
            maxDiscountAmount: 50000,
            stock: 50,
            description: 'Wedding season special - 25% off',
            startDate: new Date(),
            endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)
         },
         {
            code: 'FIRSTORDER',
            percent: 20,
            maxDiscountAmount: 10000,
            stock: 200,
            description: 'First order discount - 20% off',
            startDate: new Date(),
            endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
         }
      ]

      for (const discount of discountCodes) {
         await prisma.discountCode.create({
            data: discount
         })
      }
      console.log('✓ Created Discount Codes')

      console.log('\n🎉 Seed completed successfully!')
      console.log(`📊 Created:`)
      console.log(`   - ${createdProducts.length} Products`)
      console.log(`   - ${createdBrands.length} Brands`)
      console.log(`   - ${createdCategories.length} Categories`)
      console.log(`   - ${createdUsers.length} Test Users`)
      console.log(`   - ${banners.length} Banners`)
      console.log(`   - ${blogPosts.length} Blog Posts`)
      console.log(`   - ${discountCodes.length} Discount Codes`)
      console.log(`\n💰 All prices are in ₹ (Indian Rupees)`)
   } catch (error) {
      console.error('❌ Seed error:', error)
      throw error
   }
}

main()
   .then(async () => {
      await prisma.$disconnect()
   })
   .catch(async (e) => {
      console.error(e)
      await prisma.$disconnect()
      process.exit(1)
   })
