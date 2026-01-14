"use client";

import { useRef, useEffect, useState, ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";

interface ScrollRevealProps {
    children: ReactNode;
    direction?: "up" | "down" | "left" | "right";
    delay?: number;
    duration?: number;
    className?: string;
}

// Smooth reveal on scroll
export function ScrollReveal({
    children,
    direction = "up",
    delay = 0,
    duration = 0.8,
    className = "",
}: ScrollRevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const directions = {
        up: { y: 60, x: 0 },
        down: { y: -60, x: 0 },
        left: { x: 60, y: 0 },
        right: { x: -60, y: 0 },
    };

    return (
        <motion.div
            ref={ref}
            initial={{
                opacity: 0,
                ...directions[direction],
            }}
            animate={
                isInView
                    ? { opacity: 1, x: 0, y: 0 }
                    : { opacity: 0, ...directions[direction] }
            }
            transition={{
                duration,
                delay,
                ease: [0.25, 0.4, 0.25, 1],
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

interface ParallaxProps {
    children: ReactNode;
    speed?: number;
    className?: string;
}

// Parallax scroll effect
export function Parallax({ children, speed = 0.5, className = "" }: ParallaxProps) {
    const ref = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const y = useSpring(
        useTransform(scrollYProgress, [0, 1], [0, speed * -200]),
        { stiffness: 100, damping: 30 }
    );

    return (
        <motion.div ref={ref} style={{ y }} className={className}>
            {children}
        </motion.div>
    );
}

interface TextRevealProps {
    text: string;
    className?: string;
}

// Word-by-word text reveal
export function TextReveal({ text, className = "" }: TextRevealProps) {
    const ref = useRef<HTMLParagraphElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const words = text.split(" ");

    return (
        <p ref={ref} className={className}>
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0.2, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                        duration: 0.5,
                        delay: i * 0.05,
                        ease: [0.25, 0.4, 0.25, 1],
                    }}
                    className="inline-block mr-[0.25em]"
                >
                    {word}
                </motion.span>
            ))}
        </p>
    );
}

interface ScaleOnScrollProps {
    children: ReactNode;
    className?: string;
}

// Scale up as element comes into view
export function ScaleOnScroll({ children, className = "" }: ScaleOnScrollProps) {
    const ref = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "center center"],
    });

    const scale = useSpring(
        useTransform(scrollYProgress, [0, 1], [0.8, 1]),
        { stiffness: 100, damping: 30 }
    );

    const opacity = useSpring(
        useTransform(scrollYProgress, [0, 0.5], [0, 1]),
        { stiffness: 100, damping: 30 }
    );

    return (
        <motion.div ref={ref} style={{ scale, opacity }} className={className}>
            {children}
        </motion.div>
    );
}

interface HorizontalScrollProps {
    children: ReactNode;
    className?: string;
}

// Horizontal scroll section
export function HorizontalScroll({ children, className = "" }: HorizontalScrollProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [scrollWidth, setScrollWidth] = useState(0);

    useEffect(() => {
        if (scrollRef.current) {
            setScrollWidth(scrollRef.current.scrollWidth - window.innerWidth);
        }
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const x = useSpring(
        useTransform(scrollYProgress, [0, 1], [0, -scrollWidth]),
        { stiffness: 100, damping: 30 }
    );

    return (
        <div ref={containerRef} className={`relative h-[300vh] ${className}`}>
            <div className="sticky top-0 h-screen overflow-hidden flex items-center">
                <motion.div ref={scrollRef} style={{ x }} className="flex gap-8">
                    {children}
                </motion.div>
            </div>
        </div>
    );
}

interface MagneticWrapperProps {
    children: ReactNode;
    strength?: number;
    className?: string;
}

// Magnetic hover effect wrapper
export function MagneticWrapper({
    children,
    strength = 0.3,
    className = "",
}: MagneticWrapperProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        setPosition({
            x: (e.clientX - centerX) * strength,
            y: (e.clientY - centerY) * strength,
        });
    };

    const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

    const springConfig = { stiffness: 150, damping: 15 };
    const x = useSpring(position.x, springConfig);
    const y = useSpring(position.y, springConfig);

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x, y }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

interface StaggerContainerProps {
    children: ReactNode;
    staggerDelay?: number;
    className?: string;
}

// Stagger children animations
export function StaggerContainer({
    children,
    staggerDelay = 0.1,
    className = "",
}: StaggerContainerProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: {
                        staggerChildren: staggerDelay,
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// Child item for StaggerContainer
export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 0.6,
                        ease: [0.25, 0.4, 0.25, 1],
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
