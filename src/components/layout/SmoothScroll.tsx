"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

interface SmoothScrollProps {
    children: React.ReactNode;
}

// Check if device is low-end (low memory or CPU cores)
function isLowEndDevice(): boolean {
    if (typeof window === "undefined") return false;

    // Check for reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return true;
    }

    // Check device memory (if available)
    const nav = navigator as Navigator & { deviceMemory?: number };
    if (nav.deviceMemory && nav.deviceMemory < 4) {
        return true;
    }

    // Check hardware concurrency (CPU cores)
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
        return true;
    }

    return false;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
    const lenisRef = useRef<Lenis | null>(null);
    const rafRef = useRef<number>(0);

    useEffect(() => {
        // Skip smooth scroll on low-end devices for better performance
        if (isLowEndDevice()) {
            return;
        }

        // Initialize Lenis with optimized settings
        const lenis = new Lenis({
            duration: 0.8,           // Faster for better performance
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Simpler easing
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 1,      // Standard multiplier
            touchMultiplier: 1.5,
            infinite: false,
        });

        lenisRef.current = lenis;

        // RAF loop for smooth updates
        function raf(time: number) {
            lenis.raf(time);
            rafRef.current = requestAnimationFrame(raf);
        }

        rafRef.current = requestAnimationFrame(raf);

        // Expose lenis to window for debugging and external control
        if (typeof window !== "undefined") {
            (window as typeof window & { lenis: Lenis }).lenis = lenis;
        }

        // Handle anchor links with smooth scroll
        const handleAnchorClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const anchor = target.closest('a[href^="#"]');
            if (anchor) {
                e.preventDefault();
                const href = anchor.getAttribute("href");
                if (href && href !== "#") {
                    const element = document.querySelector(href);
                    if (element) {
                        lenis.scrollTo(element as HTMLElement, {
                            offset: -100,
                            duration: 1,
                        });
                    }
                }
            }
        };

        document.addEventListener("click", handleAnchorClick);

        return () => {
            document.removeEventListener("click", handleAnchorClick);
            cancelAnimationFrame(rafRef.current);
            lenis.destroy();
        };
    }, []);

    return <>{children}</>;
}
