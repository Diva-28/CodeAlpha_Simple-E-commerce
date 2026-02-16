
import React, { useState, useEffect, useCallback } from 'react';
import { MOCK_PRODUCTS } from './constants';
import { Product, CartItem, User, Order } from './types';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import Assistant from './components/Assistant';
import { CheckCircle, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';

// --- Sub-components (Internal) ---

const AuthModal: React.FC<{ 
  onClose: () => void; 
  onLogin: (u: User) => void;
}> = ({ onClose, onLogin }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = { id: Math.random().toString(36).substring(7), email, name: name || email.split('@')[0] };
    onLogin(newUser);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Welcome to Zenith</h2>
          <p className="text-gray-500">{isRegister ? 'Create your account' : 'Sign in to your account'}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1 ml-1">Full Name</label>
              <input 
                required
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition-all"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1 ml-1">Email Address</label>
            <input 
              required
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1 ml-1">Password</label>
            <input 
              required
              type="password" 
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition-all"
            />
          </div>
          <button className="w-full bg-black text-white py-4 rounded-2xl font-bold transition-transform active:scale-95 hover:bg-gray-800 mt-2">
            {isRegister ? 'Create Account' : 'Sign In'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-500">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button 
            onClick={() => setIsRegister(!isRegister)}
            className="text-black font-bold hover:underline"
          >
            {isRegister ? 'Sign In' : 'Register Now'}
          </button>
        </p>
      </div>
    </div>
  );
};

const ProductDetails: React.FC<{ 
  product: Product; 
  onBack: () => void;
  onAddToCart: (p: Product) => void;
}> = ({ product, onBack, onAddToCart }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-gray-500 hover:text-black mb-8 font-medium transition-colors"
      >
        <ArrowLeft size={18} />
        Back to Gallery
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="rounded-3xl overflow-hidden aspect-square bg-gray-100 border border-gray-100">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex flex-col justify-center">
          <span className="text-sm font-bold tracking-[0.2em] uppercase text-gray-400 mb-2">{product.category}</span>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <div className="flex items-center gap-4 mb-8">
            <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            <div className="h-6 w-[1px] bg-gray-200" />
            <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
              <span className="text-sm font-bold text-gray-700">{product.rating}</span>
              <CheckCircle size={14} className="text-green-500" />
              <span className="text-xs text-gray-400">({product.reviews} verified reviews)</span>
            </div>
          </div>
          
          <p className="text-lg text-gray-600 leading-relaxed mb-10">
            {product.description}
          </p>

          <div className="space-y-4 mb-12">
            <div className="flex items-center gap-3 text-sm font-medium text-gray-700">
              <ShieldCheck size={20} className="text-gray-400" />
              2-Year Worldwide Warranty Included
            </div>
            <div className="flex items-center gap-3 text-sm font-medium text-gray-700">
              <ArrowRight size={20} className="text-gray-400" />
              Free Next-Day Carbon-Neutral Delivery
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => onAddToCart(product)}
              className="flex-1 bg-black text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-black/10 hover:bg-gray-800 transition-all active:scale-95"
            >
              Add to Bag
            </button>
            <button className="px-8 border border-gray-200 rounded-2xl font-bold hover:bg-gray-50 transition-colors">
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const SuccessPage: React.FC<{ onReset: () => void }> = ({ onReset }) => (
  <div className="max-w-md mx-auto py-24 px-4 text-center animate-in fade-in zoom-in duration-500">
    <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full mb-8">
      <CheckCircle size={40} />
    </div>
    <h1 className="text-4xl font-bold mb-4">Order Confirmed!</h1>
    <p className="text-gray-500 mb-10">
      Your Zenith order is being prepared. We've sent the confirmation details to your email address.
    </p>
    <button 
      onClick={onReset}
      className="w-full bg-black text-white py-4 rounded-2xl font-bold transition-transform active:scale-95 hover:bg-gray-800"
    >
      Continue Shopping
    </button>
  </div>
);

const OrdersView: React.FC<{ orders: Order[], onBack: () => void }> = ({ orders, onBack }) => (
  <div className="max-w-4xl mx-auto px-4 py-12">
    <button onClick={onBack} className="flex items-center gap-2 text-gray-500 hover:text-black mb-8 font-medium">
      <ArrowLeft size={18} />
      Back to Shop
    </button>
    <h2 className="text-3xl font-bold mb-8">Order History</h2>
    {orders.length === 0 ? (
      <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm">
        <p className="text-gray-500 italic">No orders found. Time to make your first purchase!</p>
      </div>
    ) : (
      <div className="space-y-6">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Order #{order.id}</p>
              <h3 className="font-bold text-lg">{order.items.length} Items Purchased</h3>
              <p className="text-sm text-gray-500">Date: {order.date}</p>
            </div>
            <div className="text-right">
              <span className="inline-block px-3 py-1 bg-green-50 text-green-600 text-[10px] font-bold uppercase tracking-widest rounded-full mb-2">
                {order.status}
              </span>
              <p className="text-xl font-bold">${order.total.toFixed(2)}</p>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

// --- Main App ---

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [view, setView] = useState<'home' | 'details' | 'orders' | 'success'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('zenith_user');
    const savedCart = localStorage.getItem('zenith_cart');
    const savedOrders = localStorage.getItem('zenith_orders');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  useEffect(() => {
    localStorage.setItem('zenith_cart', JSON.stringify(cart));
    localStorage.setItem('zenith_user', JSON.stringify(user));
    localStorage.setItem('zenith_orders', JSON.stringify(orders));
  }, [cart, user, orders]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    if (!user) {
      setIsAuthOpen(true);
      return;
    }
    const newOrder: Order = {
      id: Math.random().toString(36).substring(7).toUpperCase(),
      userId: user.id,
      items: [...cart],
      total: cart.reduce((acc, item) => acc + (item.price * item.quantity), 0),
      date: new Date().toLocaleDateString(),
      status: 'pending'
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setIsCartOpen(false);
    setView('success');
  };

  const openDetails = (id: string) => {
    const p = MOCK_PRODUCTS.find(item => item.id === id);
    if (p) {
      setSelectedProduct(p);
      setView('details');
      window.scrollTo(0, 0);
    }
  };

  const logout = () => {
    setUser(null);
    setOrders([]);
    localStorage.removeItem('zenith_user');
    localStorage.removeItem('zenith_orders');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50/50">
      <Navbar 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        user={user}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={logout}
        onHome={() => setView('home')}
        onOrders={() => setView('orders')}
      />

      <main className="flex-1">
        {view === 'home' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <header className="mb-12 text-center sm:text-left">
              <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl mb-4">
                Redefine Your Space.
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl">
                Explore our curated collection of high-end essentials, designed for performance and aesthetic purity.
              </p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {MOCK_PRODUCTS.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart}
                  onViewDetails={openDetails}
                />
              ))}
            </div>
          </div>
        )}

        {view === 'details' && selectedProduct && (
          <ProductDetails 
            product={selectedProduct} 
            onBack={() => setView('home')} 
            onAddToCart={addToCart}
          />
        )}

        {view === 'orders' && (
          <OrdersView 
            orders={orders} 
            onBack={() => setView('home')} 
          />
        )}

        {view === 'success' && (
          <SuccessPage onReset={() => setView('home')} />
        )}
      </main>

      <footer className="bg-white border-t border-gray-100 py-12 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold tracking-[0.2em] mb-4">ZENITH STORE</p>
          <p className="text-gray-400 text-sm">© 2024 Zenith. All rights reserved. Precision in every detail.</p>
        </div>
      </footer>

      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateCartQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      {isAuthOpen && (
        <AuthModal 
          onClose={() => setIsAuthOpen(false)}
          onLogin={(u) => {
            setUser(u);
            setIsAuthOpen(false);
          }}
        />
      )}

      <Assistant />
    </div>
  );
}
