import type { LucideIcon } from "lucide-react";
import CountUp, { type CountUpFormatter } from "./CountUp";
import SectionReveal from "./SectionReveal";

interface StatCardProps {
  icon: LucideIcon;
  value: number;
  formatter?: CountUpFormatter;
  label: string;
  sublabel?: string;
  delay?: number;
}

export default function StatCard({ icon: Icon, value, formatter, label, sublabel, delay = 0 }: StatCardProps) {
  return (
    <SectionReveal delay={delay} className="glass-card hover-lift p-6">
      <Icon className="h-6 w-6 text-copper-light" />
      <div className="mt-4 font-heading text-3xl font-bold text-text-primary sm:text-4xl">
        <CountUp value={value} formatter={formatter} />
      </div>
      <div className="mt-1 text-sm font-medium text-text-primary/90">{label}</div>
      {sublabel && <div className="mt-1 text-xs text-text-secondary">{sublabel}</div>}
    </SectionReveal>
  );
}
