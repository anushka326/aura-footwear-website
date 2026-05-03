import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      className="group cursor-pointer flex flex-col"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-6">
        <motion.img 
          src={product.image} 
          alt={product.name} 
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Quick Add Button overlay */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="flex items-center space-x-2 bg-white text-aura-black px-6 py-3 text-sm font-medium uppercase tracking-wider hover:bg-aura-gold hover:text-white transition-colors"
          >
            <span>Quick Add</span>
            <Plus size={16} />
          </button>
        </div>
      </div>
      
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-serif text-lg tracking-wide text-aura-black">{product.name}</h3>
          <p className="text-sm text-gray-500 mt-1 line-clamp-1">{product.description}</p>
        </div>
        <span className="font-serif text-lg">${product.price}</span>
      </div>
    </motion.div>
  );
};

export default ProductCard;
