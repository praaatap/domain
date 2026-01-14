import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { GrainOverlay } from "@/components/layout/GrainOverlay";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pratap Singh | Full Stack Engineer",
  description:
    "Full Stack Engineer specializing in scalable systems & elegant solutions. Building high-performance applications with modern technologies.",
  keywords: [
    "Full Stack Developer",
    "Software Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
  ],
  authors: [{ name: "Pratap Singh" }],
  openGraph: {
    title: "Pratap Singh | Full Stack Engineer",
    description:
      "Full Stack Engineer specializing in scalable systems & elegant solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--background)] text-[var(--text-primary)]`}
      >
        <SmoothScroll>
          <ScrollProgress />
          <Navbar />
          {children}
          <GrainOverlay />
        </SmoothScroll>
      </body>
    </html>
  );
}
