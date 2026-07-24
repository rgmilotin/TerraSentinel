"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

// `formatter` can be a real function (fine when CountUp is used from another Client
// Component, e.g. SimulatorPanel/ScoreGauge) OR a plain string "kind" (required when
// CountUp is rendered from a Server Component like the homepage — functions can't be
// passed across the Server -> Client boundary, but a string can).
export type CountUpFormatterKind = "eur-b";
export type CountUpFormatter = ((value: number) => string) | CountUpFormatterKind;

function applyFormatter(formatter: CountUpFormatter | undefined, value: number): string {
  if (typeof formatter === "function") return formatter(value);
  if (formatter === "eur-b") return `€${value.toFixed(1)}B`;
  return Math.round(value).toLocaleString("en-US");
}

interface CountUpProps {
  value: number;
  duration?: number;
  formatter?: CountUpFormatter;
  className?: string;
}

/** Animated count-up number, triggered once when scrolled into view. */
export default function CountUp({ value, duration = 1.4, formatter, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: duration * 1000, bounce: 0 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      setDisplay(applyFormatter(formatter, latest));
    });
    return unsubscribe;
  }, [spring, formatter]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
