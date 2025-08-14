'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Priya S.',
    location: 'Mumbai',
    rating: 5,
    text: 'Excellent quality products and completely discreet delivery. The customer service is outstanding and very professional.',
    avatar: 'PS'
  },
  {
    id: 2,
    name: 'Rahul K.',
    location: 'Delhi',
    rating: 5,
    text: 'Fast delivery and great packaging. The products exceeded my expectations. Highly recommend this store.',
    avatar: 'RK'
  },
  {
    id: 3,
    name: 'Anjali M.',
    location: 'Bangalore',
    rating: 5,
    text: 'Professional service with complete privacy. The quality is premium and delivery was very quick.',
    avatar: 'AM'
  },
  {
    id: 4,
    name: 'Vikram T.',
    location: 'Chennai',
    rating: 5,
    text: 'Great experience overall. The website is easy to navigate and the products are exactly as described.',
    avatar: 'VT'
  }
]

export default function Testimonials() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <motion.div
        className="absolute top-20 right-20 w-28 h-28 bg-primary-200/20 rounded-full"
        animate={{ 
          scale: [1, 1.3, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-20 h-20 bg-primary-300/25 rounded-full"
        animate={{ 
          y: [0, -25, 0],
          x: [0, 15, 0]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl lg:text-5xl font-bold mb-6"
          >
            <span className="text-secondary-800">Customer </span>
            <span className="gradient-text">Reviews</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-xl text-secondary-600 max-w-2xl mx-auto"
          >
            See what our satisfied customers have to say about their experience
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5
              }}
              className="group cursor-pointer"
            >
              <div className="relative p-6 rounded-3xl glass-effect card-hover h-full border border-white/30">
                {/* Quote icon */}
                <motion.div
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5
                  }}
                  className="absolute -top-3 -left-3 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center shadow-lg"
                >
                  <Quote className="h-4 w-4 text-white" />
                </motion.div>

                <div className="space-y-4">
                  {/* Rating */}
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + i * 0.1 }}
                      >
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Review text */}
                  <p className="text-secondary-700 leading-relaxed text-sm">
                    "{testimonial.text}"
                  </p>

                  {/* Customer info */}
                  <div className="flex items-center space-x-3 pt-4 border-t border-white/20">
                    <motion.div
                      animate={{ 
                        rotate: [0, 360]
                      }}
                      transition={{ 
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                    >
                      {testimonial.avatar}
                    </motion.div>
                    <div>
                      <div className="font-semibold text-secondary-800 text-sm">
                        {testimonial.name}
                      </div>
                      <div className="text-xs text-secondary-600">
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover effect overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-primary-600/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />

                {/* Floating particles */}
                <motion.div
                  className="absolute top-1/3 right-4 w-2 h-2 bg-primary-400/60 rounded-full"
                  animate={{ 
                    y: [0, -12, 0],
                    opacity: [0.6, 1, 0.6]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3
                  }}
                />
                <motion.div
                  className="absolute bottom-1/3 left-4 w-1.5 h-1.5 bg-primary-300/60 rounded-full"
                  animate={{ 
                    x: [0, 8, 0],
                    opacity: [0.4, 0.8, 0.4]
                  }}
                  transition={{ 
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.4
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall rating section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center space-x-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl px-8 py-4">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold text-secondary-800">4.9/5</div>
              <div className="text-sm text-secondary-600">Based on 1000+ reviews</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}