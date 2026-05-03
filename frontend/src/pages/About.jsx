import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="w-full bg-transparent pb-24">
      {/* Header */}
      <section className="pt-24 pb-16 px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-serif uppercase tracking-widest text-aura-black"
        >
          The Atelier
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-16 h-px bg-aura-gold mx-auto mt-8"
        />
      </section>

      {/* Story Section 1 */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="aspect-[4/5] bg-gray-200 overflow-hidden"
        >
          <img 
            src="/images/artisan_leather.png" 
            alt="Artisan working on leather" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.3 }}
          className="space-y-8"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-aura-black leading-tight">A Legacy of <br/><span className="italic text-aura-gold">Perfection</span></h2>
          <p className="text-gray-600 leading-relaxed font-light text-lg">
            Every pair of Aura footwear begins its journey in our Milanese atelier. Here, time honors tradition. We do not rush; we refine. Our artisans, many of whom are third-generation cobblers, treat each piece of leather not as a material, but as a canvas.
          </p>
          <p className="text-gray-600 leading-relaxed font-light text-lg">
            The scent of rich tannins, the rhythm of the mallet, the precision of the awl—these are the elements that forge our identity.
          </p>
        </motion.div>
      </section>

      {/* Story Section 2 */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="space-y-8 md:order-1 order-2"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-aura-black leading-tight">Materials Without <br/><span className="italic text-aura-gold">Compromise</span></h2>
          <p className="text-gray-600 leading-relaxed font-light text-lg">
            We source exclusively from tanneries that share our obsession with excellence. Our signature full-grain calfskin is selected for its flawless grain and supple nature, ensuring it molds to your foot with unparalleled comfort.
          </p>
          <p className="text-gray-600 leading-relaxed font-light text-lg">
            Accents of metallic gold and interior linings of the softest cream silk complete a wearing experience that is simply transformative.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.3 }}
          className="aspect-square bg-gray-200 overflow-hidden md:order-2 order-1"
        >
          <img 
            src="/images/premium_leather.png" 
            alt="Premium leather materials" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </motion.div>
      </section>
      
      {/* Store Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-aura-black leading-tight">The Milan <br/><span className="italic text-aura-gold">Flagship</span></h2>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto font-light text-lg">
            Experience Aura in person at our flagship boutique located in the heart of Milan's fashion district. 
            A sanctuary of minimalist design, tailored specifically for discovering your next masterpiece.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="aspect-[4/3] bg-gray-200 overflow-hidden"
          >
            <img 
              src="/images/store_exterior.png" 
              alt="Aura Boutique Exterior" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.3 }}
            className="aspect-[4/3] bg-gray-200 overflow-hidden"
          >
            <img 
              src="/images/store_interior.png" 
              alt="Aura Boutique Interior" 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
          </motion.div>
        </div>
      </section>
      
      {/* Quote */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <motion.blockquote 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="text-2xl md:text-4xl font-serif italic text-aura-black leading-relaxed"
        >
          "True luxury is not loud. It is the quiet confidence of knowing you are wearing a masterpiece."
        </motion.blockquote>
      </section>
    </div>
  );
};

export default About;
