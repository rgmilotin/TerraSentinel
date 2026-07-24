// TerraSentinel New-Site Suitability Engine
// ------------------------------------------------------------------------------------
// Scores prospective new-mine site zones (from src/data/seismic.json ->
// prospectiveNewSiteZones) against five weighted subscores, per the site-siting
// criteria also included in that dataset. Deterministic and fully transparent —
// intended as an educational/planning-discussion tool, not a licensing decision.

import { ProspectiveSite } from "./types";
import { hazardScoreFromLabel } from "./utils";

export interface SuitabilitySubscores {
  seismicHazard: number;
  landslideSusceptibility: number;
  aquiferProximity: number;
  protectedAreaDistance: number;
  infrastructure: number;
}

export interface SuitabilityResult {
  siteId: string;
  subscores: SuitabilitySubscores;
  suitabilityScore: number;
}

/** Map a Low/Moderate/Elevated/High hazard label to its 0-100 subscore. */
function hazardLabelSubscore(label: string): number {
  const score = hazardScoreFromLabel(label); // 1-4
  switch (score) {
    case 1:
      return 90; // Low
    case 2:
      return 60; // Moderate
    case 3:
      return 35; // Elevated
    default:
      return 15; // High
  }
}

/** Compute the five 0-100 subscores for a candidate site. */
export function computeSubscores(site: ProspectiveSite): SuitabilitySubscores {
  const seismicHazard = hazardLabelSubscore(site.seismicHazard);
  const landslideSusceptibility = hazardLabelSubscore(site.landslideSusceptibility);
  const aquiferProximity = Math.min(100, site.distanceToMajorAquiferKm * 6);
  const protectedAreaDistance = Math.min(100, site.distanceToProtectedAreaKm * 3);
  const infrastructure = site.existingInfrastructureNearby ? 85 : 45;

  return { seismicHazard, landslideSusceptibility, aquiferProximity, protectedAreaDistance, infrastructure };
}

/** Compute the weighted overall suitability score (0-100) for a candidate site. */
export function computeSuitability(site: ProspectiveSite): SuitabilityResult {
  const subscores = computeSubscores(site);
  const suitabilityScore =
    subscores.seismicHazard * 0.25 +
    subscores.landslideSusceptibility * 0.2 +
    subscores.aquiferProximity * 0.2 +
    subscores.protectedAreaDistance * 0.2 +
    subscores.infrastructure * 0.15;

  return { siteId: site.id, subscores, suitabilityScore };
}

/** Color band for a 0-100 suitability score: 70+ green, 45-70 amber, <45 red. */
export function suitabilityBand(score: number): { label: string; color: string } {
  if (score >= 70) return { label: "Favorable", color: "#3FA66B" };
  if (score >= 45) return { label: "Mixed / Caution", color: "#E8A33D" };
  return { label: "Unfavorable", color: "#E4572E" };
}
