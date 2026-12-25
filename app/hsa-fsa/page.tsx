'use client'

import { useState, useEffect } from 'react'
import SiteHeader from '../../components/SiteHeader'
import StoreFooter from '../../components/StoreFooter'
import { supabase } from '../../lib/supabase'

export default function HsaFsaPage() {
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
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4">HSA/FSA Eligible Products</h1>
          <p className="text-lg text-blue-100">Use your healthcare savings on premium skincare</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-[#123926] mb-6">What are HSA/FSA Benefits?</h2>
          <div className="prose max-w-none text-gray-700">
            <p className="mb-4">
              Health Savings Accounts (HSA) and Flexible Spending Accounts (FSA) allow you to set aside pre-tax dollars 
              for qualified medical expenses, including certain skincare products prescribed or recommended by a healthcare provider.
            </p>
            <p className="mb-4">
              Many dermatologist-recommended skincare products for treating specific conditions like acne, rosacea, 
              eczema, and sun damage may be eligible for HSA/FSA reimbursement.
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-[#123926] mb-6">How to Use Your HSA/FSA Card</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-[#f7f8fa] rounded-lg">
              <div className="text-2xl font-bold text-[#123926] shrink-0">1</div>
              <div>
                <h3 className="font-semibold text-[#123926] mb-1">Consult Your Provider</h3>
                <p className="text-gray-700">Get a recommendation or prescription from your dermatologist or healthcare provider</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-[#f7f8fa] rounded-lg">
              <div className="text-2xl font-bold text-[#123926] shrink-0">2</div>
              <div>
                <h3 className="font-semibold text-[#123926] mb-1">Shop Eligible Products</h3>
                <p className="text-gray-700">Browse our collection of medical-grade skincare products</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-[#f7f8fa] rounded-lg">
              <div className="text-2xl font-bold text-[#123926] shrink-0">3</div>
              <div>
                <h3 className="font-semibold text-[#123926] mb-1">Pay at Checkout</h3>
                <p className="text-gray-700">Use your HSA/FSA card just like a regular payment card</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-[#f7f8fa] rounded-lg">
              <div className="text-2xl font-bold text-[#123926] shrink-0">4</div>
              <div>
                <h3 className="font-semibold text-[#123926] mb-1">Keep Documentation</h3>
                <p className="text-gray-700">Save your receipt and provider's recommendation for your records</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-[#123926] mb-6">Commonly Eligible Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-[#123926] mb-2">Acne Treatments</h3>
              <p className="text-gray-700 text-sm">Medicated cleansers, spot treatments, and prescription-strength products</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-[#123926] mb-2">Sunscreen</h3>
              <p className="text-gray-700 text-sm">SPF 30+ products for sun protection and skin cancer prevention</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-[#123926] mb-2">Rosacea Care</h3>
              <p className="text-gray-700 text-sm">Gentle cleansers and treatments for redness reduction</p>
            </div>
            <div className="border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-[#123926] mb-2">Eczema Relief</h3>
              <p className="text-gray-700 text-sm">Therapeutic moisturizers and anti-inflammatory treatments</p>
            </div>
          </div>
        </div>

        <div className="bg-[#f0f4f8] border-l-4 border-[#123926] p-6">
          <h3 className="text-xl font-semibold text-[#123926] mb-2">Questions About Eligibility?</h3>
          <p className="text-gray-700 mb-3">
            Our team can help you understand which products may be eligible for HSA/FSA reimbursement.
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
