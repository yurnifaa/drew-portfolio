import { Trophy, BadgeCheck } from "lucide-react";

export default function Achievements() {
  return (
    <section className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
      <div className="flex items-center gap-3 mb-6">
        <Trophy size={18} strokeWidth={1.5} className="text-gray-400" />
        <h2 className="text-xl font-black">Achievements</h2>
      </div>
      <div className="space-y-4">
        <AchievementItem
          title="CSS National Certificate Level II"
          description="TESDA Passer (2025)"
        />
        <AchievementItem
          title="Dean's Lister"
          description="Pamantasan ng Lungsod ng Maynila (2026)"
        />
        <AchievementItem
          title="Academic Achiever"
          description="Pamantasan ng Lungsod ng Maynila (2023 - 2026)"
        />
        <AchievementItem
          title="RA 7687"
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
      <BadgeCheck size={18} className="text-gray-400 shrink-0 mt-0.5" />
      <div>
        <h3 className="font-bold text-[15px]">{title}</h3>
        <p className="text-[12px] text-white">{description}</p>
      </div>
    </div>
  );
}