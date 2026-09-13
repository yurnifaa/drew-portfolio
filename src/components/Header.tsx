import Link from "next/link";
import Image from "next/image";
import { MapPin, BadgeCheck } from "lucide-react";
import { Spotlight, SpotLightItem } from "@/components/ui/spotlight";

export default function Header() {
  return (
    <header id="header" className="bg-white/60 dark:bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-lg drop-shadow-none dark:drop-shadow-xl/60 scroll-mt-24 overflow-hidden">
      <Spotlight ProximitySpotlight>
      <SpotLightItem className="p-6 md:p-8">
      
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 drop-shadow-none dark:drop-shadow-lg/70 transition-all duration-500 ease-in-out">
        
        <div className="relative w-37.5 h-37.5 shrink-0 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 group transition-all duration-500 ease-in-out cursor-pointer [-webkit-touch-callout:none]">
          <Image 
            src="/icons/pfp_2.jpg" 
            alt="Jana Del Rosario" 
            fill
            sizes="150px"
            priority
            className="object-cover transition-all duration-500 group-hover:opacity-0 group-hover:scale-105 group-active:opacity-0 group-active:scale-105 select-none pointer-events-none"
          />
          <Image 
            src="/icons/pfp_3.jpg" 
            alt="Jana Del Rosario Alternative" 
            fill
            sizes="150px"
            className="object-cover opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105 group-active:opacity-100 group-active:scale-105 select-none pointer-events-none"
          />
        </div>
        
        <div className="flex flex-col gap-4 w-full transition-all duration-500 ease-in-out">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            
            <div className="space-y-1 min-w-0 flex flex-col items-center md:items-start text-center md:text-left w-full transition-all duration-500 ease-in-out">
              
              <h1 className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-white flex items-center justify-center md:justify-start gap-2 w-full transition-all duration-500 ease-in-out">
                Jana Del Rosario
                <BadgeCheck className="w-6 h-6 text-white dark:text-zinc-900 fill-black dark:fill-red-500 shrink-0" />
              </h1>

              <div className="flex items-center justify-center md:justify-start gap-2 text-zinc-500 dark:text-zinc-400 text-sm font-medium w-full transition-all duration-500 ease-in-out">
                <MapPin size={16} className="shrink-0" />
                <span>Metro Manila, Philippines</span>
              </div>

              <div className="text-lg text-black dark:text-red-500 font-bold pt-2 transition-all duration-500 ease-in-out">
                 Full-Stack Developer
              </div>
            </div>
          </div>

          <div className="text-zinc-600 dark:text-zinc-300 text-[14px] md:text-[15px] text-justify leading-relaxed space-y-4 max-w-4xl border-t border-zinc-200 dark:border-zinc-800/90 pt-5 transition-all duration-500 ease-in-out">
            <p>
              I&apos;m a CS student and full-stack developer. I build custom compilers and complex software, and these days my thesis has me focused on applying specific algorithms to a real-world problem.
            </p>
            <p>
              Right now, I&apos;m interning at Globe Telecom as a Data Engineer for Network Analytics and Insights. I love turning complex and raw data into practical tools.
            </p>
          </div>

        </div>
      </div>
      </SpotLightItem>
      </Spotlight>
    </header>
  );
}