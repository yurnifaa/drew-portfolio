import { Layers } from "lucide-react";

export default function TechStack() {
  return (
    <section className="bg-white p-6 rounded-2xl border border-gray-200">
      <div className="flex items-center gap-3 mb-4">
        <Layers className="text-gray-900" />
        <h2 className="text-xl font-bold">Tech Stack</h2>
      </div>
      
      <div className="space-y-4">
        <TechCategory title="Frontend">
          <TechBadge name="HTML" link="https://developer.mozilla.org/en-US/docs/Web/HTML" />
          <TechBadge name="CSS" link="https://developer.mozilla.org/en-US/docs/Web/CSS" />
          <TechBadge name="JavaScript" link="https://developer.mozilla.org/en-US/docs/Web/JavaScript" />
          <TechBadge name="React" link="https://react.dev" />
          <TechBadge name="Next.js" link="https://nextjs.org" />
          <TechBadge name="Tailwind CSS" link="https://tailwindcss.com" />
          <TechBadge name="TypeScript" link="https://www.typescriptlang.org" />
          <TechBadge name="Styled Components" link="https://styled-components.com" />
        </TechCategory>
        
        <TechCategory title="Backend">
          <TechBadge name="Node.js" link="https://nodejs.org" />
          <TechBadge name="Python" link="https://www.python.org" />
          <TechBadge name="Java" link="https://www.java.com" />
          <TechBadge name="PHP" link="https://www.php.net" />
          <TechBadge name="MySQL" link="https://www.mysql.com" />
          <TechBadge name="Ruby" link="https://www.ruby-lang.org" />
          <TechBadge name="C/C++" link="https://isocpp.org" />
        </TechCategory>

        <TechCategory title="Developer Tools">
          <TechBadge name="Git" link="https://git-scm.com" />
          <TechBadge name="GitHub" link="https://github.com" />
          <TechBadge name="VS Code" link="https://code.visualstudio.com" />
          <TechBadge name="JetBrains IntelliJ" link="https://www.jetbrains.com/idea/" />
          <TechBadge name="PyCharm" link="https://www.jetbrains.com/pycharm/" />
          <TechBadge name="Discord" link="https://discord.com" />
          <TechBadge name="Teams" link="https://www.microsoft.com/en-us/microsoft-teams/group-chat-software" />
          <TechBadge name="Figma" link="https://www.figma.com" />
          <TechBadge name="Canva" link="https://www.canva.com" />
          <TechBadge name="WordPress" link="https://wordpress.org" />
          <TechBadge name="Arduino Uno" link="https://www.arduino.cc" />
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

function TechBadge({ name, link }: { name: string; link: string }) {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="bg-gray-100 hover:bg-gray-200 transition-colors px-3 py-1 rounded-md text-[13px] font-medium text-gray-700 cursor-pointer">
      {name}
    </a>
  );
}