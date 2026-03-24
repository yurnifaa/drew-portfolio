import Image from "next/image";
import { Link } from "lucide-react";

export default function Socials() {
  return (
    <section className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 drop-shadow-xl/60">
      <div className="flex items-center gap-4 mb-6">
        <Link size={20} strokeWidth={2.5} className="text-red-500/70" />
        <h2 className="text-xl text-red-500 font-black">Let&apos;s Connect!</h2>
      </div>

      <div className="flex flex-col gap-2">
        <SocialLink 
          href="https://www.facebook.com/yurnifaa" 
          icon={<Image src="/icons/fb.png" width={20} height={20} alt="Facebook" />} 
          label="Facebook" 
        />
        <SocialLink 
          href="https://github.com/yurnifaa" 
          icon={<Image src="/icons/github2.png" width={20} height={20} alt="GitHub" />} 
          label="Github" 
        />
        <SocialLink 
          href="https://www.instagram.com/yurnifaa" 
          icon={<Image src="/icons/instagram2.png" width={20} height={20} alt="Instagram" />} 
          label="Instagram" 
        />
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-zinc-800/50 hover:bg-zinc-800 transition-colors px-4 py-3 rounded-xl border border-zinc-800 group">
      {icon}
      <span className="text-[14px] font-semibold text-gray-400 group-hover:text-white">{label}</span>
    </a>
  );
}
