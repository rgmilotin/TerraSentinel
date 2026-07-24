import { CheckCircle2, AlertTriangle, HelpCircle, MinusCircle, AlertOctagon } from "lucide-react";
import { confidenceMeta } from "@/lib/utils";

interface ConfidenceBadgeProps {
  confidence: string;
  className?: string;
}

const ICONS: Record<string, typeof CheckCircle2> = {
  real: CheckCircle2,
  "real-disputed": AlertTriangle,
  modeled: AlertOctagon,
  unavailable: HelpCircle,
  "n/a": MinusCircle
};

/** Small badge system distinguishing real / modeled / unavailable / disputed data confidence. */
export default function ConfidenceBadge({ confidence, className = "" }: ConfidenceBadgeProps) {
  const meta = confidenceMeta(confidence);
  const Icon = ICONS[confidence] ?? HelpCircle;

  return (
    <span
      title={meta.description}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${className}`}
      style={{ borderColor: `${meta.color}55`, color: meta.color, backgroundColor: `${meta.color}14` }}
    >
      <Icon className="h-3 w-3" />
      {meta.label}
    </span>
  );
}
