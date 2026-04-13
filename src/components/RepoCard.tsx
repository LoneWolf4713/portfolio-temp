import { motion } from 'framer-motion';
import { Github, Star, GitFork } from 'lucide-react';

interface Repo {
  id: number;
  name: string;
  description: string;
  stars: number;
  forks: number;
  url: string;
}

interface RepoCardProps {
  repo: Repo;
  constraintsRef: React.RefObject<HTMLDivElement>;
  initialPos: { top: string; left: string };
}

export default function RepoCard({ repo, constraintsRef, initialPos }: RepoCardProps) {
  return (
    <motion.div
      drag
      dragConstraints={constraintsRef}
      dragElastic={0.2}
      dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ cursor: "grabbing" }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{ 
        position: 'absolute',
        top: initialPos.top,
        left: initialPos.left,
      }}
      className="z-10 w-64 md:w-80 bg-brand-white border-2 border-brand-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(10,10,10,1)] md:shadow-[8px_8px_0px_0px_rgba(10,10,10,1)] select-none cursor-grab active:cursor-grabbing overflow-hidden"
    >
      <div className="p-4 md:p-6">
        <div className="flex justify-between items-start mb-3 md:mb-4">
          <Github 
            size={18} 
            className="text-brand-black md:w-5 md:h-5" 
            draggable={false}
          />
          <div className="flex items-center gap-2 md:gap-3">
            <div className="flex items-center gap-1 font-mono text-brand-orange text-[10px] md:text-xs font-bold">
              <Star 
                size={10} 
                fill="currentColor" 
                draggable={false}
                className="md:w-3 md:h-3"
              />
              {repo.stars}
            </div>
            <div className="flex items-center gap-1 font-mono text-brand-blue text-[10px] md:text-xs font-bold">
              <GitFork 
                size={10} 
                fill="currentColor" 
                draggable={false}
                className="md:w-3 md:h-3"
              />
              {repo.forks}
            </div>
          </div>
        </div>

        <div className="mb-3 md:mb-4">
          <h3 className="text-lg md:text-xl font-bold tracking-tight text-brand-black mb-1 md:mb-2 uppercase truncate">
            {repo.name}
          </h3>
          <p className="text-xs md:text-sm text-brand-black/60 line-clamp-2 leading-snug h-8 md:h-10">
            {repo.description}
          </p>
        </div>

        <div className="flex justify-end items-center pt-3 md:pt-4 border-t border-brand-black/5">
          <a 
            href={repo.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[9px] md:text-[10px] font-mono text-brand-orange uppercase font-bold tracking-widest hover:underline cursor-pointer relative z-20"
            onPointerDownCapture={(e) => e.stopPropagation()}
          >
            View Repository ↗
          </a>
        </div>
      </div>
    </motion.div>
  );
}
