import Link from "next/link";
import sdgsData from "@/data/sdgs.json";
import type { SdgsData } from "@/lib/types";

const sdgs = sdgsData as SdgsData;

interface SDGChipProps {
  number: number;
}

/** Small chip linking to a specific SDG goal's anchor on /sdgs. */
export default function SDGChip({ number }: SDGChipProps) {
  const goal = sdgs.goals.find((g) => g.number === number);
  if (!goal) return null;

  return (
    <Link
      href={`/sdgs#sdg-${number}`}
      className="group flex items-center gap-2 rounded-lg border border-border bg-surface-elevated px-2.5 py-1.5 text-xs font-medium text-text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:text-text-primary"
      style={{ borderLeftColor: goal.color, borderLeftWidth: 3 }}
      title={goal.title}
    >
      <span className="font-heading font-bold" style={{ color: goal.color }}>
        {goal.number}
      </span>
      <span className="hidden sm:inline">{goal.title}</span>
    </Link>
  );
}
