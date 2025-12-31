import { LayoutGrid, ExternalLink } from "lucide-react";

export default function RecentProjects() {
  return (
    <section className="bg-white p-6 rounded-2xl border border-gray-200 h-full">
      <div className="flex items-center gap-3 mb-6">
        <LayoutGrid className="text-gray-700" />
        <h2 className="text-xl font-bold">Recent Projects</h2>
      </div>
      <div className="space-y-4">
        <ProjectCard
          title="Smart Multi-Institute Queuing System"
          description="Web-based platform developed to replace conventional, manual queuing methods currently utilized in government and educational institutions."
          link="https://github.com/yourusername/project-repo" // Replace with actual link
        />
        <ProjectCard
          title="STA. MESA 587 CONNECT"
          description="A centralized Barangay Information Management System that automates and consolidates the current manual processes of Barangay 587, Sta. Mesa, Manila. The system encompasses both the admin and user side."
          link="https://github.com/yourusername/project-repo" // Replace with actual link
        />
        <ProjectCard
          title="SeaStack Programming Language"
          description="A C-inspired programming language with an oceanic twist - built from scratch for automata theory and formal languages."
          link="https://github.com/yourusername/project-repo" // Replace with actual link
        />
      </div>
    </section>
  );
}

function ProjectCard({ title, description, link }: { title: string; description: string; link: string }) {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="block group p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors border border-gray-100">
      <div className="flex justify-between items-start mb-2">
        {/* Placeholder for Project Icon */}
        <div className="w-8 h-8 bg-blue-100 rounded-md shrink-0"></div>
        <ExternalLink size={16} className="text-gray-400 group-hover:text-gray-600" />
      </div>
      <h3 className="font-bold text-sm mb-1">{title}</h3>
      <p className="text-xs text-gray-600 leading-relaxed">{description}</p>
    </a>
  );
}