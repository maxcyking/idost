'use client';

import { useState, useEffect, use } from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingBag, ArrowLeft } from 'lucide-react';
import { getProductsByCategory, DatabaseProduct } from '@/lib/database';
import { useCart } from '../../context/CartContext';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = use(params);
  const [products, setProducts] = useState<DatabaseProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const { addItem } = useCart();

  // Convert URL slug back to category name
  const categoryName = decodeURIComponent(category).replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const categoryProducts = await getProductsByCategory(categoryName);
        setProducts(categoryProducts);
      } catch (error) {
        console.error('Error loading category products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [categoryName]);

  const ProductCard = ({ product, index }: { product: DatabaseProduct; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onHoverStart={() => setHoveredProduct(product.id)}
      onHoverEnd={() => setHoveredProduct(null)}
      className="group cursor-pointer"
    >
      <div className="product-card card-hover">
        {/* Product Image */}
        <div className="relative h-64 overflow-hidden rounded-t-2xl">
          <motion.div
            animate={hoveredProduct === product.id ? {
              scale: 1.05
            } : { scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full h-full"
          >
            <img
              src={product.thumbnail || (product.images.length > 0 ? product.images[0].url : '/placeholder.jpg')}
              alt={product.thumbnailAlt || product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-plum-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Quick Actions */}
          <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 bg-white/90 backdrop-blur-sm rounded-full text-plum-600 hover:bg-white hover:text-coral shadow-lg transition-colors"
            >
              <Heart className="h-4 w-4" />
            </motion.button>
          </div>

          {/* Sale Badge */}
          {product.originalPrice > product.price && (
            <div className="absolute top-4 left-4">
              <span className="bg-coral text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                SALE
              </span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-6 space-y-4">
          <div>
            <a href={`/product/${product.id}`}>
              <h3 className="font-bold text-lg text-charcoal-900 group-hover:text-plum-700 transition-colors">
                {product.name}
              </h3>
            </a>
            <p className="text-sm text-charcoal-600 mt-1 line-clamp-2">
              {product.shortDescription}
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-gold text-gold" />
            ))}
            <span className="text-sm text-charcoal-500 ml-2">(4.5)</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-plum-700">
                ₹{product.price.toLocaleString()}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-charcoal-400 line-through">
                  ₹{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.thumbnail || (product.images.length > 0 ? product.images[0].url : '/placeholder.jpg'),
              category: product.category,
              quantity: 1
            })}
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Add to Cart</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-ivory">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-r from-plum-50 to-rose-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6"
            >
              <a
                href="/products"
                className="inline-flex items-center space-x-2 text-charcoal-600 hover:text-plum-700 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to All Products</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                <span className="gradient-text">{categoryName}</span>
              </h1>
              <p className="text-xl text-charcoal-600 max-w-2xl mx-auto">
                Explore our curated collection of {categoryName.toLowerCase()} products
              </p>
            </motion.div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-plum-600"></div>
                <p className="ml-4 text-charcoal-600">Loading products...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <ShoppingBag className="mx-auto h-16 w-16 text-charcoal-400 mb-4" />
                <h3 className="text-xl font-medium text-charcoal-900 mb-2">No products found</h3>
                <p className="text-charcoal-600">No products available in this category yet.</p>
                <motion.a
                  href="/products"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary inline-block mt-6"
                >
                  Browse All Products
                </motion.a>
              </div>
            ) : (
              <>
                <div className="text-center mb-8">
                  <p className="text-charcoal-600">
                    Found {products.length} product{products.length !== 1 ? 's' : ''} in {categoryName}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {products.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}