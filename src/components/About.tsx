import { BriefcaseBusiness } from "lucide-react";

export default function About() {
  return (
    <section className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 h-full drop-shadow-xl/60">
      <div className="flex items-center gap-3 mb-4">
        <BriefcaseBusiness size={18} strokeWidth={1.5} className="text-red-500/70" />
        <h2 className="text-xl text-red-500 font-black">About</h2>
      </div>
      <div className="text-white text-[13px] space-y-4 leading-relaxed text-justify">
        <p>
          Im a BS Computer Science student at Pamantasan ng Lungsod ng Maynila, building a strong foundation in software engineering, information systems, operating systems, and automata theory. My technical work revolves around developing complex software solutions, ranging from frontend interfaces for a smart queuing systems to the development of my own programming language and compiler.
        </p>
        <p>
          I am currently applying these skills to real-world scenarios, such as developing a Barangay Information Management System to streamline community record-keeping. Its goal is to bridge complex theoretical concepts with functional applications that solve immediate problems.
        </p>
        <p>
          Lately, Ive been diving deeper into the intersection of full-stack development, data analytics, and thesis writing. As I advance in my studies, I am focused on integrating these emerging technologies to create smarter, data-driven software architectures!
        </p>
      </div>
    </section>
  );
}