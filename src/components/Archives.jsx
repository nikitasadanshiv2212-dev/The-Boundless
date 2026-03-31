
export default function Archives({ setView }) {
  const artifacts = [
    { id: 1, name: 'The Gutenberg Bible Original Codex', year: '1450s', origin: 'Germany', books: '1', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800' },
    { id: 2, name: 'The Voynich Manuscript Digital Twin', year: '15th Century', origin: 'Central Europe', books: '1', image: 'https://images.unsplash.com/photo-1449491508611-306915004149?auto=format&fit=crop&q=80&w=800' },
    { id: 3, name: 'The Original Declaration of Independence', year: '1776', origin: 'United States', books: '1', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800' },
    { id: 4, name: 'The Magna Carta Original v1', year: '1215', origin: 'England', books: '1', image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800' }
  ];

  return (
    <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto z-10 relative">
      <div className="mb-16 text-center">
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-gradient">Rare Archives</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed italic">Restricted access to the foundation of human civilization.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {artifacts.map((art) => (
          <div key={art.id} className="glass-panel group relative overflow-hidden rounded-2xl cursor-pointer hover:border-purple-500/50 transition-all duration-500 flex flex-col items-center p-8 bg-[#0a0a14] border-white/5">
            <div className="w-full aspect-[3/4] mb-6 rounded-lg shadow-2xl relative">
               <img src={art.image} alt={art.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 rounded-lg filter sepia" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#07080f] via-transparent to-transparent"></div>
               <div className="absolute top-2 right-2 px-3 py-1 bg-purple-600/90 text-white text-[10px] uppercase font-bold tracking-widest rounded-full animate-pulse shadow-lg shadow-purple-500/40">Restricted</div>
            </div>
            
            <div className="text-center">
               <div className="text-purple-400 text-[10px] font-bold tracking-[0.3em] uppercase mb-1">{art.origin} • {art.year}</div>
               <h3 className="text-xl font-display font-bold mb-4 text-white hover:text-purple-300 transition-colors">{art.name}</h3>
               <button className="w-full px-6 py-2.5 rounded-full border border-white/10 hover:border-purple-500 hover:text-purple-300 transition-all text-xs uppercase tracking-[0.2em] font-bold">
                  Request Access
               </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-24 text-center p-12 glass-panel border-dashed border-2 border-white/5 rounded-3xl max-w-2xl mx-auto relative group flex items-center gap-12 text-left">
         <div className="text-5xl group-hover:scale-125 transition-transform">🕰️</div>
         <div>
            <h4 className="text-xl font-display font-bold text-white mb-2 uppercase tracking-[0.1em]">The Vault of Infinity</h4>
            <p className="text-slate-500 text-sm italic mb-4">Deep within the core of the library lies the vault of infinite knowledge... Where every digital record ever created is preserved for eternity.</p>
            <button 
              onClick={() => setView('home')}
              className="text-cyan-400 hover:underline transition-all uppercase tracking-widest text-[10px] font-bold"
            >
               ← Exit to Main Deck
            </button>
         </div>
      </div>
    </section>
  );
}
