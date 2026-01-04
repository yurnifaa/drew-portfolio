import dynamic from 'next/dynamic';
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";

const About = dynamic(() => import("@/components/About"));
const Experience = dynamic(() => import("@/components/Experience"));
const TechStack = dynamic(() => import("@/components/TechStack"));
const RecentProjects = dynamic(() => import("@/components/RecentProjects"));
const Achievements = dynamic(() => import("@/components/Achievements"));
const Socials = dynamic(() => import("@/components/Socials"));

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      
      {/* Header loads instantly */}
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