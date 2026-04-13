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
  { top: "15%", left: "10%" },
  { top: "50%", left: "60%" },
  { top: "60%", left: "15%" },
  { top: "20%", left: "55%" },
  { top: "40%", left: "30%" },
];

export default function OpenSource() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section 
      id="opensource"
      className="relative w-full bg-gray-50 border-t-2 border-brand-black overflow-hidden"
    >
      {/* Stats Header */}
      <div className="px-8 md:px-24 pt-24 pb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-8 relative z-10">
        <div>
          <h2 className="font-black text-4xl md:text-7xl lg:text-8xl text-brand-black uppercase tracking-tighter leading-none">
            OPEN SOURCE <br /> ECOSYSTEM
          </h2>
        </div>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2 font-mono text-brand-blue border-2 border-brand-blue rounded-full px-6 py-2 text-sm font-bold bg-white">
            651+ STARS
          </div>
          <div className="flex items-center gap-2 font-mono text-brand-blue border-2 border-brand-blue rounded-full px-6 py-2 text-sm font-bold bg-white">
            18 FORKS
          </div>
        </div>
      </div>

      {/* Sandbox Container */}
      <div 
        ref={containerRef}
        className="relative w-full h-[85vh] md:h-[80vh] px-8 overflow-hidden cursor-crosshair"
      >
        {/* Massive Background Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center select-none pointer-events-none z-0">
          <h2 className="text-[15vw] font-black text-brand-black/[0.03] leading-none uppercase text-center">
            OPEN <br /> SOURCE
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

        {/* Interaction Hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-mono text-brand-black/30 uppercase tracking-[0.4em] animate-pulse pointer-events-none">
          Click to View // Drag to Throw
        </div>
      </div>
    </section>
  );
}
