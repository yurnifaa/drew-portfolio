import Link from "next/link";
import Image from "next/image";
import { MapPin, BadgeCheck } from "lucide-react";
import { Spotlight, SpotLightItem } from "@/components/ui/spotlight";

export default function Header() {
  return (
    <header id="header" className="bg-white/85 dark:bg-zinc-900/90 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-lg drop-shadow-none dark:drop-shadow-xl/60 scroll-mt-24 overflow-hidden">
      <Spotlight ProximitySpotlight>
      <SpotLightItem className="p-6 md:p-8">
      
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8 drop-shadow-none dark:drop-shadow-lg/70 transition-all duration-500 ease-in-out">
        
        <div className="relative w-54 h-54 shrink-0 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 group transition-all duration-500 ease-in-out cursor-pointer [-webkit-touch-callout:none]">
          <Image
            src="/icons/pfp_4.jpeg"
            alt="Jana Del Rosario"
            fill
            sizes="176px"
            priority
            className="object-cover scale-110 opacity-0 dark:scale-120 dark:opacity-100 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-125 group-hover:rotate-1 dark:group-hover:opacity-0 dark:group-hover:scale-125 dark:group-hover:rotate-1 group-active:opacity-100 group-active:scale-125 group-active:rotate-1 dark:group-active:opacity-0 dark:group-active:scale-125 dark:group-active:rotate-1 select-none pointer-events-none"
          />
          <Image
            src="/icons/pfp_5.jpeg"
            alt="Jana Del Rosario_2"
            fill
            sizes="176px"
            className="object-cover scale-120 opacity-100 dark:scale-110 dark:opacity-0 transition-all duration-700 ease-out group-hover:opacity-0 group-hover:scale-125 group-hover:rotate-1 dark:group-hover:opacity-100 dark:group-hover:scale-125 dark:group-hover:rotate-1 group-active:opacity-0 group-active:scale-125 group-active:rotate-1 dark:group-active:opacity-100 dark:group-active:scale-125 dark:group-active:rotate-1 select-none pointer-events-none"
          />
        </div>
        
        <div className="flex flex-col gap-4 w-full transition-all duration-500 ease-in-out">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            
            <div className="space-y-1 min-w-0 flex flex-col items-center md:items-start text-center md:text-left w-full transition-all duration-500 ease-in-out">
              
              <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-zinc-900 dark:text-white text-center md:text-left w-full transition-all duration-500 ease-in-out">
                Jana Del Rosario
                <BadgeCheck className="w-5 h-5 md:w-6 md:h-6 text-white dark:text-zinc-900 fill-black dark:fill-red-500 inline-block align-middle ml-1.5 md:ml-2 -mt-1" />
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
              I recently finished interning at Globe Telecom as a Data Engineer for Network Analytics and Insights. I&apos;m currently finishing my Computer Science degree at Pamantasan ng Lungsod ng Maynila.
            </p>
          </div>

        </div>
      </div>
      </SpotLightItem>
      </Spotlight>
    </header>
  );
}