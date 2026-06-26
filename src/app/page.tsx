import dynamic from 'next/dynamic';
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import Greetings from '@/components/Badges&Cert';

const About = dynamic(() => import("@/components/About"));
const Experience = dynamic(() => import("@/components/Experience"));
const TechStack = dynamic(() => import("@/components/TechStack"));
const WorkSamples = dynamic(() => import("@/components/WorkSamples"));
const RecentProjects = dynamic(() => import("@/components/RecentProjects"));
const Achievements = dynamic(() => import("@/components/Achievements"));
const Socials = dynamic(() => import("@/components/Socials"));

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden p-4 md:p-8 max-w-5xl mx-auto space-y-8 md:space-y-8">
      
      {/* Header section */}
      <Reveal>
        <Header />
      </Reveal>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8 w-full">
        
      {/* About Section */}
            <div className="lg:col-span-3 w-full h-full"> 
              <Reveal delay={0.1} className="h-full"> 
                <About />
              </Reveal>
            </div>

            {/* Experience Section */}
            <div className="lg:col-span-2 w-full h-full">
              <Reveal delay={0.2} className="h-full">
                <Experience />
              </Reveal>
            </div>
        
      </div>

      {/* TechStack */}
      <Reveal delay={0.1}>
        <div className="py-2">
            <TechStack />
        </div>
      </Reveal>
      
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