import Link from "next/link";
import { ArrowUpRight, Users, MapPin } from "lucide-react";
import type { Facility } from "@/lib/types";
import { hazardScoreFromLabel, riskColor, statusMeta, formatNumber } from "@/lib/utils";
import SectionReveal from "./SectionReveal";

interface FacilityCardProps {
  facility: Facility;
  delay?: number;
}

export default function FacilityCard({ facility, delay = 0 }: FacilityCardProps) {
  const status = statusMeta(facility.status);
  const maxHazard = Math.max(
    hazardScoreFromLabel(facility.seismicRisk.hazardLevel),
    hazardScoreFromLabel(facility.landslideSusceptibility)
  );
  const hazardLabel = ["", "Low", "Moderate", "Elevated", "High"][maxHazard];
  const hazardColor = riskColor(hazardLabel);

  return (
    <SectionReveal delay={delay}>
      <Link href={`/facilities/${facility.id}`} className="group block h-full">
        <div className="glass-card hover-lift flex h-full flex-col p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-heading text-lg font-bold text-text-primary group-hover:text-copper-light">
                {facility.shortName}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-xs text-text-secondary">
                <MapPin className="h-3 w-3" /> {facility.location.municipality}, {facility.location.region}
              </p>
            </div>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-text-secondary transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper-light" />
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {facility.compounds.map((c) => (
              <span key={c} className="chip">
                {c}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: status.color }}
            />
            <span className="text-xs font-semibold" style={{ color: status.color }}>
              {status.label}
            </span>
          </div>

          <p className="mt-2 text-xs text-text-secondary line-clamp-1">{facility.operator}</p>

          <div className="mt-auto pt-5">
            <div className="flex items-center justify-between border-t border-border pt-4 text-xs">
              <span className="flex items-center gap-1.5 text-text-secondary">
                <Users className="h-3.5 w-3.5" />
                {formatNumber(facility.nearbyPopulationEstimate)} nearby
              </span>
              <span className="flex items-center gap-1.5 font-semibold" style={{ color: hazardColor }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: hazardColor }} />
                {hazardLabel} hazard
              </span>
            </div>
          </div>
        </div>
      </Link>
    </SectionReveal>
  );
}
