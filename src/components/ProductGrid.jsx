import { CATEGORIES, BOOKS } from '../data';
import { useState } from 'react';

export default function ProductGrid({ onAddToCart, setView, setSelectedBook }) {
  const [activeCategory, setActiveCategory] = useState(null);

  const filteredBooks = activeCategory 
    ? BOOKS.filter(b => b.category === activeCategory)
    : BOOKS;

  const handleBookClick = (book) => {
    setSelectedBook(book);
    setView('details');
  };

  return (
    <section id="shop-section" className="py-20 px-6 max-w-7xl mx-auto z-10 relative">
      <div className="mb-12 text-center text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Cosmic Collection</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Browse our anti-gravity curated selection across the universes.</p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-3 justify-center mb-16">
        <button 
          onClick={() => setActiveCategory(null)}
          className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors ${activeCategory === null ? 'bg-purple-500 border-purple-500 text-white' : 'border-white/10 text-slate-300 hover:border-white/30'}`}
        >
          All Universes
        </button>
        {CATEGORIES.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors ${activeCategory === cat ? 'bg-cyan-500 border-cyan-500 text-black' : 'border-white/10 text-slate-300 hover:border-white/30'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredBooks.map((book, i) => (
          <div 
            key={book.id} 
            className="glass-panel p-4 rounded-xl cursor-pointer group flex flex-col"
            onClick={() => handleBookClick(book)}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {/* Book Cover */}
            <div className="w-full aspect-[2/3] rounded-lg overflow-hidden mb-4 transition-transform duration-500 group-hover:-translate-y-4 group-hover:shadow-[0_20px_40px_rgba(168,85,247,0.3)] relative">
               <img src={book.image} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent pointer-events-none"></div>
            </div>
            
            {/* Book Info */}
            <div className="flex-1 flex flex-col">
              <div className="text-xs text-cyan-400 font-semibold uppercase tracking-wider mb-1">{book.category}</div>
              <h4 className="font-display font-bold text-lg leading-tight mb-1 text-white group-hover:text-purple-300 transition-colors">{book.title}</h4>
              <p className="text-slate-400 text-sm mb-3">by {book.author}</p>
              
              <div className="flex items-center gap-1 mb-4 text-yellow-500 text-xs">
                {'★'.repeat(Math.floor(book.rating))}
                {'☆'.repeat(5 - Math.floor(book.rating))}
                <span className="text-slate-400 ml-1">({book.reviews})</span>
              </div>
              
              <div className="mt-auto flex items-center justify-between">
                <span className="text-xl font-bold">${book.price}</span>
                <button 
                  onClick={(e) => { e.stopPropagation(); onAddToCart(book); }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-purple-500 hover:border-purple-500 transition-all"
                >
                  🛒
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredBooks.length === 0 && (
        <div className="text-center text-slate-400 py-12">
          No books found in this sector of the galaxy.
        </div>
      )}
    </section>
  );
}
