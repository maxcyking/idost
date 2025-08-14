'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingBag, Filter, Search, Grid, List } from 'lucide-react';
import { getActiveProducts, getAllCategories, searchProducts, DatabaseProduct, DatabaseCategory } from '@/lib/database';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ProductsPage() {
  const [products, setProducts] = useState<DatabaseProduct[]>([]);
  const [categories, setCategories] = useState<DatabaseCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [sortBy, setSortBy] = useState('name');
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const { addItem } = useCart();

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [selectedCategory, searchTerm, priceRange, sortBy]);

  const loadData = async () => {
    try {
      const [productsData, categoriesData] = await Promise.all([
        getActiveProducts(),
        getAllCategories()
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = async () => {
    try {
      const filteredProducts = await searchProducts(searchTerm, {
        category: selectedCategory || undefined,
        minPrice: priceRange.min,
        maxPrice: priceRange.max,
        inStock: true
      });

      // Sort products
      const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortBy) {
          case 'price-low':
            return a.price - b.price;
          case 'price-high':
            return b.price - a.price;
          case 'name':
            return a.name.localeCompare(b.name);
          case 'newest':
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          default:
            return 0;
        }
      });

      setProducts(sortedProducts);
    } catch (error) {
      console.error('Error filtering products:', error);
    }
  };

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
            <span className="text-xs text-plum-600 bg-plum-50 px-3 py-1 rounded-full border border-plum-200">
              {product.category}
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
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4">
                <span className="text-charcoal-900">Our </span>
                <span className="gradient-text">Products</span>
              </h1>
              <p className="text-xl text-charcoal-600 max-w-2xl mx-auto">
                Discover our premium collection of intimate wellness products
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filters Section */}
        <section className="py-8 border-b border-plum-200">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-charcoal-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  aria-label="Search products"
                  className="w-full pl-10 pr-4 py-3 bg-white border border-plum-200 rounded-2xl text-charcoal-900 placeholder-charcoal-400 focus:outline-none focus:border-plum-400 focus:ring-2 focus:ring-plum-100 shadow-sm"
                />
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-4 items-center">
                {/* Category Filter */}
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  aria-label="Filter products by category"
                  className="px-4 py-3 bg-white border border-plum-200 rounded-2xl text-charcoal-900 focus:outline-none focus:border-plum-400 focus:ring-2 focus:ring-plum-100 shadow-sm"
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </select>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products by"
                  className="px-4 py-3 bg-white border border-plum-200 rounded-2xl text-charcoal-900 focus:outline-none focus:border-plum-400 focus:ring-2 focus:ring-plum-100 shadow-sm"
                >
                  <option value="name">Sort by Name</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                </select>

                {/* View Mode */}
                <div className="flex bg-plum-50 rounded-2xl p-1 border border-plum-200" role="group" aria-label="View mode selection">
                  <button
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    aria-pressed={viewMode === 'grid'}
                    className={`p-2 rounded-xl transition-colors ${viewMode === 'grid' ? 'bg-plum-600 text-white shadow-sm' : 'text-charcoal-600 hover:bg-plum-100'}`}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    aria-pressed={viewMode === 'list'}
                    className={`p-2 rounded-xl transition-colors ${viewMode === 'list' ? 'bg-plum-600 text-white shadow-sm' : 'text-charcoal-600 hover:bg-plum-100'}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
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
                <p className="text-charcoal-600">Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className={`grid gap-8 ${viewMode === 'grid'
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                : 'grid-cols-1'
                }`}>
                {products.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}