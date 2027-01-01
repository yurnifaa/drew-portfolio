"use client";

import Image from "next/image";
import Link from "next/link";
import { LayoutPanelLeft, ExternalLink, ArrowRight } from "lucide-react";
import { Spotlight, SpotLightItem } from "@/components/ui/spotlight";
import { cn } from "@/lib/utils";

const projects = [
  {
    id: "BeU-Eyewear",
    title: "BeU Eyewear",
    description: "A Philippine optical e-commerce store for anti-radiation, photochromic and smart glasses.",
    link: "https://beu-eyewear.vercel.app/home",
    iconPath: "/icons/BeU-Eyewear.png",
    // Wide logo: a wider tile that shows all of it instead of a cropped square
    iconWidth: 64,
    iconClassName: "w-16 object-contain bg-white dark:bg-white",
  },
  // Built for a company under NDA: no `link`, so the card has no live-project icon
  {
    id: "DataLoom",
    title: "DataLoom: Data Product Blueprint Generator",
    description: "A blueprint registry and generator that streamlines data product requests.",
    iconPath: "/icons/Dataloom.png",
    iconClassName: "bg-white dark:bg-white",
  },
  {
    id: "587-Connect",
    title: "587 Connect & 587 Admin Portal",
    description: "A centralized Barangay Information Management System for Barangay 587, Sta. Mesa, Manila.",
    longDescription: "This all-in-one community management system automates the existing manual workload to improve efficiency and accessibility. In contrast to the existing system, it automatically encodes resident information from the database into the document template. Additionally, problem reports allow residents to provide a detailed description of their report using images and text. These reports are tracked with real-time updates shared with residents.",
    link: "https://587-connect.vercel.app",
    iconPath: "/icons/SmartBrgy.png",
    images: ["/icons/ws1.png", "/RecentProjects/rp4.png", "/RecentProjects/rp5.png", "/RecentProjects/rpb (4).png", 
      "/RecentProjects/rpb (1).png", "/RecentProjects/rpb (2).png", "/RecentProjects/rpb (3).png"],
    techStack: ["Neon Postgres", "Auth.js", "Vercel", "Google Auth API", "Next.js", "Tailwind CSS"],
    keyFeatures: [
      "Cloud-native infrastructure for scalable deployment and storage",
      "Mobile-first Progressive Web App (PWA) experience",
      "Interactive digital mapping for precise resident address pinning",
      "Centralized announcement board for real-time community updates"
    ]
  },
  {
    id: "SeaStack", 
    title: "SeaStack: Custom Programming Language",
    description: "A C-inspired programming language with an oceanic-pirate twist, built from scratch.",
    longDescription: "SeaStack is a high-level programming language designed to combine structured programming principles with a thematic and engaging syntax inspired by the ocean voyager theme. It takes its foundation from the C language, adapting familiar constructs such as functions, loops, conditionals, and structures while introducing an oceanic twist to make coding both intuitive and enjoyable.",
    link: "https://seastack-v2.vercel.app",
    iconPath: "/icons/SeaStack.png",
    images: ["/icons/ws3.png", "/RecentProjects/rps (1).png", "/RecentProjects/rps (2).png", "/RecentProjects/rps (3).png"],
    techStack: ["TypeScript", "Python", "Flask", "Next.js", "Tailwind CSS"],
    keyFeatures: [
      "Write with custom syntax highlighting",
      "Manage code with native .sea file support",
      "Analyze transitions via a viewable lexical table",
      "Debug easily using the integrated output console"
    ]
  },
    {
    id: "HariKnows", 
    title: "HariKnows",
    description: "An Ai-Integrated Online Registrar Helpdesk System For Universities In The Philippines.",
    longDescription: "HariKnows provides registrar guidance, student request tracking, and account management for the Office of the University Registrar. The system separates guest guidance from account-aware student tools and registrar staff actions.",
    link: "https://github.com/IJMPLM/HariKnows",
    iconPath: "/icons/Hariknows.png",
    images: ["/RecentProjects/rph (0).png", "/RecentProjects/rph (1).png", "/RecentProjects/rph (2).png", "/RecentProjects/rph (3).png", 
      "/RecentProjects/rph (4).png", "/RecentProjects/rph (5).png", "/RecentProjects/rph (6).png", "/RecentProjects/rph (7).png"],
    techStack: ["C#", "TypeScript", "Next.js", "Tailwind CSS"],
    keyFeatures: [
      "AI-powered chatbot for 24/7 registrar guidance",
      "Live tracking timeline for document requests",
      "Automated batch CSV processing for admin data",
      "Dynamic, college-tailored FAQ knowledge base"
    ]
  },
  {
    id: "AIVIN", 
    title: "AIVIN",
    description: "A Smart Multi-Institute Queuing System developed to replace manual queuing methods.",
    longDescription: "The Smart and Digital Multi-Institute Queuing System is an advanced, web-based platform developed to replace conventional, manual queuing methods commonly utilized in government and educational institutions. A conversational AI assistant is integrated into the system to assist applicants throughout the entire process, making the queuing process faster, clearer, and more organized.",
    link: "https://github.com/IJMPLM/Smart-Multi-Institute-Queuing-System",
    iconPath: "/icons/SmartQueue.png",
    images: ["/RecentProjects/rp1.png", "/RecentProjects/rp2.png", "/RecentProjects/rp3.png"], 
    techStack: ["PostgreSQL", "Redis", "React", "Next.js", "Tailwind CSS"],
    keyFeatures: [
      "Secure, LAN-based star topology architecture for offline reliability and continuous data flow",
      "Multi-device accessibility via mobile QR scans, desktop portals, and on-site kiosks",
      "AI-assisted form completion and guidance for all applicants",
      "Real-time queue tracking and status monitoring without requiring physical waiting"
    ]
  }
];

