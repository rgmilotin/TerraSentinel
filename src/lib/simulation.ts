// TerraSentinel Disaster Simulation Engine
// ------------------------------------------------------------------------------------
// This module implements a fully deterministic, transparent, illustrative model that
// combines a chosen hazard type + severity slider with a facility's real risk profile
// (seismic hazard level, landslide susceptibility, tailings volume, facility type,
// nearby population) to produce a structured "incident report".
//
// IMPORTANT: This is NOT a certified engineering, seismological, or financial
// prediction. It is a transparent, documented formula built for educational and
// planning-discussion purposes at a sustainable-development workshop. Every formula
// below is intentionally simple and auditable rather than "black box".

import { Facility, HazardType } from "./types";
import { clamp, hazardScoreFromLabel } from "./utils";

export interface HazardOption {
  type: HazardType;
  label: string;
  description: string;
  severityLabels: { low: string; high: string };
}

export const HAZARD_OPTIONS: HazardOption[] = [
  {
    type: "seismic",
    label: "Seismic Event",
    description: "An earthquake centered near or beneath the facility.",
    severityLabels: { low: "Minor tremor (barely felt)", high: "Catastrophic (M7+)" }
  },
  {
    type: "landslide",
    label: "Landslide / Slope Failure",
    description: "Failure of waste-rock dumps, overburden piles, or natural slopes at the site.",
    severityLabels: { low: "Localized slumping", high: "Massive slope collapse" }
  },
  {
    type: "tailings-dam",
    label: "Tailings Dam Failure",
    description: "Structural failure of a tailings storage facility, releasing stored waste and water.",
    severityLabels: { low: "Minor seepage / partial breach", high: "Full dam breach (Brumadinho-scale)" }
  },
  {
    type: "collapse",
    label: "Underground Ceiling / Wall Collapse",
    description: "Roof fall, pillar failure, or wall collapse in underground workings.",
    severityLabels: { low: "Local roof fall, no injuries", high: "Mine-wide structural collapse" }
  },
  {
    type: "storm",
    label: "Extreme Storm / Flood",
    description: "Extreme precipitation or river flooding overwhelming site drainage and containment.",
    severityLabels: { low: "Heavy rainfall, minor runoff", high: "1-in-500-year flood event" }
  }
];

/** Order-of-magnitude modeled replacement value per facility (NOT an official figure). */
const BASE_CAPEX_USD: Record<string, number> = {
  bor: 1_200_000_000,
  "cukaru-peki": 900_000_000,
  kolubara: 1_500_000_000,
  kostolac: 1_600_000_000,
  jadar: 2_400_000_000,
  rudnik: 150_000_000
};

const EXPOSURE_FACTOR: Record<HazardType, number> = {
  seismic: 0.15,
  landslide: 0.05,
  "tailings-dam": 0.25,
  collapse: 0.02,
  storm: 0.1
};

const HAZARD_COST_MULTIPLIER: Record<HazardType, number> = {
  seismic: 1.0,
  landslide: 0.8,
  "tailings-dam": 1.4,
  collapse: 0.6,
  storm: 0.5
};

/** Additional SDGs each hazard type surfaces, unioned with the facility's baseline sdgConcerns. */
const HAZARD_SDG_ADDITIONS: Record<HazardType, number[]> = {
  seismic: [3, 9, 11],
  landslide: [11, 15],
  "tailings-dam": [6, 14, 15],
  collapse: [3, 8],
  storm: [1, 2, 11, 13]
};

export type ReusabilityTone = "good" | "moderate" | "bad";

export interface ReusabilityVerdict {
  verdict: string;
  explanation: string;
  tone: ReusabilityTone;
}

export interface SimulationResult {
  facilityId: string;
  hazardType: HazardType;
  severity: number;
  combinedScore: number;
  structuralDamagePercent: number;
  affectedPopulation: number;
  environmentalImpactScore: number;
  estimatedRepairCostUSD: number;
  remediationTimeMonths: number;
  reusability: ReusabilityVerdict;
  sdgImpacts: number[];
}

