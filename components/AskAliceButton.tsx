'use client'

import { useState } from 'react'
import { Sparkles } from 'lucide-react'

export default function AskAliceButton() {
  const [isHovered, setIsHovered] = useState(false)

  const handleClick = () => {
    // Add your chat functionality here
    // For example: open chat modal, redirect to chat page, etc.
    alert('Ask Alice chat feature - integrate with your chat system here!')
  }

  return (
    <div className="fixed left-6 bottom-6 z-50">
      <button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative bg-[#3d3d7a] hover:bg-[#4a4a8f] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-105 px-6 py-3.5 flex items-center gap-3"
        style={{ backgroundColor: '#3d3d7a' }}
        aria-label="Ask Alice for help"
      >
        {/* Text */}
        <div className="flex flex-col items-start leading-tight">
          <span className="text-xs font-normal opacity-90">Need help?</span>
          <span className="text-base font-semibold">Ask Alice</span>
        </div>

        {/* Sparkles Icon */}
        <div className="relative">
          {/* Large sparkle */}
          <Sparkles 
            className={`w-6 h-6 transition-all duration-300 ${isHovered ? 'rotate-12 scale-110' : ''}`} 
            fill="currentColor"
            strokeWidth={0}
          />
          
          {/* Small sparkle decorations */}
          <div className={`absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full transition-all duration-300 ${isHovered ? 'scale-125' : 'scale-100'}`}></div>
          <div className={`absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 bg-white rounded-full transition-all duration-300 ${isHovered ? 'scale-125' : 'scale-100'}`}></div>
        </div>
      </button>
    </div>
  )
}