export default function RecentProjects() {
  return (
    <section className="bg-white/85 dark:bg-zinc-900/90 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-lg drop-shadow-none dark:drop-shadow-xl/60 w-full overflow-hidden">
      <Spotlight ProximitySpotlight>
      <SpotLightItem className="p-5 md:p-6">
      <div className="flex items-center gap-3 mb-6">
        <LayoutPanelLeft size={20} strokeWidth={2.5} className="text-black/70 dark:text-red-500/70" />
        <h2 className="text-xl text-black dark:text-red-500 font-black">Recent Projects</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex flex-col group p-4 md:p-5 bg-zinc-100/60 dark:bg-zinc-800/40 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-2xl transition-all duration-300 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 shadow-lg"
          >
            <div className="flex items-start gap-4 mb-3">
              <Image
                src={project.iconPath}
                alt={project.title}
                width={project.iconWidth ?? 40}
                height={40}
                className={cn("rounded-lg shrink-0 object-cover drop-shadow-none dark:drop-shadow-lg/40 bg-zinc-100 dark:bg-zinc-900", project.iconClassName)}
              />
              <div className="flex-1 min-w-0 pt-0.5">
                <h3 className="font-bold text-[14px] md:text-[16px] text-zinc-800 dark:text-zinc-100 leading-tight mb-1">{project.title}</h3>
              </div>
            </div>

            <p className="text-[13px] md:text-[12px] text-zinc-500 dark:text-zinc-400 leading-relaxed grow mb-5 line-clamp-3 text-justify">
              {project.description}
            </p>

            <div className="flex items-center justify-between min-h-[41px] mt-auto pt-3 border-t border-zinc-200 dark:border-zinc-800/80">
              <Link
                href={`/${project.id}`}
                className="text-[13px] font-medium text-black dark:text-red-500 hover:text-zinc-700 dark:hover:text-red-400 flex items-center gap-1.5 transition-colors group/btn"
              >
                Learn More
                <ArrowRight size={14} className="transform group-hover/btn:translate-x-1 transition-transform" />
              </Link>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-700/50 rounded-full"
                  title="Visit Live Project"
                >
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
      </SpotLightItem>
      </Spotlight>
    </section>
  );
}