'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, ShoppingBag, User, ChevronDown, Sparkles } from 'lucide-react'
import AliceChat from './AliceChat'

interface SiteHeaderProps {
  searchTerm?: string
  onSearchChange?: (term: string) => void
  selectedCategory?: string
  onCategoryChange?: (category: string) => void
  categories?: string[]
  siteLogo?: string
  siteName?: string
  cartCount?: number
}

export default function SiteHeader({
  searchTerm = '',
  onSearchChange,
  selectedCategory = 'All',
  onCategoryChange,
  categories = [],
  siteLogo,
  siteName = 'LovelySkin',
  cartCount = 0
}: SiteHeaderProps) {
  const [localCartCount, setLocalCartCount] = useState(cartCount)
  const [showAccountMenu, setShowAccountMenu] = useState(false)
  const [showAliceChat, setShowAliceChat] = useState(false)

  useEffect(() => {
    setLocalCartCount(cartCount)
  }, [cartCount])

  useEffect(() => {
    const updateCartCount = () => {
      const cartItems = JSON.parse(localStorage.getItem('cart') || '[]')
      const count = cartItems.reduce((total: number, item: any) => total + item.quantity, 0)
      setLocalCartCount(count)
    }
    
    updateCartCount()
    window.addEventListener('cartUpdated', updateCartCount)
    return () => window.removeEventListener('cartUpdated', updateCartCount)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Search handled by parent
  }

  const handleAskAlice = () => {
    setShowAliceChat(true)
  }

  return (
    <>
      <AliceChat isOpen={showAliceChat} onClose={() => setShowAliceChat(false)} />
      
      <header className="w-full bg-white sticky top-0 z-40 shadow-sm">
      {/* Top Utility Bar */}
      <div className="w-full px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 border-b border-[#edf0f5]">
        {/* Logo: Serif Brand Name + Emblem */}
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0 group select-none" aria-label={`${siteName} Home`}>
          <Image
            src="/logo.png"
            alt={siteName}
            width={240}
            height={70}
            className="h-16 w-auto"
            priority
          />
        </Link>

        {/* Search Bar: 4px Border Radius Input + Solid Navy Button */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-[800px] mx-2 lg:mx-6">
          <div className="flex w-full">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search products and brands"
              className="w-full h-10 px-4 text-[13px] text-[#2c2c34] placeholder:text-[#7c8290] bg-white border border-[#cbd2df] border-r-0 rounded-l-[4px] focus:outline-none focus:border-[#123926] transition-colors"
            />
            <button
              type="submit"
              aria-label="Search"
              className="h-10 w-11 bg-[#123926] hover:bg-[#0d2a1a] text-white rounded-r-[4px] flex items-center justify-center transition-colors shrink-0"
            >
              <Search className="w-4 h-4" strokeWidth={2.2} />
            </button>
          </div>
        </form>

        {/* Right Actions: Ask Lucy Pill + My Account + Cart */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          {/* Ask Alice Button */}
          <button
            type="button"
            onClick={handleAskAlice}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 bg-white hover:bg-[#f7f8fa] border border-[#d5dbe6] rounded-[4px] text-[13px] font-bold text-[#123926] shadow-[0_1px_2px_rgba(18,57,38,0.04)] transition-all"
          >
            <Sparkles className="w-4 h-4 text-purple-600 shrink-0" />
            <span>Ask Alice</span>
          </button>

          {/* My Account Dropdown */}
          <div className="relative hidden lg:block">
            <button
              type="button"
              onMouseEnter={() => setShowAccountMenu(true)}
              onMouseLeave={() => setShowAccountMenu(false)}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#123926] hover:opacity-80 transition-opacity py-1"
            >
              <User className="w-4 h-4" strokeWidth={2.2} />
              <span>My Account</span>
              <ChevronDown className="w-3.5 h-3.5" strokeWidth={2} />
            </button>
            {showAccountMenu && (
              <div
                onMouseEnter={() => setShowAccountMenu(true)}
                onMouseLeave={() => setShowAccountMenu(false)}
                className="absolute right-0 top-full pt-1 w-44 z-50"
              >
                <div className="bg-white border border-[#e8ecf4] rounded-[4px] shadow-lg py-2 text-xs text-[#2c2c34]">
                  <Link href="/login" className="block px-4 py-1.5 hover:bg-[#f7f8fa] hover:text-[#123926] font-medium">
                    Sign In / Register
                  </Link>
                  <Link href="/account" className="block px-4 py-1.5 hover:bg-[#f7f8fa] hover:text-[#123926]">
                    Rewards Balance
                  </Link>
                  <Link href="/account" className="block px-4 py-1.5 hover:bg-[#f7f8fa] hover:text-[#123926]">
                    Order History
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Cart Button with Live Badge */}
          <Link
            href="/cart"
            className="relative inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#123926] hover:opacity-80 p-1 rounded transition-opacity"
            aria-label="Open Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={2.2} />
            <span className="text-[13px] font-semibold text-[#123926]">{localCartCount}</span>
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 py-2.5 border-b border-[#edf0f5]">
        <form onSubmit={handleSearch} className="flex w-full">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search products and brands"
            className="w-full h-9 px-3.5 text-xs text-[#2c2c34] bg-white border border-[#cbd2df] border-r-0 rounded-l-[4px] focus:outline-none focus:border-[#123926]"
          />
          <button
            type="submit"
            aria-label="Search"
            className="h-9 px-3.5 bg-[#123926] text-white rounded-r-[4px] flex items-center justify-center"
          >
            <Search className="w-4 h-4" strokeWidth={2} />
          </button>
        </form>
      </div>

      {/* Main Navigation Menu Bar (Full-Width Edge-to-Edge) */}
      <nav className="w-full bg-white border-b border-[#e5e9f2] overflow-x-auto no-scrollbar" aria-label="Main Categories">
        <ul className="w-full px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-between gap-3 sm:gap-4 text-[13px] font-medium text-[#2c2c34] whitespace-nowrap">
          {categories.map((category) => (
            <li key={category}>
              <button
                onClick={() => onCategoryChange?.(category)}
                className={`hover:text-[#123926] transition-colors py-2 ${
                  selectedCategory === category ? 'text-[#123926] font-semibold' : ''
                }`}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Announcement Strip: Full-Width Solid Deep Green with Trust Badges */}
      <div className="w-full bg-[#123926] text-white text-xs sm:text-sm py-3 px-4 overflow-x-auto no-scrollbar">
        <div className="flex items-center justify-center gap-x-6 lg:gap-x-8 whitespace-nowrap font-medium tracking-[0.01em] min-w-max mx-auto">
          <span className="inline-flex items-center gap-2">
            <svg className="w-4 h-4 opacity-90" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M19.5 12c0 4.142-3.358 7.5-7.5 7.5S4.5 16.142 4.5 12 7.858 4.5 12 4.5s7.5 3.358 7.5 7.5z" />
              <path d="M12 8v4l2.5 2.5" />
              <path d="M9 3.5C9 2.672 9.672 2 10.5 2h3c.828 0 1.5.672 1.5 1.5" />
              <path d="M12 19.5V22" />
            </svg>
            Dermatologist Owned
          </span>
          <span className="inline-flex items-center gap-2">
            <svg className="w-4 h-4 opacity-90" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M3 12h18M3 12l4-4m-4 4l4 4" />
              <path d="M21 12l-4-4m4 4l-4 4" />
              <rect x="7" y="6" width="10" height="12" rx="1" />
            </svg>
            Free Rwanda Shipping Over 300k RWF
          </span>
          <span className="inline-flex items-center gap-2">
            <svg className="w-4 h-4 opacity-90" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <rect x="1" y="3" width="15" height="13" rx="1" />
              <path d="M16 8h4l3 5v3h-7V8z" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            2-3 Day Delivery, Most Orders
          </span>
          <span className="inline-flex items-center gap-2">
            <svg className="w-4 h-4 opacity-90" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            Rewards Program
          </span>
          <span className="inline-flex items-center gap-2">
            <svg className="w-4 h-4 opacity-90" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Money Back Guarantee
          </span>
          <a href="https://wa.me/250788551827" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity">
            <svg className="w-4 h-4 opacity-90" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp Us Now
          </a>
        </div>
      </div>
    </header>
    </>
  )
}
