export default function Hero({ onShopNow }) {
  return (
    <section className="relative pt-32 pb-20 px-6 min-h-[85vh] flex items-center overflow-hidden">
      {/* --- VIDEO BACKGROUND --- */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full object-cover opacity-60"
        >
          <source src="https://media.pixverse.ai/pixverse%2Fmp4%2Fmedia%2Fweb%2Fori%2Fd6e024eb-a3a2-42f7-bc27-4240112e673b_seed99654272.mp4" type="video/mp4" />
        </video>
        {/* Deep space overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/40 to-slate-950/90"></div>
      </div>
      
      <div className="max-w-4xl mx-auto w-full relative z-10 text-center">
        <div className="space-y-8">
          <div className="inline-block px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm font-semibold tracking-wide uppercase">
            Defy the laws of physics
          </div>
          
          <h1 className="text-5xl md:text-8xl font-bold font-display leading-[1.1]">
            Where Stories <br/>
            <span className="text-gradient">Defy Gravity</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Discover a universe of knowledge. The Boundless Shelf brings you an immersive reading experience from the depths of space right to your screen.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <button 
              onClick={onShopNow}
              className="btn-cyan px-10 py-4 rounded-full text-base font-display uppercase tracking-wider shadow-lg shadow-cyan-500/20"
            >
              Shop Now
            </button>
            <button 
              onClick={onShopNow}
              className="px-10 py-4 rounded-full text-base font-display uppercase tracking-wider border border-white/20 hover:bg-white/5 transition-colors"
            >
              Explore Collection
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
