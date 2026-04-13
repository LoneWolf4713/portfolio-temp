import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectCard from './ProjectCard';

gsap.registerPlugin(ScrollTrigger);

const completedProjects = [
  {
    id: 1,
    title: "Patient.exe",
    type: "Multi-Agent Simulator",
    tech: ["LangGraph", "LangChain", "FastAPI", "Redis", "React"],
    description: "Engineered a multi-agent patient simulator using LangGraph to model complex clinical interactions via state-driven conversational graphs, featuring intent detection and LLM self-correction loops.",
    metrics: "Multi-session isolation via Redis checkpointing",
    links: { code: "#", demo: "#" }
  },
  {
    id: 2,
    title: "UniMatch",
    type: "Admission Predictor",
    tech: ["Python", "JavaScript", "PostgreSQL", "Bulma"],
    description: "Developed a privacy-first admission predictor serving 1600+ unique visitors (peak 100+ daily). Optimized frontend architecture to achieve 90+ Google PageSpeed scores.",
    metrics: "Ranked 10th on Google Search",
    links: { demo: "#" }
  },
  {
    id: 3,
    title: "Accurate, Precise, Timely",
    type: "AI Hospital Triage System",
    tech: ["Python", "JavaScript", "PostgreSQL", "Bulma"],
    description: "Spearheaded the full-stack development & AI Integration of an automated hospital system designed to optimize resource allocation and patient scheduling.",
    metrics: "Top 25 Finalist: AI4Humanity Summit (Embassy of Israel)",
    links: { code: "#" }
  },
  {
    id: 4,
    title: "University ERP System",
    type: "Academic Management System",
    tech: ["Java", "Swing", "JDBC", "MySQL", "JUnit 5"],
    description: "Architected a modular ERP using MVC patterns and strict RBAC. Designed a secure dual-database infrastructure to decouple authentication (Shadow-style BCrypt) from core data.",
    metrics: "Transactional SQL & JUnit Validated",
    links: { code: "#" }
  }
];

const ongoingProject = {
  title: "Algos Lab Website",
  type: "Research Platform (Ongoing)",
  tech: ["Next.js", "React", "Tailwind CSS", "Strapi CMS"],
  description: "Engineering a highly responsive full-stack platform for an algorithmic research lab. Architecting a custom, lightweight backend using Strapi CMS to streamline the deployment of academic research content."
};

export default function Work() {
  const containerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none none"
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="work"
      ref={containerRef}
      className="relative w-full bg-brand-white py-32 px-6 md:px-24 overflow-hidden"
    >
      <div className="mb-24">
        <h2 className="text-[10vw] font-black text-brand-black leading-none uppercase tracking-tighter">
          SELECTED <br /> WORKS
        </h2>
      </div>

      <div ref={triggerRef} className="flex flex-col gap-16 md:gap-24">
        {completedProjects.map((project) => (
          <div key={project.id} className="project-card">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>

      {/* Ongoing Project Section */}
      <div className="mt-32 border-t border-brand-black/10 pt-16">
        <div className="mb-12 flex items-center gap-3">
          <p className="font-mono text-brand-blue text-sm uppercase tracking-widest">
            ACTIVE DEPLOYMENT
          </p>
          <div className="w-2 h-2 bg-brand-blue rounded-full animate-pulse" />
        </div>

        <div className="project-card w-full min-h-[40vh] border-2 border-brand-black border-dashed rounded-[2rem] p-8 md:p-12 flex flex-col justify-center relative hover:bg-gray-50 transition-colors group">
          <div className="relative z-10">
            <p className="font-mono text-brand-orange text-sm uppercase tracking-widest mb-4">
              // {ongoingProject.type}
            </p>
            <h3 className="text-4xl md:text-6xl lg:text-7xl font-black text-brand-black tracking-tighter leading-none uppercase mb-8">
              {ongoingProject.title}
            </h3>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
              <div className="space-y-8">
                <p className="text-lg md:text-xl text-brand-black/60 leading-relaxed max-w-xl">
                  {ongoingProject.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {ongoingProject.tech.map((tag) => (
                    <span 
                      key={tag} 
                      className="px-4 py-1.5 rounded-full border border-brand-black/10 text-xs md:text-sm font-mono text-brand-black/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Subtle background flare */}
          <div className="absolute inset-0 bg-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2rem] pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
