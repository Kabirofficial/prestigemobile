import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import './index.css';

import Header from './components/Header';
import Hero from './components/Hero';
import Brands from './components/Brands';
import Accessories from './components/Accessories';
import About from './components/About';
import OurStore from './components/OurStore';
import Contact from './components/Contact';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div>
      <Header />
      <Hero />
      <Brands />
      <Accessories />
      <About />
      <OurStore />
      <Contact />
    </div>
  )
}

export default App