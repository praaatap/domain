"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

export function ParallaxFooter() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    // Smoother spring physics
    const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };

    const y = useSpring(
        useTransform(scrollYProgress, [0, 1], [200, -100]),
        springConfig
    );

    const opacity = useSpring(
        useTransform(scrollYProgress, [0, 0.3, 0.5], [0, 0.5, 1]),
        springConfig
    );

    const scale = useSpring(
        useTransform(scrollYProgress, [0.3, 1], [0.8, 1]),
        springConfig
    );

    const letterSpacing = useTransform(
        scrollYProgress,
        [0.3, 0.7],
        ["0.5em", "0.1em"]
    );

    return (
        <footer
            ref={containerRef}
            className="relative h-[80vh] flex items-center justify-center overflow-hidden"
        >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-[var(--surface)] to-[var(--background)]" />

            {/* Animated lines - reduced from 5 to 3 for performance */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(3)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute h-px w-full bg-gradient-to-r from-transparent via-[var(--surface-border)] to-transparent"
                        style={{
                            top: `${25 + i * 20}%`,
                            opacity: 0.3 - i * 0.08,
                        }}
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{
                            duration: 10 + i * 3,
                            repeat: Infinity,
                            ease: "linear",
                            delay: i * 0.8,
                        }}
                    />
                ))}
            </div>

            <motion.div
                style={{ y, opacity, scale }}
                className="relative z-10 text-center px-6"
            >
                <motion.span
                    className="block text-sm font-medium uppercase tracking-[0.3em] text-[var(--accent)] mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    Ready to start?
                </motion.span>

                <motion.h2
                    style={{ letterSpacing }}
                    className="text-6xl md:text-8xl lg:text-[12rem] font-bold text-[var(--text-primary)] leading-none tracking-tight"
                >
                    LET'S
                </motion.h2>
                <motion.h2
                    style={{ letterSpacing }}
                    className="text-6xl md:text-8xl lg:text-[12rem] font-bold leading-none bg-gradient-to-r from-[var(--text-primary)] via-[var(--accent)] to-[var(--text-secondary)] bg-clip-text text-transparent"
                >
                    BUILD
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mt-12"
                >
                    <a
                        href="mailto:hello@pratapsingh.me"
                        className="group inline-flex items-center gap-4 text-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
                    >
                        <span className="relative">
                            hello@pratapsingh.me
                            <span className="absolute -bottom-1 left-0 w-0 h-px bg-[var(--accent)] transition-all duration-500 group-hover:w-full" />
                        </span>
                        <motion.span
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            →
                        </motion.span>
                    </a>
                </motion.div>
            </motion.div>

            {/* Bottom bar */}
            <div className="absolute bottom-0 left-0 right-0 py-8 px-6">
                <div className="max-w-7xl mx-auto flex items-center justify-between border-t border-[var(--surface-border)] pt-8">
                    <p className="text-sm text-[var(--text-muted)]">
                        © {new Date().getFullYear()} Pratap Singh
                    </p>
                    <p className="text-sm text-[var(--text-muted)]">
                        Built with Next.js & Three.js
                    </p>
                </div>
            </div>
        </footer>
    );
}
