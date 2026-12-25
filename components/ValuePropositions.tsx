'use client'

import { useState } from 'react'
import Link from 'next/link'
import AliceChat from './AliceChat'

interface ValueProp {
  icon: React.ReactNode
  title: string
  description: string
  linkText: string
  linkHref: string
  onClick?: () => void
}

export default function ValuePropositions() {
  const [chatOpen, setChatOpen] = useState(false)

  const valueProps: ValueProp[] = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path d="M1 3h15v13H1z" />
          <path d="M16 8h4l3 4v4h-7V8z" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
          <path d="M8 18.5h8" />
        </svg>
      ),
      title: 'Free 2-3 Day Shipping',
      description: 'Free shipping on all Rwanda orders over 300k RWF.',
      linkText: 'Learn More',
      linkHref: '/shipping'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h3l3 3 3-3h7a2 2 0 002-2V9a2 2 0 00-2-2z" />
          <path d="M8 12h.01M12 12h.01M16 12h.01" strokeLinecap="round" strokeWidth="2" />
        </svg>
      ),
      title: 'Expert Customer Care',
      description: 'Advice from licensed skin care specialists.',
      linkText: 'Ask Alice',
      linkHref: '#',
      onClick: () => setChatOpen(true)
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
          <path d="M9 2h6v3H9z" />
          <path d="M10 5h4v2l1.5 2H8.5L10 7V5z" />
          <rect x="7" y="9" width="10" height="12" rx="2" />
          <path d="M10 13h4" />
          <path d="M10 16h4" />
        </svg>
      ),
      title: 'Auto-Replenishment',
      description: 'Save up to 20% on scheduled favorites.',
      linkText: 'Learn More',
      linkHref: '/rewards'
    }
  ]

  return (
    <>
    <section className="bg-[#f7f8fa] py-6 border-b border-[#e8ecf4]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {valueProps.map((prop, index) => (
          <div
            key={index}
            className="bg-white rounded-[4px] p-5 flex items-center gap-4 hover:shadow-sm transition-shadow"
          >
            <div className="w-14 h-14 rounded-full bg-[#f7f8fa] flex items-center justify-center text-[#123926] shrink-0">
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

    <AliceChat isOpen={chatOpen} onClose={() => setChatOpen(false)} />
  </>
  )
}
