import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ArrowRight, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const { isCartOpen, closeCart, cartItems, removeFromCart, cartTotal, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleCheckout = async () => {
    setIsProcessing(true);
    try {
      // Assuming backend is running on localhost:8000
      const response = await fetch('/api/v1/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ total: cartTotal })
      });
      if (response.ok) {
        setPaymentSuccess(true);
        setTimeout(() => {
          clearCart();
          setPaymentSuccess(false);
          closeCart();
        }, 3000);
      }
    } catch (error) {
      console.error("Checkout failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeOut' }}
            className="fixed top-0 right-0 w-full md:w-[450px] h-full bg-white z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h2 className="text-xl font-serif uppercase tracking-widest">The Bag</h2>
              <button onClick={closeCart} className="text-gray-400 hover:text-aura-black transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 && !paymentSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <p className="text-gray-500 font-serif italic text-lg">Your bag is currently empty.</p>
                  <button onClick={closeCart} className="text-sm font-medium tracking-wide uppercase border-b border-aura-black pb-1 hover:text-aura-gold hover:border-aura-gold transition-colors">
                    Continue Shopping
                  </button>
                </div>
              ) : paymentSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-16 h-16 rounded-full bg-aura-gold/10 flex items-center justify-center text-aura-gold"
                  >
                    <ArrowRight size={32} />
                  </motion.div>
                  <h3 className="text-2xl font-serif">Thank You for Joining the World of Aura</h3>
                  <p className="text-gray-500">Your bespoke order is being prepared.</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex space-x-6">
                      <div className="w-24 h-32 bg-gray-100 overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-serif text-lg">{item.name}</h4>
                          <p className="text-gray-500 text-sm mt-1">Qty: {item.quantity}</p>
                        </div>
                        <div className="flex justify-between items-end">
                          <span className="font-serif text-lg">${item.price * item.quantity}</span>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && !paymentSuccess && (
              <div className="border-t border-gray-100 p-6 bg-gray-50/50">
                <div className="flex justify-between items-center mb-6">
                  <span className="uppercase tracking-widest text-sm font-medium">Subtotal</span>
                  <span className="font-serif text-2xl">${cartTotal}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  disabled={isProcessing}
                  className="w-full bg-aura-black text-white py-4 uppercase tracking-widest text-sm font-medium hover:bg-aura-gold transition-colors flex justify-center items-center space-x-2 disabled:bg-gray-400"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <span>Proceed to Payment</span>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
