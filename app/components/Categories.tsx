'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Heart, Sparkles, Shield, Droplets, Zap, CircleDot, Flower } from 'lucide-react'
import { getAllCategories, DatabaseCategory } from '@/lib/database'

// Fallback icon mapping
const iconMap: { [key: string]: any } = {
  'For Her': Heart,
  'For Him': Zap,
  'Couples': Sparkles,
  'Wellness': Flower,
  'Massage': CircleDot,
  'Luxury': Shield,
  'Essentials': Droplets,
}

// Fallback categories for when database is empty
const fallbackCategories: DatabaseCategory[] = [
  {
    id: '1',
    name: 'For Her',
    description: 'Intimate wellness products designed for women',
    thumbnail: '',
    thumbnailAlt: '',
    backgroundGradient: 'from-pink-500 to-rose-500',
    createdAt: new Date()
  },
  {
    id: '2',
    name: 'For Him',
    description: 'Intimate wellness products designed for men',
    thumbnail: '',
    thumbnailAlt: '',
    backgroundGradient: 'from-blue-500 to-cyan-500',
    createdAt: new Date()
  },
  {
    id: '3',
    name: 'Couples',
    description: 'Products to enhance intimacy for couples',
    thumbnail: '',
    thumbnailAlt: '',
    backgroundGradient: 'from-purple-500 to-pink-500',
    createdAt: new Date()
  },
  {
    id: '4',
    name: 'Wellness',
    description: 'Health and wellness products',
    thumbnail: '',
    thumbnailAlt: '',
    backgroundGradient: 'from-green-400 to-emerald-500',
    createdAt: new Date()
  },
  {
    id: '5',
    name: 'Massage',
    description: 'Massage oils and accessories',
    thumbnail: '',
    thumbnailAlt: '',
    backgroundGradient: 'from-orange-400 to-red-500',
    createdAt: new Date()
  },
  {
    id: '6',
    name: 'Luxury',
    description: 'Premium luxury products',
    thumbnail: '',
    thumbnailAlt: '',
    backgroundGradient: 'from-yellow-400 to-orange-500',
    createdAt: new Date()
  },
  {
    id: '7',
    name: 'Essentials',
    description: 'Essential intimate care products',
    thumbnail: '',
    thumbnailAlt: '',
    backgroundGradient: 'from-indigo-500 to-purple-600',
    createdAt: new Date()
  }
]

export default function Categories() {
  const [categories, setCategories] = useState<DatabaseCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const dbCategories = await getAllCategories();
        if (dbCategories.length > 0) {
          setCategories(dbCategories);
        } else {
          setCategories(fallbackCategories);
        }
      } catch (error) {
        console.error('Error loading categories:', error);
        setCategories(fallbackCategories);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);
  return (
    <section id="categories" className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Top Categories
          </h2>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
          </div>
        ) : (
          /* Categories Grid */
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
            {categories.map((category, index) => {
              const IconComponent = iconMap[category.name] || Heart;
              return (
                <motion.a
                  key={category.id}
                  href={`/categories/${encodeURIComponent(category.name.toLowerCase().replace(/\s+/g, '-'))}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group block"
            >
                <div className="category-card">
                  {/* Icon/Thumbnail */}
                  <motion.div
                    animate={{ 
                      y: [0, -5, 0]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2
                    }}
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl shadow-sm flex items-center justify-center group-hover:shadow-md transition-shadow bg-gradient-to-r ${category.backgroundGradient}`}
                  >
                    {category.thumbnail ? (
                      <img
                        src={category.thumbnail}
                        alt={category.thumbnailAlt || category.name}
                        className="h-10 w-10 object-cover rounded-lg"
                      />
                    ) : (
                      <IconComponent className="h-8 w-8 text-white" />
                    )}
                  </motion.div>

                  {/* Category Name */}
                  <h3 className="font-semibold text-gray-900 text-sm mb-2 group-hover:text-plum-600 transition-colors">
                    {category.name}
                  </h3>
                </div>
                </motion.a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  )
}