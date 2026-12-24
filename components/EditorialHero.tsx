'use client'

import Link from 'next/link'
import Image from 'next/image'

interface EditorialHeroProps {
  title?: string
  subtitle?: string
  ctaText?: string
  ctaLink?: string
}

export default function EditorialHero({
  title = 'Our holiday gift to you',
  subtitle = "'Tis the season for giving, and we have something special for you! Right now, receive a free $125 Obagi Full-Size REBALANCE Skin Barrier Recovery Cream with $150 purchase.",
  ctaText = 'Shop Now',
  ctaLink = '#products'
}: EditorialHeroProps) {
  return (
    <section id="hero" className="w-full bg-white border-b border-[#e8ecf4]">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 min-h-[420px] lg:min-h-[480px]">
        {/* Left: Holiday Product Composition */}
        <div className="relative overflow-hidden flex items-center justify-center min-h-[340px]">
          {/* Hero Image */}
          <div className="relative w-full h-full">
            <Image
              src="/fw.jpeg"
              alt="Featured Product"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Right: Clean White Editorial Panel */}
        <div className="relative bg-white flex flex-col justify-center px-6 sm:px-14 lg:px-20 py-12 lg:py-16">
          <div className="max-w-lg">
            <h1 className="font-serif text-4xl sm:text-[48px] leading-[1.12] text-[#123926] font-medium">
              {title}
            </h1>
            <p className="mt-5 text-[17px] sm:text-[18px] leading-relaxed text-[#4b5060]">
              {subtitle}
            </p>
            <div className="mt-8">
              <Link
                href={ctaLink}
                className="inline-flex items-center justify-center px-7 py-3 text-[13px] font-semibold text-[#123926] bg-white border border-[#123926] rounded-[4px] hover:bg-[#123926] hover:text-white transition-colors"
              >
                {ctaText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
