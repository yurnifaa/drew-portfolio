import { Briefcase } from "lucide-react";

const experiences = [
    {
    title: "Data Engineer Intern",
    organization: "Globe Telecom Inc.",
    year: "2026",
  },
  {
    title: "BS Computer Science",
    organization: "Pamantasan ng Lungsod ng Maynila",
    year: "2027",
  },
  {
    title: "Externals Junior Officers",
    organization: "PLM College of Information Systems and Technology Management - Student Council",
    year: "2025",
  },
  {
    title: "Internals Committee",
    organization: "PLM Computer Science Society",
    year: "2024",
  },
  {
    title: "PLM DOST Scholars Member",
    organization: "Pamantasan ng Lungsod ng Maynila",
    year: "2023",
  },
  {
    title: "Hello, World! 👋",
    organization: "Wrote my first line of code",
    year: "2023",
  },
];

export default function Experience() {
  return (
    <section className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 h-full drop-shadow-xl/60 flex flex-col">
      <div className="flex items-center gap-3 mb-6 shrink-0">
        <Briefcase size={20} strokeWidth={2.5} className="text-red-500/70" />
        <h2 className="text-xl text-red-500 font-black">Experience</h2>
      </div>

      <div className="space-y-0 flex-1">
        {experiences.map((item, index) => (
          <ExperienceItem
            key={index}
            title={item.title}
            organization={item.organization}
            year={item.year}
            isFirst={index === 0}
            isLast={index === experiences.length - 1}
          />
        ))}
      </div>
    </section>
  );
}

function ExperienceItem({
  title,
  organization,
  year,
  isFirst,
  isLast,
}: {
  title: string;
  organization: string;
  year: string;
  isFirst?: boolean;
  isLast?: boolean;
}) {
  return (
    <div className="relative flex items-start group pb-8 last:pb-0">
      {!isLast && (
        <div
          className="absolute left-0 ml-2 h-full w-0.5 -translate-x-px bg-zinc-800"
          aria-hidden="true"
        ></div>
      )}

      <div
        className={`
          absolute left-0 ml-2 h-4 w-4 rounded-full border-2 -translate-x-1/2 transition-colors duration-300 z-10
          ${
            isFirst
              ? "bg-red-600 border-black shadow-[0_0_10px_rgba(220,38,38,0.5)]"
              : "bg-zinc-600 border-zinc-600 hover:bg-red-600 hover:border-black active:bg-red-600 active:border-black cursor-pointer"
          }
        `}
      ></div>

      <div className="ml-8 flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-[14px]">{title}</h3>
            <p className="text-[12px] text-zinc-400 mt-1">{organization}</p>
          </div>
          <span className="text-[12px] font-medium bg-zinc-800 text-red-500 px-2 py-1 rounded-full drop-shadow-lg/40 border border-zinc-700/50">
            {year}
          </span>
        </div>
      </div>
    </div>
  );
}