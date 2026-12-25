'use client'

import { useState, useEffect } from 'react'
import SiteHeader from '../../components/SiteHeader'
import StoreFooter from '../../components/StoreFooter'
import { supabase } from '../../lib/supabase'

export default function ContactPage() {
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
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4">Contact Us</h1>
          <p className="text-lg text-blue-100">We're here to help with any questions you may have</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-serif text-[#123926] mb-6">Get In Touch</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-[#123926] mb-2">Address</h3>
                <p className="text-gray-600">
                  Chic Building F1, Dakul Cosmetics & Beauty<br />
                  3355+8H, E054A, KN 2 Ave<br />
                  Kigali, Rwanda
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#123926] mb-2">Phone Numbers</h3>
                <p className="text-gray-600">
                  <a href="tel:+250787060823" className="hover:text-[#123926]">+250 787 060 823</a><br />
                  <a href="tel:+250783215763" className="hover:text-[#123926]">+250 783 215 763</a>
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#123926] mb-2">Email</h3>
                <p className="text-gray-600">
                  <a href="mailto:info@dakulcosmetics.com" className="hover:text-[#123926]">info@dakulcosmetics.com</a>
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#123926] mb-2">Business Hours</h3>
                <p className="text-gray-600">
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday: 10:00 AM - 4:00 PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-serif text-[#123926] mb-6">Send Us a Message</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-[#123926]"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-[#123926]"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-[#123926]"
                  placeholder="+250 xxx xxx xxx"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-[#123926]"
                  placeholder="How can we help you?"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#123926] text-white py-3 px-6 rounded-md font-semibold hover:bg-[#1a4d33] transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      <StoreFooter />
    </div>
  )
}
