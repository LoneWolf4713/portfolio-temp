import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface Experience {
  id: string;
  role: string;
  org: string;
  date: string;
  image: string;
  details: string[];
}

export default function AccordionItem({ item }: { item: Experience }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-y border-brand-black/10 w-full group transition-colors">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full text-left py-8 px-4 flex flex-col md:flex-row md:items-center justify-between transition-colors duration-300 ${
          isOpen ? 'bg-brand-black text-brand-white' : 'hover:bg-brand-black hover:text-brand-white'
        }`}
      >
        <div className="flex items-center gap-4 md:gap-8">
          <span className="font-mono text-brand-orange text-lg hidden md:block">{item.id}</span>
          
          <div className="flex flex-col">
            <span className="font-mono text-brand-orange text-xs md:hidden mb-1">{item.id}</span>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight uppercase leading-none">
              {item.role}
            </h3>
          </div>
        </div>
        
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <p className="font-mono text-sm opacity-60 uppercase tracking-widest">
            {item.org}
          </p>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={20} className="text-brand-orange" />
          </motion.div>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-brand-black border-t border-brand-white/5"
          >
            <div className="flex flex-col md:flex-row gap-8 p-8 md:p-12 md:pl-24">
              {/* Octagonal Image Badge */}
              <div className="relative w-24 h-24 flex-shrink-0 mx-auto md:mx-0">
                <img 
                  src={item.image} 
                  alt={item.role}
                  className="w-full h-full object-cover bg-brand-white/10 [clip-path:polygon(30%_0%,_70%_0%,_100%_30%,_100%_70%,_70%_100%,_30%_100%,_0%_70%,_0%_30%)]"
                />
              </div>

              <div className="flex-1">
                <p className="font-mono text-xs text-brand-orange mb-6 uppercase">
                  // Timeline: {item.date}
                </p>
                <ul className="space-y-4">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="flex gap-4 font-mono text-sm md:text-base text-gray-400">
                      <span className="text-brand-orange">{">"}</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
