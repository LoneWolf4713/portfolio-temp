import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FooterMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!trackRef.current || !containerRef.current) return;
      
      const scrollWidth = trackRef.current.scrollWidth;
      const windowWidth = window.innerWidth;
      
      gsap.to(trackRef.current, {
        x: () => -(scrollWidth - windowWidth),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5, // Slower and more deliberate scroll
          invalidateOnRefresh: true,
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full py-16 bg-brand-black overflow-hidden border-t border-brand-white/5"
    >
      <div 
        ref={trackRef}
        className="flex whitespace-nowrap items-center"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <h3 
            key={i} 
            className="text-[8vw] lg:text-[10vw] font-black uppercase tracking-tighter leading-none text-transparent [-webkit-text-stroke:2px_#f5f5f5] px-16"
          >
            * LET'S BUILD * AVAILABLE FOR INTERNSHIPS
          </h3>
        ))}
      </div>
    </div>
  );
}
