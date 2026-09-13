import { Layers } from "lucide-react";
<<<<<<< HEAD

export default function TechStack() {
  return (
    <section className="bg-white dark:bg-zinc-900 p-6 md:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 drop-shadow-none dark:drop-shadow-xl/60 w-full h-full">
=======
import { Spotlight, SpotLightItem } from "@/components/ui/spotlight";

export default function TechStack() {
  return (
    <section className="bg-white/60 dark:bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-lg drop-shadow-none dark:drop-shadow-xl/60 w-full h-full overflow-hidden">
      <Spotlight ProximitySpotlight>
      <SpotLightItem className="p-6 md:p-8">
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c
      <div className="flex items-center gap-3 mb-4">
        <Layers size={20} strokeWidth={2.5} className="text-black/70 dark:text-red-500/70" />
        <h2 className="text-xl text-black dark:text-red-500 font-black">Tech Stack</h2>
      </div>
      
      <div className="space-y-6">
        <TechCategory title="Frontend">
          <TechBadge name="HTML" link="https://developer.mozilla.org/en-US/docs/Web/HTML" />
          <TechBadge name="CSS" link="https://developer.mozilla.org/en-US/docs/Web/CSS" />
          <TechBadge name="JavaScript" link="https://developer.mozilla.org/en-US/docs/Web/JavaScript" />
          <TechBadge name="Next.js" link="https://nextjs.org" />
          <TechBadge name="Tailwind CSS" link="https://tailwindcss.com" />
          <TechBadge name="TypeScript" link="https://www.typescriptlang.org" />
          <TechBadge name="React" link="https://react.dev" />
        </TechCategory>
        
        <TechCategory title="Backend">
          <TechBadge name="Python" link="https://www.python.org" />
          <TechBadge name="Java" link="https://www.java.com" />
          <TechBadge name="PHP" link="https://www.php.net" />
          <TechBadge name="MySQL" link="https://www.mysql.com" />
          <TechBadge name="C" link="https://www.c-language.org" />
          <TechBadge name="C++" link="https://isocpp.org" />
          <TechBadge name="Ruby" link="https://www.ruby-lang.org" />
        </TechCategory>

        <TechCategory title="Developer Tools">
          <TechBadge name="Git" link="https://git-scm.com" />
          <TechBadge name="GitHub" link="https://github.com" />
          <TechBadge name="VS Code" link="https://code.visualstudio.com" />
          <TechBadge name="IntelliJ" link="https://www.jetbrains.com/idea/" />
          <TechBadge name="PyCharm" link="https://www.jetbrains.com/pycharm/" />
          <TechBadge name="Discord" link="https://discord.com" />
          <TechBadge name="Figma" link="https://www.figma.com" />
          <TechBadge name="Arduino Uno" link="https://www.arduino.cc" />
          <TechBadge name="Notion" link="https://www.notion.com/product/try-ai-meeting-notes" />
          <TechBadge name="Vercel" link="https://vercel.com" />
          <TechBadge name="Netlify" link="https://www.netlify.com" />
        </TechCategory>
      </div>
<<<<<<< HEAD
=======
      </SpotLightItem>
      </Spotlight>
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c
    </section>
  );
}

function TechCategory({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[14px] font-bold mb-2 text-zinc-700 dark:text-zinc-200">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {children}
      </div>
    </div>
  );
}

function TechBadge({ name, link }: { name: string; link: string }) {
  return (
    <a 
      href={link} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="group bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-red-500/10 border border-zinc-200 dark:border-zinc-700/50 hover:border-black/50 dark:hover:border-red-500/50 transition-all duration-300 px-3 py-1 rounded-lg cursor-pointer drop-shadow-none dark:drop-shadow-md/20"
    >
      <span className="text-[13px] font-medium text-zinc-600 dark:text-zinc-300 group-hover:text-black dark:group-hover:text-red-500 transition-colors duration-300">
        {name}
      </span>
    </a>  
  );
}