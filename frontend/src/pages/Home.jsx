import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Assuming backend is running on localhost:8000
        const response = await fetch('/api/v1/products');
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        // Fallback data if backend is down
        setProducts([
          {
            id: 1, name: "The Obsidian Oxford", price: 850,
            description: "Hand-stitched in Milan.",
            image: "/images/obsidian_oxford.png"
          },
          {
            id: 2, name: "Aura Silk Loafer", price: 720,
            description: "Minimalist cream silk and soft calfskin.",
            image: "/images/aura_loafer.png"
          },
          {
            id: 3, name: "Gold-Tipped Brogue", price: 950,
            description: "Classic silhouette with metallic gold.",
            image: "/images/gold_brogue.png"
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <img
            src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2000&auto=format&fit=crop"
            alt="Aura Luxury Footwear"
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-white uppercase tracking-widest leading-tight"
          >
            Step Into <br />
            <span className="text-aura-gold italic lowercase font-serif">the extraordinary</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-8 text-lg text-white/80 font-light max-w-xl tracking-wide"
          >
            Meticulously crafted Italian footwear for the modern aesthete. Where tradition meets uncompromising luxury.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            onClick={() => {
              document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-12 border border-white/50 bg-white/10 backdrop-blur-sm text-white px-10 py-4 uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-aura-black transition-all duration-300"
          >
            Explore Collection
          </motion.button>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-sm font-medium tracking-[0.2em] uppercase text-aura-gold mb-4">The Inaugural Collection</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-aura-black">Curated Elegance</h3>
          </div>
          <p className="hidden md:block text-gray-500 max-w-xs text-right text-sm">
            Each pair is a testament to generations of artisanship, designed to elevate your presence.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 aspect-[3/4] w-full mb-6"></div>
                <div className="h-6 bg-gray-200 w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16"
          >
            {products.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
};

export default Home;
