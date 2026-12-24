'use client'

import { useState } from 'react'
import Image from 'next/image'

interface SimpleProductImageProps {
  src: string
  alt: string
  className?: string
  priority?: boolean
}

/**
 * Simple, clean product image component inspired by premium cosmetics websites
 * - Clean white background
 * - Smooth hover effects
 * - Fallback to placeholder on error
 * - Optimized loading
 */
export default function SimpleProductImage({ 
  src, 
  alt, 
  className = '',
  priority = false 
}: SimpleProductImageProps) {
  const [imageError, setImageError] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)

  // Clean fallback image for cosmetics
  const fallbackImage = 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop'

  const imageUrl = !imageError && src ? src : fallbackImage

  return (
    <div className={`relative bg-white overflow-hidden ${className}`}>
      {/* Loading skeleton */}
      {imageLoading && (
        <div className="absolute inset-0 bg-gray-100 animate-pulse" />
      )}
      
      {/* Product Image */}
      <img
        src={imageUrl}
        alt={alt}
        className="w-full h-full object-contain transition-opacity duration-300"
        style={{ opacity: imageLoading ? 0 : 1 }}
        onLoad={() => setImageLoading(false)}
        onError={() => {
          setImageError(true)
          setImageLoading(false)
        }}
        loading={priority ? 'eager' : 'lazy'}
      />
    </div>
  )
}
