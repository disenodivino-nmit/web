"use client";

import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { useRef } from "react";

/* -------------------------------------------------------------------------- */
/*  REUSABLE ANIMATED SECTION WRAPPER                                         */
/* -------------------------------------------------------------------------- */
/* -------------------------------------------------------------------------- */
/*  REUSABLE ANIMATED SECTION WRAPPER                                         */
/* -------------------------------------------------------------------------- */
/* -------------------------------------------------------------------------- */
/*  REUSABLE ANIMATED SECTION WRAPPER                                         */
/* -------------------------------------------------------------------------- */
function AnimatedSection({
    children,
    className = "",
    id,
}: {
    children: React.ReactNode;
    className?: string;
    id?: string;
}) {
    return (
        <section
            id={id}
            className={`
        relative w-full flex flex-col justify-center
        min-h-[140vh]
        px-6 md:px-0 /* Tailwind fallback */
        py-40 md:py-64
        ${className}
      `}
            style={{ paddingLeft: "10vw", paddingRight: "10vw" }} // FORCE SPACING
        >
            <div className="max-w-[1200px] mx-auto w-full">
                {children}
            </div>
        </section>
    );
}

/* ========================================================================== */
/*  NAVIGATION BAR                                                             */
/* ========================================================================== */
/* ========================================================================== */
/*  NAVIGATION BAR - PILL STYLE                                                */
/* ========================================================================== */
/* ========================================================================== */
/*  NAVIGATION BAR - PILL STYLE                                                */
/* ========================================================================== */
function Navbar() {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="fixed top-12 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
            <div className="
        pointer-events-auto
        flex items-center
        rounded-full
        bg-black/40 backdrop-blur-2xl
        border border-white/10
        shadow-[0_8px_32px_rgba(0,0,0,0.5)]
        hover:border-[#40E0D0]/30 hover:shadow-[0_0_30px_rgba(64,224,208,0.15)]
        transition-all duration-500
      "
                style={{ padding: "20px 80px", gap: "60px" }} // FORCE SPACING
            >
                {/* Logo */}
                <a href="#hero" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#40E0D0] to-[#00ffcc] flex items-center justify-center text-black font-black text-xs group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(64,224,208,0.4)]">
                        DD
                    </div>
                </a>

                {/* Separator */}
                <div className="w-[1px] h-6 bg-white/10" />

                {/* Nav Links */}
                <div className="flex items-center gap-10">
                    {[
                        { label: "About", href: "#about" },
                        { label: "Events", href: "#events" },
                        { label: "Team", href: "#team" },
                        { label: "Contact", href: "#contact" },
                    ].map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-white/60 hover:text-[#40E0D0] text-sm font-medium tracking-[0.2em] uppercase transition-colors duration-300 relative group"
                        >
                            {link.label}
                            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#40E0D0] transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                </div>
            </div>
        </motion.nav>
    );
}

/* ========================================================================== */
/*  HERO SECTION                                                               */
/* ========================================================================== */
function HeroSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.3 });

    return (
        <AnimatedSection id="hero" className="items-center text-center pt-64">
            <div ref={ref} className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h1>
                        <span className="block text-white text-[clamp(3rem,10vw,9rem)] font-black leading-[0.9] tracking-tighter">
                            DISEÑO
                        </span>
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] via-[#00ffcc] to-[#40E0D0] text-[clamp(3rem,10vw,9rem)] font-black leading-[0.9] tracking-tighter mt-2">
                            DIVINO
                        </span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="mt-8 md:mt-10"
                >
                    <p className="text-base md:text-xl text-white/50 tracking-[0.4em] font-light uppercase">
                        The UI / UX Club
                    </p>
                    <div className="w-16 h-[1px] bg-[#40E0D0]/40 mx-auto mt-6" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1.5 }}
                    className="mt-20 md:mt-28"
                >
                    <div className="flex flex-col items-center gap-3 text-white/30 text-xs tracking-[0.3em]">
                        <span>SCROLL TO EXPLORE</span>
                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="w-[1px] h-12 bg-gradient-to-b from-[#40E0D0]/60 to-transparent"
                        />
                    </div>
                </motion.div>
            </div>
        </AnimatedSection>
    );
}

/* ========================================================================== */
/*  ABOUT SECTION                                                              */
/* ========================================================================== */
function AboutSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.3 });

    return (
        <AnimatedSection id="about" className="items-start">
            <div ref={ref} className="max-w-3xl">
                {/* Section label */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-4 mb-8"
                >
                    <div className="w-12 h-[1px] bg-[#40E0D0]" />
                    <span className="text-[#40E0D0] text-xs tracking-[0.3em] uppercase font-medium">01 / About</span>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, x: -80 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-10 leading-[1.05]"
                >
                    WHO WE <span className="text-[#40E0D0]">ARE</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="
            text-base sm:text-lg md:text-xl text-white/65 leading-[1.8]
            backdrop-blur-xl bg-white/[0.03] 
            p-10 sm:p-14 md:p-16
            rounded-2xl border border-white/[0.06]
            shadow-[0_8px_40px_rgba(0,0,0,0.3)]
          "
                >
                    Diseño Divino is a community of passionate designers and creative
                    thinkers dedicated to mastering the art and science of UI/UX. We
                    bridge the gap between imagination and interface through workshops,
                    design sprints, and hands-on projects that push creative boundaries.
                </motion.p>
            </div>
        </AnimatedSection>
    );
}

