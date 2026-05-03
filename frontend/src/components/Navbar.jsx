import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { toggleCart, cartItems } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header 
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled ? 'glass py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-aura-black hover:text-aura-gold transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link to="/" className="text-3xl font-serif tracking-widest uppercase flex-grow text-center md:flex-grow-0 md:text-left hover:opacity-80 transition-opacity">
          Aura
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 items-center">
          <Link to="/" className="text-sm font-medium tracking-wide uppercase hover:text-aura-gold transition-colors relative group">
            Shop
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-aura-gold transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link to="/about" className="text-sm font-medium tracking-wide uppercase hover:text-aura-gold transition-colors relative group">
            The Atelier
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-aura-gold transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link to="/contact" className="text-sm font-medium tracking-wide uppercase hover:text-aura-gold transition-colors relative group">
            Client Relations
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-aura-gold transition-all duration-300 group-hover:w-full"></span>
          </Link>
        </nav>

        {/* Cart Icon */}
        <button 
          onClick={toggleCart} 
          className="relative text-aura-black hover:text-aura-gold transition-colors group"
        >
          <ShoppingBag size={24} strokeWidth={1.5} />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-aura-gold text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100"
          >
            <div className="flex flex-col py-6 px-6 space-y-6">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif uppercase hover:text-aura-gold">Shop</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif uppercase hover:text-aura-gold">The Atelier</Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif uppercase hover:text-aura-gold">Client Relations</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
