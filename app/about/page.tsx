'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, Heart, Shield, Users, Award, Target, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function AboutPage() {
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
              <div className="p-3 bg-plum-100 rounded-full">
                <Heart className="h-8 w-8 text-plum-600" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              About SensualWellness
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Empowering intimate wellness through quality products, education, and compassionate care.
            </p>
          </motion.div>

          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-12"
          >
            <Card className="bg-gradient-to-r from-plum-50 to-rose-50 border border-plum-200 shadow-lg">
              <CardContent className="p-8 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                <p className="text-gray-700 leading-relaxed text-lg">
                  To create a safe, inclusive, and judgment-free space where individuals can explore, 
                  learn about, and enhance their intimate wellness with confidence and dignity.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Our Story */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <Card className="bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg">
              <CardContent className="p-8 space-y-8">
                
                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    Our Story
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      SensualWellness was born from a simple yet powerful belief: everyone deserves access to quality intimate wellness products and education without shame, judgment, or compromise on privacy.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Founded in 2020, we recognized a significant gap in the Indian market for premium, body-safe intimate wellness products. Traditional retail channels often lacked the discretion and education that customers needed, while online options were limited and often unreliable.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      Today, we're proud to be India's leading destination for intimate wellness, serving thousands of customers across the country with products that prioritize safety, quality, and satisfaction.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    What We Stand For
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-green-100 rounded-lg flex-shrink-0">
                          <Shield className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">Safety First</h3>
                          <p className="text-gray-700 text-sm">All our products are made from body-safe, non-toxic materials and meet international quality standards.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">Inclusivity</h3>
                          <p className="text-gray-700 text-sm">We welcome and serve people of all genders, orientations, and backgrounds with equal respect and care.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-purple-100 rounded-lg flex-shrink-0">
                          <Heart className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">Compassion</h3>
                          <p className="text-gray-700 text-sm">We approach every interaction with empathy, understanding, and respect for individual choices.</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-orange-100 rounded-lg flex-shrink-0">
                          <Award className="h-5 w-5 text-orange-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">Quality</h3>
                          <p className="text-gray-700 text-sm">We curate only the finest products from trusted brands and manufacturers worldwide.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-red-100 rounded-lg flex-shrink-0">
                          <Target className="h-5 w-5 text-red-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">Education</h3>
                          <p className="text-gray-700 text-sm">We believe in empowering our customers through comprehensive product information and wellness education.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-3">
                        <div className="p-2 bg-indigo-100 rounded-lg flex-shrink-0">
                          <Zap className="h-5 w-5 text-indigo-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-1">Innovation</h3>
                          <p className="text-gray-700 text-sm">We continuously seek out the latest innovations in intimate wellness and sexual health.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    Our Commitment to Privacy
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We understand that privacy is paramount when it comes to intimate wellness. That's why we've built our entire business around protecting your confidentiality:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>All packages are shipped in plain, unmarked packaging</li>
                      <li>Billing statements show discrete company names</li>
                      <li>Your personal information is encrypted and never shared</li>
                      <li>Our customer service team is trained in sensitivity and discretion</li>
                      <li>We maintain strict data protection protocols</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed">
                      Your trust is the foundation of our business, and we work tirelessly to earn and maintain it every day.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    Product Curation Process
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Every product in our catalog goes through a rigorous selection process:
                    </p>
                    
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-plum-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Safety Assessment</h4>
                          <p className="text-gray-700 text-sm">We verify that all materials are body-safe, non-toxic, and meet international safety standards.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-plum-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Quality Testing</h4>
                          <p className="text-gray-700 text-sm">Products undergo thorough quality checks for durability, functionality, and user experience.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-plum-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Brand Verification</h4>
                          <p className="text-gray-700 text-sm">We partner only with reputable brands that share our commitment to quality and safety.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-8 h-8 bg-plum-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">Customer Feedback</h4>
                          <p className="text-gray-700 text-sm">We continuously monitor customer reviews and feedback to ensure satisfaction.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    Our Team
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      Behind SensualWellness is a diverse team of professionals passionate about intimate wellness:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li><strong>Sexual Health Educators:</strong> Providing accurate, science-based information</li>
                      <li><strong>Product Specialists:</strong> Curating and testing products for quality and safety</li>
                      <li><strong>Customer Care Experts:</strong> Trained in sensitivity and discretion</li>
                      <li><strong>Privacy & Security Specialists:</strong> Protecting your data and confidentiality</li>
                      <li><strong>Wellness Advocates:</strong> Promoting healthy attitudes toward sexuality</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed">
                      Our team undergoes continuous training in sexual health, product knowledge, and customer sensitivity to provide you with the best possible experience.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    Community Impact
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We believe in giving back to the community and promoting sexual health awareness:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>Supporting sexual health education initiatives</li>
                      <li>Partnering with healthcare professionals and educators</li>
                      <li>Providing resources for sexual wellness education</li>
                      <li>Advocating for destigmatization of sexual health topics</li>
                      <li>Supporting LGBTQ+ community initiatives</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed">
                      Through our platform and partnerships, we aim to create a more open, educated, and accepting society when it comes to intimate wellness.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    Looking Forward
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      As we continue to grow, our vision remains clear:
                    </p>
                    <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-6">
                      <li>Expanding our product range with innovative, safe options</li>
                      <li>Enhancing our educational resources and content</li>
                      <li>Improving accessibility and inclusivity</li>
                      <li>Strengthening our privacy and security measures</li>
                      <li>Building stronger community partnerships</li>
                    </ul>
                    <p className="text-gray-700 leading-relaxed">
                      We're committed to being your trusted partner in intimate wellness, today and in the future.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="w-2 h-8 bg-plum-600 rounded-full mr-3"></div>
                    Contact Us
                  </h2>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      We'd love to hear from you. Whether you have questions, feedback, or just want to connect:
                    </p>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700 mb-2"><strong>Email:</strong> hello@sensualwellness.com</p>
                      <p className="text-gray-700 mb-2"><strong>Customer Care:</strong> +91 123 456 789</p>
                      <p className="text-gray-700 mb-2"><strong>Hours:</strong> Monday - Saturday, 9 AM - 7 PM IST</p>
                      <p className="text-gray-700"><strong>Address:</strong> SensualWellness Pvt. Ltd., Mumbai, India</p>
                    </div>
                  </div>
                </section>

              </CardContent>
            </Card>

            {/* Call to Action */}
            <Card className="bg-gradient-to-r from-plum-600 to-plum-700 text-white">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4">Join Our Wellness Community</h3>
                <p className="mb-6 opacity-90">
                  Discover products that prioritize your comfort, safety, and satisfaction. 
                  Experience the difference that quality and care can make.
                </p>
                <Button asChild className="bg-white text-plum-700 hover:bg-gray-100">
                  <a href="/products">Explore Our Products</a>
                </Button>
              </CardContent>
            </Card>

          </motion.div>
        </div>
      </div>

      <Footer />
    </main>
  )
}