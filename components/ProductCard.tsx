
import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onViewDetails: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onViewDetails }) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 transition-all hover:shadow-xl hover:shadow-gray-200/50">
      <div 
        className="aspect-square overflow-hidden bg-gray-100 relative cursor-pointer"
        onClick={() => onViewDetails(product.id)}
      >
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-gray-900">
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 
            className="font-semibold text-gray-900 truncate hover:underline cursor-pointer"
            onClick={() => onViewDetails(product.id)}
          >
            {product.name}
          </h3>
          <span className="font-bold text-gray-900">${product.price.toFixed(2)}</span>
        </div>
        
        <div className="flex items-center gap-1 mb-4">
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium text-gray-600">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>

        <button 
          onClick={() => onAddToCart(product)}
          className="w-full flex items-center justify-center gap-2 bg-black text-white py-2.5 rounded-xl font-medium text-sm transition-transform active:scale-95 hover:bg-gray-800"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
