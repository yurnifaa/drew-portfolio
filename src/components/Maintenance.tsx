import React from "react";
import Image from "next/image";
import { Mail, AlertOctagon } from "lucide-react";

const Maintenance = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-zinc-950 text-center p-6 space-y-8">
      
      {/* Status Message */}
      <div className="space-y-4 max-w-lg animate-in fade-in zoom-in duration-500">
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

      <div className="w-full max-w-50 h-px bg-zinc-800" />

      {/* Contact Links */}
      <div className="flex flex-col gap-3 w-full max-w-sm">
        <p className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2">
          Contact Me
        </p>

        {/* Facebook */}
        <MaintenanceLink
          href="https://www.facebook.com/yurnifaa"
          icon={<Image src="/icons/fb.png" width={20} height={20} alt="Facebook" />}
          label="Message on Facebook"
        />

        {/* Instagram */}
        <MaintenanceLink
          href="https://www.instagram.com/yurnifaa"
          icon={<Image src="/icons/instagram2.png" width={20} height={20} alt="Instagram" />}
          label="DM on Instagram"
        />

        {/* Gmail */}
        <MaintenanceLink
          href="mailto:delrosariojana9@gmail.com"
          icon={<Mail size={20} className="text-zinc-300" />}
          label="Send an Email"
        />
      </div>

      <div className="absolute bottom-8 text-red-500 text-[10px] font-bold uppercase tracking-widest">
        &copy; {new Date().getFullYear()} Jana Del Rosario. All rights reserved.
      </div>
    </main>
  );
};

// Helper Component for consistent buttons
function MaintenanceLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="flex items-center gap-4 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-800 hover:border-red-500/30 transition-all duration-300 px-4 py-3 rounded-xl group"
    >
      <div className="grayscale group-hover:grayscale-0 transition-all duration-300">
        {icon}
      </div>
      <span className="text-sm font-medium text-zinc-400 group-hover:text-white">
        {label}
      </span>
    </a>
  );
}

export default Maintenance;