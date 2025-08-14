'use client'

import { motion } from 'framer-motion'
import { Heart, ShoppingBag, Menu, X, User, Search, Phone } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { useCart } from '../context/CartContext'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isClient, setIsClient] = useState(false)
  const { state } = useCart()

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 bg-white border-b border-gray-200 shadow-sm"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-plum-600 to-coral rounded-xl flex items-center justify-center">
              <Heart className="h-6 w-6 text-white" fill="currentColor" />
            </div>
            <span className="text-2xl font-bold text-gray-900">BigDeal247</span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {[
              { name: 'Home', href: '/' },
              { name: 'Our Store', href: '/products' },
              { name: 'Categories', href: '/categories' },
              { name: 'Top Deals', href: '/deals' },
              { name: 'About', href: '/about' }
            ].map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-plum-600 transition-colors font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search for wellness products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-plum-500 focus:border-transparent"
                suppressHydrationWarning
              />
              <Button className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-coral hover:bg-coral/90 text-white px-4 py-1 rounded-md text-sm">
                Search
              </Button>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {/* Help */}
            <div className="hidden md:flex items-center space-x-2 text-sm">
              <Phone className="h-4 w-4 text-gray-600" />
              <div>
                <div className="text-gray-600">Need Help?</div>
                <div className="font-semibold text-gray-900">+91 123 456 789</div>
              </div>
            </div>

            {/* Cart */}
            <Button
              variant="ghost"
              className="flex items-center space-x-2 text-gray-700 hover:text-plum-600"
              asChild
            >
              <a href="/cart">
                <ShoppingBag className="h-5 w-5" />
                <div className="hidden md:block text-left">
                  <div className="text-xs text-gray-600">Cart</div>
                  <div className="font-semibold">₹{isClient ? state.total.toLocaleString() : '0'}</div>
                </div>
                {isClient && state.itemCount > 0 && (
                  <Badge className="bg-coral text-white ml-1">
                    {state.itemCount}
                  </Badge>
                )}
              </a>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-white">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black/95 border-white/10">
              <nav className="flex flex-col space-y-6 mt-8">
                {[
                  { name: 'Products', href: '/products' },
                  { name: 'Categories', href: '/categories' },
                  { name: 'About', href: '/about' },
                  { name: 'Contact', href: '/contact' }
                ].map((item) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    className="text-white/80 hover:text-white transition-colors text-lg"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </motion.a>
                ))}
                <div className="flex flex-col space-y-4 pt-6 border-t border-white/10">
                  <Button variant="outline" className="justify-start bg-transparent border-white/20 text-white hover:bg-white/10">
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                  <Button variant="outline" className="justify-start bg-transparent border-white/20 text-white hover:bg-white/10">
                    <User className="h-4 w-4 mr-2" />
                    Account
                  </Button>
                  <Button variant="outline" className="justify-start bg-transparent border-white/20 text-white hover:bg-white/10" asChild>
                    <a href="/cart">
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Cart ({isClient ? state.itemCount : 0})
                    </a>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  )
}