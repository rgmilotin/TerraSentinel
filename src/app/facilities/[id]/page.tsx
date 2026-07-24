import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Building2,
  Calendar,
  Droplets,
  Waves,
  Clock,
  Users,
  ExternalLink,
  ArrowRight,
  AlertTriangle,
  HeartPulse,
  EyeOff,
  Factory
} from "lucide-react";
import minesData from "@/data/mines.json";
import type { MinesData } from "@/lib/types";
import SectionReveal from "@/components/SectionReveal";
import RiskGauge from "@/components/RiskGauge";
import ConfidenceBadge from "@/components/ConfidenceBadge";
import SDGChip from "@/components/SDGChip";
import FacilityMap from "@/components/MapWrapper";
import { statusMeta, formatNumber } from "@/lib/utils";

const mines = minesData as MinesData;

interface FacilityPageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return mines.facilities.map((f) => ({ id: f.id }));
}

export function generateMetadata({ params }: FacilityPageProps): Metadata {
  const facility = mines.facilities.find((f) => f.id === params.id);
  if (!facility) return { title: "Facility Not Found — TerraSentinel" };
  return {
    title: `${facility.shortName} — TerraSentinel`,
    description: facility.production.summary
  };
}

export default function FacilityDetailPage({ params }: FacilityPageProps) {
  const facility = mines.facilities.find((f) => f.id === params.id);
  if (!facility) notFound();

  const status = statusMeta(facility.status);

  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <SectionReveal>
          <Link href="/facilities" className="text-xs font-semibold text-text-secondary hover:text-copper-light">
            ← All facilities
          </Link>
          <div className="mt-4 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: status.color }} />
                <span className="text-sm font-semibold" style={{ color: status.color }}>
                  {status.label}
                </span>
              </div>
              <h1 className="mt-3 font-heading text-3xl font-bold text-text-primary sm:text-4xl">{facility.name}</h1>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {facility.compounds.map((c) => (
                  <span key={c} className="chip">
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-5 grid grid-cols-1 gap-3 text-sm text-text-secondary sm:grid-cols-2">
                <p className="flex items-start gap-2">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-copper-light" />
                  {facility.operator}
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper-light" />
                  {facility.location.municipality}, {facility.location.region}
                </p>
                {facility.operationalSince && (
                  <p className="flex items-start gap-2">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-copper-light" />
                    Operational since {facility.operationalSince}
                  </p>
                )}
                <p className="flex items-start gap-2">
                  <Factory className="mt-0.5 h-4 w-4 shrink-0 text-copper-light" />
                  {facility.type}
                </p>
              </div>
            </div>

            <Link
              href={`/simulator?facility=${facility.id}`}
              className="btn-primary shrink-0 whitespace-nowrap"
            >
              Run Disaster Simulation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </SectionReveal>

        {/* Map + location note */}
        <SectionReveal delay={0.08} className="mt-8">
          <FacilityMap facilities={[facility]} height="320px" singleFacility zoom={11} />
          {facility.location.note && (
            <p className="mt-3 text-xs text-text-secondary">{facility.location.note}</p>
          )}
        </SectionReveal>

        {facility.dataOpacityNote && (
          <SectionReveal delay={0.1} className="mt-8 flex items-start gap-3 rounded-2xl border border-amber/40 bg-amber/10 p-5">
            <EyeOff className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
            <p className="text-sm text-text-primary/90">
              <span className="font-semibold text-amber">Transparency note: </span>
              {facility.dataOpacityNote}
            </p>
          </SectionReveal>
        )}

        {facility.healthImpact && (
          <SectionReveal delay={0.12} className="mt-6 flex items-start gap-3 rounded-2xl border border-danger/40 bg-danger/10 p-5">
            <HeartPulse className="mt-0.5 h-5 w-5 shrink-0 text-danger" />
            <p className="text-sm text-text-primary/90">
              <span className="font-semibold text-danger">Documented health impact: </span>
              {facility.healthImpact}
            </p>
          </SectionReveal>
        )}

        {/* Production */}
        <SectionReveal delay={0.14} className="mt-10 glass-card p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-text-primary">Production Summary</h2>
            <ConfidenceBadge confidence={facility.production.confidence} />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">{facility.production.summary}</p>
          {facility.production.targetCapacity && (
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              <span className="font-semibold text-text-primary">Target capacity: </span>
              {facility.production.targetCapacity}
            </p>
          )}
        </SectionReveal>

        {/* Emissions */}
        <SectionReveal delay={0.16} className="mt-6 glass-card p-6">
          <h2 className="font-heading text-xl font-bold text-text-primary">Emissions</h2>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface-elevated/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-text-secondary">SO₂</span>
                <ConfidenceBadge confidence={facility.emissions.so2.confidence} />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{facility.emissions.so2.value}</p>
              {facility.emissions.so2.independentMonitoring && (
                <p className="mt-2 rounded-lg border border-danger/30 bg-danger/10 p-3 text-xs leading-relaxed text-text-primary/90">
                  <span className="font-semibold text-danger">Independent monitoring: </span>
                  {facility.emissions.so2.independentMonitoring}
                </p>
              )}
              {facility.emissions.so2.trend && (
                <p className="mt-2 text-xs text-text-secondary">Trend: {facility.emissions.so2.trend.replace(/-/g, " ")}</p>
              )}
            </div>
            <div className="rounded-xl border border-border bg-surface-elevated/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-text-secondary">CO₂</span>
                <ConfidenceBadge confidence={facility.emissions.co2.confidence} />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{facility.emissions.co2.value}</p>
            </div>
          </div>
        </SectionReveal>

        {/* Water / tailings */}
        <SectionReveal delay={0.18} className="mt-6 glass-card p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-text-primary">
              <Droplets className="h-5 w-5 text-copper-light" />
              Water &amp; Tailings
            </h2>
            <ConfidenceBadge confidence={facility.waterTailings.confidence} />
          </div>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">{facility.waterTailings.description}</p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {typeof facility.waterTailings.dustImpactZoneM2 === "number" && (
              <div className="rounded-xl border border-border bg-surface-elevated/50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Dust impact zone</p>
                <p className="mt-1 font-heading text-lg font-bold text-text-primary">
                  {(facility.waterTailings.dustImpactZoneM2 / 1_000_000).toFixed(1)} km²
                </p>
              </div>
            )}
            {typeof facility.waterTailings.worstCaseDamFailureM3 === "number" && (
              <div className="rounded-xl border border-border bg-surface-elevated/50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  Worst-case dam failure volume
                </p>
                <p className="mt-1 font-heading text-lg font-bold text-text-primary">
                  {formatNumber(facility.waterTailings.worstCaseDamFailureM3)} m³
                </p>
              </div>
            )}
          </div>
        </SectionReveal>

        {/* Seismic + landslide */}
        <SectionReveal delay={0.2} className="mt-6 glass-card p-6">
          <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-text-primary">
            <Waves className="h-5 w-5 text-copper-light" />
            Seismic &amp; Landslide Risk
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <RiskGauge
              title="Seismic hazard"
              label={facility.seismicRisk.hazardLevel}
              subtitle={`${facility.seismicRisk.zone} — ${facility.seismicRisk.note}`}
            />
            <RiskGauge
              title="Landslide susceptibility"
              label={facility.landslideSusceptibility}
              subtitle={facility.landslideSusceptibility}
            />
          </div>
        </SectionReveal>

        {/* Historical incidents */}
        <SectionReveal delay={0.22} className="mt-6 glass-card p-6">
          <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-text-primary">
            <Clock className="h-5 w-5 text-copper-light" />
            Historical Incidents
          </h2>
          {facility.historicalIncidents.length === 0 ? (
            <p className="mt-3 text-sm text-text-secondary">
              No documented historical incidents found for this facility in this research pass.
            </p>
          ) : (
            <ol className="mt-5 space-y-5 border-l border-border pl-5">
              {facility.historicalIncidents.map((incident, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[26px] top-1 h-3 w-3 rounded-full border-2 border-base bg-copper" />
                  <p className="text-xs font-semibold uppercase tracking-wide text-copper-light">{incident.date}</p>
                  <p className="mt-1 flex items-center gap-1.5 font-heading text-sm font-bold text-text-primary">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber" />
                    {incident.type}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">{incident.description}</p>
                  <p className="mt-1 text-xs text-text-secondary/70">Source: {incident.source}</p>
                </li>
              ))}
            </ol>
          )}
        </SectionReveal>

        {/* Population + SDGs */}
        <SectionReveal delay={0.24} className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="glass-card p-6">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-text-primary">
              <Users className="h-5 w-5 text-copper-light" />
              Nearby Population
            </h2>
            <p className="mt-3 font-heading text-3xl font-bold text-text-primary">
              ~{formatNumber(facility.nearbyPopulationEstimate)}
            </p>
            <p className="mt-1 text-xs text-text-secondary">Estimated population in the facility&apos;s vicinity</p>
          </div>
          <div className="glass-card p-6">
            <h2 className="font-heading text-lg font-bold text-text-primary">SDG Concerns</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {facility.sdgConcerns.map((n) => (
                <SDGChip key={n} number={n} />
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* Sources */}
        <SectionReveal delay={0.26} className="mt-10 border-t border-border pt-8">
          <h2 className="font-heading text-lg font-bold text-text-primary">Sources</h2>
          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {facility.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-border bg-surface-elevated/50 px-3 py-2 text-sm text-text-secondary transition-colors hover:border-copper/50 hover:text-copper-light"
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  <span className="line-clamp-1">{s.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </SectionReveal>
      </div>
    </div>
  );
}
