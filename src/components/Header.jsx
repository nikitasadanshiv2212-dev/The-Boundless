export default function Header({ cartCount, setView }) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 glass-header border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="text-2xl font-bold font-display cursor-pointer flex items-center gap-2"
          onClick={() => setView('home')}
        >
          <span className="text-xl">🌌</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            The Boundless Shelf
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 font-display text-sm uppercase tracking-wider">
          <button onClick={() => setView('home')} className="hover:text-cyan-400 transition-colors">Home</button>
          <button onClick={() => setView('home')} className="hover:text-cyan-400 transition-colors">Categories</button>
          <button className="hover:text-cyan-400 transition-colors">About</button>
          <button className="hover:text-cyan-400 transition-colors">Contact</button>
        </nav>
        
        <div className="flex items-center gap-4">
          <button 
            className="relative p-2 hover:bg-white/5 rounded-full transition-colors"
            onClick={() => setView('cart')}
          >
            <span className="text-xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-pink-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full pointer-events-none">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
