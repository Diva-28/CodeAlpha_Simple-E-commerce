
import React from 'react';
import { ShoppingBag, Search, User, LogOut } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  cartCount: number;
  user: UserType | null;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  onHome: () => void;
  onOrders: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  cartCount, 
  user, 
  onOpenCart, 
  onOpenAuth, 
  onLogout, 
  onHome,
  onOrders
}) => {
  return (
    <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <h1 
              className="text-2xl font-bold tracking-tighter cursor-pointer"
              onClick={onHome}
            >
              ZENITH
            </h1>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-500">
              <button onClick={onHome} className="hover:text-black transition-colors">Shop</button>
              <button className="hover:text-black transition-colors">Categories</button>
              <button className="hover:text-black transition-colors">About</button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-black transition-colors">
              <Search size={20} />
            </button>
            
            <div className="relative">
              <button 
                onClick={onOpenCart}
                className="p-2 text-gray-400 hover:text-black transition-colors relative"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 h-4 w-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

            {user ? (
              <div className="flex items-center gap-3 pl-2 border-l border-gray-100">
                <button 
                  onClick={onOrders}
                  className="text-sm font-medium hover:underline hidden sm:block"
                >
                  {user.name}
                </button>
                <button 
                  onClick={onLogout}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <button 
                onClick={onOpenAuth}
                className="p-2 text-gray-400 hover:text-black transition-colors"
              >
                <User size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
