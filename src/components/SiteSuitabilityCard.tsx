"use client";

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { Building2, MapPin } from "lucide-react";
import type { ProspectiveSite } from "@/lib/types";
import { computeSuitability, suitabilityBand } from "@/lib/suitability";
import SectionReveal from "./SectionReveal";

interface SiteSuitabilityCardProps {
  site: ProspectiveSite;
  delay?: number;
}

export default function SiteSuitabilityCard({ site, delay = 0 }: SiteSuitabilityCardProps) {
  const result = computeSuitability(site);
  const band = suitabilityBand(result.suitabilityScore);

  const chartData = [
    { subject: "Seismic hazard", score: Math.round(result.subscores.seismicHazard) },
    { subject: "Landslide risk", score: Math.round(result.subscores.landslideSusceptibility) },
    { subject: "Aquifer distance", score: Math.round(result.subscores.aquiferProximity) },
    { subject: "Protected-area distance", score: Math.round(result.subscores.protectedAreaDistance) },
    { subject: "Infrastructure", score: Math.round(result.subscores.infrastructure) }
  ];

  return (
    <SectionReveal delay={delay} className="glass-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="font-heading text-xl font-bold text-text-primary">{site.name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-text-secondary">
            <Building2 className="h-3.5 w-3.5" /> {site.company}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-text-secondary">
            <MapPin className="h-3.5 w-3.5" /> {site.region}
          </p>
          <span className="chip mt-2">{site.compound}</span>
          <span className="chip mt-2 ml-1.5">{site.status}</span>
        </div>
        <div className="text-center">
          <div
            className="flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 font-heading text-xl font-bold"
            style={{ borderColor: band.color, color: band.color }}
          >
            {Math.round(result.suitabilityScore)}
          </div>
          <p className="mt-2 text-xs font-semibold" style={{ color: band.color }}>
            {band.label}
          </p>
        </div>
      </div>

      <div className="mt-5 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={chartData} outerRadius="72%">
            <PolarGrid stroke="#26302B" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: "#A8ADA6", fontSize: 11 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "#A8ADA6", fontSize: 10 }} />
            <Radar name="Score" dataKey="score" stroke="#C97C4A" fill="#C97C4A" fillOpacity={0.35} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-text-secondary">{site.details}</p>
      <div className="mt-4 rounded-xl border border-border bg-surface-elevated/50 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-copper-light">Suitability notes</p>
        <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{site.suitabilityNotes}</p>
      </div>
    </SectionReveal>
  );
}
