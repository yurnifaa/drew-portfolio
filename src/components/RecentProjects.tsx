import { LayoutPanelLeft, ExternalLink } from "lucide-react";
import Image from "next/image";

export default function RecentProjects() {
  return (
    <section className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 h-full drop-shadow-xl/60">
      <div className="flex items-center gap-3 mb-6">
        <LayoutPanelLeft size={18} strokeWidth={1.5} className="text-red-500/70" />
        <h2 className="text-xl text-red-500 font-black">Recent Projects</h2>
      </div>
      <div className="space-y-4">
        <ProjectCard
          title="Smart Multi-Institute Queuing System"
          description="Web-based platform developed to replace conventional, manual queuing methods currently utilized in government and educational institutions."
          link="https://github.com/IJMPLM/Smart-Multi-Institute-Queuing-System"
          iconPath="/icons/SmartQueue.png"
        />
        <ProjectCard
          title="STA. MESA 587 CONNECT"
          description="A centralized Barangay Information Management System that automates and consolidates the current manual processes of Barangay 587, Sta. Mesa, Manila. The system encompasses both the admin and user side."
          link="https://587connect-hero.vercel.app/"
          iconPath="/icons/SmartBrgy.png"
        />
        <ProjectCard
          title="SeaStack | Programming Language"
          description="A C-inspired programming language with an oceanic-pirate twist, built from scratch for compiler designs and automata theory and formal languages."
          link="https://github.com/yurnifaa/SeaStack"
          iconPath="/icons/SeaStack.png"
        />
      </div>
    </section>
  );
}

function ProjectCard({ title, description, link, iconPath }: { title: string; description: string; link: string; iconPath: string }) {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="block group p-4 bg-zinc-800/50 hover:bg-zinc-800 rounded-xl transition-colors border border-zinc-800">

      <div className="flex items-start gap-4">
        
        {/* Project Icon */}
        <Image 
          src={iconPath} 
          alt={title} 
          width={40} 
          height={40} 
          className="rounded-md shrink-0 object-cover drop-shadow-lg/40"
        />
        
        {/* Content Column */}
        <div className="flex-1 min-w-0">
          
          {/* Title + External Link Icon */}
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold text-[15px] text-white pr-2">{title}</h3>
            <ExternalLink size={18} className="text-gray-500 group-hover:text-white/80 shrink-0 mt-0.5" />
          </div>
          
          {/* Description */}
          <p className="text-[13px] text-gray-400 leading-relaxed text-justify">{description}</p>
        </div>
      </div>
    </a>
  );
}