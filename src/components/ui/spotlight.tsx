"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface SpotlightProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Radius of the light in pixels. */
  size?: number;
  /**
   * When true, the glow tracks the mouse across the whole container and
   * fades in as soon as the pointer enters it. When false, it only
   * reveals itself once the pointer is directly over a SpotLightItem.
   */
  ProximitySpotlight?: boolean;
}

const ProximityContext = React.createContext(true);

export function Spotlight({
  children,
  className,
  size = 220,
  ProximitySpotlight = true,
  ...props
}: SpotlightProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    containerRef.current!.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
    containerRef.current!.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
  };

  return (
    <ProximityContext.Provider value={ProximitySpotlight}>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        style={{ ["--spotlight-size" as string]: `${size}px` }}
        className={cn(
          "group/spotlight relative h-full w-full",
          "[--spotlight-color:rgba(161,161,170,0.5)] dark:[--spotlight-color:rgba(239,68,68,0.2)]",
          "[--spotlight-color-border:rgba(161,161,170,0.8)] dark:[--spotlight-color-border:rgba(239,68,68,0.8)]",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </ProximityContext.Provider>
  );
}

interface SpotLightItemProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function SpotLightItem({ children, className, ...props }: SpotLightItemProps) {
  const proximity = React.useContext(ProximityContext);

  return (
    <div className={cn("group/spotlight-item relative h-full w-full rounded-2xl", className)}>
      {/* Dynamic Border Layer */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 z-0 opacity-0 transition-all duration-300 rounded-[inherit] border border-transparent",
          proximity 
            ? "group-hover/spotlight:opacity-100 group-hover/spotlight:border-[3px]" 
            : "group-hover/spotlight-item:opacity-100 group-hover/spotlight-item:border-[3px]"
        )}
        style={{
          background: "radial-gradient(var(--spotlight-size, 220px) circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), var(--spotlight-color-border), transparent 100%) border-box",
          WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Background Glow Layer */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 rounded-[inherit]",
          proximity ? "group-hover/spotlight:opacity-100" : "group-hover/spotlight-item:opacity-100"
        )}
        style={{
          background:
            "radial-gradient(var(--spotlight-size, 220px) circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), var(--spotlight-color, rgba(255,255,255,0.15)), transparent 70%)",
        }}
      />
      <div className={cn("relative z-10 h-full w-full", className)} {...props}>
        {children}
      </div>
    </div>
  );
}
