'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ChevronRight, ChevronLeft, ShoppingBag, Star, Zap, Gift, Truck, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const slides = [
  {
    id: 1,
    badge: "🔥 Hot Deals",
    title: "Mega Sale",
    subtitle: "Up to 70% OFF",
    description: "Discover amazing deals on premium products. Limited time offer!",
    buttonText: "Shop Now",
    buttonLink: "/products",
    bgGradient: "from-red-500 to-pink-600",
    cardGradient: "from-red-100 to-pink-100",
    icon: "🛍️",
    features: ["Free Shipping", "24/7 Support", "Easy Returns"]
  },
  {
    id: 2,
    badge: "⚡ Flash Sale",
    title: "BigDeal247",
    subtitle: "Best Prices Guaranteed",
    description: "Your one-stop destination for incredible deals and premium quality products.",
    buttonText: "Explore Deals",
    buttonLink: "/products",
    bgGradient: "from-blue-500 to-purple-600",
    cardGradient: "from-blue-100 to-purple-100",
    icon: "💎",
    features: ["Price Match", "Quality Assured", "Fast Delivery"]
  },
  {
    id: 3,
    badge: "🎁 Special Offer",
    title: "Premium Collection",
    subtitle: "Exclusive Products",
    description: "Handpicked premium products with unbeatable prices and quality.",
    buttonText: "View Collection",
    buttonLink: "/products",
    bgGradient: "from-green-500 to-teal-600",
    cardGradient: "from-green-100 to-teal-100",
    icon: "🌟",
    features: ["Premium Quality", "Exclusive Deals", "VIP Support"]
  }
]

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000) // Resume auto-play after 10 seconds
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000) // Resume auto-play after 10 seconds
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000) // Resume auto-play after 10 seconds
  }

  const currentSlideData = slides[currentSlide]

  return (
    <section className="pt-24 pb-8 relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Navigation Arrows */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:text-gray-900 z-20 border border-gray-200"
          >
            <ChevronLeft className="h-6 w-6" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-gray-700 hover:text-gray-900 z-20 border border-gray-200"
          >
            <ChevronRight className="h-6 w-6" />
          </motion.button>

          {/* Slide Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className={`bg-gradient-to-r ${currentSlideData.bgGradient} p-8 md:p-12`}
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Content Section */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="space-y-6 text-white"
                >
                  {/* Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                  >
                    <Badge className="bg-white/20 backdrop-blur-sm text-white border-white/30 px-4 py-2 text-sm font-medium">
                      {currentSlideData.badge}
                    </Badge>
                  </motion.div>

                  {/* Main Content */}
                  <div className="space-y-4">
                    <motion.h1
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                      className="text-4xl md:text-6xl font-bold leading-tight"
                    >
                      {currentSlideData.title}
                    </motion.h1>
                    
                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.6 }}
                      className="text-2xl md:text-3xl font-semibold text-white/90"
                    >
                      {currentSlideData.subtitle}
                    </motion.h2>
                    
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.6 }}
                      className="text-lg text-white/80 max-w-md"
                    >
                      {currentSlideData.description}
                    </motion.p>
                  </div>

                  {/* Features */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    className="flex flex-wrap gap-4"
                  >
                    {currentSlideData.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </motion.div>

                  {/* CTA Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                  >
                    <Button 
                      className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg shadow-lg"
                      asChild
                    >
                      <motion.a
                        href={currentSlideData.buttonLink}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center space-x-2"
                      >
                        <ShoppingBag className="h-5 w-5" />
                        <span>{currentSlideData.buttonText}</span>
                      </motion.a>
                    </Button>
                  </motion.div>
                </motion.div>

                {/* Visual Section */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="relative"
                >
                  <div className={`relative h-80 md:h-96 bg-gradient-to-br ${currentSlideData.cardGradient} rounded-2xl overflow-hidden shadow-2xl`}>
                    {/* Floating Elements */}
                    <motion.div
                      animate={{ 
                        y: [0, -20, 0],
                        rotate: [0, 10, 0]
                      }}
                      transition={{ 
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="absolute top-8 left-8 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center"
                    >
                      <Zap className="h-8 w-8 text-yellow-500" />
                    </motion.div>

                    <motion.div
                      animate={{ 
                        y: [0, 15, 0],
                        rotate: [0, -10, 0]
                      }}
                      transition={{ 
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                      }}
                      className="absolute top-20 right-12 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center"
                    >
                      <Star className="h-6 w-6 text-yellow-400" />
                    </motion.div>

                    <motion.div
                      animate={{ 
                        y: [0, -10, 0],
                        x: [0, 5, 0]
                      }}
                      transition={{ 
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2
                      }}
                      className="absolute bottom-16 left-16 w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center"
                    >
                      <Gift className="h-10 w-10 text-red-500" />
                    </motion.div>

                    <motion.div
                      animate={{ 
                        y: [0, 20, 0],
                        rotate: [0, 15, 0]
                      }}
                      transition={{ 
                        duration: 4.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                      }}
                      className="absolute bottom-8 right-8 w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center"
                    >
                      <Truck className="h-7 w-7 text-blue-500" />
                    </motion.div>

                    {/* Central Element */}
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white rounded-full shadow-xl flex items-center justify-center"
                    >
                      <div className="text-center">
                        <div className="text-4xl mb-2">{currentSlideData.icon}</div>
                        <div className="text-xs font-bold text-gray-700">BigDeal247</div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
            {slides.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index 
                    ? 'bg-white shadow-lg scale-125' 
                    : 'bg-white/50 hover:bg-white/70'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>

          {/* Auto-play indicator */}
          <div className="absolute top-4 right-4 z-20">
            <div className={`w-2 h-2 rounded-full ${isAutoPlaying ? 'bg-green-400' : 'bg-gray-400'} animate-pulse`}></div>
          </div>
        </div>
      </div>
    </section>
  )
}