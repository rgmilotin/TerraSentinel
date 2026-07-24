import type { Metadata } from "next";
import { Target } from "lucide-react";
import sdgsData from "@/data/sdgs.json";
import type { SdgsData } from "@/lib/types";
import SectionReveal from "@/components/SectionReveal";

const sdgs = sdgsData as SdgsData;

export const metadata: Metadata = {
  title: "SDG Alignment — TerraSentinel",
  description: "How Serbian mining's hidden costs map onto all 17 UN Sustainable Development Goals."
};

export default function SdgsPage() {
  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionReveal className="max-w-3xl">
          <span className="eyebrow">
            <Target className="h-3.5 w-3.5" />
            SDG Alignment
          </span>
          <h1 className="section-heading mt-3">A mining transparency platform is inherently a multi-SDG tool</h1>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
            Mining touches nearly every dimension of sustainable development at once — poverty and livelihoods,
            water and health, climate and biodiversity, institutions and partnerships. Treating any single goal
            in isolation misses how tightly they are coupled at an actual mine site. Below, each of the 17 UN
            Sustainable Development Goals is mapped to a documented impact from Serbia&apos;s mining sector, and
            to the specific role TerraSentinel plays in surfacing it.
          </p>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sdgs.goals.map((goal, i) => (
            <SectionReveal key={goal.number} delay={Math.min(i * 0.04, 0.4)}>
              <div
                id={`sdg-${goal.number}`}
                className="glass-card hover-lift h-full scroll-mt-28 p-6"
                style={{ borderLeftColor: goal.color, borderLeftWidth: 4 }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-heading text-lg font-bold text-[#0B0F0D]"
                    style={{ backgroundColor: goal.color }}
                  >
                    {goal.number}
                  </span>
                  <h2 className="font-heading text-base font-bold leading-tight text-text-primary">{goal.title}</h2>
                </div>
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Mining link</p>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">{goal.miningLink}</p>
                </div>
                <div className="mt-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-copper-light">TerraSentinel&apos;s role</p>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">{goal.platformRole}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
