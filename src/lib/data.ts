// Project data for the portfolio
export interface Project {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    link?: string;
    github?: string;
    featured?: boolean;
    size: "large" | "medium" | "small";
}

export const projects: Project[] = [
    {
        id: "1",
        title: "Cloud Infrastructure Platform",
        description:
            "Scalable microservices architecture handling 10M+ requests daily. Built with Kubernetes, Node.js, and PostgreSQL with 99.99% uptime.",
        image: "/projects/cloud-platform.jpg",
        technologies: ["Kubernetes", "Node.js", "PostgreSQL", "Redis", "AWS"],
        link: "https://example.com",
        github: "https://github.com",
        featured: true,
        size: "large",
    },
    {
        id: "2",
        title: "Real-time Analytics Dashboard",
        description:
            "Live data visualization platform processing 50K events/second with WebSocket streaming and D3.js charts.",
        image: "/projects/analytics.jpg",
        technologies: ["React", "TypeScript", "WebSocket", "D3.js"],
        link: "https://example.com",
        featured: true,
        size: "medium",
    },
    {
        id: "3",
        title: "AI-Powered Code Review",
        description:
            "Automated code review tool using LLMs to provide intelligent suggestions and catch bugs before production.",
        image: "/projects/ai-review.jpg",
        technologies: ["Python", "OpenAI", "FastAPI", "React"],
        github: "https://github.com",
        size: "medium",
    },
    {
        id: "4",
        title: "E-commerce Platform",
        description:
            "Full-stack e-commerce solution with headless CMS, payment processing, and inventory management.",
        image: "/projects/ecommerce.jpg",
        technologies: ["Next.js", "Stripe", "Sanity", "Tailwind"],
        link: "https://example.com",
        size: "small",
    },
    {
        id: "5",
        title: "Mobile Banking App",
        description:
            "Cross-platform mobile app with biometric auth, real-time transactions, and financial insights.",
        image: "/projects/banking.jpg",
        technologies: ["React Native", "Node.js", "MongoDB"],
        size: "small",
    },
];

// Tech stack data
export interface TechItem {
    name: string;
    category: "frontend" | "backend" | "database" | "devops" | "tools";
    proficiency: number; // 1-100
    description: string;
}

export const techStack: TechItem[] = [
    {
        name: "TypeScript",
        category: "frontend",
        proficiency: 95,
        description: "Primary language for all projects. Strong typing advocate.",
    },
    {
        name: "React",
        category: "frontend",
        proficiency: 95,
        description: "5+ years building complex SPAs and component libraries.",
    },
    {
        name: "Next.js",
        category: "frontend",
        proficiency: 90,
        description: "App Router, Server Components, ISR — the full stack.",
    },
    {
        name: "Node.js",
        category: "backend",
        proficiency: 90,
        description: "REST APIs, GraphQL, microservices at scale.",
    },
    {
        name: "Python",
        category: "backend",
        proficiency: 85,
        description: "FastAPI, Django, data processing, ML integrations.",
    },
    {
        name: "PostgreSQL",
        category: "database",
        proficiency: 88,
        description: "Complex queries, indexing, partitioning, replication.",
    },
    {
        name: "Redis",
        category: "database",
        proficiency: 85,
        description: "Caching, pub/sub, rate limiting, session storage.",
    },
    {
        name: "AWS",
        category: "devops",
        proficiency: 85,
        description: "EC2, Lambda, S3, RDS, CloudFront, and more.",
    },
    {
        name: "Docker",
        category: "devops",
        proficiency: 90,
        description: "Containerization, multi-stage builds, compose.",
    },
    {
        name: "Kubernetes",
        category: "devops",
        proficiency: 80,
        description: "Cluster management, Helm charts, scaling strategies.",
    },
];
