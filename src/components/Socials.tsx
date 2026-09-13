import Image from "next/image";
import { Link } from "lucide-react";
<<<<<<< HEAD

export default function Socials() {
  return (
    <section className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 drop-shadow-none dark:drop-shadow-xl/60">
=======
import { Spotlight, SpotLightItem } from "@/components/ui/spotlight";

export default function Socials() {
  return (
    <section className="bg-white/60 dark:bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-lg drop-shadow-none dark:drop-shadow-xl/60 overflow-hidden">
      <Spotlight ProximitySpotlight>
      <SpotLightItem className="p-6">
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c
      <div className="flex items-center gap-4 mb-6">
        <Link size={20} strokeWidth={2.5} className="text-black/70 dark:text-red-500/70" />
        <h2 className="text-xl text-black dark:text-red-500 font-black">Let&apos;s Connect!</h2>
      </div>

      <div className="flex flex-col gap-2">
        <SocialLink
          href="https://www.facebook.com/yurnifaa"
          icon={<Image src="/icons/fb.png" width={20} height={20} alt="Facebook" className="invert dark:invert-0" />}
          label="Facebook"
        />
        <SocialLink
          href="https://github.com/yurnifaa"
          icon={<Image src="/icons/github2.png" width={20} height={20} alt="GitHub" className="invert dark:invert-0" />}
          label="Github"
        />
        <SocialLink
          href="https://www.instagram.com/yurnifaa"
          icon={<Image src="/icons/instagram2.png" width={20} height={20} alt="Instagram" className="invert dark:invert-0" />}
          label="Instagram"
        />
        <SocialLink
          href="mailto:delrosariojana9@gmail.com"
          icon={<Image src="/icons/gmail2.png" width={20} height={20} alt="Gmail" className="invert dark:invert-0" />}
          label="Gmail"
          subLabel="delrosariojana9@gmail.com"
        />
      </div>
<<<<<<< HEAD
=======
      </SpotLightItem>
      </Spotlight>
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c
    </section>
  );
}

function SocialLink({ href, icon, label, subLabel }: { href: string; icon: React.ReactNode; label: string; subLabel?: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="flex items-center gap-3 bg-zinc-100/60 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-800 group"
    >
      {icon}
      <div className="flex flex-col min-w-0">
        <span className="text-[14px] font-semibold text-zinc-500 dark:text-gray-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">
          {label}
        </span>
        {subLabel && (
          <span className="text-[12px] text-zinc-400 dark:text-zinc-500 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors mt-0.5 break-all sm:break-normal">
            {subLabel}
          </span>
        )}
      </div>
    </a>
  );
}