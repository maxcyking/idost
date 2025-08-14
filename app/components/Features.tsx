'use client'

import { motion } from 'framer-motion'
import { Shield, Truck, Award, Lock, Users, Heart } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: '100% Discreet',
    description: 'Complete privacy protection with unmarked packaging and secure billing',
    color: 'from-blue-500 to-blue-600'
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Quick and secure delivery across India within 2-5 business days',
    color: 'from-green-500 to-green-600'
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Only the finest materials and manufacturing standards',
    color: 'from-purple-500 to-purple-600'
  },
  {
    icon: Lock,
    title: 'Secure Payment',
    description: 'Multiple secure payment options with encrypted transactions',
    color: 'from-red-500 to-red-600'
  },
  {
    icon: Users,
    title: '24/7 Support',
    description: 'Dedicated customer support team available round the clock',
    color: 'from-orange-500 to-orange-600'
  },
  {
    icon: Heart,
    title: 'Satisfaction Guaranteed',
    description: '30-day return policy with complete satisfaction guarantee',
    color: 'from-pink-500 to-pink-600'
  }
]

export default function Features() {
  return (
    <section className="py-8 md:py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <motion.div
        className="absolute top-10 left-10 w-40 h-40 bg-primary-200/10 rounded-full"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 180, 270, 360]
        }}
        transition={{ 
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-32 h-32 bg-primary-300/15 rounded-full"
        animate={{ 
          x: [0, 20, 0],
          y: [0, -30, 0]
        }}
        transition={{ 
          duration: 8,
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
            <span className="text-white">Why Choose </span>
            <span className="gradient-text">Us?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-sm md:text-xl text-white/70 max-w-2xl mx-auto px-4"
          >
            We prioritize your privacy, comfort, and satisfaction above everything else
          </motion.p>
        </motion.div>

        {/* Mobile: 2 columns, Desktop: 3 columns */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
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
              <div className="relative p-4 md:p-8 rounded-2xl md:rounded-3xl glow-card card-hover h-full">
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
                  className={`w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-3 md:mb-6 shadow-lg`}
                >
                  <feature.icon className="h-6 w-6 md:h-8 md:w-8 text-white" />
                </motion.div>

                <div className="space-y-2 md:space-y-4">
                  <h3 className="text-sm md:text-xl font-bold text-white group-hover:text-white/90 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-xs md:text-base text-white/60 leading-relaxed line-clamp-3 md:line-clamp-none">
                    {feature.description}
                  </p>
                </div>

                {/* Hover effect overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-primary-600/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={false}
                />

                {/* Floating decorative elements */}
                <motion.div
                  className="absolute top-4 right-4 w-3 h-3 bg-primary-400/40 rounded-full"
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.4, 0.8, 0.4]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.2
                  }}
                />
                <motion.div
                  className="absolute bottom-6 left-6 w-2 h-2 bg-primary-300/50 rounded-full"
                  animate={{ 
                    x: [0, 8, 0],
                    y: [0, -8, 0],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ 
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.4
                  }}
                />

                {/* 3D effect shadow */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5 rounded-3xl translate-x-1 translate-y-1 -z-10"
                  animate={{
                    translateX: [1, 3, 1],
                    translateY: [1, 3, 1]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.1
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-8 md:mt-20 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">50K+</div>
              <div className="text-xs md:text-sm text-white/60">Happy Customers</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">500+</div>
              <div className="text-xs md:text-sm text-white/60">Products</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">4.9★</div>
              <div className="text-xs md:text-sm text-white/60">Average Rating</div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-white mb-1 md:mb-2">99%</div>
              <div className="text-xs md:text-sm text-white/60">Satisfaction Rate</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}