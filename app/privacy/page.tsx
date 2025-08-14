'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, Shield, Lock, Eye, Database, UserCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function PrivacyPage() {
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
              <div className="p-3 bg-green-100 rounded-full">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Your privacy is important to us. This policy explains how we collect, use, and protect your information.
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
                
                {/* Introduction */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="p-2 bg-blue-100 rounded-lg mr-3">
                      <UserCheck className="h-5 w-5 text-blue-600" />
                    </div>
                    1. Introduction
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      SensualWellness ("we," "our," or "us") is committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase from us.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      We understand the sensitive nature of our products and take extra precautions to ensure your privacy and discretion at all times.
                    </p>
                  </div>
                </section>

                {/* Information We Collect */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="p-2 bg-purple-100 rounded-lg mr-3">
                      <Database className="h-5 w-5 text-purple-600" />
                    </div>
                    2. Information We Collect
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Personal Information</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We may collect personal information that you voluntarily provide to us when you:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>Create an account on our website</li>
                      <li>Make a purchase or attempt to make a purchase</li>
                      <li>Subscribe to our newsletter</li>
                      <li>Contact us for customer support</li>
                      <li>Participate in surveys or promotions</li>
                    </ul>

                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Types of Personal Information</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>Name and contact information (email, phone, address)</li>
                      <li>Payment information (processed securely through our payment partners)</li>
                      <li>Shipping and billing addresses</li>
                      <li>Purchase history and preferences</li>
                      <li>Communication preferences</li>
                    </ul>

                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Automatically Collected Information</h3>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                      <li>IP address and browser information</li>
                      <li>Device information and operating system</li>
                      <li>Website usage patterns and analytics</li>
                      <li>Cookies and similar tracking technologies</li>
                    </ul>
                  </div>
                </section>

                {/* How We Use Information */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="p-2 bg-green-100 rounded-lg mr-3">
                      <Eye className="h-5 w-5 text-green-600" />
                    </div>
                    3. How We Use Your Information
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We use the information we collect for the following purposes:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                      <li>Process and fulfill your orders</li>
                      <li>Provide customer service and support</li>
                      <li>Send order confirmations and shipping updates</li>
                      <li>Improve our website and services</li>
                      <li>Personalize your shopping experience</li>
                      <li>Send promotional emails (with your consent)</li>
                      <li>Prevent fraud and ensure security</li>
                      <li>Comply with legal obligations</li>
                    </ul>
                  </div>
                </section>

                {/* Information Sharing */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="p-2 bg-red-100 rounded-lg mr-3">
                      <Lock className="h-5 w-5 text-red-600" />
                    </div>
                    4. Information Sharing and Disclosure
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We do not sell, trade, or otherwise transfer your personal information to third parties except in the following circumstances:
                    </p>
                    
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Service Providers</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We may share information with trusted third-party service providers who assist us in:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>Payment processing (all payment data is encrypted and secure)</li>
                      <li>Shipping and delivery services</li>
                      <li>Website hosting and maintenance</li>
                      <li>Email marketing services</li>
                      <li>Analytics and website optimization</li>
                    </ul>

                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Legal Requirements</h3>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We may disclose your information when required by law or to:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                      <li>Comply with legal processes or government requests</li>
                      <li>Protect our rights, property, or safety</li>
                      <li>Prevent fraud or illegal activities</li>
                      <li>Enforce our terms of service</li>
                    </ul>
                  </div>
                </section>

                {/* Data Security */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="p-2 bg-indigo-100 rounded-lg mr-3">
                      <Shield className="h-5 w-5 text-indigo-600" />
                    </div>
                    5. Data Security
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We implement appropriate technical and organizational security measures to protect your personal information:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>SSL encryption for all data transmission</li>
                      <li>Secure payment processing through certified providers</li>
                      <li>Regular security audits and updates</li>
                      <li>Access controls and employee training</li>
                      <li>Data backup and recovery procedures</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed">
                      However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
                    </p>
                  </div>
                </section>

                {/* Cookies and Tracking */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    6. Cookies and Tracking Technologies
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We use cookies and similar tracking technologies to enhance your browsing experience:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li><strong>Essential Cookies:</strong> Required for website functionality</li>
                      <li><strong>Analytics Cookies:</strong> Help us understand website usage</li>
                      <li><strong>Marketing Cookies:</strong> Used for personalized advertising</li>
                      <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed">
                      You can control cookies through your browser settings, but disabling certain cookies may affect website functionality.
                    </p>
                  </div>
                </section>

                {/* Your Rights */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    7. Your Privacy Rights
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      You have the following rights regarding your personal information:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li><strong>Access:</strong> Request a copy of your personal data</li>
                      <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                      <li><strong>Deletion:</strong> Request deletion of your personal data</li>
                      <li><strong>Portability:</strong> Receive your data in a portable format</li>
                      <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
                      <li><strong>Restriction:</strong> Limit how we process your data</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed">
                      To exercise these rights, please contact us using the information provided below.
                    </p>
                  </div>
                </section>

                {/* Data Retention */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    8. Data Retention
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We retain your personal information only as long as necessary to:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>Fulfill the purposes outlined in this policy</li>
                      <li>Comply with legal obligations</li>
                      <li>Resolve disputes and enforce agreements</li>
                      <li>Provide customer service and support</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed">
                      When information is no longer needed, we securely delete or anonymize it.
                    </p>
                  </div>
                </section>

                {/* Contact Information */}
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    9. Contact Us
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      If you have any questions about this Privacy Policy or our data practices, please contact us:
                    </p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700 mb-2"><strong>Email:</strong> privacy@sensualwellness.com</p>
                      <p className="text-gray-700 mb-2"><strong>Phone:</strong> +91 123 456 789</p>
                      <p className="text-gray-700"><strong>Address:</strong> SensualWellness Pvt. Ltd., Mumbai, India</p>
                    </div>
                  </div>
                </section>

              </CardContent>
            </Card>

            {/* Privacy Commitment */}
            <Card className="bg-green-50 border border-green-200">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <Shield className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-green-800 mb-2">Our Privacy Commitment</h3>
                    <p className="text-green-700 text-sm leading-relaxed">
                      We are committed to maintaining the highest standards of privacy and discretion. Your trust is important to us, and we continuously work to protect your personal information and ensure your shopping experience remains private and secure.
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