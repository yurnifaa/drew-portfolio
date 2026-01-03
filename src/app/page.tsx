import Header from "@/components/Header";
import About from "@/components/About";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import RecentProjects from "@/components/RecentProjects";
import Achievements from "@/components/Achievements";
import Socials from "@/components/Socials";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      
      {/* We usually don't animate the Header, or give it a small delay */}
      <Reveal>
        <Header />
      </Reveal>
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        
        <div className="md:col-span-3">
          <Reveal delay={0.1}>
            <About />
          </Reveal>
        </div>

        <div className="md:col-span-2">
          <Reveal delay={0.2}>
            <Experience />
          </Reveal>
        </div>
        
      </div>

      <Reveal delay={0.1}>
        <TechStack />
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Reveal delay={0.2}>
          <RecentProjects />
        </Reveal>
        
        <div className="flex flex-col gap-6">
          <Reveal delay={0.3}>
            <Achievements />
          </Reveal>
          <Reveal delay={0.4}>
            <Socials />
          </Reveal>
        </div>
      </div>
    </main>
  );
}