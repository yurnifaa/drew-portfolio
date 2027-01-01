import Link from "next/link";
import { ArrowLeft, Code2, Lock, Star } from "lucide-react";
import { Spotlight, SpotLightItem } from "@/components/ui/spotlight";

// Built for a company under NDA: no screenshots, live demo or repository link
const projectData = {
  title: "DataLoom",
  description: "An automated system that generates and auto-populates Data Product Blueprints.",
  longDescription: "DataLoom streamlines analytics demands by generating and auto-populating Data Product Blueprints, significantly reducing manual documentation time and accelerating the data request pipeline. Co-developed with a team of 3 members, it is a centralized blueprint registry and generator for the data product request process used by the Network Analytics and Insights group.",
  techStack: ["Next.js", "TypeScript", "Drizzle ORM", "Vercel"],
  keyFeatures: [
    "Blueprint workflow from creation to publishing, with per-field approvals and version history",
    "Inline editing and PDF preview",
    "Duplication check that identifies existing data products and prevents redundant rebuilding",
    "Tested safely with 50+ synthetic data product entries",
    "Scalable architecture ready for deployment to live production systems"
  ]
};

export default function ProjectPage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden p-4 md:p-8 max-w-6xl mx-auto flex flex-col pt-20 md:pt-24">

      {/* Top Navigation */}
      <Link
        href="/"
        className="h-12 px-5 mt-2 md:mt-0 mb-6 md:mb-10 w-fit flex items-center gap-2 rounded-full border bg-white/90 dark:bg-zinc-900/90 border-zinc-200 dark:border-zinc-800 shadow-lg drop-shadow-none dark:drop-shadow-xl/60 text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-red-500 text-sm md:text-base font-medium transition-colors group"
      >
        <ArrowLeft size={18} className="transform group-hover:-translate-x-1 transition-transform" />
        Back to Portfolio
      </Link>

      {/* Main Content Container */}
      <div className="w-full bg-white/85 dark:bg-zinc-900/90 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl relative overflow-hidden">
      <Spotlight ProximitySpotlight>
      <SpotLightItem className="flex flex-col lg:flex-row gap-8 lg:gap-12 p-6 md:p-10 lg:p-12">

        {/* Background Glow */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none rounded-3xl z-0">
          <div className="absolute -top-[30%] -left-[20%] w-[70%] h-[70%] bg-radial-[closest-side] from-black/5 dark:from-red-500/5 to-transparent" />
        </div>

        {/* Left Column: Info & Tech Stack */}
        <div className="flex-1 flex flex-col space-y-8 z-10">
          <div>
            <h1 className="text-3xl md:text-3xl lg:text-4xl font-black text-zinc-900 dark:text-white mb-4 text-justify">
              {projectData.title}
            </h1>
            <h2 className="text-black dark:text-red-500 font-semibold text-sm md:text-base mb-6 tracking-wide text-justify">
              {projectData.description}
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-sm md:text-base text-justify">
              {projectData.longDescription}
            </p>
          </div>

          {/* Technologies Used Grid */}
          <div className="bg-zinc-100/60 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800/50 rounded-2xl p-5 md:p-6 shadow-inner">
            <div className="flex items-center gap-2 mb-4">
              <Code2 size={18} className="text-black dark:text-red-500" />
              <h3 className="text-xs md:text-sm font-bold text-zinc-700 dark:text-zinc-200 uppercase tracking-wider">Technologies Used</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {projectData.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 text-[11px] md:text-xs font-medium px-3 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700/80 shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: NDA note & Features */}
        <div className="flex-[1.2] flex flex-col gap-6 lg:gap-8 z-10">

          {/* NDA Note */}
          <div className="flex items-start gap-3 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-5 md:p-6 text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">
            <Lock size={18} className="text-black dark:text-red-500 shrink-0 mt-0.5" />
            <p>Screenshots and a live demo are not available because this project was built for a company under an NDA.</p>
          </div>

          {/* Key Features List */}
          <div className="bg-zinc-100/60 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800/50 rounded-2xl p-6 lg:p-8 flex-1 shadow-inner">
            <div className="flex items-center gap-2.5 mb-5 md:mb-6">
              <Star size={18} className="text-black dark:text-red-500" />
              <h3 className="text-xs md:text-sm font-bold text-zinc-700 dark:text-zinc-200 uppercase tracking-wider">Key Features</h3>
            </div>
            <ul className="space-y-3.5 md:space-y-4">
              {projectData.keyFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 md:gap-4 text-zinc-500 dark:text-zinc-400 text-sm md:text-[15px] leading-relaxed">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-black/80 dark:bg-red-500/80 shrink-0 shadow-none dark:shadow-[0_0_5px_rgba(239,68,68,0.5)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </SpotLightItem>
      </Spotlight>
      </div>
    </main>
  );
}
