import Header from "@/components/Header";
import About from "@/components/About";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import RecentProjects from "@/components/RecentProjects";
import Achievements from "@/components/Achievements";
import Socials from "@/components/Socials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      <Header />
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        
        <div className="md:col-span-3">
          <About />
        </div>

        <div className="md:col-span-2">
          <Experience />
        </div>
        
      </div>

      <TechStack />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RecentProjects />
        <div className="flex flex-col gap-6">
          <Achievements />
          <Socials />
        </div>
      </div>

      <Footer />
    </main>
  );
}