import type { Metadata } from "next";
import { BookOpen, ExternalLink, ShieldAlert, CheckCircle2, AlertOctagon, HelpCircle } from "lucide-react";
import minesData from "@/data/mines.json";
import seismicData from "@/data/seismic.json";
import type { MinesData, SeismicData } from "@/lib/types";
import SectionReveal from "@/components/SectionReveal";
import ConfidenceBadge from "@/components/ConfidenceBadge";

const mines = minesData as MinesData;
const seismic = seismicData as SeismicData;

export const metadata: Metadata = {
  title: "Methodology & Data Policy — TerraSentinel",
  description: "How TerraSentinel sources and labels data: real vs. modeled, full source list, and the EITI transparency gap."
};

const CONFIDENCE_LEVELS = ["real", "real-disputed", "modeled", "unavailable", "n/a"];

export default function MethodologyPage() {
  const totalFacilitySources = mines.facilities.reduce((sum, f) => sum + f.sources.length, 0);

  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionReveal className="max-w-3xl">
          <span className="eyebrow">
            <BookOpen className="h-3.5 w-3.5" />
            Methodology &amp; Data Policy
          </span>
          <h1 className="section-heading mt-3">How this data is built — and what it isn&apos;t</h1>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
            TerraSentinel is built for a sustainable-development workshop, not as a certified regulatory or
            engineering tool. Every fact is either sourced and cited, or explicitly labeled as a modeled estimate.
            This page explains exactly how, and lists every source used.
          </p>
        </SectionReveal>

        {/* Data policy */}
        <SectionReveal delay={0.08} className="mt-10 glass-card p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold text-text-primary">Real vs. modeled data policy</h2>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            Every data field on a facility page carries a confidence label. We never blend a sourced figure with
            an estimate without saying so.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CONFIDENCE_LEVELS.map((level) => (
              <div key={level} className="flex items-start gap-3 rounded-xl border border-border bg-surface-elevated/50 p-4">
                <ConfidenceBadge confidence={level} />
              </div>
            ))}
          </div>
          <ul className="mt-6 space-y-2 text-sm text-text-secondary">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
              <span><span className="font-semibold text-text-primary">Real / sourced</span> figures come from company ESG disclosures, government/EU institutions, academic literature, NGO investigations, court rulings, or credible news reporting — each cited below.</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-copper-light" />
              <span><span className="font-semibold text-text-primary">Modeled estimates</span> (e.g. simulator repair costs, site-suitability subscores) are computed by transparent, documented formulas — see <code className="text-copper-light">src/lib/simulation.ts</code> and <code className="text-copper-light">src/lib/suitability.ts</code> — and are never presented as official figures.</span>
            </li>
            <li className="flex items-start gap-2">
              <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-text-secondary" />
              <span><span className="font-semibold text-text-primary">Data gaps</span> are shown as findings in their own right, not hidden or silently omitted. Several facilities (notably Rudnik) have materially thinner public documentation than others — that asymmetry is itself a transparency signal.</span>
            </li>
          </ul>
        </SectionReveal>

        {/* EITI note */}
        <SectionReveal delay={0.12} className="mt-6 flex items-start gap-3 rounded-2xl border border-amber/40 bg-amber/10 p-6">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
          <div>
            <p className="font-heading text-base font-bold text-amber">The EITI transparency gap</p>
            <p className="mt-2 text-sm leading-relaxed text-text-primary/90">{mines.sectorOverview.eitiStatus}</p>
          </div>
        </SectionReveal>

        {/* Sector-level sources */}
        <SectionReveal delay={0.16} className="mt-10">
          <h2 className="font-heading text-xl font-bold text-text-primary">National seismic &amp; geological open data sources</h2>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {seismic.openDataSources.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-border bg-surface-elevated/50 px-3 py-2.5 text-sm text-text-secondary transition-colors hover:border-copper/50 hover:text-copper-light"
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                {s.name}
              </a>
            ))}
          </div>
        </SectionReveal>

        {/* Facility sources */}
        <SectionReveal delay={0.2} className="mt-10">
          <h2 className="font-heading text-xl font-bold text-text-primary">
            Facility sources ({totalFacilitySources} citations across {mines.facilities.length} facilities)
          </h2>
          <div className="mt-4 space-y-6">
            {mines.facilities.map((facility) => (
              <div key={facility.id} className="glass-card p-5">
                <p className="font-heading text-sm font-bold text-text-primary">{facility.shortName}</p>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {facility.sources.map((s) => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-lg border border-border bg-surface-elevated/50 px-3 py-2 text-xs text-text-secondary transition-colors hover:border-copper/50 hover:text-copper-light"
                      >
                        <ExternalLink className="h-3 w-3 shrink-0" />
                        <span className="line-clamp-1">{s.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionReveal>

        <SectionReveal delay={0.24} className="mt-10 rounded-2xl border border-border bg-surface/60 p-6 text-xs leading-relaxed text-text-secondary">
          Dataset compiled {mines.meta.lastUpdated}. {mines.meta.note}
        </SectionReveal>
      </div>
    </div>
  );
}
