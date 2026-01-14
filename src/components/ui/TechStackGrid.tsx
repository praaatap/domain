"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { techStack, TechItem } from "@/lib/data";

const categories = [
    { id: "frontend", label: "Frontend", icon: "🎨", color: "from-blue-500/20 to-cyan-500/20" },
    { id: "backend", label: "Backend", icon: "⚙️", color: "from-green-500/20 to-emerald-500/20" },
    { id: "database", label: "Database", icon: "🗃️", color: "from-purple-500/20 to-violet-500/20" },
    { id: "devops", label: "DevOps", icon: "🚀", color: "from-orange-500/20 to-amber-500/20" },
] as const;

// Get proficiency color based on level
function getProficiencyColor(proficiency: number): string {
    if (proficiency >= 90) return "from-emerald-400 to-green-500";
    if (proficiency >= 80) return "from-blue-400 to-cyan-500";
    if (proficiency >= 70) return "from-amber-400 to-yellow-500";
    return "from-gray-400 to-gray-500";
}

export function TechStackGrid() {
    const [hoveredTech, setHoveredTech] = useState<TechItem | null>(null);

    return (
        <div className="space-y-10">
            {categories.map((category, categoryIndex) => (
                <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                >
                    {/* Category header */}
                    <div className="flex items-center gap-3 mb-5">
                        <span className="text-xl">{category.icon}</span>
                        <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
                            {category.label}
                        </h4>
                        <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
                    </div>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-3">
                        {techStack
                            .filter((tech) => tech.category === category.id)
                            .map((tech, index) => (
                                <div
                                    key={tech.name}
                                    className="relative"
                                    onMouseEnter={() => setHoveredTech(tech)}
                                    onMouseLeave={() => setHoveredTech(null)}
                                >
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.3, delay: index * 0.05 }}
                                        whileHover={{
                                            scale: 1.05,
                                            boxShadow: "0 0 30px rgba(59, 130, 246, 0.2)",
                                        }}
                                        className="group relative px-5 py-2.5 rounded-xl cursor-pointer overflow-hidden border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm transition-all duration-300 hover:border-white/20"
                                    >
                                        {/* Gradient background on hover */}
                                        <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                                        {/* Content */}
                                        <div className="relative flex items-center gap-2">
                                            <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">
                                                {tech.name}
                                            </span>

                                            {/* Proficiency indicator dot */}
                                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${getProficiencyColor(tech.proficiency)}`} />
                                        </div>
                                    </motion.div>

                                    {/* Premium Tooltip */}
                                    <AnimatePresence>
                                        {hoveredTech?.name === tech.name && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                                                transition={{ duration: 0.15 }}
                                                className="absolute left-1/2 -translate-x-1/2 top-full mt-3 z-30 w-72"
                                            >
                                                <div className="relative bg-black/90 backdrop-blur-xl rounded-2xl border border-white/10 p-5 shadow-2xl">
                                                    {/* Arrow */}
                                                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-black/90 border-l border-t border-white/10 rotate-45" />

                                                    {/* Header */}
                                                    <div className="flex items-center justify-between mb-4">
                                                        <span className="text-base font-semibold text-white">
                                                            {tech.name}
                                                        </span>
                                                        <span className={`text-sm font-bold bg-gradient-to-r ${getProficiencyColor(tech.proficiency)} bg-clip-text text-transparent`}>
                                                            {tech.proficiency}%
                                                        </span>
                                                    </div>

                                                    {/* Progress bar */}
                                                    <div className="w-full h-2 bg-white/10 rounded-full mb-4 overflow-hidden">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${tech.proficiency}%` }}
                                                            transition={{ duration: 0.6, ease: "easeOut" }}
                                                            className={`h-full rounded-full bg-gradient-to-r ${getProficiencyColor(tech.proficiency)}`}
                                                        />
                                                    </div>

                                                    {/* Description */}
                                                    <p className="text-sm text-white/60 leading-relaxed">
                                                        {tech.description}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
