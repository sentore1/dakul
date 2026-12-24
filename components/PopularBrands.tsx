'use client';

import Image from 'next/image';

const brands = [
  { 
    name: '3CE', 
    logo: '/brand/3CE.jpg'
  },
  { 
    name: 'Burberry', 
    logo: '/brand/burberry-logo-png_seeklogo-318144.png'
  },
  { 
    name: 'Caudalie', 
    logo: '/brand/caudalie-logo-png_seeklogo-482863.png'
  },
  { 
    name: 'Chanel', 
    logo: '/brand/chanel-logo-png_seeklogo-29027.png'
  },
  { 
    name: 'Dermalogica', 
    logo: '/brand/dermalogica-logo-brand-page.jpg'
  },
  { 
    name: 'Drunk Elephant', 
    logo: '/brand/drunk-elephant-logo-png_seeklogo-613798.png'
  },
  { 
    name: 'Kiehl\'s', 
    logo: '/brand/kiehls-logo-black-and-white.png'
  },
  { 
    name: 'Lancôme', 
    logo: '/brand/lancome-logo-png_seeklogo-82024.png'
  },
  { 
    name: 'Rom&nd', 
    logo: '/brand/romand_logo_300x300-2.png'
  },
  { 
    name: 'Shu Uemura', 
    logo: '/brand/shu-uemura-logo-png-transparent.png'
  },
  { 
    name: 'SK-II', 
    logo: '/brand/sk-ii-logo-png-transparent.png'
  },
  { 
    name: 'Tatcha', 
    logo: '/brand/tatcha-logo-png_seeklogo-429001.png'
  }
];

export default function PopularBrands() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-[#123926] mb-3">
            Shop Popular Brands
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover physician-strength skincare from the brands trusted by dermatologists worldwide
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {brands.map((brand) => (
            <button
              key={brand.name}
              className="aspect-square bg-white border-2 border-gray-200 rounded-lg hover:border-[#123926] hover:shadow-md transition-all duration-200 flex items-center justify-center p-6 group"
              aria-label={`Shop ${brand.name}`}
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  width={120}
                  height={60}
                  className="object-contain max-w-full max-h-full grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </button>
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="px-8 py-3 border-2 border-[#123926] text-[#123926] rounded hover:bg-[#123926] hover:text-white transition-colors">
            View All Brands
          </button>
        </div>
      </div>
    </section>
  );
}
