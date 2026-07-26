/* src/components/Experience.tsx */
import { Briefcase } from "lucide-react";

const experiences = [
  { title: "Data Engineer Intern", organization: "Globe Telecom Inc.", year: "2026" },
  { title: "BS Computer Science", organization: "Pamantasan ng Lungsod ng Maynila", year: "2027" },
  { title: "Externals Junior Officers", organization: "PLM CISTM - Student Council", year: "2025" },
  { title: "Internals Committee", organization: "PLM Computer Science Society", year: "2024" },
  { title: "PLM DOST Scholars Member", organization: "Pamantasan ng Lungsod ng Maynila", year: "2023" },
  { title: "Hello, World! 👋", organization: "Wrote my first line of code", year: "2023" },
];

export default function Experience() {
  return (
    <section className="bg-zinc-900 p-6 md:p-8 rounded-2xl border border-zinc-800 drop-shadow-xl/60 w-full h-full">
      <div className="flex items-center gap-3 mb-6 md:mb-8">
        <Briefcase size={22} strokeWidth={2.5} className="text-red-500" />
        <h2 className="text-xl md:text-2xl text-red-500 font-black">Experience & Education</h2>
      </div>

      <div className="pl-2">
        {experiences.map((item, index) => {
          const isLast = index === experiences.length - 1;
          const isFirst = index === 0;

          return (
            <div key={index} className="relative flex gap-5 pb-6 last:pb-0 group">
              
              {/* Timeline Line & Dot */}
              <div className="flex flex-col items-center">
                <div 
                  className={`w-3 h-3 rounded-full border-2 z-10 shrink-0 mt-1.5 transition-colors duration-300
                    ${isFirst 
                      ? 'bg-red-500 border-red-500 shadow-[0_0_8px_rgba(220,38,38,0.6)]' 
                      : 'bg-zinc-900 border-zinc-600 group-hover:border-red-400'
                    }`} 
                />
                {!isLast && (
                  <div className="w-[2px] h-full bg-zinc-800 mt-2 group-hover:bg-zinc-700 transition-colors duration-300" />
                )}
              </div>

              {/* Content Box */}
              <div className="flex-1 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-4">
                <div>
                  <h3 className="text-[15px] font-bold text-zinc-100 group-hover:text-red-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-zinc-400 mt-0.5">
                    {item.organization}
                  </p>
                </div>
                
                <span className="text-[12px] font-medium text-red-500 bg-red-500/10 px-2.5 py-0.5 rounded-full border border-red-500/20 shrink-0 w-fit">
                  {item.year}
                </span>
              </div>
              
            </div>
          );
        })}
      </div>
    </section>
  );
}