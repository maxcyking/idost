'use client'

import { motion } from 'framer-motion'
import { Heart, Mail, Phone, MapPin, Shield, Truck, Award } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden border-t border-white/10">
      {/* Background decorative elements */}
      <motion.div
        className="absolute top-10 right-10 w-32 h-32 bg-primary-500/10 rounded-full"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-24 h-24 bg-primary-400/10 rounded-full"
        animate={{ 
          y: [0, -20, 0],
          x: [0, 15, 0]
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <Heart className="h-8 w-8 text-primary-400" />
              <span className="text-2xl font-bold gradient-text">LuxeIntimate</span>
            </motion.div>
            <p className="text-white/70 leading-relaxed">
              Your trusted partner for premium intimate wellness products. 
              Discreet, secure, and professional service across India.
            </p>
            <div className="flex items-center space-x-4">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="flex items-center space-x-2 bg-primary-600/20 px-3 py-1 rounded-full"
              >
                <Shield className="h-4 w-4 text-primary-400" />
                <span className="text-sm">100% Secure</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold">Quick Links</h3>
            <ul className="space-y-3">
              {['Products', 'Categories', 'About Us', 'Contact', 'FAQ', 'Blog'].map((link, index) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.a
                    href={`#${link.toLowerCase().replace(' ', '')}`}
                    className="text-secondary-300 hover:text-primary-400 transition-colors flex items-center space-x-2 group"
                    whileHover={{ x: 5 }}
                  >
                    <span className="w-1 h-1 bg-primary-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{link}</span>
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Customer Care */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold">Customer Care</h3>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms of Service', 'Shipping Info', 'Return Policy', 'Size Guide', 'Support'].map((link, index) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.a
                    href={`#${link.toLowerCase().replace(' ', '')}`}
                    className="text-secondary-300 hover:text-primary-400 transition-colors flex items-center space-x-2 group"
                    whileHover={{ x: 5 }}
                  >
                    <span className="w-1 h-1 bg-primary-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span>{link}</span>
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold">Get in Touch</h3>
            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center space-x-3 text-secondary-300"
              >
                <div className="w-10 h-10 bg-primary-600/20 rounded-full flex items-center justify-center">
                  <Mail className="h-5 w-5 text-primary-400" />
                </div>
                <div>
                  <div className="text-sm text-secondary-400">Email</div>
                  <div>support@intimatestore.in</div>
                </div>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center space-x-3 text-secondary-300"
              >
                <div className="w-10 h-10 bg-primary-600/20 rounded-full flex items-center justify-center">
                  <Phone className="h-5 w-5 text-primary-400" />
                </div>
                <div>
                  <div className="text-sm text-secondary-400">Phone</div>
                  <div>+91 [phone_number]</div>
                </div>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center space-x-3 text-secondary-300"
              >
                <div className="w-10 h-10 bg-primary-600/20 rounded-full flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary-400" />
                </div>
                <div>
                  <div className="text-sm text-secondary-400">Location</div>
                  <div>Serving All India</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 pt-8 border-t border-secondary-700"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 bg-secondary-800/50 rounded-2xl p-4"
            >
              <Shield className="h-8 w-8 text-primary-400" />
              <div>
                <div className="font-semibold">100% Discreet</div>
                <div className="text-sm text-secondary-400">Private & Secure</div>
              </div>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 bg-secondary-800/50 rounded-2xl p-4"
            >
              <Truck className="h-8 w-8 text-primary-400" />
              <div>
                <div className="font-semibold">Fast Delivery</div>
                <div className="text-sm text-secondary-400">2-5 Business Days</div>
              </div>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 bg-secondary-800/50 rounded-2xl p-4"
            >
              <Award className="h-8 w-8 text-primary-400" />
              <div>
                <div className="font-semibold">Premium Quality</div>
                <div className="text-sm text-secondary-400">Guaranteed Satisfaction</div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 pt-8 border-t border-secondary-700 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <div className="text-secondary-400 text-sm">
            © {currentYear} IntimateStore. All rights reserved. | Made with ❤️ for your wellness
          </div>
          <div className="flex items-center space-x-6 text-sm text-secondary-400">
            <motion.a
              href="#privacy"
              whileHover={{ color: '#ec4899' }}
              className="hover:text-primary-400 transition-colors"
            >
              Privacy
            </motion.a>
            <motion.a
              href="#terms"
              whileHover={{ color: '#ec4899' }}
              className="hover:text-primary-400 transition-colors"
            >
              Terms
            </motion.a>
            <motion.a
              href="#cookies"
              whileHover={{ color: '#ec4899' }}
              className="hover:text-primary-400 transition-colors"
            >
              Cookies
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}