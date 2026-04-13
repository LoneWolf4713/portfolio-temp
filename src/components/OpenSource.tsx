import { useRef } from 'react';
import RepoCard from './RepoCard';

const repos = [
  {
    id: 1,
    name: "seraphic.dotfiles",
    description: "Seraphic Dotfiles, includes rofi, sddm, spicetify, hyprlock themes.",
    stars: 286,
    forks: 5,
    url: "https://github.com/LoneWolf4713/seraphic.dotfiles"
  },
  {
    id: 2,
    name: "new-wave",
    description: "Dotfiles for my Fedora Sway New Wave Rice!",
    stars: 150,
    forks: 7,
    url: "https://github.com/LoneWolf4713/new-wave"
  },
  {
    id: 3,
    name: "auspicious-dots",
    description: "Dotfiles for my hyprland setup!",
    stars: 97,
    forks: 2,
    url: "https://github.com/LoneWolf4713/auspicious-dots"
  },
  {
    id: 4,
    name: "aeronix-dotfiles",
    description: "Aeronix dotfiles configuration.",
    stars: 57,
    forks: 2,
    url: "https://github.com/LoneWolf4713/aeronix-dotfiles"
  },
  {
    id: 5,
    name: "blue-monday.dots",
    description: "Dots for r/unixporn post.",
    stars: 33,
    forks: 2,
    url: "https://github.com/LoneWolf4713/blue-monday.dots"
  }
];

const initialPositions = [
  { top: "10%", left: "10%" },
  { top: "45%", left: "60%" },
  { top: "55%", left: "15%" },
  { top: "15%", left: "55%" },
  { top: "35%", left: "30%" },
];

export default function OpenSource() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section 
      id="opensource"
      className="relative w-full bg-gray-50 border-t-2 border-brand-black overflow-hidden font-sans"
    >
      {/* High-Impact Typographic Header */}
      <div className="px-8 md:px-24 pt-24 pb-12 relative z-10">
        <div className="flex flex-col gap-6">
          <div className="space-y-2">
            <p className="font-mono text-brand-orange text-sm md:text-base uppercase tracking-[0.4em] font-bold">
              // Global Impact
            </p>
            <h2 className="font-black text-5xl md:text-7xl lg:text-8xl text-brand-black uppercase tracking-tighter leading-[0.85]">
              OPEN SOURCE <br /> ECOSYSTEM IMPACT
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mt-8 border-t border-brand-black/10 pt-12">
            <div className="flex flex-col gap-2">
              <h3 className="font-black text-7xl md:text-9xl text-brand-blue uppercase tracking-tighter leading-none">
                651+ <span className="text-brand-black">STARS</span>
              </h3>
              <p className="font-mono text-xs md:text-sm text-brand-black/40 uppercase tracking-[0.3em] font-bold">
                Across 50+ repositories and counting.
              </p>
            </div>

            <div className="max-w-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2 font-mono text-brand-blue border-2 border-brand-blue rounded-full px-6 py-2 text-sm font-bold bg-white">
                  18+ FORKS
                </div>
              </div>
              <p className="font-mono text-[10px] md:text-xs text-brand-black uppercase tracking-[0.2em] animate-pulse font-bold">
                // Go ahead, drag and play around with them.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sandbox Container */}
      <div 
        ref={containerRef}
        className="relative w-full h-[80vh] md:h-[75vh] px-8 overflow-hidden cursor-crosshair border-t border-brand-black/5"
      >
        {/* Subtle Watermark */}
        <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none z-0">
          <h2 className="text-[20vw] font-black text-brand-black opacity-[0.015] leading-none uppercase text-center font-sans tracking-tight">
            PUBLIC
          </h2>
        </div>

        {/* The Sandbox Area */}
        <div className="relative w-full h-full">
          {repos.map((repo, idx) => (
            <RepoCard 
              key={repo.id} 
              repo={repo} 
              constraintsRef={containerRef}
              initialPos={initialPositions[idx]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
