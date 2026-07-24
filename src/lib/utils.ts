// General-purpose formatting & mapping helpers shared across the app.
// Pure functions only — no React, no side effects — so they're trivially testable.

/** Clamp a number between min and max (inclusive). */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

const LEVEL_SCORES: Record<string, number> = {
  low: 1,
  moderate: 2,
  elevated: 3,
  high: 4
};

const LEVEL_LABELS: Array<"Low" | "Moderate" | "Elevated" | "High"> = [
  "Low",
  "Low",
  "Moderate",
  "Elevated",
  "High"
];

/**
 * Convert a free-text hazard/susceptibility label (e.g. "Moderate-Elevated",
 * "Low-Moderate") into a 1-4 score by taking the HIGHEST word found in the string,
 * per the simulator spec ("treat 'Moderate-Elevated' style strings by taking the
 * higher word").
 */
export function hazardScoreFromLabel(label: string): number {
  const lower = label.toLowerCase();
  let best = 1;
  for (const [word, score] of Object.entries(LEVEL_SCORES)) {
    if (lower.includes(word)) best = Math.max(best, score);
  }
  return best;
}

/** Convert a 1-4 score back into a canonical Low/Moderate/Elevated/High label. */
export function hazardLabelFromScore(score: number): "Low" | "Moderate" | "Elevated" | "High" {
  const idx = clamp(Math.round(score), 1, 4);
  return LEVEL_LABELS[idx];
}

/** Color used consistently for a Low/Moderate/Elevated/High risk label anywhere in the UI. */
export function riskColor(label: string): string {
  const score = hazardScoreFromLabel(label);
  switch (score) {
    case 1:
      return "#3FA66B"; // emerald — low
    case 2:
      return "#E8A33D"; // amber — moderate
    case 3:
      return "#C97C4A"; // copper — elevated (distinct warm tone between amber and red)
    default:
      return "#E4572E"; // red-orange — high
  }
}

/** Tailwind-friendly text color class for a Low/Moderate/Elevated/High risk label. */
export function riskTextClass(label: string): string {
  const score = hazardScoreFromLabel(label);
  switch (score) {
    case 1:
      return "text-emerald";
    case 2:
      return "text-amber";
    case 3:
      return "text-copper-light";
    default:
      return "text-danger";
  }
}

/** Facility operational-status → display color + label. */
export function statusMeta(status: string): { label: string; color: string } {
  switch (status) {
    case "active-expanding":
      return { label: "Active — Expanding", color: "#3FA66B" };
    case "active-ramping-up":
      return { label: "Active — Ramping Up", color: "#3FA66B" };
    case "active":
      return { label: "Active", color: "#3FA66B" };
    case "suspended":
      return { label: "Suspended", color: "#E8A33D" };
    default:
      return { label: status, color: "#A8ADA6" };
  }
}

/** Format a USD amount as an abbreviated currency string, e.g. $1.24B, $850.0M. */
export function formatUSD(amount: number): string {
  const abs = Math.abs(amount);
  if (abs >= 1_000_000_000) return `$${(amount / 1_000_000_000).toFixed(2)}B`;
  if (abs >= 1_000_000) return `$${(amount / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000) return `$${(amount / 1_000).toFixed(0)}K`;
  return `$${amount.toFixed(0)}`;
}

/** Format an integer with thousands separators. */
export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString("en-US");
}

/** Confidence label → badge color + short display text, used for the real/modeled/unavailable badge system. */
export function confidenceMeta(confidence: string): { label: string; color: string; description: string } {
  switch (confidence) {
    case "real":
      return { label: "Real / Sourced", color: "#3FA66B", description: "Sourced from primary or credible secondary reporting." };
    case "real-disputed":
      return { label: "Real — Disputed", color: "#E8A33D", description: "Sourced, but contested or since-retracted in parts; treat with care." };
    case "modeled":
      return { label: "Modeled Estimate", color: "#C97C4A", description: "A reasonable estimate, not an official disclosed figure." };
    case "unavailable":
      return { label: "Data Gap", color: "#A8ADA6", description: "Not publicly disclosed — flagged as a transparency gap." };
    case "n/a":
      return { label: "Not Applicable", color: "#A8ADA6", description: "Not applicable (e.g. pre-operational site)." };
    default:
      return { label: confidence, color: "#A8ADA6", description: "" };
  }
}

/** Slugify helper (used for anchor ids etc). */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
