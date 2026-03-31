import { useState, useEffect } from 'react';

export default function Header({ cartCount, setView }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${scrolled ? 'glass-header py-0 border-white/20' : 'bg-transparent py-2 border-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div 
          className="text-2xl font-bold font-display cursor-pointer flex items-center gap-2 group"
          onClick={() => setView('home')}
        >
          <span className="text-2xl transition-transform group-hover:rotate-12">🌌</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            The Boundless Shelf
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 font-display text-[10px] uppercase tracking-[0.2em] font-bold">
          <button onClick={() => setView('home')} className="hover:text-cyan-400 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-cyan-400 hover:after:w-full after:transition-all">Home</button>
          <button onClick={() => {
            setView('home');
            setTimeout(() => document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' }), 100);
          }} className="hover:text-cyan-400 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-cyan-400 hover:after:w-full after:transition-all">Universes</button>
          <button onClick={() => setView('libraries')} className="hover:text-cyan-400 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-cyan-400 hover:after:w-full after:transition-all">Libraries</button>
          <button onClick={() => setView('archives')} className="hover:text-cyan-400 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-cyan-400 hover:after:w-full after:transition-all">Archives</button>
        </nav>
        
        <div className="flex items-center gap-4">
          <button 
            className="relative p-2 hover:bg-white/5 rounded-full transition-all hover:scale-110 active:scale-95 group"
            onClick={() => setView('cart')}
          >
            <span className="text-2xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-gradient-to-tr from-pink-500 to-rose-400 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full pointer-events-none shadow-lg shadow-pink-500/40 animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
