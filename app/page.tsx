'use client'

import { motion } from 'framer-motion'
import { 
  Heart, 
  Shield, 
  Truck, 
  Star, 
  ShoppingBag, 
  Menu, 
  X,
  ChevronRight,
  Lock,
  Award,
  Users
} from 'lucide-react'
import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import FeaturedProducts from './components/FeaturedProducts'
import Categories from './components/Categories'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen sensual-gradient">
      <Header />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Features />
      <Testimonials />
      <Footer />
    </main>
  )
}