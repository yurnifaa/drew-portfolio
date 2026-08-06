import { BriefcaseBusiness } from "lucide-react";

export default function About() {
  return (
    <section className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 h-fit drop-shadow-none dark:drop-shadow-xl/60">
      <div className="flex items-center gap-3 mb-4">
        <BriefcaseBusiness size={20} strokeWidth={2.5} className="text-black/70 dark:text-red-500/70" />
        <h2 className="text-xl text-black dark:text-red-500 font-black">About</h2>
      </div>
      <div className="text-zinc-900 dark:text-white text-[13px] space-y-4 leading-relaxed text-justify">
        <p>
          I'm a CS student and full-stack developer. I build custom compiler and complex softwares, and these days my thesis has me focused on applying specific algorithms to a real-world problem.
        </p>
        <p>
          Right now, I'm interning at Globe Telecom as a Data Engineer for Network Analytics and Insights. I love turning complex and raw data into practical tools.
        </p>
      </div>
    </section>
  );
}