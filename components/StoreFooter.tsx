'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram, Youtube } from 'lucide-react'
import { supabase } from '../lib/supabase'

interface StoreFooterProps {
  siteName?: string
}

export default function StoreFooter({ siteName = 'LovelySkin' }: StoreFooterProps) {
  const [email, setEmail] = useState('')
  const [newsletterFeedback, setNewsletterFeedback] = useState('')

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      try {
        // Save to database
        const { data, error } = await supabase
          .from('newsletter_subscribers')
          .insert([{ email: email.trim(), source: 'footer' }])
        
        if (error) {
          if (error.code === '23505') {
            // Duplicate email
            setNewsletterFeedback('You are already subscribed!')
          } else {
            setNewsletterFeedback('Something went wrong. Please try again.')
            console.error('Newsletter error:', error)
          }
        } else {
          setNewsletterFeedback(`Welcome! Check ${email} for your 20% off promo code.`)
        }
      } catch (error) {
        console.error('Newsletter error:', error)
        setNewsletterFeedback('Something went wrong. Please try again.')
      }
      
      setEmail('')
      setTimeout(() => setNewsletterFeedback(''), 5000)
    }
  }

  return (
    <footer className="bg-white border-t border-[#e8ecf4] pt-12 pb-8 text-xs text-[#666a73]">
      {/* Main Footer Grid */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-[#e8ecf4]">
        {/* Customer Care Column */}
        <div>
          <h4 className="font-semibold text-[#123926] uppercase tracking-wider text-[11px] mb-4">
            Customer Care
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="#" className="hover:text-[#123926] transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#123926] transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/shipping" className="hover:text-[#123926] transition-colors">
                Shipping Information
              </Link>
            </li>
            <li>
              <Link href="/returns" className="hover:text-[#123926] transition-colors">
                Returns &amp; Exchanges
              </Link>
            </li>
            <li>
              <Link href="/account" className="hover:text-[#123926] transition-colors">
                Track Your Order
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-[#123926] transition-colors">
                FAQs
              </Link>
            </li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="font-semibold text-[#123926] uppercase tracking-wider text-[11px] mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/shop-all" className="hover:text-[#123926] transition-colors">
                Shop All Products
              </Link>
            </li>
            <li>
              <Link href="/rewards" className="hover:text-[#123926] transition-colors">
                Rewards Program
              </Link>
            </li>
            <li>
              <Link href="/special-offers" className="hover:text-[#123926] transition-colors">
                Special Offers
              </Link>
            </li>
            <li>
              <Link href="/hsa-fsa" className="hover:text-[#123926] transition-colors">
                HSA/FSA Eligible
              </Link>
            </li>
            <li>
              <Link href="/gift-cards" className="hover:text-[#123926] transition-colors">
                Gift Cards
              </Link>
            </li>
          </ul>
        </div>

        {/* Store Location Column */}
        <div>
          <h4 className="font-semibold text-[#123926] uppercase tracking-wider text-[11px] mb-4">
            Store Location
          </h4>
          <p className="leading-relaxed mb-2">
            <span className="font-semibold">Address:</span> Chic Building F1, Dakul Cosmetics & Beauty
          </p>
          <p className="leading-relaxed mb-2">3355+8H, E054A, KN 2 Ave</p>
          <p className="mb-3">Kigali, Rwanda</p>
          <p className="mb-1">
            <span className="font-semibold">Phone:</span>
          </p>
          <p className="text-sm">
            <a href="tel:+250787060823" className="hover:text-[#123926]">+250 787 060 823</a>
          </p>
          <p className="text-sm">
            <a href="tel:+250783215763" className="hover:text-[#123926]">+250 783 215 763</a>
          </p>
        </div>

        {/* Customer Service Column */}
        <div>
          <h4 className="font-semibold text-[#123926] uppercase tracking-wider text-[11px] mb-4">
            Customer Service
          </h4>
          <p className="mb-4 leading-relaxed">We're here to help you with personalized skincare advice and product recommendations</p>
          
          {/* Social Media Icons & QR Code */}
          <div className="flex items-start gap-4">
            {/* Social Media Icons - Replace App Badges */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold text-[#123926] mb-1">Follow Us:</span>
              <Image
                src="/social media.png"
                alt="Follow us on social media"
                width={160}
                height={80}
                className="w-auto h-auto max-w-[160px]"
                style={{ objectFit: 'contain' }}
                priority
              />
            </div>
            
            {/* QR Code Image from public folder */}
            <div className="flex flex-col items-center gap-1 shrink-0">
              <div className="p-2 border-2 border-[#e8ecf4] bg-white rounded">
                <Image
                  src="/qrcode.png"
                  alt="Contact us via WhatsApp"
                  width={100}
                  height={100}
                  className="w-[100px] h-[100px]"
                  priority
                />
              </div>
              <span className="text-[10px] text-[#666a73] font-medium">Scan for WhatsApp</span>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Signup Section */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-[#e8ecf4]">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#123926] font-medium mb-2">
            Join our email list and save 20% off your next order
          </h2>
          <p className="text-xs text-[#666a73] mb-6">
            Be the first to know about exclusive offers, new launches, and expert advice.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email address"
              className="flex-1 h-10 px-4 text-xs sm:text-sm bg-white border border-[#cbd2df] border-r-0 rounded-l-[4px] focus:outline-none focus:border-[#123926]"
            />
            <button
              type="submit"
              className="h-10 px-7 bg-[#123926] hover:bg-[#0d2a1a] text-white text-xs font-semibold uppercase tracking-wider rounded-r-[4px] transition-colors shrink-0"
            >
              Join
            </button>
          </form>
          {newsletterFeedback && (
            <p className="text-xs font-medium text-[#1f7a4c] mt-3">{newsletterFeedback}</p>
          )}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
        <p>© {new Date().getFullYear()} {siteName}®. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="#" className="hover:text-[#123926] transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-[#123926] transition-colors">
            Terms of Use
          </Link>
          <Link href="#" className="hover:text-[#123926] transition-colors">
            Security
          </Link>
        </div>
      </div>
    </footer>
  )
}
