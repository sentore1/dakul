'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

interface FeaturedCard {
  id: string
  product_id: string
  product_name: string
  product_description: string
  price: number
  currency: string
  image_url: string
  badge_text: string
  badge_color: string
  background_color: string
  original_price?: number
  discount_percentage?: number
  image_height?: number
}

export default function ModernHero() {
  const [addedItems, setAddedItems] = useState<{ [key: string]: boolean }>({})
  const [heroCards, setHeroCards] = useState<FeaturedCard[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHeroCards()
  }, [])

  const fetchHeroCards = async () => {
    const { data, error } = await supabase
      .from('featured_cards')
      .select('*')
      .eq('section', 'hero')
      .eq('enabled', true)
      .order('position')
      .limit(2)
    
    if (data && !error) {
      setHeroCards(data)
    }
    setLoading(false)
  }

  const addToCart = (item: { id: string; name: string; price: number; image: string }) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existingItem = cart.find((cartItem: any) => cartItem.id === item.id)
    
    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.push({ ...item, quantity: 1, currency: 'RWF' })
    }
    
    localStorage.setItem('cart', JSON.stringify(cart))
    
    // Show feedback
    setAddedItems(prev => ({ ...prev, [item.id]: true }))
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [item.id]: false }))
    }, 2000)
    
    // Dispatch event for cart badge update
    window.dispatchEvent(new Event('cartUpdated'))
  }

  const getBadgeColorClass = (color: string) => {
    const colors: { [key: string]: string } = {
      green: '#00A859',
      blue: '#0055FF',
      orange: '#FF4D00',
      red: '#DC2626',
      black: '#09090B'
    }
    return colors[color] || colors.blue
  }

  if (loading) {
    return <div className="h-96 bg-gray-100 rounded-[28px] animate-pulse"></div>
  }

  return (
    <section aria-label="Featured Deals Hero" className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      
      {/* Left 8-Col Flagship Obsidian Card */}
      <div className="lg:col-span-8 bg-[#09090B] text-white rounded-[28px] p-7 sm:p-11 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 hover:transform hover:translate-y-[-4px] hover:scale-[1.005] transition-all duration-300">
        {/* Hard Geometric Accent Blocks */}
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#0055FF] opacity-30 pointer-events-none"></div>
        <div className="absolute right-24 -bottom-16 w-44 h-44 rounded-full bg-[#FF4D00] opacity-25 pointer-events-none"></div>

        {/* Hero Typography & CTAs */}
        <div className="relative z-10 max-w-md space-y-5 text-left">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-black tracking-wider uppercase bg-[#0055FF] text-white">
              FLAGSHIP 2026
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-black tracking-wider uppercase bg-[#00A859] text-white">
              IN STOCK • KIGALI
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-black text-white tracking-tight leading-[1.08]">
            Next-Gen Entertainment. Built for Your Space.
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 font-medium leading-relaxed">
            Cinema-grade 4K QLED, MiniLED, and OLED displays delivered same-day across Rwanda with official local warranty.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a href="#products" className="px-7 py-3.5 rounded-full bg-[#0055FF] hover:bg-blue-500 text-white text-sm font-extrabold transition-colors active:scale-[0.98]">
              Explore TVs
            </a>
            <button className="px-7 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-[#09090B] text-sm font-extrabold transition-colors active:scale-[0.98]">
              Browse Deals
            </button>
          </div>
        </div>

        {/* Hero 85" Smart TV Image + Floating Spec Tag */}
        <div className="relative z-10 w-full md:w-[50%] flex flex-col items-center justify-center">
          <div className="w-full flex justify-end mb-2">
            <span className="px-3.5 py-1.5 rounded-full bg-[#0055FF] text-white text-xs font-black tracking-wide">
              85" 4K QLED • 120HZ
            </span>
          </div>
          <div className="relative w-full max-w-[390px] group">
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-zinc-800/50 backdrop-blur-sm p-4">
              <Image 
                src="/images/TV.png" 
                alt="85 inch Smart TV" 
                fill 
                className="object-contain transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right 4-Col Stack of 3 Borderless Hard-Colored Bento Tiles */}
      <div className="lg:col-span-4 flex flex-col gap-5 justify-between">
        
        {/* Dynamic Hero Cards from Database */}
        {heroCards.map((card, index) => (
          <div 
            key={card.id}
            style={{ backgroundColor: card.background_color }}
            className="text-white rounded-[28px] p-5 flex items-center justify-between gap-4 hover:transform hover:translate-y-[-4px] hover:scale-[1.005] transition-all duration-300"
          >
            <div className="space-y-1.5">
              <span 
                className="inline-block px-3 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider text-white"
                style={{ backgroundColor: index === 0 ? '#09090B' : getBadgeColorClass('green') }}
              >
                {card.badge_text}
              </span>
              <h2 className="text-base font-black text-white leading-snug">
                {card.product_name}
              </h2>
              {card.original_price && card.discount_percentage && (
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="line-through text-white/75">
                    {card.original_price.toLocaleString()} {card.currency}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white font-black text-[10px]" style={{ color: card.background_color }}>
                    SAVE {card.discount_percentage}%
                  </span>
                </div>
              )}
              <div className="pt-1 flex items-center gap-3">
                <span className="text-lg font-black text-white">
                  {card.price >= 1000 ? `${(card.price / 1000).toFixed(card.price >= 1000000 ? 1 : 0)}${card.price >= 1000000 ? 'M' : 'K'}` : card.price} {card.currency}
                </span>
                <button 
                  onClick={() => addToCart({
                    id: card.product_id,
                    name: card.product_name,
                    price: card.price,
                    image: card.image_url
                  })}
                  className="px-3.5 py-1 rounded-full text-xs font-black transition-colors"
                  style={{
                    backgroundColor: index === 0 ? '#09090B' : '#FFFFFF',
                    color: index === 0 ? '#FFFFFF' : card.background_color
                  }}
                >
                  {addedItems[card.product_id] ? '✓ Added' : '+ Add'}
                </button>
              </div>
            </div>
            <div className="w-28 shrink-0 relative h-20">
              <Image src={card.image_url} alt={card.product_name} fill className="object-contain drop-shadow-lg" />
            </div>
          </div>
        ))}

        {/* Fallback if no cards */}
        {heroCards.length === 0 && (
          <div className="bg-gray-100 rounded-[28px] p-8 text-center text-gray-500">
            <p>No hero cards configured. Add them in the admin panel.</p>
          </div>
        )}

        {/* Tile 3: Borderless Cool Zinc 3-Column Value Prop Tile */}
        <div className="bg-[#F4F4F5] rounded-[28px] px-4 py-5 grid grid-cols-3 gap-2 text-center hover:transform hover:translate-y-[-4px] hover:scale-[1.005] transition-all duration-300">
          <div className="flex flex-col items-center justify-center gap-1.5">
            <div className="w-9 h-9 rounded-full bg-[#09090B] text-white flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
              </svg>
            </div>
            <span className="text-[11px] font-extrabold text-[#09090B] leading-tight">Free Delivery<br/>in Kigali</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1.5">
            <div className="w-9 h-9 rounded-full bg-[#09090B] text-white flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
            </div>
            <span className="text-[11px] font-extrabold text-[#09090B] leading-tight">2-Year<br/>Warranty</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1.5">
            <div className="w-9 h-9 rounded-full bg-[#09090B] text-white flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
              </svg>
            </div>
            <span className="text-[11px] font-extrabold text-[#09090B] leading-tight">0%<br/>Installments</span>
          </div>
        </div>
      </div>
    </section>
  )
}
