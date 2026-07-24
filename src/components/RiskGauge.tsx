"use client";

import { motion } from "framer-motion";
import { hazardScoreFromLabel, riskColor } from "@/lib/utils";

interface RiskGaugeProps {
  label: string;
  title: string;
  subtitle?: string;
}

/** Horizontal 4-step Low/Moderate/Elevated/High risk gauge with a color-coded fill. */
export default function RiskGauge({ label, title, subtitle }: RiskGaugeProps) {
  const score = hazardScoreFromLabel(label); // 1-4
  const color = riskColor(label);
  const pct = (score / 4) * 100;
  const canonical = ["", "Low", "Moderate", "Elevated", "High"][score];

  return (
    <div>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-text-secondary">{title}</span>
        <span className="font-heading text-sm font-bold" style={{ color }}>
          {canonical}
        </span>
      </div>
      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-surface-elevated">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
      {subtitle && <p className="mt-2 text-xs leading-relaxed text-text-secondary">{subtitle}</p>}
    </div>
  );
}
