import { useState } from 'react';

export default function ProductDetails({ book, onAddToCart, setView }) {
  const [qty, setQty] = useState(1);

  if (!book) return null;

  return (
    <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <button 
        onClick={() => setView('home')}
        className="mb-8 text-cyan-400 hover:text-cyan-300 font-display flex items-center gap-2 transition-colors"
      >
        <span>←</span> Back to Collection
      </button>

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Book Cover */}
        <div className="w-full aspect-[2/3] max-w-md mx-auto rounded-2xl shadow-[0_30px_60px_rgba(168,85,247,0.2)] floating-anim overflow-hidden relative border border-white/10">
          <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
        </div>

        {/* Details */}
        <div className="space-y-8">
          <div>
            <div className="inline-block px-3 py-1 rounded border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-4">
              {book.category}
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">{book.title}</h1>
            <p className="text-xl text-slate-300 mb-6">by {book.author}</p>
            
            <div className="flex items-center gap-2 text-yellow-500 mb-8">
              <span className="text-lg">{'★'.repeat(Math.floor(book.rating))}</span>
              <span className="text-lg">{'☆'.repeat(5 - Math.floor(book.rating))}</span>
              <span className="text-xl font-bold text-white ml-2">{book.rating}</span>
              <span className="text-slate-400 ml-2">({book.reviews} dimensional reviews)</span>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-xl border border-white/5 space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="text-4xl font-bold">${book.price}</div>
              <div className="text-sm text-slate-400">Available in physical and telepathic formats</div>
            </div>

            <div className="h-px w-full bg-white/10"></div>

            <p className="text-slate-300 leading-relaxed">
              {book.description}
            </p>

            <div className="flex items-center gap-4 pt-4">
              <div className="flex items-center border border-white/20 rounded-lg overflow-hidden glass-panel h-12">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-12 h-full flex items-center justify-center text-xl hover:bg-white/10 transition-colors"
                >−</button>
                <div className="w-12 h-full flex items-center justify-center font-bold text-lg border-x border-white/10">{qty}</div>
                <button 
                  onClick={() => setQty(qty + 1)}
                  className="w-12 h-full flex items-center justify-center text-xl hover:bg-white/10 transition-colors"
                >+</button>
              </div>

              <button 
                onClick={() => {
                  onAddToCart(book, qty);
                  setView('cart');
                }}
                className="flex-1 btn-primary h-12 rounded-lg font-bold tracking-wide uppercase shadow-lg shadow-purple-500/20"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
