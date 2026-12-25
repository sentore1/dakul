'use client'

import { useState, useEffect } from 'react'
import SiteHeader from '../../components/SiteHeader'
import StoreFooter from '../../components/StoreFooter'
import { supabase } from '../../lib/supabase'

export default function ShippingPage() {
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
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4">Shipping Information</h1>
          <p className="text-lg text-blue-100">Fast and reliable delivery across Rwanda</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-serif text-[#123926] mb-6">Shipping Options</h2>

          <div className="bg-[#f7f8fa] p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-[#123926] mb-4">Free Shipping</h3>
            <p className="text-gray-700">
              Orders over <strong>300,000 RWF</strong> qualify for free shipping anywhere in Rwanda!
            </p>
          </div>

          <h3 className="text-2xl font-serif text-[#123926] mb-4">Delivery Times</h3>
          <ul className="space-y-3 mb-8">
            <li className="text-gray-700">
              <strong>Kigali:</strong> 1-2 business days
            </li>
            <li className="text-gray-700">
              <strong>Other Cities:</strong> 2-4 business days
            </li>
            <li className="text-gray-700">
              <strong>Rural Areas:</strong> 3-5 business days
            </li>
          </ul>

          <h3 className="text-2xl font-serif text-[#123926] mb-4">Shipping Rates</h3>
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-8">
            <table className="w-full">
              <thead className="bg-[#f7f8fa]">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-[#123926]">Order Amount</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-[#123926]">Shipping Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 text-gray-700">Under 100,000 RWF</td>
                  <td className="px-6 py-4 text-gray-700">5,000 RWF</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-700">100,000 - 299,999 RWF</td>
                  <td className="px-6 py-4 text-gray-700">3,000 RWF</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-gray-700">300,000 RWF and above</td>
                  <td className="px-6 py-4 text-green-600 font-semibold">FREE</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-2xl font-serif text-[#123926] mb-4">Order Processing</h3>
          <p className="text-gray-700 mb-4">
            Orders are processed within 24 hours Monday through Friday. Orders placed on weekends or holidays 
            will be processed the next business day.
          </p>

          <h3 className="text-2xl font-serif text-[#123926] mb-4">Track Your Order</h3>
          <p className="text-gray-700 mb-4">
            Once your order ships, you'll receive a confirmation email with tracking information. 
            You can also track your order status by logging into your account.
          </p>

          <div className="bg-[#f0f4f8] border-l-4 border-[#123926] p-6 mt-8">
            <h3 className="text-xl font-semibold text-[#123926] mb-2">Questions?</h3>
            <p className="text-gray-700">
              Contact our customer service team at <a href="tel:+250787060823" className="text-[#123926] font-semibold">+250 787 060 823</a> or 
              email us at <a href="mailto:info@dakulcosmetics.com" className="text-[#123926] font-semibold">info@dakulcosmetics.com</a>
            </p>
          </div>
        </div>
      </div>

      <StoreFooter />
    </div>
  )
}
