import Link from "next/link";
import Image from "next/image";
import { MapPin, FileText, BadgeCheck, Mail } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white rounded-2xl00 flex flex-col md:flex-row justify-between items-start gap-6">
      
      {/* Image + Profile Info + Socials */}
      <div className="flex items-start gap-6">
        {/* Profile Picture */}
        <Image 
          src="/icons/Manon.jpg" 
          alt="Profile Picture" 
          width={150} 
          height={150} 
          className="rounded-lg shrink-0 object-cover"
        />
        
        <div className="space-y-2">
          <h1 className="text-2xl font-black flex items-center gap-2">Jana Del Rosario
          <BadgeCheck size={24} className="text-white fill-blue-500" /></h1>
          <div className="space-y-1">
          
          {/* Location */}
          <div className="flex items-center gap-2 text-black text-sm">
            <MapPin size={16} />
            <span>Metro Manila, Philippines</span>
          </div>

          {/* Occupation */}
          <div className="space-y-1">
          <div className="flex items-center gap-3 text-black text-bl font-semibold mt-4">
            <span>Full-Stack Developer \ Computer Science Student</span>
        </div>
          
          {/* Buttons Row */}
          <div className="flex flex-wrap gap-3 mt-3">
            
            {/* Resume Button */}
            <Link 
              href="/resume"
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gray-900 hover:bg-gray-200 transition-colors px-4 py-2 rounded-lg text-[13px] text-white font-medium"
            >
              <FileText size={16} />
              <span>View Resume</span>
            </Link>

            {/* Send Email Button */}
            <a 
              href="mailto:delrosariojana9@gmail.com" 
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 transition-colors px-4 py-2 rounded-lg text-[13px] font-medium"
            >
              <Mail size={14} />
              <span>Send Email</span>
            </a>

          </div>
        </div>
      </div>
    </div>
  </div>

    </header>
  );
}