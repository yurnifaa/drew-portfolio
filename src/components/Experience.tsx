import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section className="bg-white p-6 rounded-2xl border border-gray-200 h-full">
      <div className="flex items-center gap-3 mb-6">
        <Briefcase className="text-gray-700" />
        <h2 className="text-xl font-bold">Experience</h2>
      </div>
      <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2 before:w-0.5 before:-translate-x-px before:bg-gray-200 before:h-full">
        <ExperienceItem
          title="BS Computer Science"
          organization="Pamantasan ng Lungsod ng Maynila"
          year="2027"
        />
        <ExperienceItem
          title="Junior Officers"
          organization="PLM College of Information Systems and Technology Management"
          year="2025"
        />
        <ExperienceItem
          title="Internals Committee"
          organization="PLM Computer Science Society"
          year="2024"
        />
        <ExperienceItem
          title="PLM DOST Scholars"
          organization="Pamantasan ng Lungsod ng Maynila"
          year="2023"
        />
        <ExperienceItem
          title="Hello, World!"
          organization="Wrote my first line of code"
          year="2023"
          isLast
        />
      </div>
    </section>
  );
}

function ExperienceItem({ title, organization, year, isLast }: { title: string; organization: string; year: string; isLast?: boolean }) {
  return (
    <div className={`relative flex items-start group ${!isLast ? 'pb-6' : ''}`}>
      <div className="absolute left-0 ml-2 h-full w-0.5 -translate-x-px bg-gray-200" aria-hidden="true"></div>
      <div className="absolute left-0 ml-2 h-2 w-2 rounded-full bg-gray-400 ring-4 ring-white -translate-x-1/2"></div>
      <div className="ml-6 flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-sm">{title}</h3>
            <p className="text-xs text-gray-600 mt-1">{organization}</p>
          </div>
          <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{year}</span>
        </div>
      </div>
    </div>
  );
}