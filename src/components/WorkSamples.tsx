"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Image as ImageIcon, ChevronLeft, ChevronRight, X } from "lucide-react";

const projects = [
  { id: 1, title: "Barangay 587 Connect", role: "Resident & Admin Based Web App", image: "/icons/ws1.png" },
  { id: 2, title: "HariKnows", role: "AI Integrated Helpdesk Portal for the PLM - OUR", image: "/icons/ws2.png" },
  { id: 3, title: "SeaStack", role: "Custom Programming Language", image: "/icons/ws3.png" },
  { id: 4, title: "Tapat Mo, Linis Ko!", role: "an Automatic Alcohol Dispenser", image: "/icons/ws4.png" },
  { id: 5, title: "Simple As Possible Computer #1", role: "Hardware Programming", image: "/icons/ws5.png" },
  { id: 6, title: "22nd Gift for my love", role: "Simple Web App Design", image: "/icons/ws6.png" },
];

export default function WorkSamples() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [expandedImage, setExpandedImage] = useState<string | null>(null);

  const updateCarousel = useCallback((newIndex: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    // Handle wrap-around
    const normalizedIndex = (newIndex + projects.length) % projects.length;
    setCurrentIndex(normalizedIndex);

    setTimeout(() => {
      setIsAnimating(false);
    }, 600); // Matches the CSS transition duration
  }, [isAnimating]);

  const nextSlide = useCallback(() => updateCarousel(currentIndex + 1), [currentIndex, updateCarousel]);
  const prevSlide = useCallback(() => updateCarousel(currentIndex - 1), [currentIndex, updateCarousel]);

  // Keyboard navigation & closing modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (expandedImage && e.key === "Escape") {
        setExpandedImage(null);
        return;
      }
      // Only allow arrow keys to change slides if the modal is NOT open
      if (!expandedImage) {
        if (e.key === "ArrowLeft") prevSlide();
        if (e.key === "ArrowRight") nextSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide, expandedImage]);

  // Touch swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (expandedImage) return; // Disable swiping when modal is open
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
    }
  };

  // NEW: Handle clicking on a card
  const handleCardClick = (index: number) => {
    if (index === currentIndex) {
      // If clicking the active center card, expand it
      setExpandedImage(projects[index].image);
    } else {
      // If clicking a side card, bring it to the center
      updateCarousel(index);
    }
  };

  // Fixed the TypeScript error by explicitly declaring the return type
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
        return { ...baseStyle, transform: "translateX(40%) scale(0.85) translateZ(-100px)", zIndex: 5, opacity: 0.6, filter: "brightness(50%)" };
      case "right-2":
        return { ...baseStyle, transform: "translateX(75%) scale(0.7) translateZ(-200px)", zIndex: 1, opacity: 0.3, filter: "brightness(30%)" };
      case "left-1":
        return { ...baseStyle, transform: "translateX(-40%) scale(0.85) translateZ(-100px)", zIndex: 5, opacity: 0.6, filter: "brightness(50%)" };
      case "left-2":
        return { ...baseStyle, transform: "translateX(-75%) scale(0.7) translateZ(-200px)", zIndex: 1, opacity: 0.3, filter: "brightness(30%)" };
      default:
        return { ...baseStyle, transform: "scale(0.5)", opacity: 0, pointerEvents: "none", zIndex: 0 };
    }
  };

  return (
    <>
      <section className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 drop-shadow-xl/60 flex flex-col w-full overflow-hidden">
        
        <div className="flex items-center gap-3 mb-8 shrink-0">
          <ImageIcon size={20} strokeWidth={2.5} className="text-red-500/70" />
          <h2 className="text-xl text-red-500 font-black">Some of my work!</h2>
        </div>

        <div 
          className="relative w-full h-55 sm:h-75 md:h-85"
          style={{ perspective: "1000px" }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="absolute inset-0 w-full h-full" style={{ transformStyle: "preserve-3d" }}>
            {projects.map((project, i) => (
              <div
                key={project.id}
                className={`rounded-xl overflow-hidden cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.5)] border border-zinc-700/50 bg-zinc-800 relative ${
                  i === currentIndex ? 'hover:ring-2 hover:ring-red-500/50 transition-shadow' : ''
                }`}
                style={getCardStyle(i)}
                onClick={() => handleCardClick(i)}
                title={i === currentIndex ? "Click to expand" : "Click to view"}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 800px) 80vw, 560px"
                  className="object-cover"
                  style={{ backgroundColor: '#27272a' }}
                />
              </div>
            ))}
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-400 hover:text-red-500 border border-zinc-700 p-2 rounded-full backdrop-blur-sm transition-all shadow-lg"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-zinc-800/80 hover:bg-zinc-700 text-zinc-400 hover:text-red-500 border border-zinc-700 p-2 rounded-full backdrop-blur-sm transition-all shadow-lg"
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="flex flex-col items-center">
          <div className="text-center min-h-15 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-zinc-100 transition-opacity duration-300">
              {projects[currentIndex].title}
            </h3>
            <p className="text-sm font-medium text-red-500/80 uppercase tracking-wider mt-1 transition-opacity duration-300">
              {projects[currentIndex].role}
            </p>
          </div>

          <div className="flex justify-center gap-3 mt-5">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => updateCarousel(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === currentIndex
                    ? "w-8 bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)] border border-black"
                    : "w-2.5 bg-zinc-700 border border-zinc-600 hover:bg-zinc-500"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal Overlay */}
      {expandedImage && (
        <div 
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-8"
          onClick={() => setExpandedImage(null)} // Close when clicking the background
        >
          {/* Close button */}
          <button 
            className="absolute top-4 right-4 md:top-8 md:right-8 text-zinc-400 hover:text-red-500 bg-zinc-800/80 hover:bg-zinc-800 p-2 rounded-full transition-colors z-101"
            onClick={() => setExpandedImage(null)}
            aria-label="Close image"
          >
            <X size={28} />
          </button>

          {/* Expanded Image Container */}
          <div 
            className="relative w-full max-w-6xl aspect-video rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()} // Prevent clicking the image itself from closing the modal
          >
            <Image
              src={expandedImage}
              alt="Expanded view"
              fill
              className="object-contain" // Uses object-contain so nothing is cropped
              sizes="100vw"
              priority // Loads the expanded image immediately
            />
          </div>
        </div>
      )}
    </>
  );
}