'use client'

import { useState, useEffect } from 'react'
import SiteHeader from '../../components/SiteHeader'
import StoreFooter from '../../components/StoreFooter'
import { supabase } from '../../lib/supabase'

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [categories, setCategories] = useState<string[]>([])
  const [openIndex, setOpenIndex] = useState<number | null>(0)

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

  const faqs = [
    {
      question: "What is your shipping policy?",
      answer: "We offer free shipping on orders over 300,000 RWF anywhere in Rwanda. Orders under this amount have a standard shipping fee. Delivery takes 1-2 days in Kigali and 2-4 days in other cities."
    },
    {
      question: "How do I track my order?",
      answer: "Once your order ships, you'll receive a confirmation email with tracking information. You can also track your order by logging into your account and viewing your order history."
    },
    {
      question: "What is your return policy?",
      answer: "We accept returns within 30 days of delivery for unopened products in original condition. Opened cosmetics and skincare products cannot be returned for hygiene reasons."
    },
    {
      question: "Are your products authentic?",
      answer: "Yes! All our products are 100% authentic and sourced directly from authorized distributors and brand partners. We guarantee the authenticity of every product we sell."
    },
    {
      question: "Do you offer gift wrapping?",
      answer: "Yes, we offer complimentary gift wrapping for orders. You can select this option during checkout."
    },
    {
      question: "How can I pay for my order?",
      answer: "We accept Mobile Money (MTN, Airtel), bank cards, and cash on delivery for orders in Kigali."
    },
    {
      question: "Can I cancel or modify my order?",
      answer: "Orders can be cancelled or modified within 2 hours of placement. After that, the order is processed and cannot be changed. Contact us immediately if you need to make changes."
    },
    {
      question: "Do you have a physical store?",
      answer: "Yes! Visit us at Chic Building F1, E054A, KN 2 Ave, Kigali. We're open Monday-Friday 9AM-6PM and Saturday 10AM-4PM."
    },
    {
      question: "How do I know which products are right for me?",
      answer: "Our skincare specialists are available via WhatsApp at +250 787 060 823 to provide personalized product recommendations based on your skin type and concerns."
    },
    {
      question: "Do you offer samples?",
      answer: "We include complimentary samples with most orders. You can also request specific samples during checkout (subject to availability)."
    }
  ]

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
          <h1 className="text-4xl md:text-5xl font-serif font-medium mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-blue-100">Find answers to common questions</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left bg-white hover:bg-[#f7f8fa] transition-colors flex items-center justify-between"
              >
                <span className="font-semibold text-[#123926] pr-4">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-[#123926] transition-transform flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-[#f7f8fa] border-t border-gray-200">
                  <p className="text-gray-700">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-[#f0f4f8] border-l-4 border-[#123926] p-6 mt-12">
          <h3 className="text-xl font-semibold text-[#123926] mb-2">Still Have Questions?</h3>
          <p className="text-gray-700 mb-3">
            Our customer service team is ready to help you.
          </p>
          <div className="space-y-1">
            <p className="text-gray-700">
              Phone: <a href="tel:+250787060823" className="text-[#123926] font-semibold">+250 787 060 823</a> / 
              <a href="tel:+250783215763" className="text-[#123926] font-semibold"> +250 783 215 763</a>
            </p>
            <p className="text-gray-700">
              Email: <a href="mailto:info@dakulcosmetics.com" className="text-[#123926] font-semibold">info@dakulcosmetics.com</a>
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
