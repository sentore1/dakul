'use client'

import { useState, useEffect } from 'react'
import { Search } from 'lucide-react'
import SiteHeader from '../components/SiteHeader'
import EditorialHero from '../components/EditorialHero'
import ValuePropositions from '../components/ValuePropositions'
import ShopByCategory from '../components/ShopByCategory'
import TwoColumnPromos from '../components/TwoColumnPromos'
import TopPicksCarousel from '../components/TopPicksCarousel'
import PopularBrands from '../components/PopularBrands'
import ReviewsStats from '../components/ReviewsStats'
import NewArrivals from '../components/NewArrivals'
import SpecialistCallout from '../components/SpecialistCallout'
import TrustedAdvice from '../components/TrustedAdvice'
import StoreFooter from '../components/StoreFooter'
import WhatsAppChat from '../components/WhatsAppChat'
import AskAliceButton from '../components/AskAliceButton'
import { supabase } from '../lib/supabase'
import { formatPrice, formatPriceShort } from '../lib/currency'

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  currency?: string
  slug?: string
  description?: string
}

interface SiteSettings {
  hero_title: string
  hero_subtitle: string
  site_name: string
  site_logo: string
  show_hero: boolean
  product_grid_columns: number
  product_card_height: 'square' | 'portrait' | 'instagram' | 'landscape' | 'tall'
  hero_button_text: string
  hero_button_link: string
  homepage_product_limit: number
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [siteSettings, setSiteSettings] = useState<SiteSettings>({
    hero_title: 'Dakul Cosmetics',
    hero_subtitle: "Discover premium skincare and beauty products crafted with the finest ingredients. Transform your beauty routine with our curated collection of luxurious cosmetics designed for radiant, healthy skin.",
    site_name: 'LovelySkin',
    site_logo: '/Logo_white.png',
    show_hero: true,
    product_grid_columns: 4,
    product_card_height: 'square',
    hero_button_text: 'Shop Now',
    hero_button_link: '#products',
    homepage_product_limit: 16
  })

  const [cartCount, setCartCount] = useState(0)
  const [categories, setCategories] = useState<string[]>([])

