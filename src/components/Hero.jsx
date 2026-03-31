export default function Hero({ onShopNow }) {
  return (
    <section className="relative pt-32 pb-20 px-6 min-h-[70vh] flex items-center overflow-hidden">
      {/* Decorative cosmic background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 z-10">
          <div className="inline-block px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm font-semibold tracking-wide uppercase">
            Defy the laws of physics
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-display leading-[1.1]">
            Where Stories <br/>
            <span className="text-gradient">Defy Gravity</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 max-w-lg leading-relaxed">
            Discover a universe of knowledge. The Boundless Shelf brings you an immersive reading experience from the depths of space right to your screen.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={onShopNow}
              className="btn-cyan px-8 py-3.5 rounded-full text-base font-display uppercase tracking-wider"
            >
              Shop Now
            </button>
            <button 
              onClick={onShopNow}
              className="px-8 py-3.5 rounded-full text-base font-display uppercase tracking-wider border border-white/20 hover:bg-white/5 transition-colors"
            >
              Explore Collection
            </button>
          </div>
        </div>
        
        <div className="relative h-[400px] w-full hidden md:block z-10 perspective-1000">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 bg-gradient-to-br from-purple-500 to-indigo-800 rounded-lg shadow-2xl floating-anim border border-white/10 overflow-hidden flex items-center justify-center">
             <div className="text-white/30 text-6xl">📖</div>
          </div>
          <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-48 h-64 bg-gradient-to-br from-cyan-500 to-blue-800 rounded-lg shadow-2xl floating-anim border border-white/10 opacity-70" style={{'--duration': '8s', animationDelay: '1s'}}></div>
          <div className="absolute top-2/3 right-1/4 w-40 h-56 bg-gradient-to-br from-pink-500 to-rose-800 rounded-lg shadow-2xl floating-anim border border-white/10 opacity-60" style={{'--duration': '5s', animationDelay: '2s'}}></div>
        </div>
      </div>
    </section>
  );
}
