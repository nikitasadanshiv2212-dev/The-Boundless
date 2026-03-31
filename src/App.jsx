import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Footer from './components/Footer';
import Libraries from './components/Libraries';
import Archives from './components/Archives';

function App() {
  const [view, setView] = useState('home'); // home, details, cart, checkout, libraries, archives
  const [selectedBook, setSelectedBook] = useState(null);

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('boundless_cart');
    try {
      return saved ? JSON.parse(saved) : [];
    } catch(e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('boundless_cart', JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (book, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === book.id);
      if (existing) {
        return prev.map(item => item.id === book.id ? { ...item, qty: item.qty + qty } : item);
      }
      return [...prev, { ...book, qty }];
    });
  };

  const updateCartQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, qty: Math.max(1, item.qty + delta) };
      }
      return item;
    }));
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };
  
  const clearCart = () => setCart([]);

  return (
    <div className="min-h-screen text-slate-100 font-body relative">
      <Header 
        cartCount={cart.reduce((sum, item) => sum + item.qty, 0)} 
        setView={setView} 
      />

      <main className="relative z-10 w-full">
        {view === 'home' && (
          <>
            <Hero onShopNow={() => {
              document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth' });
            }} />
            <ProductGrid 
              onAddToCart={handleAddToCart} 
              setView={setView} 
              setSelectedBook={setSelectedBook} 
            />
          </>
        )}
        
        {view === 'details' && (
          <ProductDetails 
            book={selectedBook} 
            onAddToCart={handleAddToCart} 
            setView={setView} 
          />
        )}

        {view === 'cart' && (
          <Cart 
            cart={cart} 
            updateQty={updateCartQty} 
            removeFromCart={removeFromCart} 
            setView={setView} 
          />
        )}

        {view === 'checkout' && (
          <Checkout 
            cart={cart} 
            setView={setView} 
            clearCart={clearCart}
          />
        )}

        {view === 'libraries' && (
          <Libraries setView={setView} />
        )}

        {view === 'archives' && (
          <Archives setView={setView} />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
