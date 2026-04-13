import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

export const Github = ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
}: {
    size?: number;
    color?: string;
    strokeWidth?: number;
} & React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={color}
        stroke="none"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.98 3.22 9.2 7.69 10.69.56.1.76-.24.76-.54 0-.27-.01-.98-.02-1.92-3.13.68-3.79-1.51-3.79-1.51-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1 1.66-.71 2.04-1.11.1-.72.39-1.2.71-1.47-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.47.11-3.06 0 0 .95-.3 3.1 1.16A10.8 10.8 0 0112 6.84c.96.01 1.93.13 2.83.38 2.15-1.46 3.1-1.16 3.1-1.16.61 1.59.23 2.77.11 3.06.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.04.76 2.1 0 1.52-.01 2.74-.01 3.11 0 .3.2.65.77.54A11.26 11.26 0 0023.25 11.75C23.25 5.48 18.27.5 12 .5z" />
    </svg>
);

interface Project {
    id: number;
    title: string;
    type: string;
    tech: string[];
    description: string;
    metrics: string;
    links: { code?: string; demo?: string };
}

export default function ProjectCard({ project }: { project: Project }) {
    return (
        <motion.div
            initial="initial"
            whileHover="hover"
            className="group relative w-full min-h-[50vh] md:min-h-[60vh] bg-brand-black rounded-[2rem] p-8 md:p-16 flex flex-col justify-between overflow-hidden border border-brand-white/5 cursor-pointer"
        >
            {/* Background Decorative Element (Subtle) */}
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity hidden md:block">
                <ArrowUpRight className="text-brand-orange w-12 h-12" />
            </div>

            {/* Header Info */}
            <div className="relative z-10">
                <motion.p
                    variants={{
                        initial: { y: 0 },
                        hover: { y: -5 },
                    }}
                    className="font-mono text-brand-orange text-sm md:text-base uppercase tracking-widest mb-4"
                >
                    // {project.type}
                </motion.p>
                <motion.h3
                    variants={{
                        initial: { y: 0 },
                        hover: { y: -10 },
                    }}
                    className="text-4xl md:text-7xl lg:text-8xl font-black text-brand-white tracking-tighter leading-none uppercase"
                >
                    {project.title}
                </motion.h3>
            </div>

            {/* Content - Removed motion variants to rely on CSS for mobile visibility */}
            <div className="relative z-10 mt-12 md:mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end opacity-100 md:opacity-0 md:group-hover:opacity-100 translate-y-0 md:translate-y-5 md:group-hover:translate-y-0 transition-all duration-500 ease-out">
                    <div className="space-y-6 md:space-y-8">
                        <p className="text-lg md:text-xl text-brand-white/60 leading-relaxed max-w-xl font-medium">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2 md:gap-3">
                            {project.tech.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-brand-white/10 text-[10px] md:text-sm font-mono text-brand-white/80 font-medium"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col items-start lg:items-end gap-6">
                        <div className="text-left lg:text-right">
                            <p className="font-mono text-[10px] uppercase text-brand-white/30 tracking-[0.2em] mb-2">
                                Technical Impact
                            </p>
                            <p className="text-brand-orange font-bold text-base md:text-lg">
                                {project.metrics}
                            </p>
                        </div>

                        <div className="flex gap-6 md:gap-8">
                            {project.links.code && (
                                <a
                                    href={project.links.code}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-brand-white hover:text-brand-orange transition-colors font-bold uppercase text-xs md:text-sm tracking-widest"
                                    onPointerDownCapture={(e) => e.stopPropagation()}
                                >
                                    Code <Github size={14} />
                                </a>
                            )}
                            {project.links.demo && (
                                <a
                                    href={project.links.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-brand-white hover:text-brand-orange transition-colors font-bold uppercase text-xs md:text-sm tracking-widest"
                                    onPointerDownCapture={(e) => e.stopPropagation()}
                                >
                                    Live <ExternalLink size={14} />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Hover background effect */}
            <motion.div
                variants={{
                    initial: { opacity: 0 },
                    hover: { opacity: 0.03 },
                }}
                className="absolute inset-0 bg-brand-orange pointer-events-none hidden md:block"
            />
        </motion.div>
    );
}
