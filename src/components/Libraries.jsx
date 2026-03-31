
export default function Libraries({ setView }) {
  const libraries = [
    { id: 1, name: 'Terra Central Library', location: 'Earth Orbit', books: '12.4M', image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800' },
    { id: 2, name: 'The Martian Archive', location: 'Olympus Mons', books: '4.2M', image: 'https://images.unsplash.com/photo-1519791883288-dc8bd696e667?auto=format&fit=crop&q=80&w=800' },
    { id: 3, name: 'Europa Ice Vault', location: 'Jupiter Moon', books: '1.8M', image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=800' },
    { id: 4, name: 'Andromeda Exchange', location: 'Deep Space', books: '89.0M', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=800' }
  ];

  return (
    <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto z-10 relative">
      <div className="mb-16 text-center">
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-gradient">Galactic Libraries</h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">Connect to the greatest knowledge hubs in the known universe.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
        {libraries.map((lib) => (
          <div key={lib.id} className="glass-panel group relative overflow-hidden rounded-3xl cursor-pointer hover:border-cyan-500/50 transition-all duration-500">
            <div className="h-[300px] overflow-hidden">
               <img src={lib.image} alt={lib.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#07080f] via-[#07080f]/40 to-transparent"></div>
            </div>
            
            <div className="absolute bottom-0 left-0 w-full p-8">
               <div className="text-cyan-400 text-xs font-bold tracking-[0.3em] uppercase mb-2">{lib.location}</div>
               <h3 className="text-3xl font-display font-bold mb-4 text-white group-hover:text-cyan-300 transition-colors">{lib.name}</h3>
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-slate-400">
                     <span className="flex items-center gap-1">📚 {lib.books} Volumes</span>
                     <span className="h-1 w-1 bg-slate-600 rounded-full"></span>
                     <span className="text-green-400 text-[10px] uppercase font-bold tracking-widest">Connected</span>
                  </div>
                  <button className="px-6 py-2 rounded-full border border-white/10 hover:bg-white text-black bg-white/90 font-bold transition-all transform hover:scale-105">
                     Enter System
                  </button>
               </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 text-center">
         <button 
           onClick={() => setView('home')}
           className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 mx-auto uppercase tracking-widest text-xs font-bold"
         >
            ← Return to Main Deck
         </button>
      </div>
    </section>
  );
}
