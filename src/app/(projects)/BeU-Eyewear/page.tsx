"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, ChevronLeft, ChevronRight, Code2, Star } from "lucide-react";
import { Spotlight, SpotLightItem } from "@/components/ui/spotlight";

const projectData = {
  title: "BeU Eyewear",
  description: "\"Be Your Best Self\": the web store of a Philippine optical brand.",
  longDescription: "BeU Eyewear is a Philippine optical brand and web-based e-commerce platform offering anti-radiation glasses, sun-adaptive photochromic lenses, fashion frames and Meta smart glasses, for people who want practical eye protection without giving up personal style. Built by a team of six, it pairs a customer storefront with a separate admin panel on one shared database.",
  link: "https://beu-eyewear.vercel.app/home",
  repository: "https://github.com/yurnifaa/beu-eyewear",
  images: [
    "/RecentProjects/beu (1).png",
    "/RecentProjects/beu (2).png",
    "/RecentProjects/beu (3).png",
    "/RecentProjects/beu (4).png"
  ],
  techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "Neon Postgres", "Vercel Blob", "PayRex"],
  keyFeatures: [
    "Searchable catalog with categories, filters and sorting, and photo galleries for each frame color",
    "Wishlist, cart and checkout with PayRex online payments",
    "Order history, status tracking and order cancellation",
    "Customer accounts with email verification, password reset and saved addresses",
    "Admin panel for products, per-color inventory with stock history, orders, customers, reviews and sales reports"
  ]
};

export default function ProjectPage() {
  const [imageIndex, setImageIndex] = useState(0);

  const nextImage = () => {
    setImageIndex((prev) => (prev + 1) % projectData.images.length);
  };

  const prevImage = () => {
    setImageIndex((prev) => (prev - 1 + projectData.images.length) % projectData.images.length);
  };

  return (
    <main className="min-h-screen w-full overflow-x-hidden p-4 md:p-8 max-w-6xl mx-auto flex flex-col pt-20 md:pt-24">
      
      {/* Top Navigation */}
      <Link 
        href="/" 
        className="h-12 px-5 mt-2 md:mt-0 mb-6 md:mb-10 w-fit flex items-center gap-2 rounded-full border bg-white/90 dark:bg-zinc-900/90 border-zinc-200 dark:border-zinc-800 shadow-lg drop-shadow-none dark:drop-shadow-xl/60 text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-red-500 text-sm md:text-base font-medium transition-colors group"
      >
        <ArrowLeft size={18} className="transform group-hover:-translate-x-1 transition-transform" />
        Back to Portfolio
      </Link>

      {/* Main Content Container */}
      <div className="w-full bg-white/85 dark:bg-zinc-900/90 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl relative overflow-hidden">
      <Spotlight ProximitySpotlight>
      <SpotLightItem className="flex flex-col lg:flex-row gap-8 lg:gap-12 p-6 md:p-10 lg:p-12">

        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none rounded-3xl z-0">
          <div className="absolute -top-[30%] -left-[20%] w-[70%] h-[70%] bg-radial-[closest-side] from-black/5 dark:from-red-500/5 to-transparent" />
        </div>

        {/* Left Column: Info & Tech Stack */}
        <div className="flex-1 flex flex-col space-y-8 z-10">
          <div>
            <h1 className="text-3xl md:text-3xl lg:text-4xl font-black text-zinc-900 dark:text-white mb-4 text-justify">
              {projectData.title}
            </h1>
            <h2 className="text-black dark:text-red-500 font-semibold text-sm md:text-base mb-6 tracking-wide text-justify">
              {projectData.description}
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-sm md:text-base text-justify">
              {projectData.longDescription}
            </p>
          </div>

          {/* Technologies Used Grid */}
          <div className="bg-zinc-100/60 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800/50 rounded-2xl p-5 md:p-6 shadow-inner">
            <div className="flex items-center gap-2 mb-4">
              <Code2 size={18} className="text-black dark:text-red-500" />
              <h3 className="text-xs md:text-sm font-bold text-zinc-700 dark:text-zinc-200 uppercase tracking-wider">Technologies Used</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {projectData.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 text-[11px] md:text-xs font-medium px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700/80 shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/*Link Button */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a 
              href={projectData.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-black hover:bg-zinc-800 dark:bg-red-500 dark:hover:bg-red-800 transition-colors px-4 py-3 rounded-lg text-[14px] text-white dark:text-black font-black drop-shadow-none dark:drop-shadow-md"
            >
              <ExternalLink size={18} /> BeU Eyewear
            </a>
            <a
              href={projectData.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-900/80 transition-colors px-4 py-3 rounded-lg border border-zinc-200 dark:border-zinc-700/80 shadow-sm text-[14px] text-zinc-600 dark:text-zinc-300 hover:text-zinc-700 dark:hover:text-zinc-400 font-black drop-shadow-none dark:drop-shadow-md w-fit"
            >
              <ExternalLink size={18} /> View Repository
            </a>
          </div>
        </div>

        {/* Right Column: Media & Features */}
        <div className="flex-[1.2] flex flex-col gap-6 lg:gap-8 z-10">
          
          {/* Image Carousel */}
          <div className="relative w-full aspect-16/10 md:aspect-video bg-zinc-100 dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden group shadow-xl">
            <Image
              src={projectData.images[imageIndex]}
              alt={`${projectData.title} screenshot ${imageIndex + 1}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              priority
            />
            
            {/* Carousel Controls */}
            <div className="absolute inset-0 flex items-center justify-between p-3 md:p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button 
                onClick={prevImage} 
                className="bg-black/60 hover:bg-black/90 text-white p-2 md:p-2.5 rounded-full transition-all border border-white/10 hover:scale-110"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={nextImage} 
                className="bg-black/60 hover:bg-black/90 text-white p-2 md:p-2.5 rounded-full transition-all border border-white/10 hover:scale-110"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            
            {/* Carousel Dots */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2.5">
              {projectData.images.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setImageIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === imageIndex ? 'w-6 bg-black dark:bg-red-500 shadow-none dark:shadow-[0_0_8px_rgba(239,68,68,0.8)]' : 'w-1.5 bg-white/50 hover:bg-white/80'
                  }`}
                  aria-label={`Go to image ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Key Features List */}
          <div className="bg-zinc-100/60 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800/50 rounded-2xl p-6 lg:p-8 flex-1 shadow-inner">
            <div className="flex items-center gap-2.5 mb-5 md:mb-6">
              <Star size={18} className="text-black dark:text-red-500" />
              <h3 className="text-xs md:text-sm font-bold text-zinc-700 dark:text-zinc-200 uppercase tracking-wider">Key Features</h3>
            </div>
            <ul className="space-y-3.5 md:space-y-4">
              {projectData.keyFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 md:gap-4 text-zinc-500 dark:text-zinc-400 text-sm md:text-[15px] leading-relaxed">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-black/80 dark:bg-red-500/80 shrink-0 shadow-none dark:shadow-[0_0_5px_rgba(239,68,68,0.5)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </SpotLightItem>
      </Spotlight>
      </div>
    </main>
  );
}