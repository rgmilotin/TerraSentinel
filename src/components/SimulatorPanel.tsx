"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PlayCircle,
  AlertOctagon,
  Users,
  DollarSign,
  Clock,
  ShieldQuestion,
  Info,
  Waves,
  Leaf,
  Factory
} from "lucide-react";
import type { Facility, HazardType } from "@/lib/types";
import { HAZARD_OPTIONS, runSimulation, type SimulationResult } from "@/lib/simulation";
import { formatUSD, formatNumber } from "@/lib/utils";
import ScoreGauge from "./ScoreGauge";
import CountUp from "./CountUp";
import SDGChip from "./SDGChip";

interface SimulatorPanelProps {
  facilities: Facility[];
  initialFacilityId?: string;
}

const SEVERITY_DESCRIPTORS = [
  "Barely noticeable",
  "Minor",
  "Noticeable",
  "Moderate",
  "Significant",
  "Serious",
  "Severe",
  "Major",
  "Extreme",
  "Catastrophic"
];

function severityBadgeColor(severity: number): string {
  if (severity <= 3) return "#3FA66B";
  if (severity <= 6) return "#E8A33D";
  return "#E4572E";
}

const TONE_STYLES: Record<string, { border: string; bg: string; text: string }> = {
  good: { border: "border-emerald/50", bg: "bg-emerald/10", text: "text-emerald" },
  moderate: { border: "border-amber/50", bg: "bg-amber/10", text: "text-amber" },
  bad: { border: "border-danger/50", bg: "bg-danger/10", text: "text-danger" }
};

