'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowLeft, Mail, Phone, MapPin, Clock, Send, MessageCircle, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    console.log('Form submitted:', formData)
    setIsSubmitting(false)
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    })
    
    alert('Thank you for your message! We\'ll get back to you within 24 hours.')
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-ivory to-plum-50/30">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-6xl">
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
                <MessageCircle className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Contact Us
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We're here to help! Reach out to us with any questions, concerns, or feedback. 
              Your privacy and satisfaction are our top priorities.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <Input
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 focus:border-plum-500 focus:ring-plum-500"
                            placeholder="Enter your full name"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address *
                          </label>
                          <Input
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 focus:border-plum-500 focus:ring-plum-500"
                            placeholder="Enter your email"
                          />
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Phone Number
                          </label>
                          <Input
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 focus:border-plum-500 focus:ring-plum-500"
                            placeholder="Enter your phone number"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Subject *
                          </label>
                          <select
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            required
                            className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-gray-900 focus:border-plum-500 focus:ring-plum-500"
                          >
                            <option value="">Select a subject</option>
                            <option value="product-inquiry">Product Inquiry</option>
                            <option value="order-support">Order Support</option>
                            <option value="shipping">Shipping & Delivery</option>
                            <option value="returns">Returns & Refunds</option>
                            <option value="technical">Technical Support</option>
                            <option value="feedback">Feedback & Suggestions</option>
                            <option value="partnership">Partnership Inquiry</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Message *
                        </label>
                        <Textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          rows={6}
                          className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 focus:border-plum-500 focus:ring-plum-500"
                          placeholder="Please describe your inquiry in detail..."
                        />
                      </div>
                      
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <div className="flex items-start space-x-3">
                          <Shield className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <h4 className="font-semibold text-blue-800 text-sm mb-1">Privacy Notice</h4>
                            <p className="text-blue-700 text-xs leading-relaxed">
                              Your information is kept strictly confidential. We use it only to respond to your inquiry and will never share it with third parties.
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-plum-600 to-plum-700 text-white hover:from-plum-700 hover:to-plum-800 h-12 shadow-lg font-semibold"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Sending Message...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              {/* Contact Details */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
                  <CardContent className="p-6 space-y-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Get in Touch</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                          <Mail className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-sm">Email Us</h4>
                          <p className="text-gray-600 text-sm">hello@sensualwellness.com</p>
                          <p className="text-gray-500 text-xs mt-1">We respond within 24 hours</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-green-100 rounded-lg flex-shrink-0">
                          <Phone className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-sm">Call Us</h4>
                          <p className="text-gray-600 text-sm">+91 123 456 789</p>
                          <p className="text-gray-500 text-xs mt-1">Mon-Sat, 9 AM - 7 PM IST</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-purple-100 rounded-lg flex-shrink-0">
                          <MessageCircle className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-sm">WhatsApp</h4>
                          <p className="text-gray-600 text-sm">+91 987 654 321</p>
                          <p className="text-gray-500 text-xs mt-1">Quick support & order updates</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-orange-100 rounded-lg flex-shrink-0">
                          <MapPin className="h-5 w-5 text-orange-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-sm">Address</h4>
                          <p className="text-gray-600 text-sm">SensualWellness Pvt. Ltd.</p>
                          <p className="text-gray-600 text-sm">Mumbai, Maharashtra, India</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Business Hours */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <Clock className="h-5 w-5 mr-2 text-gray-600" />
                      Business Hours
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700 text-sm">Monday - Friday</span>
                        <span className="text-gray-900 font-semibold text-sm">9:00 AM - 7:00 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700 text-sm">Saturday</span>
                        <span className="text-gray-900 font-semibold text-sm">10:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700 text-sm">Sunday</span>
                        <span className="text-red-600 font-semibold text-sm">Closed</span>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="text-blue-700 text-xs">
                        <strong>Note:</strong> Email support is available 24/7. We'll respond to your queries within 24 hours, even on weekends.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* FAQ Link */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Card className="bg-gradient-to-r from-plum-50 to-rose-50 border border-plum-200 shadow-lg">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Need Quick Answers?</h3>
                    <p className="text-gray-600 text-sm mb-4">
                      Check out our frequently asked questions for instant help with common inquiries.
                    </p>
                    <Button asChild className="bg-plum-600 hover:bg-plum-700 text-white">
                      <a href="/faq">View FAQ</a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>

          {/* Additional Support Options */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-12"
          >
            <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Other Ways to Get Help</h2>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="p-4 bg-green-100 rounded-full w-fit mx-auto mb-4">
                      <Mail className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Order Support</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      Questions about your order, shipping, or returns?
                    </p>
                    <Button variant="outline" className="text-green-600 border-green-600 hover:bg-green-50">
                      <a href="mailto:orders@sensualwellness.com">orders@sensualwellness.com</a>
                    </Button>
                  </div>
                  
                  <div className="text-center">
                    <div className="p-4 bg-blue-100 rounded-full w-fit mx-auto mb-4">
                      <MessageCircle className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Product Guidance</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      Need help choosing the right product for you?
                    </p>
                    <Button variant="outline" className="text-blue-600 border-blue-600 hover:bg-blue-50">
                      <a href="mailto:products@sensualwellness.com">products@sensualwellness.com</a>
                    </Button>
                  </div>
                  
                  <div className="text-center">
                    <div className="p-4 bg-purple-100 rounded-full w-fit mx-auto mb-4">
                      <Shield className="h-8 w-8 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">Privacy Concerns</h3>
                    <p className="text-gray-600 text-sm mb-3">
                      Questions about privacy, security, or data protection?
                    </p>
                    <Button variant="outline" className="text-purple-600 border-purple-600 hover:bg-purple-50">
                      <a href="mailto:privacy@sensualwellness.com">privacy@sensualwellness.com</a>
                    </Button>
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