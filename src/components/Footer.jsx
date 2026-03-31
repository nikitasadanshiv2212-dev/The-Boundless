export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-black/40 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <div className="text-2xl font-bold font-display mb-4 flex items-center gap-2">
            <span>🌌</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
              The Boundless Shelf
            </span>
          </div>
          <p className="text-slate-400 max-w-sm mb-6">
            An anti-gravity themed digital bookstore pushing the boundaries of spatial commerce and immersive reading experiences.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">𝕏</a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">📷</a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">📘</a>
          </div>
        </div>
        
        <div>
          <h4 className="font-display font-semibold text-lg mb-4 text-white">Contact</h4>
          <ul className="space-y-3 text-slate-400 text-sm">
            <li className="flex items-start gap-2">
              <span>📍</span> 123 Infinity Loop, Knowledge City, Earth
            </li>
            <li className="flex items-center gap-2">
              <span>📧</span> hello@boundless-shelf.com
            </li>
            <li className="flex items-center gap-2">
              <span>📞</span> +1 (800) DEF-GRAV
            </li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-display font-semibold text-lg mb-4 text-white">Quick Links</h4>
          <ul className="space-y-2 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-cyan-400">About Us</a></li>
            <li><a href="#" className="hover:text-cyan-400">Careers</a></li>
            <li><a href="#" className="hover:text-cyan-400">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-cyan-400">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} The Boundless Shelf. All rights reserved across the multiverse.</p>
      </div>
    </footer>
  );
}
