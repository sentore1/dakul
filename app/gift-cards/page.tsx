'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import SiteHeader from '../../components/SiteHeader'
import StoreFooter from '../../components/StoreFooter'
import { supabase } from '../../lib/supabase'

export default function GiftCardsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [categories, setCategories] = useState<string[]>([])
  const [selectedAmount, setSelectedAmount] = useState(50000)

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

  const amounts = [25000, 50000, 100000, 150000, 200000]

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
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4">Gift Cards</h1>
          <p className="text-lg text-blue-100">Give the gift of beautiful skin</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Gift Card Preview */}
          <div className="bg-gradient-to-br from-[#123926] to-[#1a4d33] text-white p-8 rounded-xl shadow-lg aspect-[1.6/1] flex flex-col justify-between">
            <div>
              <p className="text-sm opacity-90">Premium Skincare & Beauty</p>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <div className="text-4xl font-bold mb-2">{selectedAmount.toLocaleString()} RWF</div>
                <p className="text-sm opacity-75">Gift Card</p>
              </div>
              <Image
                src="/logo.png"
                alt="Dakul Cosmetics"
                width={120}
                height={40}
                className="h-8 w-auto brightness-0 invert"
                priority
              />
            </div>
          </div>

          {/* Purchase Form */}
          <div>
            <h2 className="text-2xl font-semibold text-[#123926] mb-6">Select Amount</h2>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {amounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => setSelectedAmount(amount)}
                  className={`p-4 border-2 rounded-lg font-semibold transition-colors ${
                    selectedAmount === amount
                      ? 'border-[#123926] bg-[#123926] text-white'
                      : 'border-gray-300 text-gray-700 hover:border-[#123926]'
                  }`}
                >
                  {amount.toLocaleString()} RWF
                </button>
              ))}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Recipient Email
              </label>
              <input
                type="email"
                placeholder="recipient@example.com"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#123926]"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Personal Message (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Add a personal message..."
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#123926]"
              />
            </div>

            <button className="w-full bg-[#123926] hover:bg-[#0d2a1a] text-white font-semibold px-6 py-3 rounded transition-colors">
              Add to Cart
            </button>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-[#123926] mb-6">Why Choose Our Gift Cards?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <svg className="w-6 h-6 text-[#123926] shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="font-semibold text-[#123926] mb-1">No Expiration Date</h3>
                <p className="text-gray-700">Our gift cards never expire</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <svg className="w-6 h-6 text-[#123926] shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="font-semibold text-[#123926] mb-1">Digital Delivery</h3>
                <p className="text-gray-700">Sent instantly via email</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <svg className="w-6 h-6 text-[#123926] shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="font-semibold text-[#123926] mb-1">Any Amount</h3>
                <p className="text-gray-700">Choose from preset amounts or custom value</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <svg className="w-6 h-6 text-[#123926] shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="font-semibold text-[#123926] mb-1">Easy to Redeem</h3>
                <p className="text-gray-700">Use online or in-store</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#f0f4f8] border-l-4 border-[#123926] p-6">
          <h3 className="text-xl font-semibold text-[#123926] mb-2">Need Help?</h3>
          <p className="text-gray-700 mb-3">
            Questions about gift cards? Our team is here to assist you.
          </p>
          <div className="space-y-1">
            <p className="text-gray-700">
              Phone: <a href="tel:+250787060823" className="text-[#123926] font-semibold">+250 787 060 823</a> / 
              <a href="tel:+250783215763" className="text-[#123926] font-semibold"> +250 783 215 763</a>
            </p>
            <p className="text-gray-700">
              WhatsApp: <a href="https://wa.me/250787060823" className="text-[#123926] font-semibold">Chat with us</a>
            </p>
          </div>
        </div>
      </div>

      <StoreFooter />
    </div>
  )
}
