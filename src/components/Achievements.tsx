import { Trophy, BadgeCheck } from "lucide-react";
<<<<<<< HEAD

export default function Achievements() {
  return (
    <section className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 drop-shadow-none dark:drop-shadow-xl/60">
=======
import { Spotlight, SpotLightItem } from "@/components/ui/spotlight";

export default function Achievements() {
  return (
    <section className="bg-white/60 dark:bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-lg drop-shadow-none dark:drop-shadow-xl/60 overflow-hidden">
      <Spotlight ProximitySpotlight>
      <SpotLightItem className="p-6">
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c
      <div className="flex items-center gap-3 mb-6">
        <Trophy size={20} strokeWidth={2.5} className="text-black/70 dark:text-red-500/70" />
        <h2 className="text-xl text-black dark:text-red-500 font-black">Achievements</h2>
      </div>
      <div className="space-y-4">
        <AchievementItem
          title="College of Information Systems and Technology Management Dean's Lister"
          description="Pamantasan ng Lungsod ng Maynila (2024 - 2026)"
        />
        <AchievementItem
          title="Computer Science Academic Achiever"
          description="Pamantasan ng Lungsod ng Maynila (2023 - 2026)"
        />
        <AchievementItem
          title="DOST-SEI Undergraduate Scholar"
          description="DOST-SEI Scholarship Program (2023 - Present)"
        />
        <AchievementItem
          title="With High Academic Honors"
          description="STEM, Golden Faith Academy (2021 - 2023)"
        />
      </div>
<<<<<<< HEAD
=======
      </SpotLightItem>
      </Spotlight>
>>>>>>> bd7cb4db741e5b568a283ea89f4f3c19c5417a5c
    </section>
  );
}

function AchievementItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex items-start gap-3">
      <BadgeCheck size={18} className="text-black/70 dark:text-red-500/70 shrink-0 mt-0.5" />
      <div>
        <h3 className="font-bold text-[15px]">{title}</h3>
        <p className="text-[12px] text-zinc-600 dark:text-red-400/80">{description}</p>
      </div>
    </div>
  );
}