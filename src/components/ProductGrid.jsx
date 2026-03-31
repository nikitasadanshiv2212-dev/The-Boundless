import { CATEGORIES, BOOKS } from '../data';
import { useState } from 'react';

export default function ProductGrid({ onAddToCart, setView, setSelectedBook }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBooks = BOOKS.filter(b => {
    const matchesCategory = activeCategory ? b.category === activeCategory : true;
    const matchesSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPicks = BOOKS.filter(b => [1, 30, 31, 33, 42].includes(b.id));

  const handleBookClick = (book) => {
    setSelectedBook(book);
    setView('details');
  };

  return (
    <section id="shop-section" className="py-20 px-6 max-w-7xl mx-auto z-10 relative">
      <div className="mb-12 text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 tracking-tight">Cosmic Collection</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">Browse our anti-gravity curated selection across the universes.</p>
      </div>

      {/* Featured Section */}
      <div className="mb-20">
        <div className="flex items-center gap-3 mb-8">
           <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-purple-500/30"></div>
           <h3 className="text-sm font-display uppercase tracking-[0.2em] text-purple-400 font-bold whitespace-nowrap px-4">Celestial Picks</h3>
           <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-purple-500/30"></div>
        </div>
        
        <div className="flex overflow-x-auto gap-8 pb-8 no-scrollbar scroll-smooth">
          {featuredPicks.map((book) => (
             <div 
               key={`featured-${book.id}`}
               className="min-w-[280px] md:min-w-[320px] glass-panel p-6 rounded-2xl cursor-pointer group hover:-translate-y-2 transition-all duration-500 flex items-center gap-6"
               onClick={() => handleBookClick(book)}
             >
                <div className="w-24 h-36 flex-shrink-0 rounded-lg shadow-xl shadow-purple-500/10 overflow-hidden group-hover:scale-105 transition-transform">
                   <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
                </div>
                <div>
                   <div className="text-[10px] text-cyan-400 font-bold tracking-widest uppercase mb-1">{book.category}</div>
                   <h4 className="font-display font-bold text-lg mb-1 leading-tight group-hover:text-purple-300 transition-colors line-clamp-2">{book.title}</h4>
                   <p className="text-slate-400 text-xs mb-3 italic">by {book.author}</p>
                   <div className="text-purple-300 font-bold text-lg">${book.price}</div>
                </div>
             </div>
          ))}
        </div>
      </div>

      {/* Search & Filters */}
      <div className="mb-16 space-y-8">
        <div className="max-w-2xl mx-auto relative group">
           <div className="absolute inset-0 bg-cyan-500/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none rounded-full"></div>
           <input 
             type="text" 
             placeholder="Search by title, author, or galaxy..." 
             className="w-full bg-white/5 border border-white/10 rounded-full px-12 py-4 text-white focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all text-lg placeholder-slate-500 relative z-10"
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
           />
           <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-xl pointer-events-none z-10">🔍</div>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <button 
            onClick={() => setActiveCategory(null)}
            className={`px-5 py-2.5 rounded-full border text-sm font-medium transition-all ${activeCategory === null ? 'bg-purple-600 border-purple-600 text-white shadow-lg shadow-purple-600/30' : 'border-white/10 text-slate-400 hover:border-white/30 hover:text-white'}`}
          >
            All Universes
          </button>
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full border text-sm font-medium transition-all ${activeCategory === cat ? 'bg-cyan-600 border-cyan-600 text-black shadow-lg shadow-cyan-600/30' : 'border-white/10 text-slate-400 hover:border-white/30 hover:text-white'}`}
            >
              {cat}
            </button>
          ))}
        </div>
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
