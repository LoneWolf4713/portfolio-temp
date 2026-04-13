import { motion } from 'framer-motion';

const photos = [
  "/photos/1.jpeg",
  "/photos/2.jpeg",
  "/photos/3.jpeg",
  "/photos/4.jpeg",
  "/photos/5.jpeg",
  "/photos/6.jpeg",
];

// Duplicate for infinite scroll loop
const duplicatedPhotos = [...photos, ...photos];

export default function Photography() {
  return (
    <section id="photography" className="w-full py-32 bg-brand-black text-brand-white overflow-hidden relative">
      {/* Header Area */}
      <div className="px-8 mb-16">
        <h2 className="text-[8vw] font-black text-brand-white leading-none uppercase tracking-tighter">
          BEYOND <br /> THE CODE
        </h2>
        <p className="font-mono text-brand-orange mt-4 uppercase tracking-widest text-sm md:text-base">
          // There's more to me than meets the eye. I photograph too.
        </p>
      </div>

      {/* Infinite Scrolling Filmstrip */}
      <div className="relative mt-16 flex overflow-hidden">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            repeat: Infinity, 
            ease: "linear", 
            duration: 30 
          }}
          className="flex gap-8 w-max px-4"
        >
          {duplicatedPhotos.map((photo, index) => (
            <div 
              key={index} 
              className="relative h-[40vh] md:h-[50vh] aspect-[4/5] overflow-hidden rounded-xl bg-gray-900 group"
            >
              <img 
                src={photo} 
                alt={`Photography ${index + 1}`}
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100 cursor-pointer"
              />
              <div className="absolute inset-0 bg-brand-black/20 group-hover:opacity-0 transition-opacity duration-500" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Instagram CTA */}
      <div className="mt-24 px-8 flex justify-center">
        <a 
          href="https://www.instagram.com/prtyksh.in.lenses/" 
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-block text-center"
        >
          <span className="text-3xl md:text-5xl lg:text-7xl font-black uppercase tracking-tighter text-brand-white group-hover:text-brand-orange transition-colors duration-300">
            EXPLORE THE ARCHIVE ↗
          </span>
          <div className="absolute -bottom-2 left-0 w-0 h-1 bg-brand-orange group-hover:w-full transition-all duration-500" />
        </a>
      </div>

      {/* Decorative Label */}
      <div className="absolute bottom-8 right-8 hidden md:block">
        <p className="font-mono text-[10px] text-brand-white/20 uppercase tracking-[0.5em] vertical-text">
          EST. 2020 // VISUAL DIARY
        </p>
      </div>
    </section>
  );
}
