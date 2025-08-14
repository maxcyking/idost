'use client'

import { motion } from 'framer-motion'
import { Heart, Sparkles, Shield, Star, Crown, Zap } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'

const categories = [
  {
    id: 'supplements',
    name: 'Supplements',
    description: 'Premium health and wellness supplements',
    icon: Heart,
    color: 'from-pink-500 to-rose-500',
    items: '120+ Items',
    featured: true,
    products: ['Vitamins', 'Minerals', 'Protein Powders', 'Wellness Kits']
  },
  {
    id: 'fitness-equipment',
    name: 'Fitness Equipment',
    description: 'High-quality fitness and exercise equipment',
    icon: Crown,
    color: 'from-purple-500 to-pink-500',
    items: '80+ Items',
    featured: true,
    products: ['Weights', 'Cardio Equipment', 'Accessories', 'Home Gym']
  },
  {
    id: 'healthy-food',
    name: 'Healthy Food',
    description: 'Nutritious and organic food products',
    icon: Shield,
    color: 'from-blue-500 to-cyan-500',
    items: '150+ Items',
    featured: false,
    products: ['Organic Foods', 'Superfoods', 'Snacks', 'Beverages']
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    description: 'Premium personal care and beauty products',
    icon: Star,
    color: 'from-amber-500 to-orange-500',
    items: '90+ Items',
    featured: true,
    products: ['Skincare', 'Hair Care', 'Body Care', 'Natural Products']
  },
  {
    id: 'mental-wellness',
    name: 'Mental Wellness',
    description: 'Products for mental health and relaxation',
    icon: Sparkles,
    color: 'from-red-500 to-pink-500',
    items: '60+ Items',
    featured: false,
    products: ['Aromatherapy', 'Meditation', 'Stress Relief', 'Mindfulness']
  },
  {
    id: 'sleep-recovery',
    name: 'Sleep & Recovery',
    description: 'Products for better sleep and recovery',
    icon: Zap,
    color: 'from-green-500 to-emerald-500',
    items: '45+ Items',
    featured: false,
    products: ['Sleep Aids', 'Recovery Tools', 'Relaxation', 'Comfort Products']
  }
]

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl lg:text-6xl font-bold mb-6"
            >
              <span className="gradient-text">Product</span>
              <span className="text-white"> Categories</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-white/70 max-w-3xl mx-auto"
            >
              Explore our carefully curated collection of premium wellness products, 
              organized by category for your convenience.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02 }}
                className="group cursor-pointer"
              >
                <Card className="product-card h-full">
                  <CardHeader className="relative">
                    {category.featured && (
                      <Badge className="absolute top-4 right-4 bg-white text-black">
                        Featured
                      </Badge>
                    )}
                    
                    {/* Animated icon container */}
                    <motion.div
                      animate={{ 
                        y: [0, -8, 0],
                        rotate: [0, 3, -3, 0]
                      }}
                      transition={{ 
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.3
                      }}
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 shadow-lg`}
                    >
                      <category.icon className="h-8 w-8 text-white" />
                    </motion.div>

                    <CardTitle className="text-white group-hover:text-white/90 transition-colors">
                      {category.name}
                    </CardTitle>
                    <CardDescription className="text-white/60">
                      {category.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <Badge variant="outline" className="border-white/20 text-white/80">
                      {category.items}
                    </Badge>

                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-white/80">Popular Products:</h4>
                      <div className="flex flex-wrap gap-1">
                        {category.products.slice(0, 3).map((product, idx) => (
                          <Badge 
                            key={idx}
                            variant="secondary" 
                            className="text-xs bg-white/10 text-white/70 hover:bg-white/20"
                          >
                            {product}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button asChild className="w-full bg-white/10 hover:bg-white/20 text-white border-white/20" variant="outline">
                      <Link href={`/categories/${category.id}`}>
                        Explore Category
                      </Link>
                    </Button>
                  </CardContent>

                  {/* Shine effect */}
                  <div className="absolute inset-0 shine-border rounded-2xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 animate-shine"></div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}