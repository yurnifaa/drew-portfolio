"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { LayoutPanelLeft, ExternalLink, ArrowRight, X, ChevronLeft, ChevronRight, Code2, Sparkles } from "lucide-react";

const projects = [
  {
    id: "brgy-587",
    title: "Barangay 587 Connect",
    description: "A centralized Barangay Information Management System for Barangay 587, Sta. Mesa, Manila.",
    longDescription: "This all-in-one community management system automates the existing manual workload to improve efficiency and accessibility. In contrast to the existing system, it automatically encodes resident information from the database into the document template. Additionally, problem reports allow residents to provide a detailed description of their report using images and text. These reports are tracked with real-time updates shared with residents.",
    link: "https://587-connect.vercel.app",
    iconPath: "/icons/SmartBrgy.png",
    images: ["/icons/ws1.png", "/RecentProjects/rp4.png", "/RecentProjects/rp5.png"],
    techStack: ["Neon Postgres", "Auth.js", "Vercel", "Google Auth API", "Next.js", "Tailwind CSS"],
    keyFeatures: [
      "Cloud-native infrastructure for scalable deployment and storage",
      "Mobile-first Progressive Web App (PWA) experience",
      "Interactive digital mapping for precise resident address pinning",
      "Centralized announcement board for real-time community updates"
    ]
  },
  {
    id: "seastack",
    title: "SeaStack | Programming Language",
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
    id: "hariknows",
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
    id: "smart-queue",
    title: "Smart Multi-Institute Queuing System",
    description: "A Web-based platform developed to replace manual queuing methods in multiple institutions.",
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
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [modalImageIndex, setModalImageIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const nextModalImage = () => {
    if (selectedProject) {
      setModalImageIndex((prev) => (prev + 1) % selectedProject.images.length);
    }
  };

  const prevModalImage = () => {
    if (selectedProject) {
      setModalImageIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
    }
  };

  return (
    <>
      {/* Main Section */}
      <section className="bg-zinc-900 p-5 md:p-6 rounded-2xl border border-zinc-800 drop-shadow-xl/60 w-full">
        <div className="flex items-center gap-3 mb-6">
          <LayoutPanelLeft size={20} strokeWidth={2.5} className="text-red-500/70" />
          <h2 className="text-xl text-red-500 font-black">Recent Projects</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="flex flex-col group p-4 md:p-5 bg-zinc-800/40 hover:bg-zinc-800 rounded-2xl transition-all duration-300 border border-zinc-800 hover:border-zinc-700 shadow-lg"
            >
              <div className="flex items-start gap-4 mb-3">
                <Image 
                  src={project.iconPath} 
                  alt={project.title} 
                  width={40} 
                  height={40} 
                  className="rounded-lg shrink-0 object-cover drop-shadow-lg/40 bg-zinc-900"
                />
                <div className="flex-1 min-w-0 pt-0.5">
                  <h3 className="font-bold text-[14px] md:text-[15px] text-zinc-100 leading-tight mb-1">{project.title}</h3>
                </div>
              </div>
              
              <p className="text-[13px] md:text-[12px] text-zinc-400 leading-relaxed grow mb-5 line-clamp-3">
                {project.description}
              </p>

              <div className="flex items-center justify-between mt-auto pt-3 border-t border-zinc-800/80">
                <button 
                  onClick={() => {
                    setSelectedProject(project);
                    setModalImageIndex(0);
                  }}
                  className="text-[13px] font-medium text-red-500 hover:text-red-400 flex items-center gap-1.5 transition-colors group/btn"
                >
                  Learn More 
                  <ArrowRight size={14} className="transform group-hover/btn:translate-x-1 transition-transform" />
                </button>
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-zinc-300 transition-colors p-1.5 hover:bg-zinc-700/50 rounded-full"
                  title="Visit Project"
                >
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* "Learn More" Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-100 flex items-center justify-center bg-zinc-950/90 backdrop-blur-md p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#0a0a0a] rounded-3xl border border-zinc-800 shadow-2xl flex flex-col xl:flex-row gap-6 md:gap-8 p-5 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="absolute top-4 right-4 md:top-5 md:right-5 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 p-2 rounded-full transition-colors border border-zinc-800 z-10"
              onClick={() => setSelectedProject(null)}
            >
              <X size={18} />
            </button>

            {/* Left Column: Info */}
            <div className="flex-1 flex flex-col space-y-6 xl:pr-2">
              <div>
                <button onClick={() => setSelectedProject(null)} className="text-zinc-500 hover:text-zinc-300 text-[13px] font-medium flex items-center gap-2 mb-4 transition-colors">
                  <ArrowRight size={14} className="rotate-180" /> Back to projects
                </button>
                
                <h2 className="text-2xl md:text-2xl font-black text-white mb-3 leading-tight">
                  {selectedProject.title}
                </h2>
                
                <p className="text-zinc-400 leading-relaxed text-[12px] md:text-[12px] text-justify">
                  {selectedProject.longDescription}
                </p>
              </div>

              {/* Technologies Used Grid */}
              <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Code2 size={16} className="text-red-500" />
                  <h3 className="text-[12px] md:text-xs font-bold text-zinc-200 uppercase tracking-wider">Technologies Used</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, idx) => (
                    <span key={idx} className="bg-zinc-800 text-zinc-300 text-[11px] md:text-[10px] font-medium px-2.5 py-1 rounded-full border border-zinc-700">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* External Links */}
              <div className="flex gap-4 pt-2">
                <a 
                  href={selectedProject.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-red-500 hover:bg-red-800 transition-colors px-3 py-2 rounded-lg text-[13px] text-black font-black drop-shadow-md"
                >
                  <ExternalLink size={16} /> Live Project
                </a>
              </div>
            </div>

            {/* Right Column: Media & Features */}
            <div className="flex-[1.2] flex flex-col gap-5">
              {/* Image Carousel */}
              <div className="relative w-full aspect-video bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden group">
                <Image
                  src={selectedProject.images[modalImageIndex]}
                  alt={`${selectedProject.title} screenshot`}
                  fill
                  className="object-cover"
                />
                
                <div className="absolute inset-0 flex items-center justify-between p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={prevModalImage} className="bg-black/60 hover:bg-black/90 text-white p-1.5 rounded-full backdrop-blur-sm transition-all border border-white/10">
                    <ChevronLeft size={18} />
                  </button>
                  <button onClick={nextModalImage} className="bg-black/60 hover:bg-black/90 text-white p-1.5 rounded-full backdrop-blur-sm transition-all border border-white/10">
                    <ChevronRight size={18} />
                  </button>
                </div>
                
                <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
                  {selectedProject.images.map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`h-1 rounded-full transition-all ${idx === modalImageIndex ? 'w-5 bg-red-500' : 'w-1.5 bg-white/50'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Key Features List */}
              <div className="bg-zinc-900/50 border border-zinc-800/50 rounded-2xl p-4 md:p-5 flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles size={16} className="text-red-500" />
                  <h3 className="text-[12px] md:text-xs font-bold text-zinc-200 uppercase tracking-wider">Key Features</h3>
                </div>
                <ul className="space-y-2.5 md:space-y-3">
                  {selectedProject.keyFeatures.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-zinc-400 text-[12px] md:text-[12px]">
                      <div className="mt-1.25 w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}