import { motion } from 'framer-motion';

export default function Preloader() {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-brand-black flex items-center justify-center overflow-hidden px-6 text-center"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ 
          duration: 1.2, 
          repeat: Infinity, 
          repeatType: "reverse", 
          ease: "steps(1, start)" 
        }}
        className="text-brand-white font-mono text-base md:text-xl tracking-tight"
      >
        👀 // "Talk is cheap. Show me the code." - Linus Torvalds
      </motion.p>
    </motion.div>
  );
}