/** Compute the 0-10 "combinedScore" for a given hazard type, severity and facility. */
export function computeCombinedScore(facility: Facility, hazardType: HazardType, severity: number): number {
  const S = clamp(severity, 1, 10);
  const seismicHazardScore = hazardScoreFromLabel(facility.seismicRisk.hazardLevel);
  const landslideScore = hazardScoreFromLabel(facility.landslideSusceptibility);

  let raw: number;
  switch (hazardType) {
    case "seismic":
      raw = 0.6 * S + 0.4 * (seismicHazardScore / 4) * 10;
      break;
    case "landslide":
      raw = 0.5 * S + 0.5 * (landslideScore / 4) * 10;
      break;
    case "tailings-dam": {
      const worstCase = facility.waterTailings.worstCaseDamFailureM3;
      let multiplier = 1.0;
      if (typeof worstCase === "number") {
        if (worstCase > 20_000_000) multiplier = 1.3;
        else if (worstCase > 5_000_000) multiplier = 1.15;
      }
      raw = S * multiplier;
      break;
    }
    case "collapse": {
      const isUnderground = facility.type.toLowerCase().includes("underground");
      raw = S * (isUnderground ? 1.2 : 0.9);
      break;
    }
    case "storm":
      raw = 0.7 * S + 0.3 * (landslideScore / 4) * 10;
      break;
    default:
      raw = S;
  }

  return clamp(raw, 0, 10);
}

/** Determine the reusability verdict from hazard type + structural damage %, per the spec logic. */
export function computeReusability(
  hazardType: HazardType,
  structuralDamagePercent: number,
  remediationTimeMonths: number
): ReusabilityVerdict {
  if (hazardType === "tailings-dam" && structuralDamagePercent > 40) {
    return {
      verdict: "Not reusable — permanent closure likely",
      explanation:
        "Long-term contamination legacy makes full site reuse uneconomical even after physical repair.",
      tone: "bad"
    };
  }
  if (structuralDamagePercent < 25) {
    return {
      verdict: "Fully reusable after repair",
      explanation: `Output can resume close to prior levels after an estimated ${remediationTimeMonths} months of repair work.`,
      tone: "good"
    };
  }
  if (structuralDamagePercent < 60) {
    return {
      verdict: "Partially reusable — major rehabilitation required",
      explanation: "Partial output resumption is likely, but full recovery to pre-incident levels is uncertain.",
      tone: "moderate"
    };
  }
  return {
    verdict: "Not economically reusable — likely permanent closure or fundamental redesign required",
    explanation: "Damage at this scale typically exceeds the point where repair is economically justifiable.",
    tone: "bad"
  };
}

/** Run the full deterministic disaster simulation for a facility + hazard type + severity. */
export function runSimulation(facility: Facility, hazardType: HazardType, severity: number): SimulationResult {
  const S = clamp(severity, 1, 10);
  const combinedScore = computeCombinedScore(facility, hazardType, S);

  const structuralDamagePercent = clamp(combinedScore * 9, 5, 98);

  const exposureFactor = EXPOSURE_FACTOR[hazardType];
  const affectedPopulation = Math.round(
    facility.nearbyPopulationEstimate * (structuralDamagePercent / 100) * exposureFactor
  );

  const environmentalImpactScore = clamp(
    combinedScore * 8 + (hazardType === "tailings-dam" || hazardType === "storm" ? 15 : 0),
    0,
    100
  );

  const baseCapex = BASE_CAPEX_USD[facility.id] ?? 500_000_000;
  const hazardMultiplier = HAZARD_COST_MULTIPLIER[hazardType];
  const estimatedRepairCostUSD = Math.round(baseCapex * (structuralDamagePercent / 100) * hazardMultiplier);

  const remediationTimeMonths = Math.round(
    3 + structuralDamagePercent / 4 + (hazardType === "tailings-dam" ? 12 : 0)
  );

  const reusability = computeReusability(hazardType, structuralDamagePercent, remediationTimeMonths);

  const sdgImpacts = Array.from(
    new Set([...facility.sdgConcerns, ...HAZARD_SDG_ADDITIONS[hazardType]])
  ).sort((a, b) => a - b);

  return {
    facilityId: facility.id,
    hazardType,
    severity: S,
    combinedScore,
    structuralDamagePercent,
    affectedPopulation,
    environmentalImpactScore,
    estimatedRepairCostUSD,
    remediationTimeMonths,
    reusability,
    sdgImpacts
  };
}
