'use client'

import { Truck, MessageCircle, RefreshCw } from 'lucide-react'
import Link from 'next/link'

interface ValueProp {
  icon: React.ReactNode
  title: string
  description: string
  linkText: string
  linkHref: string
  onClick?: () => void
}

export default function ValuePropositions() {
  const handleAskLucy = () => {
    alert('Ask Lucy AI Assistant - Connect with a licensed skincare specialist for personalized product recommendations.')
  }

  const valueProps: ValueProp[] = [
    {
      icon: (
        <Truck className="w-5 h-5" strokeWidth={1.7} />
      ),
      title: 'Free 2-3 Day Shipping',
      description: 'No minimums required on all U.S. orders.',
      linkText: 'Learn More',
      linkHref: '#products'
    },
    {
      icon: (
        <MessageCircle className="w-5 h-5" strokeWidth={1.7} />
      ),
      title: 'Expert Customer Care',
      description: 'Advice from licensed skin care specialists.',
      linkText: 'Ask Lucy',
      linkHref: '#',
      onClick: handleAskLucy
    },
    {
      icon: (
        <RefreshCw className="w-5 h-5" strokeWidth={1.7} />
      ),
      title: 'Auto-Replenishment',
      description: 'Save up to 20% on scheduled favorites.',
      linkText: 'Learn More',
      linkHref: '#products'
    }
  ]

  return (
    <section className="bg-[#f7f8fa] py-6 border-b border-[#e8ecf4]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {valueProps.map((prop, index) => (
          <div
            key={index}
            className="bg-white border border-[#e8ecf4] rounded-[4px] p-5 flex items-center gap-4 hover:shadow-sm transition-shadow"
          >
            <div className="w-10 h-10 rounded-full bg-[#f7f8fa] flex items-center justify-center text-[#123926] shrink-0">
              {prop.icon}
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#123926]">{prop.title}</p>
              <p className="text-xs text-[#666a73] mt-0.5">{prop.description}</p>
              {prop.onClick ? (
                <button
                  onClick={prop.onClick}
                  className="text-[11px] font-medium text-[#123926] underline underline-offset-2 mt-1 inline-block hover:opacity-80 transition-opacity"
                >
                  {prop.linkText}
                </button>
              ) : (
                <Link
                  href={prop.linkHref}
                  className="text-[11px] font-medium text-[#123926] underline underline-offset-2 mt-1 inline-block hover:opacity-80 transition-opacity"
                >
                  {prop.linkText}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
