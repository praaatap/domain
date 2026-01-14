"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { projects, Project } from "@/lib/data";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1] as const,
        },
    },
};

// 3D tilt card wrapper - optimized with reduced tilt intensity
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Optimized spring config with higher damping for less jitter
    const springConfig = { damping: 30, stiffness: 200 };
    const xSpring = useSpring(x, springConfig);
    const ySpring = useSpring(y, springConfig);

    // Reduced tilt intensity from 5deg to 3deg for smoother performance
    const rotateX = useTransform(ySpring, [-0.5, 0.5], ["3deg", "-3deg"]);
    const rotateY = useTransform(xSpring, [-0.5, 0.5], ["-3deg", "3deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const xPos = (e.clientX - rect.left) / rect.width - 0.5;
        const yPos = (e.clientY - rect.top) / rect.height - 0.5;
        x.set(xPos);
        y.set(yPos);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function Projects() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const handleProjectClick = (project: Project) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedProject(null), 300);
    };

    return (
        <section id="work" className="relative py-32 px-6 overflow-hidden">
            {/* Background gradient orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-[var(--accent)]/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-[var(--accent)]/3 rounded-full blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl">
                {/* Section header with animated underline */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
                    className="mb-20 text-center"
                >
                    <motion.span
                        className="inline-block text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)] mb-6"
                        initial={{ opacity: 0, letterSpacing: "0.1em" }}
                        whileInView={{ opacity: 1, letterSpacing: "0.2em" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        Selected Work
                    </motion.span>

                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-[var(--text-primary)] mb-6">
                        Projects that{" "}
                        <span className="relative inline-block">
                            matter
                            <motion.span
                                className="absolute -bottom-2 left-0 h-1 bg-[var(--accent)] rounded-full"
                                initial={{ width: 0 }}
                                whileInView={{ width: "100%" }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            />
                        </span>
                    </h2>

                    <p className="max-w-xl mx-auto text-lg text-[var(--text-secondary)]">
                        A collection of projects that showcase my expertise in building
                        scalable, performant, and beautiful applications.
                    </p>
                </motion.div>

                {/* Enhanced Bento Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(280px,auto)]"
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            variants={itemVariants}
                            onHoverStart={() => setHoveredIndex(index)}
                            onHoverEnd={() => setHoveredIndex(null)}
                            className={
                                project.size === "large"
                                    ? "md:col-span-8 md:row-span-2"
                                    : project.size === "medium"
                                        ? "md:col-span-4 md:row-span-1"
                                        : "md:col-span-4 md:row-span-1"
                            }
                        >
                            <TiltCard className="h-full">
                                <div className="relative h-full">
                                    {/* Spotlight effect on hover */}
                                    <motion.div
                                        className="absolute inset-0 rounded-2xl pointer-events-none"
                                        animate={{
                                            background: hoveredIndex === index
                                                ? "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(59, 130, 246, 0.06), transparent 40%)"
                                                : "none"
                                        }}
                                        transition={{ duration: 0.3 }}
                                    />
                                    <ProjectCard
                                        project={project}
                                        onClick={() => handleProjectClick(project)}
                                    />
                                </div>
                            </TiltCard>
                        </motion.div>
                    ))}
                </motion.div>

                {/* View all projects link */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-16 text-center"
                >
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-3 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
                    >
                        <span className="text-sm font-medium uppercase tracking-widest">
                            View all on GitHub
                        </span>
                        <motion.svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            className="group-hover:translate-x-1 transition-transform"
                        >
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </motion.svg>
                    </a>
                </motion.div>
            </div>

            {/* Project Modal */}
            <ProjectModal
                project={selectedProject}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
            />
        </section>
    );
}
