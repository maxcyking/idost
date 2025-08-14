'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowLeft, CreditCard, Truck, Shield, MapPin, Phone, Mail, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { useCart } from '../context/CartContext'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function CheckoutPage() {
  const { state } = useCart()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'card'
  })

  const deliveryFee = state.total > 1000 ? 0 : 99
  const finalTotal = state.total + deliveryFee

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle order submission
    console.log('Order submitted:', { formData, items: state.items, total: finalTotal })
  }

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
              <h1 className="text-2xl font-bold text-gray-900 mb-4">No Items to Checkout</h1>
              <p className="text-gray-600 mb-8">
                Your cart is empty. Add some items before proceeding to checkout.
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
              <a href="/cart" className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Cart</span>
              </a>
            </Button>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl md:text-3xl font-bold text-gray-900 mb-8"
              >
                Checkout
              </motion.h1>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
                    <CardHeader>
                      <CardTitle className="text-gray-900 flex items-center">
                        <div className="p-2 bg-plum-100 rounded-lg mr-3">
                          <User className="h-5 w-5 text-plum-600" />
                        </div>
                        Personal Information
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-semibold text-gray-700 mb-2 block">
                            First Name *
                          </label>
                          <Input
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            required
                            className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 focus:border-plum-500 focus:ring-plum-500"
                            placeholder="Enter first name"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-semibold text-gray-700 mb-2 block">
                            Last Name *
                          </label>
                          <Input
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            required
                            className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 focus:border-plum-500 focus:ring-plum-500"
                            placeholder="Enter last name"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                          Email Address *
                        </label>
                        <Input
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 focus:border-plum-500 focus:ring-plum-500"
                          placeholder="Enter email address"
                        />
                      </div>
                      
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                          Phone Number *
                        </label>
                        <Input
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 focus:border-plum-500 focus:ring-plum-500"
                          placeholder="Enter phone number"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Shipping Address */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
                    <CardHeader>
                      <CardTitle className="text-gray-900 flex items-center">
                        <div className="p-2 bg-blue-100 rounded-lg mr-3">
                          <MapPin className="h-5 w-5 text-blue-600" />
                        </div>
                        Shipping Address
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                          Address *
                        </label>
                        <Textarea
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                          className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 focus:border-plum-500 focus:ring-plum-500"
                          placeholder="Enter full address"
                          rows={3}
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-semibold text-gray-700 mb-2 block">
                            City *
                          </label>
                          <Input
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            required
                            className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 focus:border-plum-500 focus:ring-plum-500"
                            placeholder="Enter city"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-semibold text-gray-700 mb-2 block">
                            State *
                          </label>
                          <Input
                            name="state"
                            value={formData.state}
                            onChange={handleInputChange}
                            required
                            className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 focus:border-plum-500 focus:ring-plum-500"
                            placeholder="Enter state"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="text-sm font-semibold text-gray-700 mb-2 block">
                          PIN Code *
                        </label>
                        <Input
                          name="pincode"
                          value={formData.pincode}
                          onChange={handleInputChange}
                          required
                          className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 focus:border-plum-500 focus:ring-plum-500"
                          placeholder="Enter PIN code"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Payment Method */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
                    <CardHeader>
                      <CardTitle className="text-gray-900 flex items-center">
                        <div className="p-2 bg-green-100 rounded-lg mr-3">
                          <CreditCard className="h-5 w-5 text-green-600" />
                        </div>
                        Payment Method
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <label className="flex items-center space-x-3 cursor-pointer p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="card"
                            checked={formData.paymentMethod === 'card'}
                            onChange={handleInputChange}
                            className="text-plum-600 focus:ring-plum-500"
                          />
                          <span className="text-gray-900 font-medium">Credit/Debit Card</span>
                        </label>
                        
                        <label className="flex items-center space-x-3 cursor-pointer p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="upi"
                            checked={formData.paymentMethod === 'upi'}
                            onChange={handleInputChange}
                            className="text-plum-600 focus:ring-plum-500"
                          />
                          <span className="text-gray-900 font-medium">UPI</span>
                        </label>
                        
                        <label className="flex items-center space-x-3 cursor-pointer p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="cod"
                            checked={formData.paymentMethod === 'cod'}
                            onChange={handleInputChange}
                            className="text-plum-600 focus:ring-plum-500"
                          />
                          <span className="text-gray-900 font-medium">Cash on Delivery</span>
                        </label>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </form>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-1"
            >
              <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-xl sticky top-24">
                <CardHeader>
                  <CardTitle className="text-gray-900">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Order Items */}
                  <div className="space-y-3">
                    {state.items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <div className="text-gray-900 font-semibold">{item.name}</div>
                          <div className="text-gray-600">Qty: {item.quantity}</div>
                        </div>
                        <div className="text-gray-900 font-bold">
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="bg-gray-200" />

                  {/* Totals */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal</span>
                      <span className="font-semibold">₹{state.total.toLocaleString()}</span>
                    </div>
                    
                    <div className="flex justify-between text-gray-700">
                      <span>Delivery Fee</span>
                      <span className={`font-semibold ${deliveryFee === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                        {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                      </span>
                    </div>

                    <Separator className="bg-gray-200" />

                    <div className="flex justify-between text-lg font-bold text-gray-900 bg-gray-50 p-3 rounded-lg">
                      <span>Total</span>
                      <span>₹{finalTotal.toLocaleString()}</span>
                    </div>
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-plum-600 to-plum-700 text-white hover:from-plum-700 hover:to-plum-800 h-12 shadow-lg font-semibold"
                    onClick={handleSubmit}
                  >
                    Place Order
                  </Button>

                  {/* Trust Indicators */}
                  <div className="space-y-3 pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-3 text-sm text-gray-700">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Shield className="h-4 w-4 text-green-600" />
                      </div>
                      <span className="font-medium">SSL Encrypted Payment</span>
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