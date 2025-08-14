'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, Truck, Package, MapPin, Clock, Shield, IndianRupee } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ShippingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-ivory to-plum-50/30">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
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
              <a href="/" className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </a>
            </Button>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center mb-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <Truck className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Shipping & Delivery Policy
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Fast, secure, and discreet delivery across India. Learn about our shipping options and delivery process.
            </p>
            <div className="text-sm text-gray-500 mt-2">
              Last updated: December 2024
            </div>
          </motion.div>

          {/* Quick Overview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid md:grid-cols-4 gap-6 mb-12"
          >
            <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-green-100 rounded-full w-fit mx-auto mb-4">
                  <IndianRupee className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Free Shipping</h3>
                <p className="text-gray-600 text-sm">On orders above ₹1,000</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto mb-4">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Fast Delivery</h3>
                <p className="text-gray-600 text-sm">2-3 days in metro cities</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-purple-100 rounded-full w-fit mx-auto mb-4">
                  <Package className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Discreet Packaging</h3>
                <p className="text-gray-600 text-sm">Plain, unmarked boxes</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-orange-100 rounded-full w-fit mx-auto mb-4">
                  <Shield className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Secure Delivery</h3>
                <p className="text-gray-600 text-sm">Tracked and insured</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
              <CardContent className="p-8 space-y-8">
                
                {/* Shipping Areas */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="p-2 bg-blue-100 rounded-lg mr-3">
                      <MapPin className="h-5 w-5 text-blue-600" />
                    </div>
                    1. Shipping Coverage
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We currently ship to all locations within India, including:
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <h4 className="font-semibold text-green-800 mb-2">Metro Cities</h4>
                        <ul className="list-disc list-inside text-green-700 text-sm space-y-1 ml-4">
                          <li>Mumbai, Delhi, Bangalore, Chennai</li>
                          <li>Kolkata, Hyderabad, Pune, Ahmedabad</li>
                          <li>Surat, Jaipur, Lucknow, Kanpur</li>
                        </ul>
                      </div>
                      
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <h4 className="font-semibold text-blue-800 mb-2">Other Areas</h4>
                        <ul className="list-disc list-inside text-blue-700 text-sm space-y-1 ml-4">
                          <li>Tier 2 and Tier 3 cities</li>
                          <li>Towns and rural areas</li>
                          <li>Remote locations (subject to courier availability)</li>
                        </ul>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      We do not currently ship internationally. All deliveries are within India only.
                    </p>
                  </div>
                </section>

                {/* Delivery Timeline */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="p-2 bg-green-100 rounded-lg mr-3">
                      <Clock className="h-5 w-5 text-green-600" />
                    </div>
                    2. Delivery Timeline
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-6">
                      Delivery times vary based on your location and product availability:
                    </p>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-semibold text-gray-900">Metro Cities</h4>
                          <p className="text-gray-600 text-sm">Mumbai, Delhi, Bangalore, Chennai, etc.</p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-green-600">2-3 Days</div>
                          <div className="text-xs text-gray-500">Business days</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-semibold text-gray-900">Tier 2 Cities</h4>
                          <p className="text-gray-600 text-sm">State capitals and major cities</p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-blue-600">3-5 Days</div>
                          <div className="text-xs text-gray-500">Business days</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-semibold text-gray-900">Other Areas</h4>
                          <p className="text-gray-600 text-sm">Towns and remote locations</p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-orange-600">5-7 Days</div>
                          <div className="text-xs text-gray-500">Business days</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-amber-50 p-4 rounded-lg border border-amber-200 mt-6">
                      <p className="text-amber-700 text-sm">
                        <strong>Note:</strong> Delivery times are estimates and may vary during peak seasons, festivals, or due to unforeseen circumstances. We'll keep you updated on any delays.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Shipping Costs */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="p-2 bg-purple-100 rounded-lg mr-3">
                      <IndianRupee className="h-5 w-5 text-purple-600" />
                    </div>
                    3. Shipping Costs
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                        <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                          <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                          Free Shipping
                        </h4>
                        <ul className="list-disc list-inside text-green-700 text-sm space-y-2 ml-4">
                          <li>Orders above ₹1,000</li>
                          <li>All metro cities</li>
                          <li>Premium members</li>
                          <li>Bulk orders (5+ items)</li>
                        </ul>
                      </div>
                      
                      <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                        <h4 className="font-semibold text-blue-800 mb-3 flex items-center">
                          <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                          Standard Shipping
                        </h4>
                        <ul className="list-disc list-inside text-blue-700 text-sm space-y-2 ml-4">
                          <li>₹99 for orders below ₹1,000</li>
                          <li>₹149 for remote areas</li>
                          <li>₹199 for express delivery</li>
                          <li>COD charges: ₹50 extra</li>
                        </ul>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 leading-relaxed">
                      Shipping costs are calculated automatically at checkout based on your location and order value. You'll see the exact shipping cost before completing your purchase.
                    </p>
                  </div>
                </section>

                {/* Discreet Packaging */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="p-2 bg-orange-100 rounded-lg mr-3">
                      <Package className="h-5 w-5 text-orange-600" />
                    </div>
                    4. Discreet Packaging
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We understand the importance of privacy when it comes to intimate wellness products. All orders are packaged with complete discretion:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>Plain brown or white boxes with no branding</li>
                      <li>No product descriptions on the outside packaging</li>
                      <li>Sender name appears as "SW Wellness" or similar</li>
                      <li>No indication of the nature of contents</li>
                      <li>Secure packaging to prevent damage</li>
                      <li>Tamper-evident sealing</li>
                    </ul>
                    
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                      <h4 className="font-semibold text-purple-800 mb-2">Privacy Guarantee</h4>
                      <p className="text-purple-700 text-sm">
                        Your privacy is our priority. Even delivery personnel won't know what's inside your package. All billing statements show a discrete company name.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Order Processing */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    5. Order Processing
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Here's what happens after you place your order:
                    </p>
                    
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-plum-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Order Confirmation</h4>
                          <p className="text-gray-700 text-sm">You'll receive an email confirmation within minutes of placing your order.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-plum-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Processing (24-48 hours)</h4>
                          <p className="text-gray-700 text-sm">We verify payment, check inventory, and prepare your order for shipping.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-plum-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Shipping Notification</h4>
                          <p className="text-gray-700 text-sm">You'll get tracking details once your order is dispatched from our warehouse.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-plum-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Delivery</h4>
                          <p className="text-gray-700 text-sm">Your order arrives at your doorstep in discreet packaging.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Tracking */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    6. Order Tracking
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Track your order every step of the way:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>SMS and email notifications at each stage</li>
                      <li>Real-time tracking through our website</li>
                      <li>Direct tracking links from courier partners</li>
                      <li>Estimated delivery date updates</li>
                      <li>Delivery attempt notifications</li>
                    </ul>
                    
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-2">Track Your Order</h4>
                      <p className="text-blue-700 text-sm mb-3">
                        Use your order number to track your shipment on our website or through the courier partner's website.
                      </p>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm">
                        Track Order
                      </Button>
                    </div>
                  </div>
                </section>

                {/* Delivery Options */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    7. Delivery Options
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-3">Standard Delivery</h4>
                        <ul className="list-disc list-inside text-gray-700 text-sm space-y-1 ml-4">
                          <li>Home/office delivery</li>
                          <li>Signature required</li>
                          <li>Multiple delivery attempts</li>
                          <li>Safe drop option available</li>
                        </ul>
                      </div>
                      
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-900 mb-3">Express Delivery</h4>
                        <ul className="list-disc list-inside text-gray-700 text-sm space-y-1 ml-4">
                          <li>Next-day delivery (select cities)</li>
                          <li>Time slot selection</li>
                          <li>Priority handling</li>
                          <li>Additional charges apply</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Special Circumstances */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    8. Special Circumstances
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Delivery Delays</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Delays may occur due to:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>Weather conditions or natural disasters</li>
                      <li>Festival seasons and peak shopping periods</li>
                      <li>Remote location accessibility issues</li>
                      <li>Incorrect or incomplete address information</li>
                      <li>Recipient unavailability</li>
                    </ul>
                    
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Failed Delivery Attempts</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      If delivery fails:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                      <li>Up to 3 delivery attempts will be made</li>
                      <li>You'll be notified of each attempt</li>
                      <li>Package will be held at local courier office</li>
                      <li>Self-pickup option available</li>
                      <li>Return to sender after 7 days</li>
                    </ul>
                  </div>
                </section>

                {/* Contact Information */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    9. Shipping Support
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      For any shipping-related queries or issues:
                    </p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700 mb-2"><strong>Shipping Support:</strong> shipping@sensualwellness.com</p>
                      <p className="text-gray-700 mb-2"><strong>Customer Service:</strong> +91 123 456 789</p>
                      <p className="text-gray-700 mb-2"><strong>Hours:</strong> Monday - Saturday, 9 AM - 7 PM IST</p>
                      <p className="text-gray-700"><strong>WhatsApp:</strong> +91 987 654 321</p>
                    </div>
                  </div>
                </section>

              </CardContent>
            </Card>

          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  )
}