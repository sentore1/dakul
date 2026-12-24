'use client';

const newProducts = [
  {
    id: 1,
    name: 'Vitamin C Brightening Serum',
    brand: 'SkinCeuticals',
    price: 169.00,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop',
    badge: 'NEW'
  },
  {
    id: 2,
    name: 'Hydrating B5 Gel',
    brand: 'SkinCeuticals',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
    badge: 'NEW'
  },
  {
    id: 3,
    name: 'Retinol Complex Night Cream',
    brand: 'PCA SKIN',
    price: 112.00,
    image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=400&fit=crop',
    badge: 'NEW'
  },
  {
    id: 4,
    name: 'Peptide Renewal Serum',
    brand: 'Alastin',
    price: 195.00,
    image: 'https://images.unsplash.com/photo-1620916297182-cc5f1e9c0b79?w=400&h=400&fit=crop',
    badge: 'NEW'
  }
];

export default function NewArrivals() {
  return (
    <section className="py-16 bg-[#f6e7f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Intro Card */}
          <div className="lg:col-span-1 bg-white rounded-lg p-8 flex flex-col justify-center shadow-sm">
            <div className="mb-4">
              <svg className="w-12 h-12 text-[#123926]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
              </svg>
            </div>
            <h2 className="text-3xl font-serif text-[#123926] mb-3">
              New<br />Arrivals
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Discover the latest innovations in clinical skincare
            </p>
            <button className="px-6 py-2 border-2 border-[#123926] text-[#123926] rounded hover:bg-[#123926] hover:text-white transition-colors text-sm font-medium">
              Shop All New
            </button>
          </div>

          {/* Product Cards */}
          <div className="lg:col-span-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {newProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-square bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2 right-2 bg-[#123926] text-white text-xs font-bold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                    {product.brand}
                  </p>
                  <h3 className="text-sm font-medium text-gray-900 mb-3 line-clamp-2 min-h-[2.5rem]">
                    {product.name}
                  </h3>
                  <p className="text-lg font-semibold text-[#123926]">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