/* ========================================================================== */
/*  EVENTS SECTION — Figma Unplugged                                           */
/* ========================================================================== */
function EventsSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.15 });

    return (
        <AnimatedSection id="events">
            <div ref={ref} className="w-full max-w-6xl mx-auto">
                {/* Section label */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-4 mb-8"
                >
                    <div className="w-12 h-[1px] bg-[#40E0D0]" />
                    <span className="text-[#40E0D0] text-xs tracking-[0.3em] uppercase font-medium">02 / Portfolio</span>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-14 leading-[1.05]"
                >
                    OUR <span className="text-[#40E0D0]">PORTFOLIO</span>
                </motion.h2>

                {/* Event Card: Figma Unplugged */}
                <motion.div
                    initial={{ opacity: 0, y: 60, rotateX: 8 }}
                    animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                    transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="
            group relative overflow-hidden 
            rounded-3xl border border-white/[0.08] 
            bg-black/50 backdrop-blur-2xl
            shadow-[0_8px_60px_rgba(0,0,0,0.4)]
          "
                >
                    {/* Glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#40E0D0]/8 via-transparent to-[#40E0D0]/4 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    <div className="relative p-10 sm:p-14 md:p-16 lg:p-20 flex flex-col lg:flex-row gap-10 lg:gap-16">
                        {/* Left: Content */}
                        <div className="flex-1 space-y-6">
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ delay: 0.5 }}
                                className="inline-block px-5 py-2 rounded-full text-xs font-bold tracking-[0.15em] text-black bg-[#40E0D0]"
                            >
                                FLAGSHIP EVENT
                            </motion.span>

                            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
                                FIGMA{" "}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#00ffcc]">
                                    UNPLUGGED
                                </span>
                            </h3>

                            <p className="text-white/55 text-base sm:text-lg leading-[1.8] max-w-xl">
                                A one-day intensive workshop covering the fundamentals of design
                                — from wireframing and prototyping to visual hierarchy and
                                micro-interactions. Participants get hands-on experience with
                                Figma and leave with a portfolio-ready project.
                            </p>

                            <div className="flex flex-wrap gap-3 pt-2">
                                {["Wireframing", "Prototyping", "UI Design", "UX Research", "Design Systems"].map(
                                    (tag, i) => (
                                        <motion.span
                                            key={tag}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                            transition={{ delay: 0.6 + i * 0.08 }}
                                            className="px-4 py-1.5 rounded-full text-xs sm:text-sm text-[#40E0D0] border border-[#40E0D0]/25 bg-[#40E0D0]/[0.04]"
                                        >
                                            {tag}
                                        </motion.span>
                                    )
                                )}
                            </div>

                            <div className="flex gap-8 pt-4 text-white/35 text-sm">
                                <div className="text-center">
                                    <span className="block text-3xl md:text-4xl font-black text-[#40E0D0]">1</span>
                                    <span className="text-xs tracking-wider">Day</span>
                                </div>
                                <div className="text-center">
                                    <span className="block text-3xl md:text-4xl font-black text-[#40E0D0]">50+</span>
                                    <span className="text-xs tracking-wider">Participants</span>
                                </div>
                                <div className="text-center">
                                    <span className="block text-3xl md:text-4xl font-black text-[#40E0D0]">5</span>
                                    <span className="text-xs tracking-wider">Mentors</span>
                                </div>
                            </div>
                        </div>

                        {/* Right: Visual accent */}
                        <div className="flex-shrink-0 w-full lg:w-80 h-64 lg:h-auto rounded-2xl bg-gradient-to-br from-[#40E0D0]/15 to-black/60 border border-white/[0.04] flex items-center justify-center overflow-hidden">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                                className="text-[#40E0D0]/15 text-[10rem] font-black select-none"
                            >
                                F
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatedSection>
    );
}

/* ========================================================================== */
/*  TEAM SECTION — cards slide from right to left                              */
/* ========================================================================== */

/* ========================================================================== */
/*  TEAM SECTION — Sticky Horizontal Scroll (Pinning)                          */
/* ========================================================================== */

const teamMembers = [
    { name: "President", role: "Lead Designer", color: "#40E0D0" },
    { name: "Vice President", role: "UX Researcher", color: "#00ffcc" },
    { name: "Secretary", role: "Visual Designer", color: "#40E0D0" },
    { name: "Treasurer", role: "Dev Lead", color: "#00ffcc" },
    { name: "Creative Head", role: "Motion Designer", color: "#40E0D0" },
    { name: "Tech Lead", role: "Frontend Dev", color: "#00ffcc" },
];

