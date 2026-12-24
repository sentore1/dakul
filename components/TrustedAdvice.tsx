'use client';

const articles = [
  {
    id: 1,
    title: 'The Ultimate Guide to Retinol',
    category: 'Skincare Education',
    image: '/cosmeticdakul.jpg',
    type: 'article',
    duration: '5 min read'
  },
  {
    id: 2,
    title: 'How to Layer Your Skincare Products',
    category: 'Expert Tips',
    image: '/pexels-anfel-lanane-2356529-33362027.jpg',
    type: 'video',
    duration: '3:45'
  },
  {
    id: 3,
    title: 'Best Ingredients for Hyperpigmentation',
    category: 'Concern Solutions',
    image: '/dakulcosmetics.jpg',
    type: 'article',
    duration: '7 min read'
  },
  {
    id: 4,
    title: 'Dr. Joel Schlessinger on Anti-Aging',
    category: 'Dermatologist Q&A',
    image: '/dakul customer support.jpg',
    type: 'video',
    duration: '8:12'
  }
];

export default function TrustedAdvice() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-[#123926] mb-3">
            Trusted Skincare Advice
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Expert guidance from board-certified dermatologists and licensed estheticians
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow group cursor-pointer"
            >
              <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {article.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:bg-white transition-colors">
                      <svg className="w-8 h-8 text-[#123926] ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                  </div>
                )}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700">
                  {article.duration}
                </div>
              </div>
              <div className="p-5">
                <p className="text-xs text-[#123926] font-semibold uppercase tracking-wide mb-2">
                  {article.category}
                </p>
                <h3 className="text-base font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#123926] transition-colors">
                  {article.title}
                </h3>
                <div className="flex items-center text-[#123926] text-sm font-medium group-hover:gap-2 transition-all">
                  <span>Read {article.type === 'video' ? 'More' : 'Article'}</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="px-8 py-3 border-2 border-[#123926] text-[#123926] rounded hover:bg-[#123926] hover:text-white transition-colors font-medium">
            View All Articles & Videos
          </button>
        </div>
      </div>
    </section>
  );
}
