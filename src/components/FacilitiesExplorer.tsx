"use client";

import { useMemo, useState } from "react";
import { ListFilter, X } from "lucide-react";
import type { Facility } from "@/lib/types";
import { hazardScoreFromLabel } from "@/lib/utils";
import FacilityMap from "@/components/MapWrapper";
import FacilityCard from "@/components/FacilityCard";

interface FacilitiesExplorerProps {
  facilities: Facility[];
}

const HAZARD_LEVELS = ["Low", "Moderate", "Elevated", "High"] as const;
type SortKey = "name" | "population" | "hazard";

export default function FacilitiesExplorer({ facilities }: FacilitiesExplorerProps) {
  const allCompounds = useMemo(
    () => Array.from(new Set(facilities.flatMap((f) => f.compounds))).sort(),
    [facilities]
  );
  const allStatuses = useMemo(() => Array.from(new Set(facilities.map((f) => f.status))).sort(), [facilities]);

  const [compoundFilter, setCompoundFilter] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [hazardFilter, setHazardFilter] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState<SortKey>("name");

  function toggle(list: string[], value: string, setter: (v: string[]) => void) {
    setter(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  const filtered = useMemo(() => {
    let result = facilities.filter((f) => {
      const compoundOk = compoundFilter.length === 0 || f.compounds.some((c) => compoundFilter.includes(c));
      const statusOk = statusFilter.length === 0 || statusFilter.includes(f.status);
      const maxHazard = Math.max(
        hazardScoreFromLabel(f.seismicRisk.hazardLevel),
        hazardScoreFromLabel(f.landslideSusceptibility)
      );
      const hazardLabel = HAZARD_LEVELS[maxHazard - 1];
      const hazardOk = hazardFilter.length === 0 || hazardFilter.includes(hazardLabel);
      return compoundOk && statusOk && hazardOk;
    });

    result = [...result].sort((a, b) => {
      if (sortKey === "name") return a.shortName.localeCompare(b.shortName);
      if (sortKey === "population") return b.nearbyPopulationEstimate - a.nearbyPopulationEstimate;
      // hazard
      const hazA = Math.max(hazardScoreFromLabel(a.seismicRisk.hazardLevel), hazardScoreFromLabel(a.landslideSusceptibility));
      const hazB = Math.max(hazardScoreFromLabel(b.seismicRisk.hazardLevel), hazardScoreFromLabel(b.landslideSusceptibility));
      return hazB - hazA;
    });

    return result;
  }, [facilities, compoundFilter, statusFilter, hazardFilter, sortKey]);

  const activeFilterCount = compoundFilter.length + statusFilter.length + hazardFilter.length;

  return (
    <div>
      <FacilityMap facilities={filtered} />

      <div className="mt-8 glass-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
            <ListFilter className="h-4 w-4 text-copper-light" />
            Filter &amp; sort
            {activeFilterCount > 0 && (
              <button
                onClick={() => {
                  setCompoundFilter([]);
                  setStatusFilter([]);
                  setHazardFilter([]);
                }}
                className="ml-2 flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs font-medium text-text-secondary hover:text-copper-light"
              >
                <X className="h-3 w-3" /> Clear ({activeFilterCount})
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-xs text-text-secondary">
              Sort by
            </label>
            <select
              id="sort"
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as SortKey)}
              className="rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-text-primary focus:border-copper focus:outline-none"
            >
              <option value="name">Name</option>
              <option value="population">Nearby population</option>
              <option value="hazard">Highest hazard</option>
            </select>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Compound</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {allCompounds.map((c) => (
                <button
                  key={c}
                  onClick={() => toggle(compoundFilter, c, setCompoundFilter)}
                  className={`chip transition-colors ${
                    compoundFilter.includes(c) ? "border-copper bg-copper/15 text-copper-light" : ""
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Status</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {allStatuses.map((s) => (
                <button
                  key={s}
                  onClick={() => toggle(statusFilter, s, setStatusFilter)}
                  className={`chip transition-colors ${
                    statusFilter.includes(s) ? "border-copper bg-copper/15 text-copper-light" : ""
                  }`}
                >
                  {s.replace(/-/g, " ")}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">Seismic / landslide hazard</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {HAZARD_LEVELS.map((h) => (
                <button
                  key={h}
                  onClick={() => toggle(hazardFilter, h, setHazardFilter)}
                  className={`chip transition-colors ${
                    hazardFilter.includes(h) ? "border-copper bg-copper/15 text-copper-light" : ""
                  }`}
                >
                  {h}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 text-sm text-text-secondary">
        Showing {filtered.length} of {facilities.length} facilities
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((f, i) => (
          <FacilityCard key={f.id} facility={f} delay={Math.min(i * 0.05, 0.3)} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-border p-10 text-center text-sm text-text-secondary">
          No facilities match the current filters.
        </div>
      )}
    </div>
  );
}
