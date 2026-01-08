import React from "react";
import Image from "next/image";
import { Mail, AlertOctagon } from "lucide-react";

const Maintenance = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center p-6 space-y-8 backdrop-blur-[2px]">
      
      {/* Status Message */}
      <div className="space-y-4 max-w-lg animate-in fade-in zoom-in duration-500 bg-black/40 p-8 rounded-3xl border border-white/5 backdrop-blur-md">
        <div className="flex justify-center mb-6">
          <AlertOctagon size={64} className="text-red-500 animate-pulse" strokeWidth={1.5} />
        </div>
        
        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
          System Paused
        </h1>
        
        <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
          Jana Del Rosario&apos;s Portfolio is currently under maintenance. 
          I am currently updating my projects and documentation. Please check back later.
        </p>
      </div>

      {/* Contact Links */}
      <div className="flex flex-col gap-3 w-full max-w-sm">
        <p className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2 shadow-black drop-shadow-md">
          Contact Me
        </p>

        <MaintenanceLink
          href="https://www.facebook.com/yurnifaa"
          icon={<Image src="/icons/fb.png" width={20} height={20} alt="Facebook" />}
          label="Message on Facebook"
        />

        <MaintenanceLink
          href="https://www.instagram.com/yurnifaa"
          icon={<Image src="/icons/instagram2.png" width={20} height={20} alt="Instagram" />}
          label="Message on Instagram"
        />

        <MaintenanceLink
          href="mailto:delrosariojana9@gmail.com"
          icon={<Mail size={20} className="text-zinc-300" />}
          label="Send an Email"
        />
      </div>
      
      <div className="absolute bottom-8 text-red-500 text-[10px] text-bold uppercase tracking-widest font-semibold">
        &copy; {new Date().getFullYear()} Jana Del Rosario. All rights reserved.
      </div>
    </main>
  );
};

// Helper Component
function MaintenanceLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="flex items-center gap-4 bg-black/60 hover:bg-red-950/30 border border-white/10 hover:border-red-500/50 transition-all duration-300 px-4 py-3 rounded-xl group backdrop-blur-md"
    >
      <div className="grayscale group-hover:grayscale-0 transition-all duration-300">
        {icon}
      </div>
      <span className="text-sm font-medium text-zinc-300 group-hover:text-white">
        {label}
      </span>
    </a>
  );
}

export default Maintenance;