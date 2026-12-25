'use client'

import { useState, useEffect } from 'react'
import SiteHeader from '../../components/SiteHeader'
import StoreFooter from '../../components/StoreFooter'
import { supabase } from '../../lib/supabase'

export default function RewardsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [categories, setCategories] = useState<string[]>([])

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
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4">Rewards Program</h1>
          <p className="text-lg text-blue-100">Earn points with every purchase and get exclusive benefits</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-[#123926] mb-6">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-[#f7f8fa] rounded-lg">
              <div className="text-4xl font-bold text-[#123926] mb-2">1</div>
              <h3 className="text-xl font-semibold text-[#123926] mb-2">Sign Up</h3>
              <p className="text-gray-700">Create your free account and start earning points immediately</p>
            </div>
            <div className="text-center p-6 bg-[#f7f8fa] rounded-lg">
              <div className="text-4xl font-bold text-[#123926] mb-2">2</div>
              <h3 className="text-xl font-semibold text-[#123926] mb-2">Earn Points</h3>
              <p className="text-gray-700">Get 1 point for every 1,000 RWF spent on products</p>
            </div>
            <div className="text-center p-6 bg-[#f7f8fa] rounded-lg">
              <div className="text-4xl font-bold text-[#123926] mb-2">3</div>
              <h3 className="text-xl font-semibold text-[#123926] mb-2">Redeem Rewards</h3>
              <p className="text-gray-700">Use your points for discounts on future purchases</p>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-[#123926] mb-6">Member Benefits</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-[#f7f8fa] rounded-lg">
              <svg className="w-6 h-6 text-[#123926] shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="font-semibold text-[#123926] mb-1">Exclusive Discounts</h3>
                <p className="text-gray-700">Members-only sales and early access to new products</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-[#f7f8fa] rounded-lg">
              <svg className="w-6 h-6 text-[#123926] shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="font-semibold text-[#123926] mb-1">Birthday Gift</h3>
                <p className="text-gray-700">Special birthday surprise every year</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-[#f7f8fa] rounded-lg">
              <svg className="w-6 h-6 text-[#123926] shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="font-semibold text-[#123926] mb-1">Free Samples</h3>
                <p className="text-gray-700">Complimentary samples with every order</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-[#f7f8fa] rounded-lg">
              <svg className="w-6 h-6 text-[#123926] shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="font-semibold text-[#123926] mb-1">Expert Advice</h3>
                <p className="text-gray-700">Priority access to skincare specialists</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#f0f4f8] border-l-4 border-[#123926] p-6">
          <h3 className="text-xl font-semibold text-[#123926] mb-2">Join Our Rewards Program Today!</h3>
          <p className="text-gray-700 mb-4">
            Sign up now and start earning points on your purchases.
          </p>
          <a href="/login" className="inline-block bg-[#123926] hover:bg-[#0d2a1a] text-white font-semibold px-6 py-3 rounded transition-colors">
            Sign Up Now
          </a>
        </div>
      </div>

      <StoreFooter />
    </div>
  )
}
