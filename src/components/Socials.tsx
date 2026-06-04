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
        <SocialLink 
          href="mailto:delrosariojana9@gmail.com" 
          icon={<Image src="/icons/gmail2.png" width={20} height={20} alt="Gmail" />} 
          label="Gmail" 
          subLabel="delrosariojana9@gmail.com" 
        />
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label, subLabel }: { href: string; icon: React.ReactNode; label: string; subLabel?: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="flex items-center gap-3 bg-zinc-800/50 hover:bg-zinc-800 transition-colors px-4 py-3 rounded-xl border border-zinc-800 group"
    >
      {icon}
      <div className="flex flex-col min-w-0">
        <span className="text-[14px] font-semibold text-gray-400 group-hover:text-white transition-colors">
          {label}
        </span>
        {subLabel && (
          <span className="text-[12px] text-zinc-500 group-hover:text-zinc-400 transition-colors mt-0.5 break-all sm:break-normal">
            {subLabel}
          </span>
        )}
      </div>
    </a>
  );
}