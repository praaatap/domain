"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const navItems = [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
];

export function Navbar() {
    return (
        <motion.nav
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2"
        >
            <div className="glass flex items-center gap-1 rounded-full px-2 py-2">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="group relative px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--text-primary)]"
                    >
                        <span className="relative z-10">{item.label}</span>
                        <motion.span
                            className="absolute inset-0 rounded-full bg-[var(--glass-hover)]"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileHover={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.2 }}
                        />
                    </Link>
                ))}
            </div>
        </motion.nav>
    );
}
