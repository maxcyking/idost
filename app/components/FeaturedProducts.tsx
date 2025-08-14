'use client'

import { motion } from 'framer-motion'
import { Star, Heart, ShoppingBag, Eye } from 'lucide-react'
import { useState, useEffect } from 'react'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { getActiveProducts } from '@/lib/database'

// Fallback products
const fallbackProducts = products.slice(0, 4)

export default function FeaturedProducts() {
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null)
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const dbProducts = await getActiveProducts(4);
        if (dbProducts.length > 0) {
          // Convert database products to match the expected format
          const convertedProducts = dbProducts.map(product => ({
            id: product.id,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            category: product.category,
            images: product.images.length > 0 ? product.images.map(img => img.url) : [product.thumbnail],
            rating: 4.5, // Default rating
            reviews: 45, // Default reviews count
            description: product.shortDescription,
            inStock: product.inventory > 0,
            badge: product.originalPrice > product.price ? 'Sale' : 'New'
          }));
          setFeaturedProducts(convertedProducts);
        } else {
          // Use fallback products with proper badge assignment
          const fallbackWithBadges = fallbackProducts.map(product => ({
            ...product,
            badge: product.originalPrice > product.price ? 'Sale' : product.badge
          }));
          setFeaturedProducts(fallbackWithBadges);
        }
      } catch (error) {
        console.error('Error loading products:', error);
        // Use fallback products with proper badge assignment
        const fallbackWithBadges = fallbackProducts.map(product => ({
          ...product,
          badge: product.originalPrice > product.price ? 'Sale' : product.badge
        }));
        setFeaturedProducts(fallbackWithBadges);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <section id="products" className="py-8 md:py-20 relative overflow-hidden bg-gradient-to-b from-ivory to-plum-50/30">
      {/* Floating background elements */}
      <motion.div
        className="absolute top-20 left-20 w-24 h-24 bg-plum-200/20 rounded-full"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          rotate: [0, 180, 360]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-16 h-16 bg-rose-200/30 rounded-full"
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -180, -360]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-6 md:mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-6"
          >
            <span className="text-charcoal-900">Featured </span>
            <span className="gradient-text">Products</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-sm md:text-xl text-charcoal-600 max-w-2xl mx-auto px-4"
          >
            Handpicked premium products designed for your comfort and satisfaction
          </motion.p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-plum-600"></div>
            <p className="ml-4 text-charcoal-600">Loading products...</p>
          </div>
        ) : (
          <>
            {/* Mobile: Horizontal Scrolling */}
            <div className="md:hidden">
              <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
                {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                onHoverStart={() => setHoveredProduct(product.id)}
                onHoverEnd={() => setHoveredProduct(null)}
                className="group cursor-pointer flex-shrink-0 w-48"
              >
                <div className="relative product-card h-full">
                  {/* Compact Badge */}
                  <div className="absolute top-2 left-2 z-10">
                    <span className="bg-primary-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                      {product.badge}
                    </span>
                  </div>

                  {/* Compact Wishlist button */}
                  <motion.button
                    className="absolute top-2 right-2 z-10 p-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Heart className="h-3 w-3 text-white" />
                  </motion.button>

                  {/* Compact Product Image */}
                  <a href={`/product/${product.id}`} className="relative h-32 overflow-hidden rounded-t-2xl block">
                    {product.images && product.images.length > 0 ? (
                      <motion.img
                        src={product.images[0]}
                        alt={product.name}
                        animate={hoveredProduct === product.id ? {
                          scale: 1.05
                        } : { scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback to placeholder if image fails to load
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.nextElementSibling?.classList.remove('hidden');
                        }}
                      />
                    ) : null}
                    <motion.div
                      animate={hoveredProduct === product.id ? {
                        scale: 1.05
                      } : { scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className={`w-full h-full bg-gradient-to-br from-primary-200/50 to-primary-400/30 flex items-center justify-center ${product.images && product.images.length > 0 ? 'hidden' : ''}`}
                    >
                      <motion.div
                        animate={{
                          y: [0, -4, 0],
                          rotate: [0, 3, -3, 0]
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.5
                        }}
                        className="text-4xl text-primary-500/60"
                      >
                        ♡
                      </motion.div>
                    </motion.div>
                  </a>

                  {/* Compact Product Info */}
                  <div className="p-3 space-y-2">
                    <div>
                      <a href={`/product/${product.id}`}>
                        <h3 className="font-bold text-sm text-gray-900 line-clamp-2 group-hover:text-gray-700 transition-colors hover:text-gray-800">
                          {product.name}
                        </h3>
                      </a>
                    </div>

                    {/* Compact Rating */}
                    <div className="flex items-center space-x-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                              }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">
                        ({product.reviews})
                      </span>
                    </div>

                    {/* Compact Price */}
                    <div className="flex items-center space-x-1">
                      <span className="text-lg font-bold text-gray-900">
                        ₹{product.price}
                      </span>
                      <span className="text-xs text-gray-400 line-through">
                        ₹{product.originalPrice}
                      </span>
                    </div>

                    {/* Compact Add to Cart Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => addItem({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.images[0],
                        category: product.category
                      })}
                      className="w-full bg-gradient-to-r from-white to-gray-200 text-black py-2 rounded-xl font-semibold text-xs flex items-center justify-center space-x-1 transition-all duration-300"
                    >
                      <ShoppingBag className="h-3 w-3" />
                      <span>Add to Cart</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Desktop: Regular Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              onHoverStart={() => setHoveredProduct(product.id)}
              onHoverEnd={() => setHoveredProduct(null)}
              className="group cursor-pointer"
            >
              <div className="relative product-card overflow-hidden card-hover">
                {/* Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                </div>

                {/* Wishlist button */}
                <motion.button
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Heart className="h-4 w-4 text-white hover:text-white/80 transition-colors" />
                </motion.button>

                {/* Product Image */}
                <a href={`/product/${product.id}`} className="relative h-64 overflow-hidden block">
                  {product.images && product.images.length > 0 ? (
                    <motion.img
                      src={product.images[0]}
                      alt={product.name}
                      animate={hoveredProduct === product.id ? {
                        scale: 1.1,
                        rotate: [0, 2, -2, 0]
                      } : { scale: 1 }}
                      transition={{ duration: 0.6 }}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback to placeholder if image fails to load
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                  ) : null}
                  <motion.div
                    animate={hoveredProduct === product.id ? {
                      scale: 1.1,
                      rotate: [0, 2, -2, 0]
                    } : { scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className={`w-full h-full bg-gradient-to-br from-primary-200/50 to-primary-400/30 flex items-center justify-center ${product.images && product.images.length > 0 ? 'hidden' : ''}`}
                  >
                    <motion.div
                      animate={{
                        y: [0, -8, 0],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.5
                      }}
                      className="text-6xl text-primary-500/60"
                    >
                      ♡
                    </motion.div>
                  </motion.div>

                  {/* Hover overlay */}
                  <motion.div
                    className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white/90 backdrop-blur-md text-black px-4 py-2 rounded-full font-semibold flex items-center space-x-2"
                    >
                      <Eye className="h-4 w-4" />
                      <span>View Product</span>
                    </motion.div>
                  </motion.div>
                </a>

                {/* Product Info */}
                <div className="p-6 space-y-4">
                  <div>
                    <a href={`/product/${product.id}`}>
                      <h3 className="font-bold text-lg text-gray-900 group-hover:text-gray-700 transition-colors hover:text-gray-800">
                        {product.name}
                      </h3>
                    </a>
                    <p className="text-sm text-gray-600 mt-1">
                      {product.description}
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                            }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gray-900">
                      ₹{product.price}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      ₹{product.originalPrice}
                    </span>
                  </div>

                  {/* Add to Cart Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => addItem({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.images[0],
                      category: product.category
                    })}
                    className="w-full bg-gradient-to-r from-white to-gray-200 text-black py-3 rounded-2xl font-semibold flex items-center justify-center space-x-2 transition-all duration-300 hover:from-gray-100 hover:to-white"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add to Cart</span>
                  </motion.button>
                </div>

                {/* Floating particles */}
                <motion.div
                  className="absolute top-1/4 right-8 w-2 h-2 bg-primary-400/60 rounded-full"
                  animate={{
                    y: [0, -15, 0],
                    opacity: [0.6, 1, 0.6]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-6 md:mt-12"
        >
          <motion.a
            href="/products"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-sm md:text-base px-6 py-2 md:px-8 md:py-3 inline-block"
          >
            View All Products
          </motion.a>
        </motion.div>
          </>
        )}
      </div>
    </section>
  )
}