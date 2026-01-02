import { Layers } from "lucide-react";

export default function TechStack() {
  return (
    <section className="bg-white p-6 rounded-2xl border border-gray-200">
      <div className="flex items-center gap-3 mb-4">
        <Layers size={18} strokeWidth={1.5} className="text-gray-700" />
        <h2 className="text-xl font-black">Tech Stack</h2>
      </div>
      
      <div className="space-y-2">
        <TechCategory title="Frontend">
          <TechBadge name="HTML" link="https://developer.mozilla.org/en-US/docs/Web/HTML" 
          icon={<img src="https://skillicons.dev/icons?i=html" width={16} height={16} alt="HTML" />} />
          <TechBadge name="CSS" link="https://developer.mozilla.org/en-US/docs/Web/CSS" 
          icon={<img src="https://skillicons.dev/icons?i=css" width={16} height={16} alt="CSS" />} />
          <TechBadge name="JavaScript" link="https://developer.mozilla.org/en-US/docs/Web/JavaScript" 
          icon={<img src="https://skillicons.dev/icons?i=javascript" width={16} height={16} alt="JavaScript" />} />
          <TechBadge name="React" link="https://react.dev" 
          icon={<img src="https://skillicons.dev/icons?i=react&theme=light" width={16} height={16} alt="React" />} />
          <TechBadge name="Next.js" link="https://nextjs.org" 
          icon={<img src="https://skillicons.dev/icons?i=nextjs&theme=light" width={16} height={16} alt="Next.js" />} />
          <TechBadge name="Tailwind CSS" link="https://tailwindcss.com" 
          icon={<img src="https://skillicons.dev/icons?i=tailwind&theme=light" width={16} height={16} alt="Tailwind CSS" />} />
          <TechBadge name="TypeScript" link="https://www.typescriptlang.org" 
          icon={<img src="https://skillicons.dev/icons?i=typescript" width={16} height={16} alt="TypeScript" />} />
          <TechBadge name="Vite" link="https://vitejs.dev" 
          icon={<img src="https://skillicons.dev/icons?i=vite&theme=light" width={16} height={16} alt="Vite" />} />
          <TechBadge name="Styled Components" link="https://styled-components.com" 
          icon={<img src="https://skillicons.dev/icons?i=styledcomponents&theme=light" width={16} height={16} alt="Styled Components" />} />
        </TechCategory>
        
        <TechCategory title="Backend">
          <TechBadge name="Node.js" link="https://nodejs.org" 
          icon={<img src="https://skillicons.dev/icons?i=nodejs&theme=light" width={16} height={16} alt="Node.js" />} />
          <TechBadge name="Python" link="https://www.python.org" 
          icon={<img src="https://skillicons.dev/icons?i=python&theme=light" width={16} height={16} alt="Python" />} />
          <TechBadge name="Java" link="https://www.java.com" 
          icon={<img src="https://skillicons.dev/icons?i=java&theme=light" width={16} height={16} alt="Java" />} />
          <TechBadge name="PHP" link="https://www.php.net" 
          icon={<img src="https://skillicons.dev/icons?i=php&theme=light" width={16} height={16} alt="PHP" />} />
          <TechBadge name="MySQL" link="https://www.mysql.com" 
          icon={<img src="https://skillicons.dev/icons?i=mysql&theme=light" width={16} height={16} alt="MySQL" />} />
          <TechBadge name="C" link="https://www.c-language.org" 
          icon={<img src="https://skillicons.dev/icons?i=c" width={16} height={16} alt="C/C++" />} />
          <TechBadge name="C++" link="https://isocpp.org" 
          icon={<img src="https://skillicons.dev/icons?i=cpp" width={16} height={16} alt="C/C++" />} />
          <TechBadge name="Ruby" link="https://www.ruby-lang.org" 
          icon={<img src="https://skillicons.dev/icons?i=ruby&theme=light" width={16} height={16} alt="Ruby" />} />
          <TechBadge name="Lua" link="https://www.lua.org" 
          icon={<img src="https://skillicons.dev/icons?i=lua" width={16} height={16} alt="Lua" />} />
        </TechCategory>

        <TechCategory title="Developer Tools">
          <TechBadge name="Git" link="https://git-scm.com" 
          icon={<img src="https://skillicons.dev/icons?i=git" width={16} height={16} alt="Git" />} />
          <TechBadge name="GitHub" link="https://github.com" 
          icon={<img src="https://skillicons.dev/icons?i=github" width={16} height={16} alt="GitHub" />} />
          <TechBadge name="VS Code" link="https://code.visualstudio.com" 
          icon={<img src="https://skillicons.dev/icons?i=vscode&theme=light" width={16} height={16} alt="VS Code" />} />
          <TechBadge name="IntelliJ" link="https://www.jetbrains.com/idea/" 
          icon={<img src="https://skillicons.dev/icons?i=idea&theme=light" width={16} height={16} alt="JetBrains IntelliJ" />} />
          <TechBadge name="PyCharm" link="https://www.jetbrains.com/pycharm/" 
          icon={<img src="https://skillicons.dev/icons?i=pycharm&theme=light" width={16} height={16} alt="PyCharm" />} />
          <TechBadge name="Discord" link="https://discord.com" 
          icon={<img src="https://skillicons.dev/icons?i=discord" width={16} height={16} alt="Discord" />} />
          <TechBadge name="Teams" link="https://www.microsoft.com/en-us/microsoft-teams/group-chat-software" />
          <TechBadge name="Figma" link="https://www.figma.com" 
          icon={<img src="https://skillicons.dev/icons?i=figma&theme=light" width={16} height={16} alt="Figma" />} />
          <TechBadge name="Canva" link="https://www.canva.com" />
          <TechBadge name="WordPress" link="https://wordpress.org" 
          icon={<img src="https://skillicons.dev/icons?i=wordpress" width={16} height={16} alt="WordPress" />} />
          <TechBadge name="Arduino Uno" link="https://www.arduino.cc" 
          icon={<img src="https://skillicons.dev/icons?i=arduino" width={16} height={16} alt="Arduino Uno" />} />
          <TechBadge name="Notion" link="https://www.notion.com/product/try-ai-meeting-notes" 
          icon={<img src="https://skillicons.dev/icons?i=notion&theme=light" width={16} height={16} alt="Notion" />} />
          <TechBadge name="Vercel" link="https://vercel.com" 
          icon={<img src="https://skillicons.dev/icons?i=vercel&theme=light" width={16} height={16} alt="Vercel" />} />
          <TechBadge name="Netlify" link="https://www.netlify.com" 
          icon={<img src="https://skillicons.dev/icons?i=netlify&theme=light" width={16} height={16} alt="Netlify" />} />
        </TechCategory>
      </div>
    </section>
  );
}

function TechCategory({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[14px] font-bold mb-2">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {children}
      </div>
    </div>
  );
}

function TechBadge({ icon, name, link }: { icon?: React.ReactNode; name: string; link: string }) {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 transition-colors px-2 py-1 rounded-md text-[13px] font-medium text-gray-700 cursor-pointer">
      <div className="shrink-0 flex items-center">
        {icon}
      </div>
      
      <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
        {name}
      </span>
    </a>
  );
}