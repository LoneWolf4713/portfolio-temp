import { motion } from 'framer-motion';

const contactInfo = {
  email: "prtyksh47@gmail.com",
  github: "github.com/lonewolf4713",
  linkedin: "linkedin.com/in/prtyksh",
  location: "Delhi, IN",
  year: new Date().getFullYear()
};

export default function Contact() {
  return (
    <footer id="contact" className="w-full min-h-[70vh] bg-brand-black text-brand-white flex flex-col justify-between pt-32 pb-12 px-8 md:px-16 relative z-10 overflow-hidden">
      {/* Top Section: CTA */}
      <div className="max-w-7xl mx-auto w-full">
        <p className="font-mono text-brand-orange text-sm mb-12 uppercase tracking-[0.4em]">
          // INITIATE HANDSHAKE
        </p>

        <motion.a 
          href={`mailto:${contactInfo.email}`}
          whileHover={{ skewX: -3, color: "#FF5722" }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
          className="text-[12vw] lg:text-[10vw] font-black leading-[0.8] uppercase tracking-tighter inline-block mb-24 cursor-pointer"
        >
          {contactInfo.email.split('@')[0]}
          <span className="text-brand-orange">@</span>
          <br />
          {contactInfo.email.split('@')[1]}
        </motion.a>
      </div>

      {/* Bottom Section: Meta Grid */}
      <div className="max-w-7xl mx-auto w-full mt-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-brand-white/10 pt-12 items-end">
          
          {/* Column 1: Status */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1">Local Host:</p>
              <p className="text-lg font-bold uppercase">{contactInfo.location}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <p className="font-mono text-[10px] text-brand-white/60 uppercase tracking-widest">System Status: Online</p>
            </div>
          </div>

          {/* Column 2: Socials */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-4">Connect // Network</p>
            <div className="flex flex-col gap-2">
              <a 
                href={`https://${contactInfo.github}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xl font-black uppercase hover:text-brand-orange transition-colors duration-300 flex items-center gap-2"
              >
                GitHub ↗
              </a>
              <a 
                href={`https://${contactInfo.linkedin}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xl font-black uppercase hover:text-brand-orange transition-colors duration-300 flex items-center gap-2"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Column 3: Copyright */}
          <div className="md:col-span-4 md:text-right space-y-1">
            <p className="font-mono text-xs text-gray-500 uppercase tracking-widest">
              © {contactInfo.year} PRATYAKSH KUMAR
            </p>
            <p className="font-mono text-[10px] text-brand-orange uppercase tracking-widest font-bold">
              ALL ARCHITECTURE RESERVED.
            </p>
          </div>

        </div>
      </div>

      {/* Decorative Background Element */}
      <div className="absolute -bottom-10 -right-10 opacity-[0.02] pointer-events-none select-none">
        <h2 className="text-[30vw] font-black leading-none uppercase">EOF</h2>
      </div>
    </footer>
  );
}