export default function SimulatorPanel({ facilities, initialFacilityId }: SimulatorPanelProps) {
  const [facilityId, setFacilityId] = useState<string>(
    initialFacilityId && facilities.some((f) => f.id === initialFacilityId) ? initialFacilityId : facilities[0].id
  );
  const [hazardType, setHazardType] = useState<HazardType>("seismic");
  const [severity, setSeverity] = useState<number>(5);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [runCount, setRunCount] = useState(0);

  const facility = useMemo(() => facilities.find((f) => f.id === facilityId)!, [facilities, facilityId]);
  const hazardOption = useMemo(() => HAZARD_OPTIONS.find((h) => h.type === hazardType)!, [hazardType]);

  function handleRun() {
    const res = runSimulation(facility, hazardType, severity);
    setResult(res);
    setRunCount((c) => c + 1);
  }

  const toneStyle = result ? TONE_STYLES[result.reusability.tone] : TONE_STYLES.moderate;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
      {/* Controls */}
      <div className="glass-card h-fit p-6 lg:col-span-2">
        <h2 className="font-heading text-lg font-bold text-text-primary">Configure scenario</h2>

        <div className="mt-5">
          <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Facility</label>
          <select
            value={facilityId}
            onChange={(e) => setFacilityId(e.target.value)}
            className="mt-2 w-full rounded-lg border border-border bg-surface-elevated px-3 py-2.5 text-sm text-text-primary focus:border-copper focus:outline-none"
          >
            {facilities.map((f) => (
              <option key={f.id} value={f.id}>
                {f.shortName}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-5">
          <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Hazard type</label>
          <select
            value={hazardType}
            onChange={(e) => setHazardType(e.target.value as HazardType)}
            className="mt-2 w-full rounded-lg border border-border bg-surface-elevated px-3 py-2.5 text-sm text-text-primary focus:border-copper focus:outline-none"
          >
            {HAZARD_OPTIONS.map((h) => (
              <option key={h.type} value={h.type}>
                {h.label}
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs leading-relaxed text-text-secondary">{hazardOption.description}</p>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Severity</label>
            <span
              className="font-heading text-lg font-bold"
              style={{ color: severityBadgeColor(severity) }}
            >
              {severity}/10 — {SEVERITY_DESCRIPTORS[severity - 1]}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={severity}
            onChange={(e) => setSeverity(Number(e.target.value))}
            className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-surface-elevated accent-copper"
          />
          <div className="mt-2 flex justify-between text-[11px] text-text-secondary">
            <span>{hazardOption.severityLabels.low}</span>
            <span className="text-right">{hazardOption.severityLabels.high}</span>
          </div>
        </div>

        <button onClick={handleRun} className="btn-primary mt-7 w-full">
          <PlayCircle className="h-4 w-4" />
          Run Simulation
        </button>

        <div className="mt-5 flex items-start gap-2 rounded-lg border border-border bg-surface-elevated/50 p-3 text-xs leading-relaxed text-text-secondary">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper-light" />
          This is an illustrative, transparent simulation model built for educational and planning-discussion
          purposes. It is not a certified engineering, seismological, or financial prediction.
        </div>
      </div>

      {/* Report */}
      <div className="lg:col-span-3">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-border p-10 text-center"
            >
              <AlertOctagon className="h-10 w-10 text-text-secondary/50" />
              <p className="mt-4 max-w-xs text-sm text-text-secondary">
                Configure a scenario on the left and click <span className="text-copper-light">Run Simulation</span>{" "}
                to generate an incident report.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={runCount}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card-elevated p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Incident Report</p>
                  <h2 className="mt-1 font-heading text-2xl font-bold text-text-primary">
                    {hazardOption.label} — {facility.shortName}
                  </h2>
                </div>
                <span
                  className="rounded-full border px-4 py-1.5 text-sm font-bold"
                  style={{
                    borderColor: `${severityBadgeColor(result.severity)}55`,
                    color: severityBadgeColor(result.severity),
                    backgroundColor: `${severityBadgeColor(result.severity)}14`
                  }}
                >
                  Severity {result.severity}/10 · {SEVERITY_DESCRIPTORS[result.severity - 1]}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <ScoreGauge
                  label="Structural damage"
                  value={result.structuralDamagePercent}
                  icon={<Factory className="h-3.5 w-3.5" />}
                />
                <ScoreGauge
                  label="Environmental impact"
                  value={result.environmentalImpactScore}
                  icon={<Leaf className="h-3.5 w-3.5" />}
                />
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-surface-elevated/50 p-5">
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    <Users className="h-3.5 w-3.5" /> Affected population
                  </span>
                  <p className="mt-2 font-heading text-2xl font-bold text-text-primary">
                    <CountUp value={result.affectedPopulation} formatter={(v) => `~${formatNumber(v)}`} />
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-surface-elevated/50 p-5">
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    <DollarSign className="h-3.5 w-3.5" /> Est. repair cost
                  </span>
                  <p className="mt-2 font-heading text-2xl font-bold text-text-primary">
                    <CountUp value={result.estimatedRepairCostUSD} formatter={(v) => formatUSD(v)} />
                  </p>
                  <p className="mt-1 text-[11px] text-text-secondary">Modeled order-of-magnitude, not official</p>
                </div>
                <div className="rounded-xl border border-border bg-surface-elevated/50 p-5">
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    <Clock className="h-3.5 w-3.5" /> Remediation time
                  </span>
                  <p className="mt-2 font-heading text-2xl font-bold text-text-primary">
                    <CountUp value={result.remediationTimeMonths} formatter={(v) => `${Math.round(v)} mo`} />
                  </p>
                </div>
              </div>

              <div className={`mt-4 rounded-xl border p-5 ${toneStyle.border} ${toneStyle.bg}`}>
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  <ShieldQuestion className="h-3.5 w-3.5" /> Reusability verdict
                </span>
                <p className={`mt-2 font-heading text-xl font-bold sm:text-2xl ${toneStyle.text}`}>
                  {result.reusability.verdict}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{result.reusability.explanation}</p>
              </div>

              <div className="mt-6">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  <Waves className="h-3.5 w-3.5" /> SDGs affected by this scenario
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {result.sdgImpacts.map((n) => (
                    <SDGChip key={n} number={n} />
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2 rounded-lg border border-border bg-surface-elevated/50 p-4 text-xs leading-relaxed text-text-secondary">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper-light" />
                This is an illustrative, transparent simulation model built for educational and planning-discussion
                purposes. It is not a certified engineering, seismological, or financial prediction. Formulas are
                fully documented in <code className="text-copper-light">src/lib/simulation.ts</code>.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
