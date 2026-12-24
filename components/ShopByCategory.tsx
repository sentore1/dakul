'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { supabase } from '../lib/supabase'

interface Category {
  id: string
  name: string
}

// Map category names to image filenames in /categories folder
// Each category gets its own unique image
const getCategoryImage = (categoryName: string): string => {
  const name = categoryName.toLowerCase()
  
  // Map each category to its specific image file
  if (name.includes('skin') || name.includes('care') && !name.includes('hair') && !name.includes('body')) {
    return '/categories/SkinCare.png'
  }
  
  if (name.includes('hair')) {
    return '/categories/Haircare.png'
  }
  
  if (name.includes('makeup') || name.includes('cosmetic') || name.includes('beauty')) {
    return '/categories/Makeup.png'
  }
  
  if (name.includes('body') || name.includes('bath')) {
    return '/categories/Bath and Body.png'
  }
  
  if (name.includes('tool')) {
    return '/categories/Tools.png'
  }
  
  if (name.includes('gift') || name.includes('holiday')) {
    return '/categories/Holiday Gift Guide.png'
  }
  
  if (name.includes('new') || name.includes('product')) {
    return '/categories/New products.png'
  }
  
  // Individual product categories
  if (name.includes('serum')) {
    return '/categories/SkinCare.png'
  }
  
  if (name.includes('moisturizer') || name.includes('cream')) {
    return '/categories/SkinCare.png'
  }
  
  if (name.includes('cleanser') || name.includes('wash')) {
    return '/categories/SkinCare.png'
  }
  
  if (name.includes('toner') || name.includes('essence')) {
    return '/categories/SkinCare.png'
  }
  
  if (name.includes('mask')) {
    return '/categories/SkinCare.png'
  }
  
  if (name.includes('eye')) {
    return '/categories/SkinCare.png'
  }
  
  if (name.includes('lip')) {
    return '/categories/Makeup.png'
  }
  
  if (name.includes('sun') || name.includes('spf')) {
    return '/categories/SkinCare.png'
  }
  
  // Default fallback
  return '/categories/SkinCare.png'
}

// Get color for category background - all white like the example
const getCategoryColor = (index: number) => {
  return { bg: '#ffffff' } // Pure white background for all categories
}

export default function ShopByCategory() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('id, name')
        .order('name')
        .limit(8)

      if (data && !error && data.length > 0) {
        setCategories(data)
      } else {
        // Fallback to default categories matching your images
        setCategories([
          { id: '1', name: 'Skin Care' },
          { id: '2', name: 'Hair Care' },
          { id: '3', name: 'Makeup' },
          { id: '4', name: 'Bath & Body' },
          { id: '5', name: 'Tools' },
          { id: '6', name: 'Holiday Gift Guide' },
          { id: '7', name: 'New Products' },
          { id: '8', name: 'Brands' },
        ])
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
      // Use fallback categories
      setCategories([
        { id: '1', name: 'Skin Care' },
        { id: '2', name: 'Hair Care' },
        { id: '3', name: 'Makeup' },
        { id: '4', name: 'Bath & Body' },
        { id: '5', name: 'Tools' },
        { id: '6', name: 'Holiday Gift Guide' },
        { id: '7', name: 'New Products' },
        { id: '8', name: 'Brands' },
      ])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section id="categories" className="bg-[#f7f8fa] py-12 md:py-14">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-center text-[#123926] font-medium mb-8">
            Shop by category
          </h2>
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gray-200 animate-pulse" />
                <div className="mt-2.5 w-16 h-3 bg-gray-200 rounded animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="categories" className="bg-[#f7f8fa] py-12 md:py-14">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl sm:text-3xl text-center text-[#123926] font-medium mb-8">
          Shop by category
        </h2>
        {/* Horizontal scrollable container */}
        <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {/* First card - A-Z Brands (Circular) */}
          <Link
            href="/brands"
            className="flex flex-col items-center flex-shrink-0 group cursor-pointer transform group-hover:scale-110 transition-all duration-300 ease-out"
          >
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm group-hover:shadow-lg transition-all">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-[#123926]">A-Z</div>
              </div>
            </div>
            <span className="mt-3 text-xs sm:text-sm font-semibold text-[#2c2c34] text-center group-hover:text-[#123926] transition-colors whitespace-nowrap">
              Brands
            </span>
          </Link>

          {/* Category cards - Circular with images */}
          {categories.map((category, index) => {
            const imagePath = getCategoryImage(category.name)
            
            return (
              <Link
                key={category.id}
                href={`/products?category=${encodeURIComponent(category.name)}`}
                className="flex flex-col items-center flex-shrink-0 group cursor-pointer transform group-hover:scale-110 transition-all duration-300 ease-out"
              >
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm group-hover:shadow-lg transition-all overflow-hidden p-5 sm:p-6">
                  <div className="relative w-full h-full">
                    <Image
                      src={imagePath}
                      alt={category.name}
                      fill
                      className="object-contain"
                      sizes="(max-width: 640px) 112px, 128px"
                      priority={index < 4}
                    />
                  </div>
                </div>
                <span className="mt-3 text-xs sm:text-sm font-semibold text-[#2c2c34] text-center group-hover:text-[#123926] transition-colors whitespace-nowrap">
                  {category.name}
                </span>
              </Link>
            )
          })}

          {/* Last card - New Products */}
          <Link
            href="/products?filter=new"
            className="flex flex-col items-center flex-shrink-0 group cursor-pointer transform group-hover:scale-110 transition-all duration-300 ease-out"
          >
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-sm group-hover:shadow-lg transition-all overflow-hidden p-5 sm:p-6">
              <div className="relative w-full h-full">
                <Image
                  src="/categories/New products.png"
                  alt="New Products"
                  fill
                  className="object-contain"
                  sizes="(max-width: 640px) 112px, 128px"
                />
              </div>
            </div>
            <span className="mt-3 text-xs sm:text-sm font-semibold text-[#2c2c34] text-center group-hover:text-[#123926] transition-colors whitespace-nowrap">
              New Products
            </span>
          </Link>
        </div>
      </div>
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
