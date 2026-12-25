'use client'

import { useState, useEffect } from 'react'
import SiteHeader from '../../components/SiteHeader'
import StoreFooter from '../../components/StoreFooter'
import { supabase } from '../../lib/supabase'

export default function ShopAllPage() {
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
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4">Shop All Products</h1>
          <p className="text-lg text-blue-100">Explore our complete collection of premium skincare and beauty products</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-[#f7f8fa] p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-[#123926] mb-3">Skin Care</h3>
            <p className="text-gray-700 mb-4">Premium serums, moisturizers, cleansers and treatments</p>
            <a href="/products?category=Skin Care" className="text-[#123926] font-semibold hover:underline">
              Browse Skin Care →
            </a>
          </div>
          <div className="bg-[#f7f8fa] p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-[#123926] mb-3">Makeup</h3>
            <p className="text-gray-700 mb-4">Professional cosmetics and beauty essentials</p>
            <a href="/products?category=Makeup" className="text-[#123926] font-semibold hover:underline">
              Browse Makeup →
            </a>
          </div>
          <div className="bg-[#f7f8fa] p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-[#123926] mb-3">Hair Care</h3>
            <p className="text-gray-700 mb-4">Shampoos, conditioners and styling products</p>
            <a href="/products?category=Hair" className="text-[#123926] font-semibold hover:underline">
              Browse Hair →
            </a>
          </div>
        </div>

        <div className="bg-[#f0f4f8] border-l-4 border-[#123926] p-6">
          <h3 className="text-xl font-semibold text-[#123926] mb-2">Need Help Finding Products?</h3>
          <p className="text-gray-700 mb-3">
            Our skincare specialists are here to help you find the perfect products for your needs.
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
