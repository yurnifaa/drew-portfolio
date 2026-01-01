import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, FileText } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white p-6 rounded-2xl00 flex flex-col md:flex-row justify-between items-start gap-6">
      
      {/* Image + Profile Info + Socials */}
      <div className="flex items-start gap-6">
        {/* Profile Picture */}
        <Image 
          src="/icons/Manon.jpg" 
          alt="Profile Picture" 
          width={160} 
          height={160} 
          className="rounded-xl shrink-0 object-cover"
        />
        
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Jana Del Rosario</h1>
          
          {/* Location */}
          <div className="flex items-center gap-2 text-black text-sm">
            <MapPin size={16} />
            <span>Metro Manila, Philippines</span>
          </div>
          
          {/* Email */}
          <div className="flex items-center gap-2 text-black text-sm">
            <Mail size={16} />
            <a href="mailto:delrosariojana9@gmail.com" className="hover:underline">
              delrosariojana9@gmail.com
            </a>
          </div>

          {/* Social Links Section */}
          <div className="pt-2">
            <p className="font-bold text-sm mb-2">Lets connect!</p>
            <div className="flex gap-2">
              <SocialLink 
                href="https://www.facebook.com/yurnifaa" 
                icon={<Image src="/icons/facebook.png" width={16} height={16} alt="Facebook" />} 
                label="Jana Del Rosario" 
              />
              <SocialLink 
                href="https://github.com/yurnifaa" 
                icon={<Image src="/icons/github.png" width={16} height={16} alt="GitHub" />} 
                label="Jana Del Rosario" 
              />
              <SocialLink 
                href="https://www.instagram.com/yurnifaa" 
                icon={<Image src="/icons/insta.png" width={16} height={16} alt="Instagram" />} 
                label="yurnifaa" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Resume Button */}
      <Link href="/resume" className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 transition-colors px-4 py-2 rounded-lg text-sm font-medium shrink-0">
        <FileText size={16} />
        <span>Resume here!</span>
      </Link>

    </header>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 transition-colors px-3 py-1.5 rounded-lg text-xs font-medium border border-gray-200">
      {icon}
      <span>{label}</span>
    </a>
  );
}