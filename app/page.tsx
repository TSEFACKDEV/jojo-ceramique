'use client';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';

import About from './components/About';

import Contact from './components/Contact';
import Footer from './components/Footer';
import Products from './components/Products';
import Suppliers from './components/Suppliers';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Products />
      <About />
      <Suppliers />
      <Contact />
      <Footer />
    </main>
  );
}