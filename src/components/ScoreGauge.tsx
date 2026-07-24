"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import CountUp from "./CountUp";

interface ScoreGaugeProps {
  label: string;
  value: number; // 0-100
  icon?: ReactNode;
}

function colorFor(value: number): string {
  if (value < 34) return "#3FA66B";
  if (value < 67) return "#E8A33D";
  return "#E4572E";
}

/** 0-100 score gauge (structural damage / environmental impact) with animated fill + count-up. */
export default function ScoreGauge({ label, value, icon }: ScoreGaugeProps) {
  const color = colorFor(value);

  return (
    <div className="rounded-xl border border-border bg-surface-elevated/50 p-5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-text-secondary">
          {icon}
          {label}
        </span>
        <span className="font-heading text-2xl font-bold" style={{ color }}>
          <CountUp value={value} formatter={(v) => `${Math.round(v)}%`} />
        </span>
      </div>
      <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-base">
        <motion.div
          key={value}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}