function TeamSection() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // Maps vertical scroll (0 to 1) to horizontal movement (0% to -X%)
    const x = useTransform(scrollYProgress, [0, 1], ["20%", "-85%"]);

    return (
        <section ref={targetRef} id="team" className="relative h-[400vh] bg-transparent">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">

                {/* Section Title (Fixed Position relative to sticky container) */}
                <div className="absolute top-32 left-10 md:left-20 z-20 pointer-events-none">
                    <div className="flex items-center gap-4 mb-4">
                        <span className="text-[#40E0D0] text-xs tracking-[0.3em] uppercase font-medium">03 / Team</span>
                        <div className="w-12 h-[1px] bg-[#40E0D0]" />
                    </div>
                    <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-[1.05]">
                        OUR <span className="text-[#40E0D0]">CREATORS</span>
                    </h2>
                </div>

                {/* Horizontal Moving Track */}
                <motion.div style={{ x }} className="flex gap-16 pl-[40vw] pr-20 items-center">
                    {teamMembers.map((member, i) => (
                        <div
                            key={member.name}
                            className="
                group relative flex-shrink-0
                w-[20rem] sm:w-[26rem] h-[28rem] sm:h-[34rem]
                rounded-3xl border border-white/[0.08]
                bg-black/60 backdrop-blur-2xl overflow-hidden cursor-pointer
                shadow-[0_4px_30px_rgba(0,0,0,0.3)]
                transition-all duration-500
                hover:scale-105 hover:border-[#40E0D0]/30
                hover:shadow-[0_20px_60px_rgba(64,224,208,0.15)]
              "
                        >
                            {/* Gradient top wash */}
                            <div
                                className="absolute top-0 left-0 right-0 h-2/3 opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                                style={{
                                    background: `linear-gradient(180deg, ${member.color} 0%, transparent 100%)`,
                                }}
                            />

                            {/* Card content */}
                            <div className="relative z-10 flex flex-col items-center justify-center h-full px-12 text-center">
                                <div
                                    className="w-32 h-32 rounded-full mb-8 border-2 flex items-center justify-center text-4xl font-black transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12"
                                    style={{
                                        borderColor: member.color,
                                        color: member.color,
                                        background: `${member.color}10`,
                                        boxShadow: `0 0 30px ${member.color}40`,
                                    }}
                                >
                                    {member.name[0]}
                                </div>
                                <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-wide">{member.name}</h3>
                                <p className="text-sm text-white/50 tracking-[0.2em] uppercase">{member.role}</p>

                                {/* Bottom accent line */}
                                <div
                                    className="absolute bottom-10 w-12 h-[2px] rounded-full transition-all duration-500 group-hover:w-32"
                                    style={{ backgroundColor: member.color }}
                                />
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

/* ========================================================================== */
/*  FOOTER / CTA SECTION                                                       */
/* ========================================================================== */
function FooterSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.3 });

    return (
        <AnimatedSection id="contact" className="items-center text-center">
            <div ref={ref} className="max-w-3xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[1.05]"
                >
                    READY TO{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#00ffcc]">
                        CREATE?
                    </span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.3 }}
                    className="text-white/45 text-base sm:text-lg mb-12 max-w-md mx-auto leading-relaxed"
                >
                    Join Diseño Divino and be part of the next generation of designers.
                </motion.p>

                <motion.a
                    href="#"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="
            inline-block px-10 py-4
            bg-[#40E0D0] text-black font-bold text-base sm:text-lg
            rounded-full
            shadow-[0_0_40px_rgba(64,224,208,0.25)]
            hover:shadow-[0_0_60px_rgba(64,224,208,0.45)]
            transition-shadow duration-500
          "
                >
                    JOIN THE CLUB
                </motion.a>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 }}
                    className="mt-20 flex gap-6 sm:gap-10 justify-center flex-wrap"
                >
                    {["Instagram", "LinkedIn", "Behance", "Email"].map((link) => (
                        <a
                            key={link}
                            href="#"
                            className="text-white/25 hover:text-[#40E0D0] transition-colors duration-300 text-xs sm:text-sm tracking-[0.2em] uppercase"
                        >
                            {link}
                        </a>
                    ))}
                </motion.div>

                <div className="mt-20 pt-8 border-t border-white/[0.05] text-white/15 text-xs tracking-[0.2em]">
                    © 2026 DISEÑO DIVINO — THE UI/UX CLUB
                </div>
            </div>
        </AnimatedSection>
    );
}

/* ========================================================================== */
/*  EXPORT — all sections compose into a single scrollable overlay             */
/* ========================================================================== */
export function ScrollContent() {
    return (
        <div className="relative z-10">
            <Navbar />
            <HeroSection />
            <AboutSection />
            <EventsSection />
            <TeamSection />
            <FooterSection />
        </div>
    );
}
