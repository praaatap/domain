"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { TechStackGrid } from "@/components/ui/TechStackGrid";

const stats = [
    { label: "Years Experience", value: "5+" },
    { label: "Projects Completed", value: "50+" },
    { label: "Technologies", value: "20+" },
    { label: "Coffee Cups", value: "∞" },
];

const aboutParagraphs = [
    "I'm a Full Stack Engineer with a passion for building systems that scale. With 5+ years of experience, I've worked on everything from startups to enterprise solutions.",
    "My approach is simple: write clean code, think about the architecture, and always optimize for the user experience.",
    "When I'm not coding, you'll find me exploring new technologies, contributing to open source, or mentoring other developers.",
];

export function About() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(textRef, { once: false, amount: 0.3 });

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    // Parallax for background elements
    const bgY = useTransform(scrollYProgress, [0, 1], [0, -100]);

    return (
        <section
            id="about"
            ref={containerRef}
            className="relative py-32 px-6 min-h-screen overflow-hidden"
        >
            {/* Animated background grid */}
            <motion.div
                style={{ y: bgY }}
                className="absolute inset-0 pointer-events-none"
            >
                <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--surface-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--surface-border)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)] via-transparent to-[var(--background)]" />
            </motion.div>

            {/* Floating accent orb */}
            <motion.div
                className="absolute top-1/3 right-1/4 w-64 h-64 rounded-full bg-[var(--accent)]/10 blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <div className="relative mx-auto max-w-6xl">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
                    className="mb-20 text-center"
                >
                    <span className="inline-block text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)] mb-6">
                        About Me
                    </span>
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-[var(--text-primary)]">
                        The story so far
                    </h2>
                </motion.div>

                {/* Stats row with premium styling */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24"
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{
                                scale: 1.02,
                                boxShadow: "0 0 40px rgba(59, 130, 246, 0.15)",
                            }}
                            className="group relative text-center p-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm overflow-hidden"
                        >
                            {/* Animated gradient border on hover */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="absolute inset-[-1px] bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 rounded-2xl" />
                            </div>

                            {/* Subtle glow behind number */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-blue-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Content */}
                            <div className="relative z-10">
                                <motion.div
                                    className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-white via-white to-white/60 bg-clip-text text-transparent mb-3"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {stat.value}
                                </motion.div>
                                <div className="text-xs md:text-sm text-white/50 uppercase tracking-[0.15em] font-medium">
                                    {stat.label}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Story paragraphs with staggered reveal */}
                <div ref={textRef} className="mb-24 max-w-3xl mx-auto">
                    {aboutParagraphs.map((paragraph, index) => (
                        <motion.p
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.15,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className="text-xl md:text-2xl leading-relaxed text-white/70 mb-8 last:mb-0"
                        >
                            {paragraph}
                        </motion.p>
                    ))}
                </div>

                {/* Tech Stack with enhanced header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-4 mb-8">
                        <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                            Technologies I work with
                        </h3>
                        <div className="flex-1 h-px bg-gradient-to-r from-[var(--surface-border)] to-transparent" />
                    </div>
                    <TechStackGrid />
                </motion.div>
            </div>
        </section>
    );
}
