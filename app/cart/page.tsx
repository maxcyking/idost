'use client'

import { motion } from 'framer-motion'
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag, Shield, Truck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useCart } from '../context/CartContext'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function CartPage() {
  const { state, updateQuantity, removeItem, clearCart } = useCart()

  const deliveryFee = state.total > 1000 ? 0 : 99
  const finalTotal = state.total + deliveryFee

  if (state.items.length === 0) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-ivory to-plum-50/30">
        <Header />
        
        <div className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-md mx-auto"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg flex items-center justify-center">
                <ShoppingBag className="h-12 w-12 text-gray-400" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
              <p className="text-gray-600 mb-8">
                Looks like you haven't added any items to your cart yet.
              </p>
              <Button asChild className="btn-primary">
                <a href="/products">Start Shopping</a>
              </Button>
            </motion.div>
          </div>
        </div>

        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-ivory to-plum-50/30">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6"
          >
            <Button
              variant="ghost"
              className="text-gray-700 hover:bg-white/80 hover:text-gray-900 p-2 bg-white/60 backdrop-blur-sm"
              asChild
            >
              <a href="/products" className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Continue Shopping</span>
              </a>
            </Button>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between mb-6"
              >
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Shopping Cart ({state.itemCount} items)
                </h1>
                <Button
                  variant="ghost"
                  onClick={clearCart}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50 bg-white/60 backdrop-blur-sm"
                >
                  Clear All
                </Button>
              </motion.div>

              {state.items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex flex-col md:flex-row gap-4">
                        {/* Product Image */}
                        <div className="w-full md:w-24 h-24 rounded-lg overflow-hidden bg-gradient-to-br from-plum-100 to-rose-100 flex items-center justify-center flex-shrink-0 border border-gray-200">
                          {item.image ? (
                            <img 
                              src={item.image} 
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="text-2xl text-plum-400">♡</div>
                          )}
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 space-y-3">
                          <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                            <div>
                              <h3 className="font-bold text-gray-900 text-lg">{item.name}</h3>
                              <p className="text-gray-600 text-sm bg-gray-100 px-2 py-1 rounded-full inline-block mt-1">
                                {item.category}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeItem(item.id)}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50 self-end md:self-start"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>

                          <div className="flex items-center justify-between">
                            {/* Quantity Controls */}
                            <div className="flex items-center space-x-3 bg-gray-50 rounded-lg p-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                disabled={item.quantity <= 1}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center text-gray-900 font-bold">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-white border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                            </div>

                            {/* Price */}
                            <div className="text-right">
                              <div className="text-lg font-bold text-gray-900">
                                ₹{(item.price * item.quantity).toLocaleString()}
                              </div>
                              <div className="text-sm text-gray-600">
                                ₹{item.price} each
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-1"
            >
              <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-xl sticky top-24">
                <CardContent className="p-6 space-y-6">
                  <h2 className="text-xl font-bold text-gray-900">Order Summary</h2>

                  <div className="space-y-4">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal ({state.itemCount} items)</span>
                      <span className="font-semibold">₹{state.total.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex justify-between text-gray-700">
                      <span>Delivery Fee</span>
                      <span className={`font-semibold ${deliveryFee === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                        {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                      </span>
                    </div>

                    {deliveryFee > 0 && (
                      <div className="text-xs text-gray-600 bg-blue-50 p-2 rounded-lg">
                        💡 Add ₹{(1000 - state.total).toLocaleString()} more for free delivery
                      </div>
                    )}

                    <Separator className="bg-gray-200" />

                    <div className="flex justify-between text-lg font-bold text-gray-900 bg-gray-50 p-3 rounded-lg">
                      <span>Total</span>
                      <span>₹{finalTotal.toLocaleString()}</span>
                    </div>
                  </div>

                  <Button 
                    className="w-full bg-gradient-to-r from-plum-600 to-plum-700 text-white hover:from-plum-700 hover:to-plum-800 h-12 shadow-lg font-semibold"
                    asChild
                  >
                    <a href="/checkout">
                      Proceed to Checkout
                    </a>
                  </Button>

                  {/* Trust Indicators */}
                  <div className="space-y-3 pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-3 text-sm text-gray-700">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Shield className="h-4 w-4 text-green-600" />
                      </div>
                      <span className="font-medium">100% Secure Payment</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-gray-700">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Truck className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="font-medium">Discreet Packaging</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}