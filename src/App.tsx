import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Preloader from './components/Preloader';
import About from './components/About';
import Work from './components/Work';
import Log from './components/Log';
import OpenSource from './components/OpenSource';
import Environment from './components/Environment';
import Arsenal from './components/Arsenal';
import Photography from './components/Photography';
import FooterMarquee from './components/FooterMarquee';
import Contact from './components/Contact';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="relative w-full min-h-screen bg-brand-white selection:bg-brand-orange selection:text-brand-white">
      <AnimatePresence mode="wait">
        {isLoading && <Preloader key="preloader" />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Hero />
          <About />
          <Work />
          <Log />
          <OpenSource />
          <Environment />
          <Arsenal />
          <Photography />
          <FooterMarquee />
          <Contact />
          <Navigation />
        </>
      )}
    </main>
  );
}

export default App;
