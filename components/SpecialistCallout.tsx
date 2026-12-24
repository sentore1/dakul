'use client';

import Image from 'next/image';

export default function SpecialistCallout() {
  return (
    <section className="py-16 bg-gradient-to-r from-[#123926] to-[#1a4d33]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
          {/* Customer Support Image */}
          <div className="flex-shrink-0">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden">
              <Image
                src="/dakul customer support.jpg"
                alt="Customer Support Specialist"
                width={128}
                height={128}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-3">
              Have Questions About Your Skin?
            </h2>
            <p className="text-blue-100 mb-6 text-lg">
              Chat with our licensed skincare specialists for personalized product recommendations and expert advice.
            </p>
            <button className="px-8 py-3 bg-white text-[#123926] rounded-full font-semibold hover:bg-blue-50 transition-colors inline-flex items-center gap-2 group">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span>Ask a Specialist</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
