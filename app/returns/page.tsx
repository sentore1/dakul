'use client'

import { useState, useEffect } from 'react'
import SiteHeader from '../../components/SiteHeader'
import StoreFooter from '../../components/StoreFooter'
import { supabase } from '../../lib/supabase'

export default function ReturnsPage() {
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
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4">Returns & Exchanges</h1>
          <p className="text-lg text-blue-100">Your satisfaction is our priority</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-serif text-[#123926] mb-6">Our Return Policy</h2>

          <div className="bg-[#f0f4f8] p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-[#123926] mb-3">30-Day Return Window</h3>
            <p className="text-gray-700">
              We accept returns within <strong>30 days</strong> of delivery for most unopened products in original condition.
            </p>
          </div>

          <h3 className="text-2xl font-serif text-[#123926] mb-4">Eligible Items</h3>
          <ul className="space-y-2 mb-8">
            <li className="text-gray-700">✓ Unopened products in original packaging</li>
            <li className="text-gray-700">✓ Items with all original tags and labels</li>
            <li className="text-gray-700">✓ Products in resalable condition</li>
          </ul>

          <h3 className="text-2xl font-serif text-[#123926] mb-4">Non-Returnable Items</h3>
          <ul className="space-y-2 mb-8">
            <li className="text-gray-700">✗ Opened cosmetics or skincare products</li>
            <li className="text-gray-700">✗ Items marked as final sale</li>
            <li className="text-gray-700">✗ Gift cards</li>
            <li className="text-gray-700">✗ Products without original packaging</li>
          </ul>

          <h3 className="text-2xl font-serif text-[#123926] mb-4">How to Return</h3>
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
            <ol className="space-y-4">
              <li className="text-gray-700">
                <strong className="text-[#123926]">1. Contact Us</strong><br />
                Call +250 787 060 823 or email info@dakulcosmetics.com with your order number
              </li>
              <li className="text-gray-700">
                <strong className="text-[#123926]">2. Get Authorization</strong><br />
                Our team will provide a return authorization number
              </li>
              <li className="text-gray-700">
                <strong className="text-[#123926]">3. Pack Your Items</strong><br />
                Securely package the items with all original materials
              </li>
              <li className="text-gray-700">
                <strong className="text-[#123926]">4. Ship Back</strong><br />
                Return to: Chic Building F1, E054A, KN 2 Ave, Kigali
              </li>
            </ol>
          </div>

          <h3 className="text-2xl font-serif text-[#123926] mb-4">Exchanges</h3>
          <p className="text-gray-700 mb-4">
            We're happy to exchange items for a different size, color, or product. Contact us to arrange an exchange 
            and we'll guide you through the process.
          </p>

          <h3 className="text-2xl font-serif text-[#123926] mb-4">Refund Timeline</h3>
          <p className="text-gray-700 mb-4">
            Once we receive and inspect your return, we'll process your refund within <strong>5-7 business days</strong>. 
            The refund will be credited to your original payment method.
          </p>

          <div className="bg-[#f0f4f8] border-l-4 border-[#123926] p-6 mt-8">
            <h3 className="text-xl font-semibold text-[#123926] mb-2">Need Help?</h3>
            <p className="text-gray-700">
              Our customer service team is here to help:<br />
              Phone: <a href="tel:+250787060823" className="text-[#123926] font-semibold">+250 787 060 823</a><br />
              Email: <a href="mailto:info@dakulcosmetics.com" className="text-[#123926] font-semibold">info@dakulcosmetics.com</a>
            </p>
          </div>
        </div>
      </div>

      <StoreFooter />
    </div>
  )
}
