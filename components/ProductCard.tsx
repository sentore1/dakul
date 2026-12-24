'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { formatPrice } from '../lib/currency'
import SimpleProductImage from './SimpleProductImage'

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  currency?: string
  slug?: string
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleClick = () => {
    setLoading(true)
    router.push(`/products/${product.slug || product.id}`)
  }

  return (
    <div className="group cursor-pointer" onClick={handleClick}>
      {/* Card Container - Clean & Simple */}
      <div className="bg-white overflow-hidden transition-all duration-300 relative">
        {/* Loading Overlay */}
        {loading && (
          <div className="absolute inset-0 bg-white/90 flex items-center justify-center z-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          </div>
        )}
        
        {/* Product Image - Square aspect ratio for clean grid */}
        <div className="aspect-square bg-white relative overflow-hidden">
          <SimpleProductImage
            src={product.image}
            alt={product.name}
            className="group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        </div>

        {/* Product Info - Minimal & Clean */}
        <div className="p-4 bg-white">
          {/* Category Label */}
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 font-light">
            {product.category}
          </p>
          
          {/* Product Name */}
          <h3 className="text-sm font-normal text-gray-900 mb-2 line-clamp-2 leading-relaxed">
            {product.name}
          </h3>
          
          {/* Price */}
          <p className="text-base text-gray-900 font-light">
            {formatPrice(product.price, product.currency)}
          </p>
        </div>
      </div>
    </div>
  )
}
