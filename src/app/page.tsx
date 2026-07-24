import Link from "next/link";
import {
  ArrowRight,
  Landmark,
  Users,
  Factory,
  ShieldAlert,
  MapPinned,
  SlidersHorizontal,
  Compass,
  Target,
  FileText,
  Radar,
  CheckCircle2,
  FileSearch
} from "lucide-react";
import minesData from "@/data/mines.json";
import seismicData from "@/data/seismic.json";
import type { MinesData, SeismicData } from "@/lib/types";
import StatCard from "@/components/StatCard";
import SectionReveal from "@/components/SectionReveal";
import CountUp from "@/components/CountUp";

const mines = minesData as MinesData;
const seismic = seismicData as SeismicData;

const totalSources = mines.facilities.reduce((sum, f) => sum + f.sources.length, 0) + seismic.openDataSources.length;

const exploreCards = [
  {
    href: "/facilities",
    icon: MapPinned,
    title: "Facilities Dashboard",
    description: "An interactive map and filterable directory of Serbia's six major mining facilities."
  },
  {
    href: "/simulator",
    icon: SlidersHorizontal,
    title: "Risk Simulator",
    description: "Model earthquakes, dam failures, collapses and storms at any facility — instantly."
  },
  {
    href: "/site-explorer",
    icon: Compass,
    title: "Site Explorer",
    description: "Score where a new mine could — and shouldn't — go, using real siting criteria."
  },
  {
    href: "/sdgs",
    icon: Target,
    title: "SDG Alignment",
    description: "How mining's hidden costs map onto all 17 UN Sustainable Development Goals."
  },
  {
    href: "/solution",
    icon: FileText,
    title: "Our Solution",
    description: "The investor-facing case for TerraSentinel as a transparency platform."
  }
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <SectionReveal>
            <span className="eyebrow justify-center">
              <Radar className="h-3.5 w-3.5" />
              Sustainable Development Workshop · Serbia
            </span>
          </SectionReveal>
          <SectionReveal delay={0.08}>
            <h1 className="mt-6 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-text-primary sm:text-6xl md:text-7xl">
              Terra<span className="text-copper-light">Sentinel</span>
            </h1>
          </SectionReveal>
          <SectionReveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary sm:text-xl">
              Making the hidden cost of mining visible — before the damage is done.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.24}>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-text-secondary/90 sm:text-base">
              Serbia&apos;s mines produce copper, gold, lithium and coal that anchor whole regional economies —
              and carry costs that never make it onto a balance sheet: acid mine drainage, tailings dams sitting
              above towns, elevated cancer risk, and villages displaced without resolution. TerraSentinel unifies
              real, sourced data on those facilities into one transparent dashboard, an interactive disaster
              simulator, and a forward-looking new-site suitability tool.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.32}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/facilities" className="btn-primary w-full sm:w-auto">
                Explore Facilities
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/simulator" className="btn-secondary w-full sm:w-auto">
                Run the Risk Simulator
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Key national stats */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard
              icon={Landmark}
              value={5.6}
              formatter="eur-b"
              label="Mining & Energy Exports"
              sublabel="19.1% of Serbia's total exports (2024)"
            />
            <StatCard
              icon={Users}
              value={86500}
              label="Sector Employment"
              sublabel="3.7% of total Serbian employment"
              delay={0.08}
            />
            <StatCard
              icon={Factory}
              value={mines.facilities.length}
              label="Facilities Profiled"
              sublabel="Deep-dive risk & transparency data"
              delay={0.16}
            />
            <SectionReveal delay={0.24} className="glass-card hover-lift p-6">
              <ShieldAlert className="h-6 w-6 text-amber" />
              <div className="mt-4 font-heading text-2xl font-bold text-amber sm:text-3xl">No EITI Status</div>
              <div className="mt-1 text-sm font-medium text-text-primary/90">Transparency Gap</div>
              <div className="mt-1 text-xs text-text-secondary">
                No evidence Serbia participates in the Extractive Industries Transparency Initiative.
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Explore cards */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionReveal className="mx-auto max-w-2xl text-center">
            <span className="eyebrow justify-center">Explore the platform</span>
            <h2 className="section-heading mt-3">Five tools, one transparent picture</h2>
          </SectionReveal>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {exploreCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <SectionReveal key={card.href} delay={i * 0.06}>
                  <Link href={card.href} className="group block h-full">
                    <div className="glass-card hover-lift flex h-full flex-col p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-elevated text-copper-light">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 font-heading text-lg font-bold text-text-primary group-hover:text-copper-light">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">{card.description}</p>
                      <span className="mt-auto flex items-center gap-1 pt-5 text-sm font-semibold text-copper-light">
                        Open
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionReveal className="glass-card-elevated overflow-hidden p-8 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
              <div className="lg:col-span-2">
                <span className="eyebrow">
                  <FileSearch className="h-3.5 w-3.5" />
                  How this data is built
                </span>
                <h3 className="mt-3 font-heading text-2xl font-bold text-text-primary">
                  Real data, clearly labeled estimates — nothing presented as more certain than it is.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                  Every fact on TerraSentinel is compiled from company ESG disclosures, Serbian and EU institutions,
                  academic literature, NGO investigations, court rulings, and news reporting. Fields are explicitly
                  tagged as <span className="font-semibold text-emerald">real / sourced</span>,{" "}
                  <span className="font-semibold text-copper-light">modeled estimate</span>, or{" "}
                  <span className="font-semibold text-text-secondary">data gap</span> — and every simulated or
                  scored number is generated by a documented, transparent formula, never a black box. Full sourcing
                  lives on the <Link href="/methodology" className="text-copper-light hover:underline">Methodology</Link> page.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-text-secondary">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                    Independent monitoring is shown even where it contradicts company self-reporting.
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                    Data gaps are treated as findings, not hidden.
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                    Simulation and suitability formulas are fully documented and auditable in-app.
                  </li>
                </ul>
              </div>
              <div className="flex flex-col justify-center rounded-2xl border border-border bg-surface/60 p-6 text-center">
                <div className="font-heading text-5xl font-bold text-copper-light">
                  <CountUp value={totalSources} />
                  <span className="text-2xl">+</span>
                </div>
                <div className="mt-2 text-sm font-medium text-text-primary">Cited sources</div>
                <div className="mt-1 text-xs text-text-secondary">
                  Across {mines.facilities.length} facility profiles and national seismic/geological datasets
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
