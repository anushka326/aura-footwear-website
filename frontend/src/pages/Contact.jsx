import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Bespoke Inquiries',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    alert('Thank you for reaching out to Aura. A concierge will be in touch shortly.');
    setFormData({ name: '', email: '', subject: 'Bespoke Inquiries', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full bg-aura-cream pb-24 relative overflow-hidden">
      {/* Background abstract element */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-aura-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      {/* Header */}
      <section className="pt-24 pb-12 px-6 text-center relative z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-serif uppercase tracking-widest text-aura-black"
        >
          Client Relations
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 text-gray-500 font-light max-w-lg mx-auto"
        >
          For bespoke commissions, private viewings, or any inquiries regarding your Aura collection.
        </motion.p>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-16 relative z-10">
        
        {/* Contact Information & Map */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-12"
        >
          <div className="space-y-8">
            <h2 className="text-3xl font-serif text-aura-black">The Flagship</h2>
            
            <div className="flex items-start space-x-4 text-gray-600">
              <MapPin className="text-aura-gold mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="font-medium text-aura-black">Aura Milano</p>
                <p className="font-light mt-1">Via Montenapoleone, 14<br/>20121 Milano MI, Italy</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 text-gray-600">
              <Phone className="text-aura-gold flex-shrink-0" size={20} />
              <p className="font-light">+39 02 1234 5678</p>
            </div>
            
            <div className="flex items-center space-x-4 text-gray-600">
              <Mail className="text-aura-gold flex-shrink-0" size={20} />
              <p className="font-light">concierge@aurafutiwear.com</p>
            </div>
          </div>

          {/* Grayscale Map Placeholder */}
          <div className="w-full h-64 bg-gray-200 relative overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop" 
              alt="Map of Milan" 
              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-aura-black/10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-4 h-4 bg-aura-gold rounded-full shadow-[0_0_15px_rgba(212,175,55,0.8)] animate-pulse" />
            </div>
          </div>
        </motion.div>

        {/* Minimalist Contact Form */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <form onSubmit={handleSubmit} className="bg-white p-10 shadow-2xl border border-gray-50 flex flex-col space-y-8">
            <h3 className="text-2xl font-serif text-aura-black mb-2">Send an Inquiry</h3>
            
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gray-400 font-medium">Name</label>
              <input 
                type="text" 
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-aura-gold transition-colors bg-transparent text-aura-black"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gray-400 font-medium">Email</label>
              <input 
                type="email" 
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-aura-gold transition-colors bg-transparent text-aura-black"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-gray-400 font-medium">Subject</label>
              <select 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-aura-gold transition-colors bg-transparent text-aura-black appearance-none cursor-pointer"
              >
                <option>Bespoke Inquiries</option>
                <option>Order Status</option>
                <option>Press</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-2 flex-grow">
              <label className="text-xs uppercase tracking-widest text-gray-400 font-medium">Message</label>
              <textarea 
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full border-b border-gray-200 py-2 focus:outline-none focus:border-aura-gold transition-colors bg-transparent text-aura-black resize-none"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-aura-black text-white py-4 uppercase tracking-[0.2em] text-sm hover:bg-aura-gold transition-colors mt-4"
            >
              Submit Inquiry
            </button>
          </form>
        </motion.div>

      </section>
    </div>
  );
};

export default Contact;
