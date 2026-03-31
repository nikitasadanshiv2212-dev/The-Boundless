export default function Cart({ cart, updateQty, removeFromCart, setView }) {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
      <h1 className="text-4xl font-display font-bold mb-8 flex items-center gap-4">
        <span>Cart</span>
        <span className="text-lg bg-pink-500 text-white w-8 h-8 rounded-full flex items-center justify-center">
          {cart.reduce((s, i) => s + i.qty, 0)}
        </span>
      </h1>

      {cart.length === 0 ? (
        <div className="glass-panel p-16 text-center rounded-2xl">
          <div className="text-6xl mb-6 opacity-50">🛸</div>
          <h2 className="text-2xl font-bold mb-4">Your cart is drifting in space.</h2>
          <p className="text-slate-400 mb-8">It seems you haven't added any books to your cart yet.</p>
          <button 
            onClick={() => setView('home')}
            className="btn-cyan px-8 py-3 rounded-full font-bold uppercase tracking-wide"
          >
            Explore the Galaxy
          </button>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map(item => (
              <div key={item.id} className="glass-panel p-4 md:p-6 rounded-2xl flex flex-col md:flex-row gap-6 relative group">
                {/* Tiny Cover */}
                <div className="w-24 aspect-[2/3] shrink-0 rounded-lg overflow-hidden relative border border-white/10">
                   <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold font-display text-white mb-1 pr-8">{item.title}</h3>
                    <p className="text-slate-400 text-sm mb-4">by {item.author}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center border border-white/20 rounded border-white/10 glass-panel h-10 w-fit">
                      <button onClick={() => updateQty(item.id, -1)} className="w-10 h-full hover:bg-white/10 transition-colors">−</button>
                      <div className="w-10 h-full flex items-center justify-center font-bold text-sm border-x border-white/10">{item.qty}</div>
                      <button onClick={() => updateQty(item.id, 1)} className="w-10 h-full hover:bg-white/10 transition-colors">+</button>
                    </div>

                    <div className="text-xl font-bold">${(item.price * item.qty).toFixed(2)}</div>
                  </div>
                </div>

                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="absolute top-4 right-4 text-slate-500 hover:text-pink-500 transition-colors"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="glass-panel p-8 rounded-2xl sticky top-32">
              <h2 className="text-2xl font-display font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-sm text-slate-300 mb-6 font-body">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Intergalactic Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Hyper-Shipping</span>
                  <span className="text-cyan-400 uppercase text-xs font-bold tracking-wider">Free</span>
                </div>
              </div>
              
              <div className="h-px w-full bg-white/10 mb-6"></div>
              
              <div className="flex justify-between items-center mb-8">
                <span className="text-xl font-bold">Total</span>
                <span className="text-3xl font-bold text-white">${total.toFixed(2)}</span>
              </div>
              
              <button 
                onClick={() => setView('checkout')}
                className="w-full btn-primary py-4 rounded-xl font-bold uppercase tracking-wider text-sm mb-4 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
              >
                Proceed to Checkout
              </button>
              <button 
                onClick={() => setView('home')}
                className="w-full py-3 rounded-xl font-bold uppercase tracking-wider text-sm border border-white/10 hover:bg-white/5 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
