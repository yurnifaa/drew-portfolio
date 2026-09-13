<<<<<<< HEAD
export default function Footer() {
  return (
    <footer className="mt-15 relative z-10 bg-zinc-50 dark:bg-black w-full mask-t-from-50%">
      <hr className="border-zinc-50 dark:border-black mb-20" />
      <p className="text-center pt-6 text-black dark:text-red-500 text-sm font-bold pb-10">
        &copy; {new Date().getFullYear()} Jana Del Rosario. All rights reserved.
      </p>
=======
import { Mail, Phone, Instagram, Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="relative mt-20 w-full bg-white dark:bg-zinc-950 scroll-mt-24">

      {/* The Faded Transition Overlay */}
      <div className="absolute bottom-full left-0 w-full h-32 bg-gradient-to-t from-white to-transparent dark:from-zinc-950 dark:to-transparent pointer-events-none" />

      {/* Inner container to constrain content width */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-10">

        <div className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-4 mb-8">

          {/* Left Column: Brand & Direct Contact */}
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-black text-zinc-900 dark:text-white">Jana Del Rosario</h2>
              <p className="text-[14px] text-zinc-500 dark:text-zinc-400 mt-1 max-w-xs leading-relaxed">
                Building custom compilers, complex software, and turning raw data into practical tools.
              </p>
            </div>

            <div className="space-y-3">
              <a href="mailto:delrosariojana9@gmail.com" className="group flex items-center gap-3 text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-red-500 transition-colors text-sm font-medium w-fit">
                <div className="bg-zinc-100 dark:bg-zinc-900 p-2 rounded-lg group-hover:bg-black/5 dark:group-hover:bg-red-500/10 border border-zinc-200 dark:border-zinc-800 group-hover:border-black/20 dark:group-hover:border-red-500/50 transition-colors">
                  <Mail size={16} className="text-black dark:text-red-500" />
                </div>
                delrosariojana9@gmail.com
              </a>

              <a href="tel:+639215391541" className="group flex items-center gap-3 text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-red-500 transition-colors text-sm font-medium w-fit">
                <div className="bg-zinc-100 dark:bg-zinc-900 p-2 rounded-lg group-hover:bg-black/5 dark:group-hover:bg-red-500/10 border border-zinc-200 dark:border-zinc-800 group-hover:border-black/20 dark:group-hover:border-red-500/50 transition-colors">
                  <Phone size={16} className="text-black dark:text-red-500" />
                </div>
                +63 9215391541
              </a>
            </div>
          </div>

          {/* Right Column: Social Links */}
          <div className="flex flex-col gap-3 min-w-[140px]">
            <h3 className="text-[13px] uppercase tracking-wider text-zinc-500 font-bold mb-1">
              Socials
            </h3>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-red-500 transition-colors text-sm font-medium w-fit">
              <Instagram size={16} /> Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-red-500 transition-colors text-sm font-medium w-fit">
              <Facebook size={16} /> Facebook
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-red-500 transition-colors text-sm font-medium w-fit">
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="border-t border-zinc-200 dark:border-zinc-800/80 pt-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 dark:text-zinc-500 text-[13px] font-medium text-center md:text-left w-full">
            &copy; {new Date().getFullYear()} Jana Del Rosario. All rights reserved.
          </p>
        </div>

      </div>
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c
    </footer>
  );
}