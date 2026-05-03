import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, User } from 'lucide-react';

const AuraConcierge = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Welcome to Aura. I am your personal concierge. How may I assist you with your selection today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = inputValue.trim();
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      // Assuming backend is running on localhost:8000
      const response = await fetch('/api/v1/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await response.json();
      
      // Simulate slight delay for elite typing feel
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
      }, 800);
      
    } catch (error) {
      console.error("Chat error:", error);
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'assistant', content: 'I apologize, but I am currently unable to process your request. Please try again shortly.' }]);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-40 bg-aura-black text-aura-gold p-4 rounded-full shadow-2xl hover:scale-105 transition-transform ${isOpen ? 'hidden' : 'block'}`}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <MessageSquare size={28} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-8 right-8 z-50 w-[380px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
            style={{ height: '500px' }}
          >
            {/* Header */}
            <div className="bg-aura-black text-white p-5 flex justify-between items-center">
              <div>
                <h3 className="font-serif text-lg tracking-wide">Aura Concierge</h3>
                <p className="text-xs text-aura-gold uppercase tracking-widest mt-1">Personal Shopper</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white hover:text-aura-gold transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-5 bg-gray-50/50 space-y-6">
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-full bg-aura-gold/20 flex items-center justify-center text-aura-gold mr-3 flex-shrink-0">
                      <span className="font-serif italic font-bold">A</span>
                    </div>
                  )}
                  <div 
                    className={`max-w-[80%] p-4 text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-aura-black text-white rounded-2xl rounded-tr-sm' 
                        : 'bg-white border border-gray-100 shadow-sm rounded-2xl rounded-tl-sm text-gray-800'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="w-8 h-8 rounded-full bg-aura-gold/20 flex items-center justify-center text-aura-gold mr-3 flex-shrink-0">
                    <span className="font-serif italic font-bold">A</span>
                  </div>
                  <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-tl-sm p-4 flex space-x-1 items-center">
                    <motion.div className="w-1.5 h-1.5 bg-aura-gold rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                    <motion.div className="w-1.5 h-1.5 bg-aura-gold rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} />
                    <motion.div className="w-1.5 h-1.5 bg-aura-gold rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Inquire about a piece..."
                  className="w-full bg-gray-50 border-none rounded-full py-3 pl-5 pr-12 text-sm focus:outline-none focus:ring-1 focus:ring-aura-gold transition-shadow"
                />
                <button 
                  type="submit" 
                  disabled={!inputValue.trim() || isTyping}
                  className="absolute right-2 p-2 bg-aura-black text-white rounded-full disabled:bg-gray-300 hover:bg-aura-gold transition-colors"
                >
                  <Send size={14} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AuraConcierge;
