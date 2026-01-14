"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";

// Lazy load Three.js bundle for performance
const ShaderBackground = dynamic(
    () =>
        import("@/components/three/ShaderBackground").then(
            (mod) => mod.ShaderBackground
        ),
    {
        ssr: false,
        loading: () => (
            <div className="absolute inset-0 bg-[var(--background)]" />
        ),
    }
);

const headingVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 1,
            ease: [0.16, 1, 0.3, 1] as const,
        },
    },
};

const subtitleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1] as const,
            delay: 0.2,
        },
    },
};

const ctaVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1] as const,
            delay: 0.4,
        },
    },
};

// Simplified text animation - word-by-word instead of character-by-character for better performance
function AnimatedText({ text, className }: { text: string; className?: string }) {
    const words = text.split(" ");
    return (
        <span className={className}>
            {words.map((word, index) => (
                <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.5,
                        delay: 0.5 + index * 0.1,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                >
                    {word}{index < words.length - 1 ? "\u00A0" : ""}
                </motion.span>
            ))}
        </span>
    );
}

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    // Parallax effects
    const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

    return (
        <section
            id="hero"
            ref={containerRef}
            className="relative flex min-h-screen items-center justify-center overflow-hidden"
        >
            {/* 3D Shader Background */}
            <ShaderBackground className="pointer-events-none" />

            {/* Gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--background)] pointer-events-none" />

            {/* Animated lines */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/3 w-full h-px bg-gradient-to-r from-transparent via-[var(--accent)]/20 to-transparent"
                />
                <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: "-100%" }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: 5 }}
                    className="absolute top-2/3 w-full h-px bg-gradient-to-r from-transparent via-[var(--accent)]/10 to-transparent"
                />
            </div>

            {/* Content */}
            <motion.div
                style={{ y: textY, opacity, scale }}
                className="relative z-10 mx-auto max-w-5xl px-6 text-center"
            >
                {/* Floating badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass"
                >
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium text-[var(--text-secondary)]">
                        Available for new projects
                    </span>
                </motion.div>

                <motion.h1
                    initial="hidden"
                    animate="visible"
                    variants={headingVariants}
                    className="mb-8 text-5xl font-semibold leading-[1.1] tracking-tight text-[var(--text-primary)] md:text-7xl lg:text-8xl"
                >
                    <AnimatedText text="Engineering" />
                    <br />
                    <span className="relative inline-block mt-2">
                        <AnimatedText
                            text="Scalable Systems"
                            className="bg-gradient-to-r from-[var(--text-primary)] via-[var(--accent)] to-[var(--text-secondary)] bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient"
                        />
                        {/* Decorative underline */}
                        <motion.svg
                            viewBox="0 0 300 20"
                            className="absolute -bottom-4 left-0 w-full h-4 text-[var(--accent)]"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 0.5 }}
                            transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
                        >
                            <motion.path
                                d="M0 10 Q75 20 150 10 T300 10"
                                stroke="currentColor"
                                strokeWidth="2"
                                fill="none"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 1.5, delay: 1 }}
                            />
                        </motion.svg>
                    </span>
                </motion.h1>

                <motion.p
                    initial="hidden"
                    animate="visible"
                    variants={subtitleVariants}
                    className="mx-auto mb-12 max-w-2xl text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed"
                >
                    Building high-performance applications with modern technologies.
                    <br className="hidden md:block" />
                    Focused on elegant solutions and exceptional user experiences.
                </motion.p>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={ctaVariants}
                    className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center"
                >
                    <MagneticButton href="#work">
                        <span className="flex items-center gap-2">
                            View My Work
                            <motion.span
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                →
                            </motion.span>
                        </span>
                    </MagneticButton>

                    <a
                        href="#contact"
                        className="group flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--text-primary)]"
                    >
                        <span className="relative">
                            Get in Touch
                            <span className="absolute -bottom-1 left-0 w-0 h-px bg-[var(--text-primary)] transition-all duration-300 group-hover:w-full" />
                        </span>
                    </a>
                </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 0.8 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="flex flex-col items-center gap-3 text-[var(--text-muted)]"
                >
                    <motion.div
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-6 h-10 rounded-full border-2 border-[var(--surface-border)] flex items-start justify-center p-2"
                    >
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)]"
                        />
                    </motion.div>
                    <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
                </motion.div>
            </motion.div>

            {/* Corner decorations */}
            <div className="absolute top-8 left-8 w-24 h-24 border-l-2 border-t-2 border-[var(--surface-border)] opacity-30" />
            <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-[var(--surface-border)] opacity-30" />
        </section>
    );
}