  useEffect(() => {
    fetchProducts()
    fetchSiteSettings()
    updateCartCount()
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase.from('categories').select('name').order('name')
      console.log('Categories from database:', data)
      if (data && !error && data.length > 0) {
        // Use exact category names from database without modifications
        const cats = data.map(c => c.name)
        console.log('Setting categories:', cats)
        setCategories(cats)
      } else {
        console.log('No categories found in database or error:', error)
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const fetchSiteSettings = async () => {
    try {
      const { data, error } = await supabase.from('site_settings').select('*').single()
      if (data && !error) {
        // Parse site_logo if it's stored as JSON
        let parsedData = { ...data }
        if (data.site_logo && data.site_logo.startsWith('{')) {
          try {
            const parsed = JSON.parse(data.site_logo)
            parsedData.site_logo = parsed.logo || ''
          } catch {}
        }
        // Ensure logo defaults to Logo_white.png if empty
        if (!parsedData.site_logo || parsedData.site_logo.trim() === '') {
          parsedData.site_logo = '/Logo_white.png'
        }
        // Always show hero
        parsedData.show_hero = true
        setSiteSettings(prev => ({ ...prev, ...parsedData }))
      } else {
        // If no settings found, keep defaults
        setSiteSettings(prev => ({ ...prev, site_logo: '/Logo_white.png', show_hero: true }))
      }
    } catch (error) {
      console.log('Using default site settings')
      setSiteSettings(prev => ({ ...prev, site_logo: '/Logo_white.png', show_hero: true }))
    }
  }

  const updateCartCount = () => {
    const cartItems = JSON.parse(localStorage.getItem('cart') || '[]')
    const count = cartItems.reduce((total: number, item: any) => total + item.quantity, 0)
    setCartCount(count)
  }

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products')
      if (response.ok) {
        const data = await response.json()
        setProducts(data)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || 
                           product.category.toLowerCase() === selectedCategory.toLowerCase() ||
                           product.category.toLowerCase().replace(/\s+/g, ' ') === selectedCategory.toLowerCase().replace(/\s+/g, ' ')
    return matchesSearch && matchesCategory
  })

  const limit = siteSettings.homepage_product_limit || 16
  const displayedProducts = filteredProducts.slice(0, limit)
  const hasMore = filteredProducts.length > limit

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={categories}
        siteLogo={siteSettings.site_logo || '/Logo_white.png'}
        siteName={siteSettings.site_name}
        cartCount={cartCount}
      />
      <WhatsAppChat />
      <AskAliceButton />
      
      <main className="flex-1 w-full">
        {/* Editorial Hero Section - Always Visible */}
        <EditorialHero
          title={siteSettings.hero_title}
          subtitle={siteSettings.hero_subtitle}
          ctaText={siteSettings.hero_button_text || 'Shop Now'}
          ctaLink={siteSettings.hero_button_link || '#products'}
        />
        
        {/* Value Propositions Bar */}
        <ValuePropositions />
        
        {/* Shop by Category */}
        <ShopByCategory />
        
        {/* Two Column Promos */}
        <TwoColumnPromos />
        
        {/* Top Picks Carousel */}
        <TopPicksCarousel />
        
        {/* Popular Brands Grid */}
        <PopularBrands />
        
        {/* Reviews & Stats Bar */}
        <ReviewsStats />
        
        {/* New Arrivals Section */}
        <NewArrivals />
        
        {/* Specialist Callout */}
        <SpecialistCallout />
        
        {/* Trusted Advice Blog Cards */}
        <TrustedAdvice />
        
        {/* Products Section */}
        <section id="products" className="bg-white py-12 md:py-16">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl sm:text-3xl text-center text-[#1b2350] font-medium mb-8">
              Shop Our Collection
            </h2>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-gray-200 rounded-xl mb-3"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <>
            <style dangerouslySetInnerHTML={{__html: `.product-grid{display:grid;gap:1.5rem;grid-template-columns:repeat(2,minmax(0,1fr))}@media (min-width:768px){.product-grid{grid-template-columns:repeat(${siteSettings.product_grid_columns||4},minmax(0,1fr))}}.card-square{aspect-ratio:1/1}.card-portrait{aspect-ratio:3/4}.card-instagram{aspect-ratio:4/5}.card-landscape{aspect-ratio:4/3}.card-tall{aspect-ratio:2/3}`}} />
            <div className="product-grid">
            {displayedProducts.map((product) => (
              <div key={product.id} className="product-card group cursor-pointer bg-white border border-[#e8ecf4] rounded-[4px] p-3.5 hover:shadow-lg transition-all" data-product-id={product.id} onClick={() => window.location.href = `/products/${product.slug || product.id}`}>
                <div className={`bg-[#f7f8fa] overflow-hidden relative mb-3 rounded-lg card-${siteSettings.product_card_height || 'square'}`}>
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" onError={(e) => {(e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop'}} />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#1b2350] text-white px-3 py-1 rounded-full text-sm font-semibold">{formatPriceShort(product.price, product.currency)}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#666a73]">{product.category}</p>
                  <h3 className="text-sm font-semibold text-[#2c2c34] group-hover:text-[#1b2350] transition-colors line-clamp-2">{product.name}</h3>
                  <div className="flex items-center gap-1 text-[11px] text-[#1b2350] mt-1">
                    <span>★★★★★</span>
                    <span className="text-[10px] text-[#666a73]">(0)</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {hasMore && (
            <div className="text-center mt-10">
              <a href="/products" className="inline-block border border-[#1b2350] text-[#1b2350] px-10 py-3 text-sm font-medium rounded-[4px] hover:bg-[#1b2350] hover:text-white transition-colors">
                View All Products ({filteredProducts.length})
              </a>
            </div>
          )}
          </>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-[#f7f8fa] rounded-full flex items-center justify-center mx-auto mb-4"><Search className="w-8 h-8 text-[#666a73]" /></div>
            <h3 className="text-lg font-medium text-[#1b2350] mb-2">No products found</h3>
            <p className="text-[#666a73]">Try adjusting your search or filter to find what you're looking for.</p>
          </div>
        )}
          </div>
        </section>
      </main>
      
      <StoreFooter siteName={siteSettings.site_name} />
    </div>
  )
}
