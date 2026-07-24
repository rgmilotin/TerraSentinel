import type { Metadata } from "next";
import { Compass, ListChecks } from "lucide-react";
import seismicData from "@/data/seismic.json";
import type { SeismicData } from "@/lib/types";
import SectionReveal from "@/components/SectionReveal";
import SiteSuitabilityCard from "@/components/SiteSuitabilityCard";
import { computeSuitability, suitabilityBand } from "@/lib/suitability";

const seismic = seismicData as SeismicData;

export const metadata: Metadata = {
  title: "Site Explorer — TerraSentinel",
  description: "Score prospective new mining sites in Serbia against real seismic, landslide, aquifer and protected-area criteria."
};

export default function SiteExplorerPage() {
  const ranked = [...seismic.prospectiveNewSiteZones]
    .map((site) => ({ site, result: computeSuitability(site) }))
    .sort((a, b) => b.result.suitabilityScore - a.result.suitabilityScore);

  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionReveal className="max-w-3xl">
          <span className="eyebrow">
            <Compass className="h-3.5 w-3.5" />
            New-Site Suitability Explorer
          </span>
          <h1 className="section-heading mt-3">Where should — and shouldn&apos;t — new mining go?</h1>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
            If Serbia develops new gold, copper or lithium capacity, siting decisions matter as much as the
            decision to mine at all. This tool scores real prospective site zones (plus one illustrative
            contrast scenario) against five weighted criteria drawn from Serbia&apos;s seismic, geological and
            protected-area data — making the trade-offs explicit rather than buried in a permitting file.
          </p>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ranked.map(({ site }, i) => (
            <SiteSuitabilityCard key={site.id} site={site} delay={i * 0.08} />
          ))}
        </div>

        {/* Comparison table */}
        <SectionReveal delay={0.1} className="mt-12 glass-card overflow-x-auto p-6">
          <h2 className="font-heading text-xl font-bold text-text-primary">Comparison — ranked by suitability</h2>
          <table className="mt-5 w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-text-secondary">
                <th className="pb-3 pr-4">Site</th>
                <th className="pb-3 pr-4">Compound</th>
                <th className="pb-3 pr-4">Seismic</th>
                <th className="pb-3 pr-4">Landslide</th>
                <th className="pb-3 pr-4">Infrastructure</th>
                <th className="pb-3">Suitability</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map(({ site, result }) => {
                const band = suitabilityBand(result.suitabilityScore);
                return (
                  <tr key={site.id} className="border-b border-border/60">
                    <td className="py-3 pr-4 font-medium text-text-primary">{site.name}</td>
                    <td className="py-3 pr-4 text-text-secondary">{site.compound}</td>
                    <td className="py-3 pr-4 text-text-secondary">{site.seismicHazard}</td>
                    <td className="py-3 pr-4 text-text-secondary">{site.landslideSusceptibility}</td>
                    <td className="py-3 pr-4 text-text-secondary">{site.existingInfrastructureNearby ? "Nearby" : "Limited"}</td>
                    <td className="py-3 font-semibold" style={{ color: band.color }}>
                      {Math.round(result.suitabilityScore)} · {band.label}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </SectionReveal>

        {/* Siting criteria explainer */}
        <SectionReveal delay={0.15} className="mt-12">
          <div className="flex items-center gap-2">
            <ListChecks className="h-5 w-5 text-copper-light" />
            <h2 className="font-heading text-xl font-bold text-text-primary">General siting criteria</h2>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {seismic.sitingCriteria.map((c) => (
              <div key={c.factor} className="rounded-xl border border-border bg-surface-elevated/50 p-4">
                <p className="text-sm font-semibold text-text-primary">{c.factor}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">{c.rationale}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
