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
  badge_text_secondary?: string
  badge_color_secondary?: string
  card_size: string // 'wide' | 'tall' | 'compact' | 'horizontal'
  background_color: string
  text_color: string
  features?: string
  button_text: string
  original_price?: number
  discount_percentage?: number
  position: number
}

const BADGE_COLORS: Record<string, string> = {
  green: '#00A859',
  blue: '#0055FF',
  orange: '#FF4D00',
  red: '#DC2626',
  black: '#09090B',
  emerald: '#00A859',
}

const badgeHex = (c: string) => BADGE_COLORS[c] || c || '#09090B'

const priceLabel = (p: number, currency = 'RWF') =>
  p >= 1000000
    ? `${(p / 1000000).toFixed(1)}M ${currency}`
    : `${(p / 1000).toFixed(0)}K ${currency}`

// Fallback cards shown when DB has no bento cards
const FALLBACK_CARDS: Omit<FeaturedCard, 'id'>[] = [
  {
    product_id: 'apple-watch-series-9',
    product_name: 'Apple Watch Series 9 GPS + Cellular',
    product_description: 'Advanced health features, Always-On Retina display, Water resistant with ECG & Blood Oxygen monitoring.',
    price: 450000, currency: 'RWF',
    image_url: '/images/smart-watuch.png',
    badge_text: 'BESTSELLER', badge_color: 'green',
    badge_text_secondary: 'HEALTH TRACKER', badge_color_secondary: 'black',
    card_size: 'compact', background_color: '#F4F4F5', text_color: '#09090B',
    button_text: 'Add to Cart', position: 0,
  },
  {
    product_id: 'sayona-fridge-408l',
    product_name: 'Sayona 408L Side-by-Side Fridge',
    product_description: 'Frost-free dual cooling, water dispenser & energy efficient.',
    price: 680000, currency: 'RWF',
    image_url: '/images/SAYONA-REFRIGERATOR-RSF-408SBS.webp',
    badge_text: '', badge_color: 'blue',
    card_size: 'compact', background_color: '#F4F4F5', text_color: '#09090B',
    button_text: '+ Add', position: 1,
  },
  {
    product_id: 'vizio-75-quantum',
    product_name: 'VIZIO 75" Quantum 4K',
    product_description: 'SmartCast 4K UHD HDR with Quantum Color.',
    price: 620000, currency: 'RWF',
    image_url: '/products/vizio1.jpeg',
    badge_text: '', badge_color: 'blue',
    card_size: 'compact', background_color: '#F4F4F5', text_color: '#09090B',
    button_text: '+ Add', position: 2,
  },
]

const COL_SPAN: Record<string, string> = {
  wide:       'md:col-span-6 lg:col-span-6',
  tall:       'md:col-span-6 lg:col-span-4 md:row-span-2',
  compact:    'md:col-span-3 lg:col-span-2',
  horizontal: 'md:col-span-6 lg:col-span-4',
  // legacy sizes from admin panel
  small:      'md:col-span-3 lg:col-span-2',
  medium:     'md:col-span-6 lg:col-span-4',
  large:      'md:col-span-6 lg:col-span-6',
}

