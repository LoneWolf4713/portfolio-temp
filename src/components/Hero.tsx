import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import HeroGeometry from './canvas/HeroGeometry';

export default function Hero() {
  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden bg-brand-white">
      {/* Canvas Layer */}
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <HeroGeometry />
        </Canvas>
      </div>

      {/* Typography Layer */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none px-4">
        
        {/* Metadata Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 font-mono text-[10px] md:text-xs tracking-[0.3em] text-brand-black/60 uppercase flex items-center gap-3"
        >
          <span>20 Y/O</span>
          <span className="text-brand-orange">/</span>
          <span>DELHI, IN</span>
          <span className="text-brand-orange">/</span>
          <span className="text-brand-blue font-bold drop-shadow-[0_0_8px_rgba(37,99,235,0.3)]">IIIT DELHI</span>
        </motion.div>

        <div className="overflow-hidden">
          <motion.h1 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0, ease: [0.16, 1, 0.3, 1] }}
            className="text-[13vw] font-black leading-[0.85] tracking-tighter text-brand-black uppercase"
          >
            PRATYAKSH
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[13vw] font-black leading-[0.85] tracking-tighter text-brand-black uppercase"
          >
            KUMAR
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 pointer-events-auto"
        >
          <div className="pl-4 border-l-2 border-brand-orange">
            <p className="text-sm md:text-base font-mono uppercase tracking-widest text-brand-black">
              Engineering AI-integrated platforms <span className="text-brand-orange">&</span> precision backend architectures.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
