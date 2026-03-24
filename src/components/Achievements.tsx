import { Trophy, BadgeCheck } from "lucide-react";

export default function Achievements() {
  return (
    <section className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 drop-shadow-xl/60">
      <div className="flex items-center gap-3 mb-6">
        <Trophy size={20} strokeWidth={2.5} className="text-red-500/70" />
        <h2 className="text-xl text-red-500 font-black">Achievements</h2>
      </div>
      <div className="space-y-4">
        <AchievementItem
          title="CSS National Certificate Level II"
          description="TESDA Scholarship Passer (2026)"
        />
        <AchievementItem
          title="College of Information Systems and Technology Management Dean's Lister"
          description="Pamantasan ng Lungsod ng Maynila (2025 - 2026)"
        />
        <AchievementItem
          title="Computer Science Academic Achiever"
          description="Pamantasan ng Lungsod ng Maynila (2023 - 2026)"
        />
        <AchievementItem
          title="Republic Act No. 7687"
          description="DOST Undergraduate Scholar (2023 - Present)"
        />
        <AchievementItem
          title="With High Academic Honors"
          description="STEM, Golden Faith Academy (2021 - 2023)"
        />
      </div>
    </section>
  );
}

function AchievementItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <BadgeCheck size={18} className="text-red-500/70 shrink-0 mt-0.5" />
      <div>
        <h3 className="font-bold text-[15px]">{title}</h3>
        <p className="text-[12px] text-red-400/80">{description}</p>
      </div>
    </div>
  );
}