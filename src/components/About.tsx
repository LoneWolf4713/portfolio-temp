import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TiltCard from './TiltCard';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardContainerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Mobile: stack naturally. Desktop: pin the card.
      mm.add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          pin: cardContainerRef.current,
          scrub: true,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="about"
      ref={sectionRef} 
      className="relative w-full min-h-[150vh] bg-brand-white py-32 px-6 md:px-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left Column: Typography */}
        <div className="flex flex-col">
          <p className="font-mono text-brand-orange text-sm mb-6 uppercase tracking-widest">
            // Architecture at the Core
          </p>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-brand-black tracking-tighter leading-[0.9] mb-12 uppercase">
            Architecting precision backends & AI-driven platforms.
          </h2>
          <div className="space-y-6 max-w-lg">
            <p className="text-lg md:text-xl text-brand-black/60 leading-relaxed font-medium">
              Specializing in robust, full-stack architectures. My focus lies in 
              engineering precision-safe REST APIs with FastAPI, ensuring transaction 
              integrity in PostgreSQL, and orchestrating serverless deployments.
            </p>
            <p className="text-lg md:text-xl text-brand-black/60 leading-relaxed font-medium">
              Beyond traditional backends, I build highly responsive frontend experiences 
              using Next.js and Tailwind CSS, backed by lightweight CMS architectures like 
              Strapi. Recently, my work on AI-integrated hospital triage systems secured 
              a top 25 spot at the Embassy of Israel's AI4Humanity Summit.
            </p>
          </div>
          
          <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-brand-black/10 pt-8">
            <div>
              <p className="font-mono text-xs uppercase text-brand-black/40 mb-2">Languages & Core</p>
              <p className="font-bold text-brand-black">Python, Java, C, JavaScript, SQL</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-brand-black/40 mb-2">AI & Agentic</p>
              <p className="font-bold text-brand-black">LangGraph, LangChain, Agentic Workflows</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-brand-black/40 mb-2">Backend & DB</p>
              <p className="font-bold text-brand-black">FastAPI, PostgreSQL, Redis, MySQL</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-brand-black/40 mb-2">Frontend & UI</p>
              <p className="font-bold text-brand-black">Next.js, React, GSAP, Framer, Tailwind</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-brand-black/40 mb-2">Systems & Ops</p>
              <p className="font-bold text-brand-black">Arch Linux, Git, WSL, Vercel</p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase text-brand-black/40 mb-2">Specialization</p>
              <p className="font-bold text-brand-black">LLM Function Calling, Web Scraping</p>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Tilt Card */}
        <div 
          ref={cardContainerRef} 
          className="flex items-center justify-center lg:h-screen"
        >
          <TiltCard />
        </div>
      </div>
    </section>
  );
}
