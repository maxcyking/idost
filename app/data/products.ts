export interface Product {
  id: number
  name: string
  price: number
  originalPrice: number
  rating: number
  reviews: number
  category: string
  badge: string
  description: string
  longDescription: string
  features: string[]
  specifications: Record<string, string>
  images: string[]
  inStock: boolean
  stockCount: number
}

export const products: Product[] = [
  // Massagers
  {
    id: 1,
    name: 'Premium Wellness Massager',
    price: 2999,
    originalPrice: 3999,
    rating: 4.8,
    reviews: 124,
    category: 'Massagers',
    badge: 'Bestseller',
    description: 'Experience ultimate relaxation with our premium wellness massager.',
    longDescription: 'This premium wellness massager combines cutting-edge technology with ergonomic design to deliver an unparalleled experience. Featuring multiple intensity levels, whisper-quiet operation, and body-safe materials.',
    features: [
      'Multiple intensity levels',
      'Whisper-quiet operation',
      'Body-safe silicone material',
      'Rechargeable battery (2+ hours)',
      'Waterproof design',
      'Ergonomic grip'
    ],
    specifications: {
      'Material': 'Medical-grade silicone',
      'Battery Life': '2+ hours',
      'Charging Time': '1.5 hours',
      'Waterproof': 'IPX7 rated',
      'Warranty': '1 year',
      'Dimensions': '15cm x 3cm'
    },
    images: [
      'https://via.placeholder.com/600x600/f472b6/ffffff?text=Massager+1',
      'https://via.placeholder.com/600x600/ec4899/ffffff?text=Massager+2'
    ],
    inStock: true,
    stockCount: 15
  },
  {
    id: 2,
    name: 'Compact Travel Massager',
    price: 1499,
    originalPrice: 1999,
    rating: 4.6,
    reviews: 89,
    category: 'Massagers',
    badge: 'Travel Size',
    description: 'Perfect for travel and discreet storage.',
    longDescription: 'Compact yet powerful, this travel-friendly massager is perfect for on-the-go relaxation. Despite its small size, it delivers powerful performance with multiple settings.',
    features: [
      'Compact design',
      '10 vibration patterns',
      'USB rechargeable',
      'Travel lock feature',
      'Quiet operation',
      'Body-safe materials'
    ],
    specifications: {
      'Material': 'Medical-grade silicone',
      'Battery Life': '1.5 hours',
      'Charging Time': '2 hours',
      'Dimensions': '10cm x 2.5cm',
      'Weight': '120g',
      'Warranty': '1 year'
    },
    images: [
      'https://via.placeholder.com/600x600/8b5cf6/ffffff?text=Travel+Massager'
    ],
    inStock: true,
    stockCount: 25
  },

  // Condoms
  {
    id: 3,
    name: 'Ultra Thin Condoms Pack',
    price: 299,
    originalPrice: 399,
    rating: 4.7,
    reviews: 156,
    category: 'Condoms',
    badge: 'Popular',
    description: 'Premium ultra-thin condoms for enhanced sensation.',
    longDescription: 'Our ultra-thin condoms are designed to provide maximum sensitivity while ensuring complete protection. Made from high-quality latex with advanced manufacturing techniques.',
    features: [
      'Ultra-thin design (0.04mm)',
      'Enhanced sensitivity',
      'Electronically tested',
      'Pre-lubricated',
      'Easy-on shape',
      'Pack of 10'
    ],
    specifications: {
      'Material': 'Natural latex',
      'Thickness': '0.04mm',
      'Length': '180mm',
      'Width': '52mm',
      'Quantity': '10 pieces',
      'Expiry': '5 years'
    },
    images: [
      'https://via.placeholder.com/600x600/3b82f6/ffffff?text=Ultra+Thin+Condoms'
    ],
    inStock: true,
    stockCount: 50
  },
  {
    id: 4,
    name: 'Textured Pleasure Condoms',
    price: 399,
    originalPrice: 499,
    rating: 4.5,
    reviews: 78,
    category: 'Condoms',
    badge: 'Enhanced',
    description: 'Specially textured for enhanced pleasure.',
    longDescription: 'These specially designed textured condoms feature raised dots and ribs for enhanced stimulation while maintaining the highest safety standards.',
    features: [
      'Dotted and ribbed texture',
      'Enhanced stimulation',
      'Premium latex',
      'Electronically tested',
      'Lubricated',
      'Pack of 10'
    ],
    specifications: {
      'Material': 'Premium latex',
      'Texture': 'Dotted & ribbed',
      'Length': '180mm',
      'Width': '52mm',
      'Quantity': '10 pieces',
      'Expiry': '5 years'
    },
    images: [
      'https://via.placeholder.com/600x600/10b981/ffffff?text=Textured+Condoms'
    ],
    inStock: true,
    stockCount: 30
  },

  // Lubricants & Delay Sprays
  {
    id: 5,
    name: 'Premium Water-Based Lubricant',
    price: 599,
    originalPrice: 799,
    rating: 4.8,
    reviews: 92,
    category: 'Lubricants',
    badge: 'Premium',
    description: 'Long-lasting, body-safe water-based lubricant.',
    longDescription: 'Our premium water-based lubricant provides long-lasting comfort and is compatible with all condom types. Made with natural ingredients and free from harmful chemicals.',
    features: [
      'Water-based formula',
      'Long-lasting',
      'Condom compatible',
      'Natural ingredients',
      'Non-sticky',
      '100ml bottle'
    ],
    specifications: {
      'Type': 'Water-based',
      'Volume': '100ml',
      'pH Level': '4.5',
      'Ingredients': 'Natural glycerin-free',
      'Compatibility': 'All condoms',
      'Shelf Life': '3 years'
    },
    images: [
      'https://via.placeholder.com/600x600/06b6d4/ffffff?text=Lubricant'
    ],
    inStock: true,
    stockCount: 40
  },
  {
    id: 6,
    name: 'Performance Delay Spray',
    price: 899,
    originalPrice: 1199,
    rating: 4.4,
    reviews: 67,
    category: 'Lubricants',
    badge: 'Performance',
    description: 'Helps extend performance naturally.',
    longDescription: 'This performance delay spray is formulated with natural ingredients to help extend intimate moments. Easy to use with a precise spray mechanism.',
    features: [
      'Natural ingredients',
      'Easy application',
      'Fast-acting',
      'No transfer',
      'Discreet packaging',
      '15ml spray bottle'
    ],
    specifications: {
      'Volume': '15ml',
      'Active Ingredient': 'Natural benzocaine',
      'Application': 'Spray',
      'Effect Duration': '30-60 minutes',
      'Onset Time': '10-15 minutes',
      'Shelf Life': '2 years'
    },
    images: [
      'https://via.placeholder.com/600x600/f59e0b/ffffff?text=Delay+Spray'
    ],
    inStock: true,
    stockCount: 20
  },

  // Other Toys
  {
    id: 7,
    name: 'Couples Pleasure Ring',
    price: 799,
    originalPrice: 999,
    rating: 4.6,
    reviews: 45,
    category: 'Toys',
    badge: 'Couples',
    description: 'Enhance intimacy for both partners.',
    longDescription: 'This couples pleasure ring is designed to enhance intimacy for both partners. Made from body-safe silicone with multiple vibration patterns.',
    features: [
      'Couples enhancement',
      'Multiple vibration modes',
      'Body-safe silicone',
      'Rechargeable',
      'Waterproof',
      'Comfortable fit'
    ],
    specifications: {
      'Material': 'Medical-grade silicone',
      'Vibration Modes': '10',
      'Battery Life': '45 minutes',
      'Charging Time': '1 hour',
      'Waterproof': 'IPX7',
      'Warranty': '1 year'
    },
    images: [
      'https://via.placeholder.com/600x600/ec4899/ffffff?text=Couples+Ring'
    ],
    inStock: true,
    stockCount: 18
  },
  {
    id: 8,
    name: 'Intimate Wellness Kit',
    price: 1999,
    originalPrice: 2499,
    rating: 4.9,
    reviews: 112,
    category: 'Toys',
    badge: 'Complete Kit',
    description: 'Complete wellness kit for intimate care.',
    longDescription: 'This comprehensive wellness kit includes everything needed for intimate care and pleasure. All items are made from premium, body-safe materials.',
    features: [
      'Complete kit',
      'Multiple items included',
      'Premium materials',
      'Discreet storage bag',
      'Cleaning accessories',
      'User guide included'
    ],
    specifications: {
      'Kit Contents': '5 items',
      'Material': 'Medical-grade silicone',
      'Storage': 'Discreet bag included',
      'Cleaning': 'Antibacterial wipes included',
      'Guide': 'Comprehensive manual',
      'Warranty': '1 year'
    },
    images: [
      'https://via.placeholder.com/600x600/db2777/ffffff?text=Wellness+Kit'
    ],
    inStock: true,
    stockCount: 12
  }
]

export const getProductById = (id: number): Product | undefined => {
  return products.find(product => product.id === id)
}

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category.toLowerCase() === category.toLowerCase())
}