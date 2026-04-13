import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const setups = [
    {
        id: "seraphic",
        command: "./fetch-hyprland --theme seraphic",
        name: "Seraphic Dotfiles",
        type: "Hyprland / Rofi / SDDM",
        image: "/env/seraphic.gif",
        url: "https://github.com/LoneWolf4713/seraphic.dotfiles",
    },

    {
        id: "aeronix",
        command: "neofetch --config aeronix",
        name: "Aeronix Configuration",
        type: "Custom Rice",
        image: "/env/aeronix.png",
        url: "https://github.com/LoneWolf4713/aeronix-dotfiles",
    },
];

const ArchLogo = () => (
    <svg
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        className="w-12 h-12 md:w-16 md:h-16 fill-current text-brand-black"
    >
        <path d="M11.99 2.47c-.12 0-.23.05-.31.14l-11.5 18.82c-.08.13-.08.29-.01.42.08.13.22.21.37.21h22.92c.15 0 .29-.08.37-.21.08-.13.08-.29-.01-.42L12.3 2.61c-.08-.09-.19-.14-.31-.14zm0 2.92l9.08 14.86H2.91L11.99 5.39z" />
    </svg>
);

export default function Environment() {
    const [activeSetupId, setActiveSetupId] = useState(setups[0].id);

    const activeSetup = setups.find((s) => s.id === activeSetupId) || setups[0];

    return (
        <section id="environment" className="w-full min-h-screen bg-brand-white text-brand-black py-32 px-8 flex flex-col border-t border-brand-black/5">
            <div className="flex items-center gap-6 mb-16">
                <h2 className="text-[8vw] font-black leading-none uppercase tracking-tighter">
                    THE ENVIRONMENT
                </h2>
                <ArchLogo />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Left Column: Terminal Menu */}
                <div className="lg:col-span-4 flex flex-col gap-2">
                    <p className="font-mono text-xs text-brand-orange mb-4 uppercase tracking-[0.3em]">
                        // Select Dotfiles
                    </p>
                    {setups.map((setup) => (
                        <div
                            key={setup.id}
                            onClick={() => setActiveSetupId(setup.id)}
                            className={`
                font-mono text-lg md:text-xl py-4 cursor-pointer border-l-2 pl-6 transition-all duration-300
                ${
                    activeSetupId === setup.id
                        ? "border-brand-orange text-brand-black bg-brand-black/5"
                        : "border-gray-300 text-gray-400 hover:text-brand-black hover:border-gray-400"
                }
              `}
                        >
                            <span className="text-brand-orange mr-2">$</span>
                            {setup.command}
                        </div>
                    ))}

                    <div className="mt-8 p-6 bg-brand-black/5 border border-gray-200 rounded-lg hidden lg:block">
                        <p className="font-mono text-[10px] text-gray-400 uppercase mb-2">
                            OS Status
                        </p>
                        <div className="flex gap-2 mb-1">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <p className="font-mono text-[10px] text-brand-black/80">
                                ROLLING RELEASE: STABLE
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <div className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                            <p className="font-mono text-[10px] text-brand-black/80">
                                KERNEL: 6.8.x-arch1-1
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Display Zone */}
                <div className="lg:col-span-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSetup.id}
                            initial={{ opacity: 0, y: 20, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.98 }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 20,
                            }}
                            className="w-full"
                        >
                            <a
                                href={activeSetup.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block group cursor-pointer"
                            >
                                {/* 16:9 Aspect Ratio Container */}
                                <div className="relative aspect-video w-full overflow-hidden border-2 border-gray-200 rounded-xl bg-gray-100 shadow-xl group-hover:scale-[1.02] transition-transform duration-500">
                                    <img
                                        src={activeSetup.image}
                                        alt={activeSetup.name}
                                        className="w-full h-full object-cover"
                                    />

                                    {/* Terminal Overlay */}
                                    <div className="absolute top-4 left-4 bg-brand-black/80 backdrop-blur-md px-3 py-1 rounded border border-brand-white/10">
                                        <p className="font-mono text-[10px] text-brand-orange uppercase">
                                            display_rice_0x
                                            {activeSetup.id.length}
                                        </p>
                                    </div>

                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-brand-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <p className="bg-brand-white text-brand-black font-mono text-xs px-4 py-2 rounded-full font-bold shadow-2xl">
                                            VIEW ON GITHUB ↗
                                        </p>
                                    </div>
                                </div>
                            </a>

                            {/* Meta Details */}
                            <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-t border-gray-200 pt-6">
                                <div>
                                    <p className="font-mono text-[10px] text-gray-400 uppercase mb-1 tracking-widest">
                                        Environment Name
                                    </p>
                                    <h3 className="text-2xl md:text-3xl font-black text-brand-black uppercase tracking-tighter leading-none">
                                        {activeSetup.name}
                                    </h3>
                                </div>
                                <div className="md:text-right">
                                    <p className="font-mono text-[10px] text-gray-400 uppercase mb-1 tracking-widest">
                                        Rice Configuration
                                    </p>
                                    <p className="font-mono text-brand-orange text-sm uppercase font-bold tracking-widest">
                                        {activeSetup.type}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
