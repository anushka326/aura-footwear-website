import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import AuraConcierge from './components/AuraConcierge';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="relative min-h-screen bg-transparent text-aura-black selection:bg-aura-gold selection:text-white flex flex-col">
          <Navbar />
          <CartDrawer />
          
          <main className="flex-grow pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          
          <AuraConcierge />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
