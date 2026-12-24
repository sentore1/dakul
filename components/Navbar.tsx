'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ShoppingBag, User, Search, Tv, ChevronDown } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

interface NavbarProps {
  searchTerm?: string
  onSearchChange?: (term: string) => void
  selectedCategory?: string
  onCategoryChange?: (category: string) => void
  categories?: string[]
  siteLogo?: string
  siteName?: string
  headerStyle?: 'minimal' | 'classic' | 'modern' | 'fashion'
  logoSize?: number
}

export default function Navbar({ 
  searchTerm = '', 
  onSearchChange, 
  selectedCategory = 'All', 
  onCategoryChange,
  categories = ['All', 'TV & Audio', 'Laptops', 'Desktops', 'Monitors', 'Accessories'],
  siteLogo,
  siteName = 'dakulcosmetics',
  headerStyle = 'minimal',
  logoSize = 40
}: NavbarProps) {
  const [cartCount, setCartCount] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const moreRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  const VISIBLE = 5
  const visibleCats = categories.slice(0, VISIBLE + 1) // +1 to include 'All'
  const moreCats = categories.slice(VISIBLE + 1)

  useEffect(() => {
    updateCartCount()
    const handleCartUpdate = () => updateCartCount()
    window.addEventListener('cartUpdated', handleCartUpdate)
    // Close more dropdown on outside click
    const handleClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => {
      window.removeEventListener('cartUpdated', handleCartUpdate)
      document.removeEventListener('mousedown', handleClick)
    }
  }, [])

  const updateCartCount = () => {
    const cartItems = JSON.parse(localStorage.getItem('cart') || '[]')
    const count = cartItems.reduce((total: number, item: any) => total + item.quantity, 0)
    setCartCount(count)
  }

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center shrink-0">
          {siteLogo ? (
            <Image 
              src={siteLogo} 
              alt={siteName} 
              width={logoSize * 3} 
              height={logoSize} 
              style={{ height: logoSize, width: 'auto', maxHeight: logoSize, objectFit: 'contain' }} 
              priority 
              onError={(e) => {
                const target = e.target as HTMLImageElement
                // Fallback to default logo if error
                target.src = '/Logo_white.png'
              }}
            />
          ) : (
            <div className="w-10 h-10 rounded-2xl bg-[#09090B] flex items-center justify-center text-white">
              <Tv className="w-5 h-5" strokeWidth={2.4} />
            </div>
          )}
        </Link>

        {/* Center Category Navigation - Desktop */}
        {isHomePage && (
          <nav id="category-nav" className="hidden lg:flex items-center gap-1.5 bg-[#F4F4F5] p-1.5 rounded-full">
            {visibleCats.map(category => (
              <div key={category} className="relative group">
                <button
                  onClick={() => onCategoryChange?.(category)}
                  className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${
                    selectedCategory === category
                      ? 'bg-[#09090B] text-white'
                      : 'text-[#09090B] hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              </div>
            ))}
            {moreCats.length > 0 && (
              <div ref={moreRef} className="relative group">
                <button
                  className={`flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-bold transition-all ${
                    moreCats.includes(selectedCategory ?? '')
                      ? 'bg-[#09090B] text-white'
                      : 'text-[#09090B] hover:bg-white'
                  }`}
                >
                  More <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                </button>
                <div className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 min-w-[160px] z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
                  {moreCats.map(category => (
                    <button
                      key={category}
                      onClick={() => onCategoryChange?.(category)}
                      className={`w-full text-left px-4 py-2 text-sm font-bold transition-colors ${
                        selectedCategory === category
                          ? 'bg-[#09090B] text-white'
                          : 'text-[#09090B] hover:bg-[#F4F4F5]'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </nav>
        )}

        {/* Right Controls: Search, User, Cart */}
        <div className="flex items-center gap-2 sm:gap-3 flex-1 lg:flex-initial justify-end max-w-md lg:max-w-none">
          {/* Search */}
          <div className="relative flex-1 sm:w-64 md:w-72">
            <Search className="w-4 h-4 text-[#09090B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={2.4} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchTerm}
              onChange={(e) => onSearchChange?.(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm font-medium bg-[#F4F4F5] focus:bg-[#09090B] focus:text-white rounded-full outline-none transition-colors placeholder:text-zinc-500 focus:placeholder:text-zinc-400"
            />
          </div>

          {/* User Account Button */}
          <Link href="/login" aria-label="User Account" className="p-2.5 rounded-full bg-[#F4F4F5] text-[#09090B] hover:bg-[#09090B] hover:text-white transition-colors">
            <User className="w-5 h-5" strokeWidth={2.2} />
          </Link>

          {/* Shopping Cart Button */}
          <Link href="/cart" aria-label="Shopping Cart" className="relative p-2.5 rounded-full bg-[#F4F4F5] text-[#09090B] hover:bg-[#09090B] hover:text-white transition-colors">
            <ShoppingBag className="w-5 h-5" strokeWidth={2.2} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#0055FF] text-white text-[11px] font-black flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Category Pill Bar */}
      {isHomePage && (
        <div className="flex lg:hidden items-center gap-2 px-4 pb-3 overflow-x-auto no-scrollbar">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => onCategoryChange?.(category)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-bold ${
                selectedCategory === category 
                  ? 'bg-[#09090B] text-white' 
                  : 'text-[#09090B] bg-[#F4F4F5]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
