import { Mail, Phone, Instagram, Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="relative mt-20 w-full bg-white dark:bg-zinc-950 scroll-mt-24">
      <div className="absolute bottom-full left-0 w-full h-32 bg-gradient-to-t from-white to-transparent dark:from-zinc-950 dark:to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-10">

        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 md:gap-4 mb-8">

          <div className="space-y-4 flex flex-col items-center md:items-start text-center md:text-left">
            <div>
              <h2 className="text-xl font-black text-zinc-900 dark:text-white">Jana Del Rosario</h2>
              <p className="text-[14px] text-zinc-500 dark:text-zinc-400 mt-1 max-w-xs leading-relaxed">
                Inspired by the fear of being a average.
              </p>
            </div>
          </div>

          {/* Right Column: Social Links */}
          <div className="flex flex-col items-center md:items-start gap-3 min-w-[140px]">
            <h3 className="text-[13px] uppercase tracking-wider text-zinc-500 font-bold mb-1 hidden md:block">
              Socials
            </h3>
            
            <div className="flex flex-row md:flex-col gap-6 md:gap-3 justify-center mt-2 md:mt-0">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-red-500 transition-colors text-sm font-medium w-fit">
                <Instagram size={22} className="md:w-4 md:h-4" /> 
                <span className="hidden md:inline">Instagram</span>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-red-500 transition-colors text-sm font-medium w-fit">
                <Facebook size={22} className="md:w-4 md:h-4" /> 
                <span className="hidden md:inline">Facebook</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-red-500 transition-colors text-sm font-medium w-fit">
                <Linkedin size={22} className="md:w-4 md:h-4" /> 
                <span className="hidden md:inline">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="border-t border-zinc-200 dark:border-zinc-800/80 pt-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 dark:text-zinc-500 text-[13px] font-medium text-center w-full">
            &copy; {new Date().getFullYear()} Jana Del Rosario. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}