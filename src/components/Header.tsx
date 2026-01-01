import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, FileText } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white p-6 rounded-2xl border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div className="flex items-center gap-6">
        {/* Placeholder for Image */}
        <div className="w-24 h-24 bg-gray-200 rounded-xl shrink-0"></div>
        
        <div className="space-y-2">
          <h1 className="text-2xl font-bold">Jana Del Rosario</h1>
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <MapPin size={16} />
            <span>Metro Manila, Philippines</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600 text-sm">
            <Mail size={16} />
            <a href="mailto:delrosariojana9@gmail.com" className="hover:underline">
              delrosariojana9@gmail.com
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-end gap-4">
        <Link href="/resume" className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 transition-colors px-4 py-2 rounded-lg text-sm font-medium">
          <FileText size={16} />
          <span>Resume here!</span>
        </Link>

        <div className="space-y-2 text-right">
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
              icon={<Image src="/icons/instagram.png" width={16} height={16} alt="Instagram" />} 
              label="yurnifaa" 
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 transition-colors px-3 py-1.5 rounded-lg text-xs font-medium">
      {icon}
      <span>{label}</span>
    </a>
  );
}