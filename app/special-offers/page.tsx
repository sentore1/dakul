'use client'

import { useState, useEffect } from 'react'
import SiteHeader from '../../components/SiteHeader'
import StoreFooter from '../../components/StoreFooter'
import { supabase } from '../../lib/supabase'

export default function SpecialOffersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [categories, setCategories] = useState<string[]>([])
  const [email, setEmail] = useState('')
  const [subscribeMessage, setSubscribeMessage] = useState('')

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase.from('categories').select('name').order('name')
      if (data && !error && data.length > 0) {
        const cats = data.map(c => c.name)
        setCategories(cats)
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      try {
        const { data, error } = await supabase
          .from('newsletter_subscribers')
          .insert([{ email: email.trim(), source: 'special-offers' }])
        
        if (error) {
          if (error.code === '23505') {
            setSubscribeMessage('You are already subscribed!')
          } else {
            setSubscribeMessage('Something went wrong. Please try again.')
            console.error('Subscribe error:', error)
          }
        } else {
          setSubscribeMessage('Successfully subscribed! Check your email for exclusive offers.')
        }
      } catch (error) {
        console.error('Subscribe error:', error)
        setSubscribeMessage('Something went wrong. Please try again.')
      }
      
      setEmail('')
      setTimeout(() => setSubscribeMessage(''), 5000)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={categories}
        cartCount={0}
      />
      
      {/* Header */}
      <div className="bg-[#123926] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4">Special Offers</h1>
          <p className="text-lg text-blue-100">Don't miss our exclusive deals and limited-time promotions</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-[#123926] to-[#1a4d33] text-white p-8 rounded-lg">
            <div className="text-sm font-semibold mb-2 opacity-90">LIMITED TIME</div>
            <h2 className="text-3xl font-bold mb-4">25% Off Premium Serums</h2>
            <p className="mb-6 opacity-90">Save on our best-selling anti-aging and brightening serums</p>
            <a href="/products?category=Serum" className="inline-block bg-white text-[#123926] font-semibold px-6 py-3 rounded hover:bg-gray-100 transition-colors">
              Shop Serums
            </a>
          </div>

          <div className="bg-gradient-to-br from-[#1a4d33] to-[#123926] text-white p-8 rounded-lg">
            <div className="text-sm font-semibold mb-2 opacity-90">BUNDLE & SAVE</div>
            <h2 className="text-3xl font-bold mb-4">Buy 2 Get 1 Free</h2>
            <p className="mb-6 opacity-90">Mix and match your favorite moisturizers and cleansers</p>
            <a href="/products?category=Skin Care" className="inline-block bg-white text-[#123926] font-semibold px-6 py-3 rounded hover:bg-gray-100 transition-colors">
              Shop Skin Care
            </a>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-[#123926] mb-6">Today's Deals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="bg-red-500 text-white text-sm font-bold inline-block px-3 py-1 rounded mb-3">30% OFF</div>
              <h3 className="text-xl font-semibold text-[#123926] mb-2">Luxury Face Masks</h3>
              <p className="text-gray-700 mb-4">Hydrating and rejuvenating treatments</p>
              <a href="/products?category=Mask" className="text-[#123926] font-semibold hover:underline">
                Shop Now →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="bg-red-500 text-white text-sm font-bold inline-block px-3 py-1 rounded mb-3">20% OFF</div>
              <h3 className="text-xl font-semibold text-[#123926] mb-2">Eye Care Essentials</h3>
              <p className="text-gray-700 mb-4">Reduce puffiness and dark circles</p>
              <a href="/products?category=Eye Care" className="text-[#123926] font-semibold hover:underline">
                Shop Now →
              </a>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="bg-red-500 text-white text-sm font-bold inline-block px-3 py-1 rounded mb-3">15% OFF</div>
              <h3 className="text-xl font-semibold text-[#123926] mb-2">Body Care Sets</h3>
              <p className="text-gray-700 mb-4">Complete body treatment collections</p>
              <a href="/products?category=Body" className="text-[#123926] font-semibold hover:underline">
                Shop Now →
              </a>
            </div>
          </div>
        </div>

        <div className="bg-[#f0f4f8] border-l-4 border-[#123926] p-6">
          <h3 className="text-xl font-semibold text-[#123926] mb-2">Subscribe for Exclusive Offers</h3>
          <p className="text-gray-700 mb-4">
            Be the first to know about new promotions and special deals.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#123926]"
            />
            <button type="submit" className="bg-[#123926] hover:bg-[#0d2a1a] text-white font-semibold px-6 py-2 rounded transition-colors">
              Subscribe
            </button>
          </form>
          {subscribeMessage && (
            <p className="text-sm font-medium text-[#1f7a4c] mt-3">{subscribeMessage}</p>
          )}
        </div>
      </div>

      <StoreFooter />
    </div>
  )
}
