"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Image as ImageIcon, ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
<<<<<<< HEAD
=======
import { Spotlight, SpotLightItem } from "@/components/ui/spotlight";
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c

const projects = [
  { id: 1, title: "Barangay 587 Connect", role: "Resident & Admin Based Web App", image: "/icons/ws1.png" },
  { id: 2, title: "HariKnows", role: "AI Integrated Helpdesk Portal", image: "/icons/ws2.png" },
  { id: 3, title: "SeaStack", role: "Custom Programming Language", image: "/icons/ws3.png" },
  { id: 7, title: "Globe Pathfinder Program", role: "Data Engineer Intern", image: "/icons/ws7.jpg" },
  { id: 8, title: "GCash Hackathon", role: "AI Skills Builder Challenger", image: "/icons/ws8.jpg" },
  { id: 9, title: "AGSIP 2026", role: "Ayala Group Summer Internship Program", image: "/icons/ws9.jpg" },
  { id: 10, title: "Skills Lab with Craft Mentors", role: "BPI's Data Scientist & Business Partnership Lead", image: "/icons/ws10.jpg" },
  { id: 11, title: "Craft Trial: Practicing Soft Skills", role: "with Mystery Manila", image: "/icons/ws11.jpg" },
];

export default function WorkSamples() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  const updateCarousel = useCallback((newIndex: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    const normalizedIndex = (newIndex + projects.length) % projects.length;
    setCurrentIndex(normalizedIndex);

    setTimeout(() => {
      setIsAnimating(false);
    }, 600); 
  }, [isAnimating]);

  const nextSlide = useCallback(() => updateCarousel(currentIndex + 1), [currentIndex, updateCarousel]);
  const prevSlide = useCallback(() => updateCarousel(currentIndex - 1), [currentIndex, updateCarousel]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (expandedImage && e.key === "Escape") {
        setExpandedImage(null);
        return;
      }
      if (!expandedImage) {
        if (e.key === "ArrowLeft") prevSlide();
        if (e.key === "ArrowRight") nextSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide, expandedImage]);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (expandedImage) return; 
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
    }
  };

  const handleCardClick = (index: number) => {
    if (index === currentIndex) {
      setExpandedImage(projects[index].image);
    } else {
      updateCarousel(index);
    }
  };

  const getCardStyle = (index: number): React.CSSProperties => {
    const offset = (index - currentIndex + projects.length) % projects.length;
    const length = projects.length;

    let state = "hidden";
    if (offset === 0) state = "center";
    else if (offset === 1) state = "right-1";
    else if (offset === 2) state = "right-2";
    else if (offset === length - 1) state = "left-1";
    else if (offset === length - 2) state = "left-2";

    const baseStyle: React.CSSProperties = {
      position: "absolute",
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      margin: "auto",
      width: "80%",
      maxWidth: "560px",
      aspectRatio: "16/9", 
      transition: "all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      transformOrigin: "center center",
    };

    switch (state) {
      case "center":
        return { ...baseStyle, transform: "translateX(0) scale(1) translateZ(0)", zIndex: 10, opacity: 1 };
      case "right-1":
        return { ...baseStyle, transform: "translateX(40%) scale(0.85) translateZ(-100px)", zIndex: 5, opacity: 0.6, filter: "brightness(40%) blur(1px)" };
      case "right-2":
        return { ...baseStyle, transform: "translateX(75%) scale(0.7) translateZ(-200px)", zIndex: 1, opacity: 0.3, filter: "brightness(20%) blur(2px)" };
      case "left-1":
        return { ...baseStyle, transform: "translateX(-40%) scale(0.85) translateZ(-100px)", zIndex: 5, opacity: 0.6, filter: "brightness(40%) blur(1px)" };
      case "left-2":
        return { ...baseStyle, transform: "translateX(-75%) scale(0.7) translateZ(-200px)", zIndex: 1, opacity: 0.3, filter: "brightness(20%) blur(2px)" };
      default:
        return { ...baseStyle, transform: "scale(0.5)", opacity: 0, pointerEvents: "none", zIndex: 0 };
    }
  };

  return (
    <>
<<<<<<< HEAD
      <section className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 drop-shadow-none dark:drop-shadow-xl/60 flex flex-col w-full overflow-hidden relative">
=======
      <section className="bg-white/60 dark:bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-lg drop-shadow-none dark:drop-shadow-xl/60 w-full overflow-hidden relative">
      <Spotlight ProximitySpotlight>
      <SpotLightItem className="flex flex-col p-6">
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-black/5 dark:bg-red-500/10 blur-[100px] pointer-events-none rounded-full" />

        <div className="flex items-center gap-3 mb-8 shrink-0 relative z-10">
          <ImageIcon size={20} strokeWidth={2.5} className="text-black/70 dark:text-red-500/70" />
          <h2 className="text-xl text-black dark:text-red-500 font-black">Featured Works</h2>
        </div>

        <div 
          className="relative w-full h-55 sm:h-75 md:h-85 z-10"
          style={{ perspective: "1200px" }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="absolute inset-0 w-full h-full" style={{ transformStyle: "preserve-3d" }}>
            {projects.map((project, i) => {
              const isCenter = i === currentIndex;
              return (
                <div
                  key={project.id}
                  className={`group rounded-2xl overflow-hidden cursor-pointer bg-zinc-100 dark:bg-zinc-800 relative transition-all duration-300 ${
                    isCenter
                      ? 'shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-zinc-300 dark:ring-zinc-700 hover:ring-black/40 dark:hover:ring-red-500/50'
                      : 'shadow-lg'
                  }`}
                  style={getCardStyle(i)}
                  onClick={() => handleCardClick(i)}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 800px) 80vw, 560px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundColor: '#27272a' }}
                  />
                  
                  {/* Hover Overlay for Center Card */}
                  {isCenter && (
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                      <span className="flex items-center gap-2 bg-zinc-900/90 border border-zinc-700 text-zinc-100 px-5 py-2.5 rounded-full font-medium shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:text-red-400">
                        <Maximize2 size={18} /> View Fullscreen
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            onClick={prevSlide}
<<<<<<< HEAD
            className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 z-20 bg-zinc-900/80 hover:bg-red-500 text-zinc-400 hover:text-white border border-zinc-700 hover:border-red-500 p-3 rounded-full backdrop-blur-md transition-all duration-300 shadow-xl"
=======
            className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 z-20 bg-zinc-900/80 hover:bg-zinc-800 dark:hover:bg-red-500 text-zinc-400 hover:text-white border border-zinc-700 hover:border-zinc-800 dark:hover:border-red-500 p-3 rounded-full backdrop-blur-md transition-all duration-300 shadow-xl"
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>
<<<<<<< HEAD
          <button
            onClick={nextSlide}
            className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 z-20 bg-zinc-900/80 hover:bg-red-500 text-zinc-400 hover:text-white border border-zinc-700 hover:border-red-500 p-3 rounded-full backdrop-blur-md transition-all duration-300 shadow-xl"
=======

          <button
            onClick={nextSlide}
            className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 z-20 bg-zinc-900/80 hover:bg-zinc-800 dark:hover:bg-red-500 text-zinc-400 hover:text-white border border-zinc-700 hover:border-zinc-800 dark:hover:border-red-500 p-3 rounded-full backdrop-blur-md transition-all duration-300 shadow-xl"
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="flex flex-col items-center mt-6 relative z-10">
          <div className="text-center min-h-20 flex flex-col justify-center">
            <h3 className="text-lg md:text-xl font-black bg-linear-to-br from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400 bg-clip-text text-transparent transition-opacity duration-300">
              {projects[currentIndex].title}
            </h3>
            <p className="text-sm font-semibold text-black/80 dark:text-red-500/90 transition-opacity duration-300">
              {projects[currentIndex].role}
            </p>
          </div>

          <div className="flex justify-center gap-3 mt-6">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => updateCarousel(i)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === currentIndex
                    ? "w-10 bg-black dark:bg-red-500 shadow-none dark:shadow-[0_0_15px_rgba(239,68,68,0.6)]"
                    : "w-2 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400 dark:hover:bg-zinc-500"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
<<<<<<< HEAD
=======
      </SpotLightItem>
      </Spotlight>
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c
      </section>

      {/* Lightbox Modal Overlay */}
      {expandedImage && (
        <div 
          className="fixed inset-0 z-100 flex items-center justify-center bg-zinc-950/95 backdrop-blur-xl p-4 md:p-8 transition-opacity"
          onClick={() => setExpandedImage(null)} 
        >
          <button 
            className="absolute top-6 right-6 md:top-10 md:right-10 text-zinc-400 hover:text-red-500 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 p-3 rounded-full transition-all z-101 shadow-2xl hover:scale-110"
            onClick={() => setExpandedImage(null)}
            aria-label="Close image"
          >
            <X size={24} />
          </button>

          <div 
            className="relative w-full max-w-7xl aspect-video rounded-2xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-zinc-800/50"
            onClick={(e) => e.stopPropagation()} 
          >
            <Image
              src={expandedImage}
              alt="Expanded view"
              fill
              className="object-contain" 
              sizes="100vw"
              priority 
            />
          </div>
        </div>
      )}
    </>
  );
}