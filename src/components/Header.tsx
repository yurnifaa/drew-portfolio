/* src/components/Header.tsx */
import Link from "next/link";
import Image from "next/image";
import { MapPin, FileText, BadgeCheck, Mail } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 drop-shadow-xl/60">
      <div className="grid grid-cols-[auto_1fr] md:flex md:flex-row items-start gap-6 drop-shadow-lg/70">
        <Image 
          src="/icons/pfp_2.jpg" 
          alt="Profile Picture" 
          width={150} 
          height={150}
          priority
          className="rounded-lg shrink-0 object-cover border border-zinc-800 hover:image-hover-transition row-span-1"
        />
        
        <div className="contents md:flex md:flex-col gap-4 w-full">
          <div className="space-y-2 pt-1 min-w-0">
            <h1 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
              Jana Del Rosario
              <BadgeCheck className="w-5 h-5 text-zinc-900 fill-red-500 shrink-0" />
            </h1>

            <div className="flex items-center gap-2 text-gray-300 text-sm">
              <MapPin size={16} className="shrink-0" />
              <span>Metro Manila, Philippines</span>
            </div>
          </div>
          <div className="col-span-2 md:col-auto space-y-3 mt-2 md:mt-0">
              
            {/* Occupation */}
            <div className="flex items-center gap-3 text-[18px] text-red-500 font-black text-shadow-md">
               <span>Full-Stack Developer / BSCS Student</span>
            </div>
            
            {/* Buttons Row */}
            <div className="flex flex-wrap gap-3">
              <Link 
                href="/resume"
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-red-500 hover:bg-red-800 transition-colors px-3 py-1 rounded-lg text-[13px] text-black font-black drop-shadow-md"
              >
                <FileText size={16} />
                <span>View Resume</span>
              </Link>

              <a 
                href="mailto:delrosariojana9@gmail.com" 
                className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 transition-colors px-4 py-2 rounded-lg text-[13px] text-white font-medium drop-shadow-md" 
              >
                <Mail size={14} />
                <span>Send Email</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}