'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, RefreshCw, Clock, CheckCircle, XCircle, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function RefundPage() {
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
              <div className="p-3 bg-orange-100 rounded-full">
                <RefreshCw className="h-8 w-8 text-orange-600" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Refund & Return Policy
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We want you to be completely satisfied with your purchase. Learn about our return and refund process.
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
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-green-100 rounded-full w-fit mx-auto mb-4">
                  <Clock className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">30-Day Return</h3>
                <p className="text-gray-600 text-sm">Return unopened items within 30 days of delivery</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto mb-4">
                  <CheckCircle className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Easy Process</h3>
                <p className="text-gray-600 text-sm">Simple online return process with prepaid shipping labels</p>
              </CardContent>
            </Card>

            <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-purple-100 rounded-full w-fit mx-auto mb-4">
                  <RefreshCw className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Quick Refunds</h3>
                <p className="text-gray-600 text-sm">Refunds processed within 5-7 business days</p>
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
                
                {/* Return Policy */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    1. Return Policy Overview
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We understand that sometimes products may not meet your expectations. Due to the intimate nature of our products, we have specific return policies to ensure hygiene and safety for all customers.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      All returns must be initiated within 30 days of delivery and meet our return conditions outlined below.
                    </p>
                  </div>
                </section>

                {/* Returnable Items */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="p-2 bg-green-100 rounded-lg mr-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    </div>
                    2. Returnable Items
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      The following items can be returned if they meet our return conditions:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>Unopened and unused intimate products in original packaging</li>
                      <li>Wellness supplements with unbroken seals</li>
                      <li>Massage oils and lubricants (unopened only)</li>
                      <li>Books, guides, and educational materials</li>
                      <li>Accessories and non-intimate items</li>
                      <li>Defective or damaged products (regardless of opening)</li>
                    </ul>
                    
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <h4 className="font-semibold text-green-800 mb-2">Return Conditions:</h4>
                      <ul className="list-disc list-inside text-green-700 text-sm space-y-1 ml-4">
                        <li>Items must be in original, unopened packaging</li>
                        <li>All seals and hygiene stickers must be intact</li>
                        <li>Original receipt or order confirmation required</li>
                        <li>Items must be returned within 30 days of delivery</li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Non-Returnable Items */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="p-2 bg-red-100 rounded-lg mr-3">
                      <XCircle className="h-5 w-5 text-red-600" />
                    </div>
                    3. Non-Returnable Items
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      For health and safety reasons, the following items cannot be returned:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>Opened or used intimate products</li>
                      <li>Items with broken hygiene seals</li>
                      <li>Customized or personalized products</li>
                      <li>Perishable items or products with expiration dates</li>
                      <li>Digital downloads or online content</li>
                      <li>Gift cards and promotional items</li>
                    </ul>
                    
                    <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                      <h4 className="font-semibold text-red-800 mb-2">Important Note:</h4>
                      <p className="text-red-700 text-sm">
                        These restrictions are in place to maintain hygiene standards and ensure the safety of all our customers. We appreciate your understanding.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Return Process */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    4. How to Return Items
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-6">
                      Follow these simple steps to return your items:
                    </p>
                    
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-plum-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Contact Customer Service</h4>
                          <p className="text-gray-700 text-sm">Email us at returns@sensualwellness.com or call +91 123 456 789 to initiate your return.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-plum-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Receive Return Authorization</h4>
                          <p className="text-gray-700 text-sm">We'll provide you with a Return Authorization Number (RAN) and return instructions.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-plum-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Package Your Items</h4>
                          <p className="text-gray-700 text-sm">Pack items securely in original packaging with the RAN clearly marked on the package.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-plum-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Ship Your Return</h4>
                          <p className="text-gray-700 text-sm">Use the prepaid return label we provide or ship to our returns center at your expense.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Refund Process */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    5. Refund Process
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Once we receive and inspect your returned items:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>We'll send you an email confirmation of receipt</li>
                      <li>Items will be inspected within 2-3 business days</li>
                      <li>Approved refunds will be processed to your original payment method</li>
                      <li>Refunds typically appear in 5-7 business days</li>
                      <li>You'll receive an email notification when the refund is processed</li>
                    </ul>
                    
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-2">Refund Timeline:</h4>
                      <ul className="list-disc list-inside text-blue-700 text-sm space-y-1 ml-4">
                        <li>Credit/Debit Cards: 5-7 business days</li>
                        <li>UPI/Digital Wallets: 2-3 business days</li>
                        <li>Bank Transfers: 3-5 business days</li>
                        <li>Cash on Delivery: Bank transfer within 7-10 days</li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Exchanges */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    6. Exchanges
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We offer exchanges for:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>Defective or damaged products</li>
                      <li>Wrong items shipped</li>
                      <li>Size exchanges (where applicable)</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed">
                      For exchanges, follow the same return process and specify that you want an exchange. We'll ship the replacement item once we receive and approve your return.
                    </p>
                  </div>
                </section>

                {/* Damaged or Defective Items */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    7. Damaged or Defective Items
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      If you receive a damaged or defective item:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>Contact us immediately (within 48 hours of delivery)</li>
                      <li>Provide photos of the damaged item and packaging</li>
                      <li>We'll arrange for immediate replacement or full refund</li>
                      <li>No need to return damaged items unless requested</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed">
                      We take full responsibility for items damaged during shipping or manufacturing defects.
                    </p>
                  </div>
                </section>

                {/* Shipping Costs */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    8. Return Shipping Costs
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <h4 className="font-semibold text-green-800 mb-2">We Pay Shipping When:</h4>
                        <ul className="list-disc list-inside text-green-700 text-sm space-y-1 ml-4">
                          <li>Item is defective or damaged</li>
                          <li>Wrong item was shipped</li>
                          <li>Our error in fulfillment</li>
                        </ul>
                      </div>
                      
                      <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                        <h4 className="font-semibold text-orange-800 mb-2">You Pay Shipping When:</h4>
                        <ul className="list-disc list-inside text-orange-700 text-sm space-y-1 ml-4">
                          <li>Change of mind returns</li>
                          <li>Ordered wrong size/variant</li>
                          <li>No longer needed</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Contact Information */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    9. Contact Us for Returns
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      For any questions about returns or to initiate a return:
                    </p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700 mb-2"><strong>Returns Email:</strong> returns@sensualwellness.com</p>
                      <p className="text-gray-700 mb-2"><strong>Customer Service:</strong> +91 123 456 789</p>
                      <p className="text-gray-700 mb-2"><strong>Hours:</strong> Monday - Saturday, 9 AM - 7 PM IST</p>
                      <p className="text-gray-700"><strong>Returns Address:</strong> Will be provided with RAN</p>
                    </div>
                  </div>
                </section>

              </CardContent>
            </Card>

            {/* Important Notice */}
            <Card className="bg-amber-50 border border-amber-200">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-amber-800 mb-2">Important Return Policy Notice</h3>
                    <p className="text-amber-700 text-sm leading-relaxed">
                      Due to the intimate nature of our products, we maintain strict hygiene and safety standards. All returns are subject to inspection, and we reserve the right to refuse returns that don't meet our return conditions. This policy helps us ensure the safety and satisfaction of all our customers.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  )
}