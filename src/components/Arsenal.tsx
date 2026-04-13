import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const certifications = [
    {
        id: "LFC111",
        name: "Open Source Technical Documentation Essentials",
        issuer: "The Linux Foundation",
        image: "/badges/lfc111.png",
        date: "May 16, 2025",
    },
    {
        id: "LFC112",
        name: "Creating Effective Documentation for Developers",
        issuer: "The Linux Foundation",
        image: "/badges/lfc112.png",
        date: "May 16, 2025",
    },
    {
        id: "LFC191",
        name: "Open Source Licensing Basics for Software Developers",
        issuer: "The Linux Foundation",
        image: "/badges/lfc191.png",
        date: "May 16, 2025",
    },
    {
        id: "LFC193",
        name: "Introduction to Open Source Licensing Compliance Management",
        issuer: "The Linux Foundation",
        image: "/badges/lfc193.png",
        date: "May 17, 2025",
    },
    {
        id: "LFC194",
        name: "Implementing Open Source License Compliance Management",
        issuer: "The Linux Foundation",
        image: "/badges/lfc194.png",
        date: "May 17, 2025",
    },
    {
        id: "LFD102",
        name: "A Beginner's Guide to Open Source Software Development",
        issuer: "The Linux Foundation",
        image: "/badges/lfd102.png",
        date: "May 16, 2025",
    },
    {
        id: "LFEL1005",
        name: "Security Self-Assessments for Open Source Projects",
        issuer: "The Linux Foundation",
        image: "/badges/lfel1005.png",
        date: "May 17, 2025",
    },
    {
        id: "LINUX-UNHATCHED",
        name: "Linux Unhatched",
        issuer: "Cisco",
        image: "/badges/linux-unhatched.png",
        date: "May 15, 2025",
    },
    {
        id: "SCR-FE",
        name: "Frontend Developer Career Path",
        issuer: "Scrimba",
        image: "/badges/scrimba.png",
        date: "Jan 15, 2026",
    },
    {
        id: "SCR-AI",
        name: "AI Engineer Path",
        issuer: "Scrimba",
        image: "/badges/scrimba.png",
        date: "Jan 15, 2026",
    },
    {
        id: "SCR-BE",
        name: "Backend Developer Career Path",
        issuer: "Scrimba",
        image: "/badges/scrimba.png",
        date: "Jan 10, 2026",
    },
    {
        id: "SCR-REACT",
        name: "Learn React",
        issuer: "Scrimba",
        image: "/badges/scrimba.png",
        date: "Dec 28, 2026",
    },
];

const octagonClip =
    "[clip-path:polygon(30%_0%,_70%_0%,_100%_30%,_100%_70%,_70%_100%,_30%_100%,_0%_70%,_0%_30%)]";

export default function Arsenal() {
    const [hoveredCert, setHoveredCert] = useState<
        (typeof certifications)[0] | null
    >(null);

    return (
        <section
            id="arsenal"
            className="w-full min-h-[80vh] py-24 md:py-32 bg-brand-white relative overflow-hidden font-sans"
        >
            <div className="container mx-auto px-4">
                <div className="mb-16 md:mb-24 text-center">
                    <p className="font-mono text-brand-orange text-sm md:text-base uppercase tracking-[0.4em] font-bold mb-4">
                        // Verified Expertise
                    </p>
                    <h2 className="text-[10vw] font-black text-brand-black leading-none uppercase tracking-tighter font-sans">
                        THE ARSENAL
                    </h2>
                    <p className="mt-6 text-lg md:text-xl text-brand-black/60 font-medium max-w-2xl mx-auto font-sans leading-tight">
                        A collection of technical certifications and specializations focused on open-source, backend architecture, and AI engineering.
                    </p>
                </div>

                {/* Octagon Grid */}
                <div className="flex flex-wrap justify-center max-w-6xl mx-auto gap-0 mb-12 md:mb-20">
                    {certifications.map((cert) => (
                        <motion.div
                            key={`${cert.id}-${cert.name}`}
                            onMouseEnter={() => setHoveredCert(cert)}
                            onMouseLeave={() => setHoveredCert(null)}
                            onClick={() => setHoveredCert(cert)} // Mobile click support
                            whileHover={{ scale: 1.05, zIndex: 10 }}
                            className="relative group cursor-crosshair"
                        >
                            {/* Wrapper Div (The Border) */}
                            <motion.div
                                animate={{
                                    backgroundColor:
                                        hoveredCert?.name === cert.name
                                            ? "#FF5722"
                                            : "#0a0a0a",
                                }}
                                className={`w-24 h-24 md:w-44 md:h-44 flex items-center justify-center transition-colors duration-300 ${octagonClip}`}
                            >
                                {/* Padding Div (The Gap) */}
                                <div
                                    className={`w-[95%] h-[95%] bg-brand-white flex items-center justify-center ${octagonClip}`}
                                >
                                    {/* Image Div */}
                                    <div
                                        className={`w-[85%] h-[85%] bg-gray-50 flex items-center justify-center overflow-hidden ${octagonClip}`}
                                    >
                                        <img
                                            src={cert.image}
                                            alt={cert.name}
                                            className={`w-full h-full object-contain transition-all duration-500 ${
                                                hoveredCert?.name === cert.name
                                                    ? "grayscale-0"
                                                    : "grayscale brightness-95"
                                            }`}
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* Readout Area */}
                <div className="min-h-[180px] flex flex-col items-center justify-center text-center">
                    <AnimatePresence mode="wait">
                        {hoveredCert ? (
                            <motion.div
                                key={`${hoveredCert.id}-${hoveredCert.name}`}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{
                                    duration: 0.3,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                className="max-w-4xl px-6"
                            >
                                <p className="font-mono text-[10px] md:text-xs text-brand-orange mb-2 uppercase tracking-[0.3em] font-bold">
                                    {hoveredCert.issuer}
                                </p>
                                <h3 className="text-xl md:text-4xl lg:text-5xl font-black text-brand-black uppercase tracking-tighter leading-none mb-4 font-sans">
                                    {hoveredCert.name}
                                </h3>
                                <p className="font-mono text-[10px] md:text-sm text-gray-400 uppercase tracking-widest italic font-bold">
                                    Issued: {hoveredCert.date}
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-2 font-mono"
                            >
                                <p className="font-mono text-[10px] md:text-sm text-brand-black/20 uppercase tracking-[0.4em] italic font-bold">
                                    // Verify technical credentials
                                </p>
                                <p className="font-mono text-[9px] text-brand-orange uppercase tracking-[0.2em] md:hidden font-bold">
                                    (Tap to view details on mobile)
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Background Decorative Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 opacity-[0.02] pointer-events-none">
                <h2 className="text-[40vw] font-black text-brand-black uppercase font-sans">
                    BADGE
                </h2>
            </div>
        </section>
    );
}
