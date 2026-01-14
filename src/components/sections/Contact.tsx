"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";

const inputFields = [
    { id: "name", type: "text", label: "Your Name", placeholder: "John Doe" },
    { id: "email", type: "email", label: "Email Address", placeholder: "john@example.com" },
];

export function Contact() {
    const [focused, setFocused] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const formRef = useRef<HTMLFormElement>(null);
    const isInView = useInView(formRef, { once: true, amount: 0.3 });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({ name: "", email: "", message: "" });

        setTimeout(() => setIsSuccess(false), 3000);
    };

    return (
        <section id="contact" className="relative py-32 px-6 overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[var(--accent)]/5 rounded-full blur-3xl opacity-50" />
            </div>

            <div className="relative mx-auto max-w-4xl">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
                    className="mb-20 text-center"
                >
                    <span className="inline-block text-sm font-medium uppercase tracking-[0.2em] text-[var(--accent)] mb-6">
                        Get in Touch
                    </span>
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-[var(--text-primary)] mb-6">
                        Let's work{" "}
                        <span className="relative inline-block">
                            together
                            <motion.span
                                className="absolute -bottom-2 left-0 h-1 bg-[var(--accent)] rounded-full"
                                initial={{ width: 0 }}
                                whileInView={{ width: "100%" }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                            />
                        </span>
                    </h2>
                    <p className="max-w-xl mx-auto text-lg text-[var(--text-secondary)]">
                        Have a project in mind? Let's discuss how we can bring your ideas to life.
                    </p>
                </motion.div>

                {/* Contact Form */}
                <motion.form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="space-y-10"
                >
                    {/* Name and Email row */}
                    <div className="grid md:grid-cols-2 gap-8">
                        {inputFields.map((field, index) => (
                            <motion.div
                                key={field.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="relative group"
                            >
                                <label
                                    htmlFor={field.id}
                                    className={cn(
                                        "absolute left-0 transition-all duration-300 pointer-events-none",
                                        focused === field.id || formData[field.id as keyof typeof formData]
                                            ? "-top-6 text-xs text-[var(--accent)]"
                                            : "top-4 text-[var(--text-muted)]"
                                    )}
                                >
                                    {field.label}
                                </label>
                                <input
                                    type={field.type}
                                    id={field.id}
                                    value={formData[field.id as keyof typeof formData]}
                                    onChange={(e) =>
                                        setFormData({ ...formData, [field.id]: e.target.value })
                                    }
                                    onFocus={() => setFocused(field.id)}
                                    onBlur={() => setFocused(null)}
                                    className={cn(
                                        "w-full bg-transparent py-4 text-lg text-[var(--text-primary)]",
                                        "border-b-2 border-[var(--surface-border)]",
                                        "focus:outline-none transition-all duration-300",
                                        focused === field.id && "border-[var(--accent)]"
                                    )}
                                    required
                                />
                                <motion.div
                                    className="absolute bottom-0 left-0 h-0.5 bg-[var(--accent)]"
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: focused === field.id ? 1 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    style={{ transformOrigin: "left" }}
                                />
                            </motion.div>
                        ))}
                    </div>

                    {/* Message field */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative group"
                    >
                        <label
                            htmlFor="message"
                            className={cn(
                                "absolute left-0 transition-all duration-300 pointer-events-none",
                                focused === "message" || formData.message
                                    ? "-top-6 text-xs text-[var(--accent)]"
                                    : "top-4 text-[var(--text-muted)]"
                            )}
                        >
                            Your Message
                        </label>
                        <textarea
                            id="message"
                            value={formData.message}
                            onChange={(e) =>
                                setFormData({ ...formData, message: e.target.value })
                            }
                            onFocus={() => setFocused("message")}
                            onBlur={() => setFocused(null)}
                            rows={4}
                            className={cn(
                                "w-full bg-transparent py-4 text-lg text-[var(--text-primary)]",
                                "border-b-2 border-[var(--surface-border)] resize-none",
                                "focus:outline-none transition-all duration-300",
                                focused === "message" && "border-[var(--accent)]"
                            )}
                            required
                        />
                        <motion.div
                            className="absolute bottom-0 left-0 h-0.5 bg-[var(--accent)]"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: focused === "message" ? 1 : 0 }}
                            transition={{ duration: 0.3 }}
                            style={{ transformOrigin: "left" }}
                        />
                    </motion.div>

                    {/* Submit button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="pt-4 flex items-center gap-6"
                    >
                        <MagneticButton>
                            {isSubmitting ? (
                                <span className="flex items-center gap-2">
                                    <motion.span
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                        className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
                                    />
                                    Sending...
                                </span>
                            ) : isSuccess ? (
                                <span className="flex items-center gap-2">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                    Sent!
                                </span>
                            ) : (
                                "Send Message"
                            )}
                        </MagneticButton>

                        <span className="text-sm text-[var(--text-muted)]">
                            or email me at{" "}
                            <a
                                href="mailto:hello@pratapsingh.me"
                                className="text-[var(--accent)] hover:underline"
                            >
                                hello@pratapsingh.me
                            </a>
                        </span>
                    </motion.div>
                </motion.form>

                {/* Social links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="flex items-center justify-center gap-8 mt-20 pt-12 border-t border-[var(--surface-border)]"
                >
                    {[
                        { name: "GitHub", href: "https://github.com", icon: "M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" },
                        { name: "LinkedIn", href: "https://linkedin.com", icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
                        { name: "Twitter", href: "https://twitter.com", icon: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                    ].map((social) => (
                        <motion.a
                            key={social.name}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="group flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                        >
                            <div className="p-3 rounded-full glass group-hover:border-[var(--accent)]/30 transition-all duration-300">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d={social.icon} />
                                </svg>
                            </div>
                            <span className="text-xs uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                                {social.name}
                            </span>
                        </motion.a>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
