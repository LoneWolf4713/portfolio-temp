import AccordionItem from "./AccordionItem";

const experiences = [
    {
        id: "01",
        role: "Open Source Contributor",
        org: "SWOC Season 5 & SSOC",
        date: "Jan 2025 - Mar 2025",
        image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=400&auto=format&fit=crop",
        details: [
            "Led complete UI overhaul for a comprehensive web-dev repository.",
            "Developed AJAX-based contact forms and email popup systems.",
            "Resolved rendering errors and logic bugs in Gityzer and Matrubodhah.",
        ],
    },
    {
        id: "02",
        role: "Logistics & Technical",
        org: "OWASP IIITD",
        date: "Conferences",
        image: "/owasp.png",
        details: [
            "Facilitated logistics and technical operations for THM Delhi.",
            "Coordinated efforts for DEFCON Delhi 0x07.",
        ],
    },
    {
        id: "03",
        role: "Operations Member",
        org: "GirlUp Udaan",
        date: "Odyssey 25",
        image: "/girlup.png",
        details: ["Organized 'Smash The Paintiarchy' awareness event."],
    },
];

export default function Log() {
    return (
        <section id="log" className="relative w-full bg-brand-white font-sans">
            {/* Experience Section */}
            <div className="py-32 px-6 md:px-24">
                <div className="mb-16">
                    <h2 className="text-[10vw] font-black text-brand-black leading-none uppercase tracking-tighter font-sans">
                        EXPERIENCE
                    </h2>
                    <p className="font-mono text-brand-orange text-sm mt-4 uppercase tracking-widest font-bold">
                        // Professional Milestones & Technical Journey
                    </p>
                </div>

                <div className="flex flex-col border-t border-brand-black/10">
                    {experiences.map((exp) => (
                        <AccordionItem key={exp.id} item={exp} />
                    ))}
                </div>
            </div>
        </section>
    );
}
