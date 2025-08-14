'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, Shield, FileText, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function TermsPage() {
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
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Terms & Conditions
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Please read these terms and conditions carefully before using our service.
            </p>
            <div className="text-sm text-gray-500 mt-2">
              Last updated: December 2024
            </div>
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
                
                {/* Agreement Section */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    1. Agreement to Terms
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      By accessing and using SensualWellness ("we," "our," or "us"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      These Terms of Service ("Terms") govern your use of our website located at sensualwellness.com (the "Service") operated by SensualWellness.
                    </p>
                  </div>
                </section>

                {/* Use License */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    2. Use License
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Permission is granted to temporarily download one copy of the materials on SensualWellness's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                      <li>modify or copy the materials</li>
                      <li>use the materials for any commercial purpose or for any public display (commercial or non-commercial)</li>
                      <li>attempt to decompile or reverse engineer any software contained on the website</li>
                      <li>remove any copyright or other proprietary notations from the materials</li>
                    </ul>
                  </div>
                </section>

                {/* Products and Services */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    3. Products and Services
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Our products are intended for adults aged 18 and above. By purchasing from us, you confirm that you are of legal age in your jurisdiction.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      All products are sold subject to availability. We reserve the right to discontinue any product at any time without notice.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      Product descriptions and images are provided for informational purposes and may not be entirely accurate. We strive to provide accurate information but cannot guarantee complete accuracy.
                    </p>
                  </div>
                </section>

                {/* Privacy and Discretion */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    4. Privacy and Discretion
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We understand the sensitive nature of our products and are committed to maintaining your privacy and discretion:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                      <li>All packages are shipped in plain, unmarked packaging</li>
                      <li>Billing statements will show a discrete company name</li>
                      <li>Your personal information is kept strictly confidential</li>
                      <li>We never share customer information with third parties</li>
                    </ul>
                  </div>
                </section>

                {/* Payment Terms */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    5. Payment Terms
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Payment is required at the time of purchase. We accept major credit cards, debit cards, UPI, and cash on delivery (where available).
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      All prices are listed in Indian Rupees (INR) and include applicable taxes unless otherwise stated.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      We reserve the right to refuse or cancel orders at our discretion, including but not limited to cases of suspected fraud or violation of these terms.
                    </p>
                  </div>
                </section>

                {/* Shipping and Delivery */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    6. Shipping and Delivery
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We ship to addresses within India. Delivery times vary based on location and product availability:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                      <li>Metro cities: 2-3 business days</li>
                      <li>Other cities: 3-5 business days</li>
                      <li>Remote areas: 5-7 business days</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed mt-4">
                      Shipping charges are calculated at checkout based on your location and order value. Free shipping is available on orders above ₹1,000.
                    </p>
                  </div>
                </section>

                {/* Limitation of Liability */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    7. Limitation of Liability
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      In no event shall SensualWellness or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on our website.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      Our liability is limited to the maximum extent permitted by law.
                    </p>
                  </div>
                </section>

                {/* Modifications */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    8. Modifications
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed">
                      SensualWellness may revise these terms of service at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
                    </p>
                  </div>
                </section>

                {/* Contact Information */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    9. Contact Information
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      If you have any questions about these Terms & Conditions, please contact us:
                    </p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700 mb-2"><strong>Email:</strong> legal@bigdeal247.com</p>
                      <p className="text-gray-700 mb-2"><strong>Phone:</strong> +91 123 456 789</p>
                      <p className="text-gray-700"><strong>Address:</strong> BigDeal247 Pvt. Ltd., Mumbai, India</p>
                    </div>
                  </div>
                </section>

              </CardContent>
            </Card>

            {/* Important Notice */}
            <Card className="bg-amber-50 border border-amber-200">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-amber-800 mb-2">Important Notice</h3>
                    <p className="text-amber-700 text-sm leading-relaxed">
                      By continuing to use our website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions. These terms constitute a legally binding agreement between you and SensualWellness.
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