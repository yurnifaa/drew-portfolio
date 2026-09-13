import dynamic from 'next/dynamic';
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Greetings from '@/components/Badges&Cert';

const Experience = dynamic(() => import("@/components/Experience"));
const TechStack = dynamic(() => import("@/components/TechStack"));
const WorkSamples = dynamic(() => import("@/components/WorkSamples"));
const RecentProjects = dynamic(() => import("@/components/RecentProjects"));
const Achievements = dynamic(() => import("@/components/Achievements"));
const Socials = dynamic(() => import("@/components/Socials"));

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden px-4 md:px-8 pt-24 md:pt-28 pb-4 md:pb-8 max-w-5xl mx-auto space-y-6 md:space-y-8">
      
      {/* Hero / Header section (Now containing your About text) */}
      <Reveal>
        <Header />
      </Reveal>
      
      {/* 50/50 Pane: Experience & Tech Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 w-full">
        {/* Experience Section */}
        <div className="w-full h-full">
          <Reveal delay={0.2} className="h-full">
            <Experience />
          </Reveal>
        </div>

        {/* Tech Stack Section */}
        <div className="w-full h-full">
          <Reveal delay={0.1} className="h-full">
            <TechStack />
          </Reveal>
        </div>
      </div>
      
      {/* RecentProjects */}
      <Reveal delay={0.2}>
        <div className="w-full">
          <RecentProjects />
        </div>
      </Reveal>

      {/* Badges & Certs Section */}
      <Reveal delay={0.25}>
        <div className="w-full flex justify-center lg:justify-start">
          <Greetings />
        </div>
      </Reveal>

      {/* Featured Works */}
      <Reveal delay={0.15}>
        <div className="w-full">
            <WorkSamples />
        </div>
      </Reveal>

      {/* Achievements and Socials */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 w-full">
        <Reveal delay={0.3}>
          <Achievements />
        </Reveal>
        
        <Reveal delay={0.4}>
          <Socials />
        </Reveal>
      </div>
      
    </main>
  );
}