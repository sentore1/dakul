'use client';

import Image from 'next/image';

export default function TwoColumnPromos() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6">
          {/* HSA/FSA Card */}
          <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-[#f0f4f8] to-[#e8ecf4]">
            <div className="grid md:grid-cols-2 h-full">
              {/* Left: Text Content */}
              <div className="relative z-10 p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl font-serif text-[#123926] mb-4">
                  Use Your HSA/FSA<br />Benefits
                </h3>
                <p className="text-gray-700 mb-6 max-w-md">
                  Shop eligible skincare products and maximize your healthcare savings with HSA and FSA cards.
                </p>
                <button className="px-6 py-3 bg-[#123926] text-white rounded hover:bg-[#1a4d33] transition-colors w-fit">
                  Shop Eligible Items
                </button>
              </div>
              
              {/* Right: Image */}
              <div className="relative h-64 md:h-full min-h-[300px]">
                <Image
                  src="/cosmeticdakul.jpg"
                  alt="HSA/FSA Eligible Products"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* SkinMedica Promo Card */}
          <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-[#f6e7f0] to-[#fdf5f9]">
            <div className="grid md:grid-cols-2 h-full">
              {/* Left: Text Content */}
              <div className="relative z-10 p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl font-serif text-[#123926] mb-4">
                  Save on SkinMedica®<br />Best Sellers
                </h3>
                <p className="text-gray-700 mb-6 max-w-md">
                  Discover physician-strength formulas trusted by dermatologists worldwide. Limited time offers.
                </p>
                <button className="px-6 py-3 bg-[#123926] text-white rounded hover:bg-[#1a4d33] transition-colors w-fit">
                  Shop SkinMedica
                </button>
              </div>
              
              {/* Right: Image */}
              <div className="relative h-64 md:h-full min-h-[300px]">
                <Image
                  src="/dakulcosmetics.jpg"
                  alt="SkinMedica Products"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