export default function BentoProducts() {
  const [cards, setCards] = useState<(FeaturedCard | Omit<FeaturedCard, 'id'>)[]>([])
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCards()
  }, [])

  const fetchCards = async () => {
    const { data, error } = await supabase
      .from('featured_cards')
      .select('*')
      .eq('section', 'bento')
      .eq('enabled', true)
      .order('position')

    if (data && !error && data.length > 0) {
      setCards(data)
    } else {
      setCards(FALLBACK_CARDS as any)
    }
    setLoading(false)
  }

  const addToCart = (id: string, name: string, price: number, image: string) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existing = cart.find((i: any) => i.id === id)
    if (existing) existing.quantity += 1
    else cart.push({ id, name, price, image, quantity: 1, currency: 'RWF' })
    localStorage.setItem('cart', JSON.stringify(cart))
    setAddedItems(prev => ({ ...prev, [id]: true }))
    setTimeout(() => setAddedItems(prev => ({ ...prev, [id]: false })), 2000)
    window.dispatchEvent(new Event('cartUpdated'))
  }

  const parseFeatures = (f?: string): string[] => {
    if (!f) return []
    try { return JSON.parse(f) } catch { return [] }
  }

  if (loading) {
    return (
      <section className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="md:col-span-6 lg:col-span-6 h-64 bg-gray-100 rounded-[28px] animate-pulse" />
        ))}
      </section>
    )
  }

  return (
    <section id="bento-catalog" aria-label="Bento Product Grid" className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-3">
      {cards.map((card, idx) => {
        const id = (card as FeaturedCard).id || card.product_id
        const isDark = card.background_color === '#09090B' || card.background_color === '#18181B'
        const textColor = isDark ? '#FFFFFF' : card.text_color || '#09090B'
        const subColor = isDark ? '#A1A1AA' : '#52525B'
        const features = parseFeatures(card.features)
        const added = addedItems[id]
        const size = card.card_size

        return (
          <article
            key={id}
            className={`${COL_SPAN[size] ?? COL_SPAN.horizontal} rounded-[28px] p-6 flex flex-col justify-between gap-4`}
            style={{ backgroundColor: card.background_color, transition: 'transform 0.28s cubic-bezier(0.22,1,0.36,1)' }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-4px) scale(1.005)')}
            onMouseLeave={e => (e.currentTarget.style.transform = '')}
          >

            {/* ── TALL / LARGE ── */}
            {(size === 'tall' || size === 'large') && (
              <>
                <div>
                  <div className="flex items-center justify-between mb-3">
                    {card.badge_text && (
                      <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase text-white" style={{ backgroundColor: badgeHex(card.badge_color) }}>
                        {card.badge_text}
                      </span>
                    )}
                    <span className="px-4 py-1.5 rounded-full bg-[#0055FF] text-white text-xs font-black">
                      {priceLabel(card.price, card.currency)}
                    </span>
                  </div>
                  <div className="relative w-full my-4" style={{ height: '140px' }}>
                    <Image src={card.image_url} alt={card.product_name} fill className="object-contain drop-shadow-2xl" />
                  </div>
                  <h3 className="cursor-pointer text-xl font-black leading-snug mt-3 hover:text-[#0055FF] transition-colors" style={{ color: textColor }}>
                    {card.product_name}
                  </h3>
                  {features.length > 0 && (
                    <ul className="mt-4 space-y-2.5 text-xs font-semibold" style={{ color: subColor }}>
                      {features.map((f, i) => (
                        <li key={i} className="flex items-center gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-[#0055FF] text-white flex items-center justify-center text-[10px] font-black">✓</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <button onClick={() => addToCart(id, card.product_name, card.price, card.image_url)}
                  className="w-full py-3.5 rounded-full bg-[#0055FF] hover:bg-blue-500 text-white text-xs font-black uppercase tracking-wider transition-colors">
                  {added ? '✓ Added to Cart' : `${card.button_text} — ${priceLabel(card.price, card.currency)}`}
                </button>
              </>
            )}

            {/* ── WIDE ── */}
            {(size === 'wide' || size === 'medium') && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 w-full h-full">
                {/* Left: text */}
                <div className="flex flex-col justify-between gap-4 flex-1 h-full">
                  <div className="space-y-3">
                    {(card.badge_text || card.badge_text_secondary) && (
                      <div className="flex items-center gap-2 flex-wrap">
                        {card.badge_text && (
                          <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase text-white" style={{ backgroundColor: badgeHex(card.badge_color) }}>
                            {card.badge_text}
                          </span>
                        )}
                        {card.badge_text_secondary && (
                          <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase text-white" style={{ backgroundColor: badgeHex(card.badge_color_secondary || 'black') }}>
                            {card.badge_text_secondary}
                          </span>
                        )}
                      </div>
                    )}
                    <h3 className="cursor-pointer text-2xl sm:text-3xl font-black leading-tight hover:text-[#0055FF] transition-colors" style={{ color: textColor }}>
                      {card.product_name}
                    </h3>
                    {card.product_description && (
                      <p className="text-xs font-medium leading-relaxed" style={{ color: subColor }}>{card.product_description}</p>
                    )}
                    <p className="text-xl font-black" style={{ color: textColor }}>{priceLabel(card.price, card.currency)}</p>
                  </div>
                  <div className="space-y-3">
                    <p className="text-xs font-medium" style={{ color: subColor }}>{card.product_description}</p>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[#FF4D00] text-sm font-black">★★★★★</span>
                      <span className="text-xs font-black" style={{ color: textColor }}>5.0</span>
                    </div>
                    <button onClick={() => addToCart(id, card.product_name, card.price, card.image_url)}
                      className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#0055FF] hover:bg-blue-500 text-white text-xs font-black uppercase tracking-wider transition-colors">
                      {added ? '✓ Added to Cart' : `${card.button_text} — ${priceLabel(card.price, card.currency)}`}
                    </button>
                  </div>
                </div>
                {/* Right: big image */}
                <div className="relative flex-shrink-0" style={{ width: '260px', height: '220px' }}>
                  <Image src={card.image_url} alt={card.product_name} fill className="object-contain drop-shadow-2xl" />
                </div>
              </div>
            )}

            {/* ── COMPACT / SMALL ── */}
            {(size === 'compact' || size === 'small') && (
              <>
                <div className="flex justify-between items-start">
                  <span className="px-3 py-1 rounded-full bg-[#0055FF] text-white text-xs font-black">
                    {priceLabel(card.price, card.currency)}
                  </span>
                </div>
                <div className="relative w-full mb-2" style={{ height: card.product_id === 'sayona-fridge-408l' ? '240px' : '120px' }}>
                  <Image src={card.image_url} alt={card.product_name} fill className="object-contain drop-shadow-md" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-black leading-snug hover:text-[#0055FF] cursor-pointer" style={{ color: textColor }}>{card.product_name}</h3>
                  {card.product_description && <p className="text-[11px] font-medium leading-relaxed" style={{ color: subColor }}>{card.product_description}</p>}
                </div>
                <button onClick={() => addToCart(id, card.product_name, card.price, card.image_url)}
                  className="w-full py-2 rounded-full bg-[#09090B] hover:bg-[#0055FF] text-white text-xs font-black transition-colors">
                  {added ? '✓ Added' : card.button_text}
                </button>
              </>
            )}

            {/* ── HORIZONTAL ── */}
            {size === 'horizontal' && (
              <div className="flex items-center justify-between gap-4 h-full w-full">
                <div className="space-y-2.5 flex-1">
                  <span className="px-3.5 py-1 rounded-full bg-[#0055FF] text-white text-xs font-black inline-block">
                    {priceLabel(card.price, card.currency)}
                  </span>
                  <h3 className="cursor-pointer text-base font-black leading-snug hover:text-[#0055FF]" style={{ color: textColor }}>
                    {card.product_name}
                  </h3>
                  <button onClick={() => addToCart(id, card.product_name, card.price, card.image_url)}
                    className="px-4 py-2 rounded-full bg-[#09090B] hover:bg-[#0055FF] text-white text-xs font-black transition-colors">
                    {added ? '✓ Added' : card.button_text}
                  </button>
                </div>
                <div className="flex-shrink-0 relative" style={{ width: '120px', height: '80px' }}>
                  <Image src={card.image_url} alt={card.product_name} fill className="object-contain drop-shadow-md" />
                </div>
              </div>
            )}

          </article>
        )
      })}
    </section>
  )
}
