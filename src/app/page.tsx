import Header from "@/components/Header";
import About from "@/components/About";
import Experience from "@/components/Experience";
import TechStack from "@/components/TechStack";
import RecentProjects from "@/components/RecentProjects";
import Achievements from "@/components/Achievements";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      <Header />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <About />
        <Experience />
      </div>

      <TechStack />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RecentProjects />
        <Achievements />
      </div>

      <Footer />
    </main>
  );
}