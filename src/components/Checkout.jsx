import { useState } from 'react';

export default function Checkout({ cart, setView, clearCart }) {
  const [complete, setComplete] = useState(false);
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0) * 1.08;

  const handleSubmit = (e) => {
    e.preventDefault();
    setComplete(true);
    // Real app would process payment here
  };

  if (complete) {
    return (
      <section className="pt-32 pb-20 px-6 max-w-2xl mx-auto min-h-screen text-center flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-cyan-500 rounded-full flex items-center justify-center text-4xl shadow-[0_0_50px_rgba(34,211,238,0.5)] mb-8 floating-anim">
          ✓
        </div>
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Coordinates Locked</h1>
        <p className="text-xl text-slate-300 mb-8 max-w-md mx-auto">
          Your transmission was successful. Your knowledge crystals will be beamed to you shortly.
        </p>
        <button 
          onClick={() => {
            clearCart();
            setView('home');
          }}
          className="btn-primary px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:scale-105 transition-transform"
        >
          Return to Base
        </button>
      </section>
    );
  }

  return (
    <section className="pt-32 pb-20 px-6 max-w-4xl mx-auto min-h-screen">
      <button 
        onClick={() => setView('cart')}
        className="mb-8 text-cyan-400 hover:text-cyan-300 font-display flex items-center gap-2 transition-colors"
      >
        <span>←</span> Back to Cart
      </button>

      <h1 className="text-4xl font-display font-bold mb-8">Checkout Sector</h1>

      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="glass-panel p-6 rounded-2xl">
            <h2 className="text-xl font-bold mb-6 font-display border-b border-white/10 pb-4">Transmission Info</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-2 uppercase tracking-wide">Full Designation</label>
                <input required type="text" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Jane Doe" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-2 uppercase tracking-wide">Email</label>
                  <input required type="email" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="jane@earth.com" />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2 uppercase tracking-wide">Comlink</label>
                  <input required type="tel" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="+1 555..." />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl">
            <h2 className="text-xl font-bold mb-6 font-display border-b border-white/10 pb-4">Receiving Coordinates</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-2 uppercase tracking-wide">Planetary Address</label>
                <input required type="text" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="123 Orbit Lane" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-2 uppercase tracking-wide">Sector/City</label>
                  <input required type="text" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="Neo Tokyo" />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2 uppercase tracking-wide">Zone Code</label>
                  <input required type="text" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="10001" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="glass-panel p-6 rounded-2xl sticky top-32">
            <h2 className="text-xl font-bold mb-6 font-display border-b border-white/10 pb-4">Payment Core</h2>
            
            <div className="space-y-3 mb-8 text-sm">
              <label className="flex items-center gap-3 p-3 rounded-lg border border-purple-500/50 bg-purple-500/10 cursor-pointer">
                <input type="radio" name="payment" defaultChecked className="text-purple-500" />
                <span className="font-bold">Inter-Galactic Credit Card</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-lg border border-white/10 hover:border-white/30 cursor-pointer transition-colors">
                <input type="radio" name="payment" className="text-cyan-500" />
                <span>Quantum Sync (UPI)</span>
              </label>
              <label className="flex items-center gap-3 p-3 rounded-lg border border-white/10 hover:border-white/30 cursor-pointer transition-colors">
                <input type="radio" name="payment" className="text-pink-500" />
                <span>Cash on Delivery</span>
              </label>
            </div>

            <button type="submit" className="w-full btn-cyan py-4 rounded-xl font-bold uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(34,211,238,0.4)] relative overflow-hidden group">
              <span className="relative z-10">Confirm Beam Protocol - ${total.toFixed(2)}</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
