/* src/components/Header.tsx */
import Link from "next/link";
import Image from "next/image";
import { MapPin, FileText, BadgeCheck, Mail } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-zinc-900 p-6 md:p-8 rounded-2xl border border-zinc-800 drop-shadow-xl/60">
      <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8 drop-shadow-lg/70">
        <div className="relative w-37.5 h-37.5 shrink-0 rounded-xl overflow-hidden border border-zinc-800 group">
          
          {/* Default Image */}
          <Image 
            src="/icons/pfp_2.jpg" 
            alt="Jana Del Rosario" 
            fill
            sizes="150px"
            priority
            className="object-cover transition-all duration-500 group-hover:opacity-0 group-hover:scale-105"
          />
          {/* Hover Image */}
          <Image 
            src="/icons/pfp_3.jpg" 
            alt="Jana Del Rosario Alternative" 
            fill
            sizes="150px"
            className="object-cover opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-105"
          />
        </div>
        
        <div className="flex flex-col gap-4 w-full">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
            
            <div className="space-y-1 min-w-0">
              <h1 className="text-2xl md:text-3xl font-black text-white flex items-center gap-2">
                Jana Del Rosario
                <BadgeCheck className="w-6 h-6 text-zinc-900 fill-red-500 shrink-0" />
              </h1>
              
              <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium">
                <MapPin size={16} className="shrink-0" />
                <span>Metro Manila, Philippines</span>
              </div>

              <div className="text-lg text-red-500 font-bold pt-1">
                 Full-Stack Developer
              </div>
            </div>
            
            {/* Buttons Row */}
            <div className="flex flex-wrap gap-3 shrink-0 lg:pt-1">
              <Link 
                href="/resume"
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 transition-colors px-4 py-2 rounded-lg text-sm text-black font-bold drop-shadow-md"
              >
                <FileText size={16} />
                <span>View Resume</span>
              </Link>

              <a 
                href="mailto:delrosariojana9@gmail.com" 
                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 transition-colors px-4 py-2 rounded-lg text-sm text-white font-medium drop-shadow-md" 
              >
                <Mail size={16} />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* About Text */}
          <div className="text-zinc-300 text-[14px] md:text-[15px] text-justify leading-relaxed space-y-4 max-w-4xl mt-2 border-t border-zinc-800/90 pt-5">
            <p>
              I&apos;m a CS student and full-stack developer. I build custom compilers and complex software, and these days my thesis has me focused on applying specific algorithms to a real-world problem.
            </p>
            <p>
              Right now, I&apos;m interning at Globe Telecom as a Data Engineer for Network Analytics and Insights. I love turning complex and raw data into practical tools.
            </p>
          </div>

        </div>
      </div>
    </header>
  );
}