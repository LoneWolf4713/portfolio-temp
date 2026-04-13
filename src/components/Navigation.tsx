import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const navItems = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'work' },
  { label: 'Log', id: 'log' },
  { label: 'OS', id: 'opensource' },
  { label: 'Env', id: 'environment' },
  { label: 'Arsenal', id: 'arsenal' },
  { label: 'Lens', id: 'photography' },
  { label: 'Contact', id: 'contact' },
];

export default function Navigation() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.div 
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ 
        duration: 0.8, 
        delay: 1,
        ease: [0.16, 1, 0.3, 1] 
      }}
      className="fixed top-4 md:top-8 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
    >
      <nav className="bg-brand-black/90 backdrop-blur-md px-4 md:px-6 py-3 rounded-full flex items-center gap-4 md:gap-6 shadow-2xl border border-brand-white/5 pointer-events-auto max-w-full overflow-x-auto no-scrollbar whitespace-nowrap">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            aria-label={`Scroll to ${item.label} section`}
            className={`
              text-[9px] md:text-sm font-bold uppercase tracking-widest transition-colors duration-300 outline-none focus-visible:text-brand-orange flex-shrink-0
              ${active === item.id ? 'text-brand-orange' : 'text-brand-white hover:text-brand-orange'}
            `}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </motion.div>
  );
}
