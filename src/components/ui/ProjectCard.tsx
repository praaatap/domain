"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Project } from "@/lib/data";

interface ProjectCardProps {
    project: Project;
    onClick: () => void;
}

// Unique gradient for each project type
const projectGradients: Record<string, { bg: string; accent: string; icon: string }> = {
    "1": {
        bg: "from-blue-950/80 via-indigo-950/60 to-slate-950/90",
        accent: "from-blue-500/20 to-indigo-500/10",
        icon: "☁️",
    },
    "2": {
        bg: "from-emerald-950/80 via-teal-950/60 to-slate-950/90",
        accent: "from-emerald-500/20 to-teal-500/10",
        icon: "📊",
    },
    "3": {
        bg: "from-purple-950/80 via-violet-950/60 to-slate-950/90",
        accent: "from-purple-500/20 to-violet-500/10",
        icon: "🤖",
    },
    "4": {
        bg: "from-amber-950/80 via-orange-950/60 to-slate-950/90",
        accent: "from-amber-500/20 to-orange-500/10",
        icon: "🛒",
    },
    "5": {
        bg: "from-cyan-950/80 via-sky-950/60 to-slate-950/90",
        accent: "from-cyan-500/20 to-sky-500/10",
        icon: "📱",
    },
};

export function ProjectCard({ project, onClick }: ProjectCardProps) {
    const gradient = projectGradients[project.id] || projectGradients["1"];

    return (
        <motion.article
            onClick={onClick}
            className={cn(
                "group relative cursor-pointer overflow-hidden rounded-2xl h-full",
                "border border-white/[0.08] transition-all duration-500",
                "hover:border-white/20",
                project.size === "large" && "md:col-span-2 md:row-span-2",
                project.size === "medium" && "md:col-span-1 md:row-span-1",
                project.size === "small" && "md:col-span-1 md:row-span-1"
            )}
            whileHover={{
                boxShadow: "0 0 60px rgba(59, 130, 246, 0.15), 0 0 100px rgba(59, 130, 246, 0.05)",
            }}
            transition={{ duration: 0.4 }}
        >
            {/* Animated border glow on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-[-1px] bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-cyan-500/30 rounded-2xl blur-sm" />
            </div>

            {/* Beautiful gradient background */}
            <div className={cn(
                "absolute inset-0 bg-gradient-to-br",
                gradient.bg
            )} />

            {/* Animated mesh gradient overlay */}
            <motion.div
                className={cn(
                    "absolute inset-0 bg-gradient-to-tr opacity-50 group-hover:opacity-70 transition-opacity duration-700",
                    gradient.accent
                )}
                animate={{
                    backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                }}
                style={{ backgroundSize: "200% 200%" }}
            />

            {/* Grid pattern overlay for depth */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:24px_24px]" />

            {/* Large icon background */}
            <div className="absolute top-4 right-4 text-6xl opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500">
                {gradient.icon}
            </div>

            {/* Gradient fade at bottom */}
            <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

            {/* Content */}
            <div className="relative h-full flex flex-col justify-end p-6 z-10">
                {/* Technology tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                        <span
                            key={tech}
                            className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/[0.08] text-white/70 border border-white/[0.1] backdrop-blur-sm"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Title with hover effect */}
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors duration-300">
                    {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm md:text-base text-white/60 line-clamp-2 leading-relaxed">
                    {project.description}
                </p>

                {/* Arrow indicator with animated underline */}
                <motion.div
                    className="absolute bottom-6 right-6 flex items-center gap-2 text-white/40 group-hover:text-blue-400"
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.3 }}
                >
                    <span className="text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        View Project
                    </span>
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                </motion.div>
            </div>
        </motion.article>
    );
}
