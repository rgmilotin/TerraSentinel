import type { Metadata } from "next";
import Link from "next/link";
import { Radar, AlertTriangle, Lightbulb, GitCompare, Workflow, Map as MapIcon, Mail, ShieldCheck, ArrowRight } from "lucide-react";
import solutionData from "@/data/solution.json";
import type { SolutionData } from "@/lib/types";
import SectionReveal from "@/components/SectionReveal";

const solution = solutionData as SolutionData;

export const metadata: Metadata = {
  title: "Our Solution — TerraSentinel",
  description: solution.brand.tagline
};

export default function SolutionPage() {
  return (
    <div>
      {/* Hero */}
      <section className="px-4 pb-16 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <SectionReveal>
            <span className="eyebrow justify-center">
              <Radar className="h-3.5 w-3.5" />
              Our Solution
            </span>
          </SectionReveal>
          <SectionReveal delay={0.08}>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
              Terra<span className="text-copper-light">Sentinel</span>
            </h1>
          </SectionReveal>
          <SectionReveal delay={0.16}>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-text-secondary">{solution.brand.tagline}</p>
          </SectionReveal>
          <SectionReveal delay={0.24}>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-text-secondary/90">
              {solution.brand.lineage}
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Problem */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionReveal>
            <span className="eyebrow">
              <AlertTriangle className="h-3.5 w-3.5" />
              The Problem
            </span>
          </SectionReveal>
          <div className="mt-6 space-y-4">
            {solution.problem.map((p, i) => (
              <SectionReveal key={i} delay={i * 0.08} className="glass-card p-5">
                <p className="text-sm leading-relaxed text-text-secondary">{p}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Solution overview */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionReveal>
            <span className="eyebrow">
              <Lightbulb className="h-3.5 w-3.5" />
              The Solution
            </span>
          </SectionReveal>
          <div className="mt-6 space-y-4">
            {solution.solutionOverview.map((p, i) => (
              <SectionReveal key={i} delay={i * 0.08} className="glass-card p-5">
                <p className="text-sm leading-relaxed text-text-secondary">{p}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why it stands out */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionReveal className="text-center">
            <span className="eyebrow justify-center">
              <GitCompare className="h-3.5 w-3.5" />
              Why it stands out
            </span>
            <h2 className="section-heading mt-3">Not just another dashboard</h2>
          </SectionReveal>
          <SectionReveal delay={0.1} className="mt-10 glass-card overflow-x-auto p-6">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wide text-text-secondary">
                  <th className="pb-3 pr-4">Area</th>
                  <th className="pb-3 pr-4">Conventional approach</th>
                  <th className="pb-3">TerraSentinel</th>
                </tr>
              </thead>
              <tbody>
                {solution.whyItStandsOut.map((row) => (
                  <tr key={row.area} className="border-b border-border/60 align-top">
                    <td className="py-4 pr-4 font-semibold text-text-primary">{row.area}</td>
                    <td className="py-4 pr-4 text-text-secondary">{row.conventional}</td>
                    <td className="py-4 font-medium text-emerald">{row.terraSentinel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionReveal>
        </div>
      </section>

      {/* Architecture */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionReveal className="text-center">
            <span className="eyebrow justify-center">
              <Workflow className="h-3.5 w-3.5" />
              Architecture
            </span>
            <h2 className="section-heading mt-3">From open data to decision-ready dashboard</h2>
          </SectionReveal>
          <div className="mt-10 space-y-3">
            {solution.architecture.stages.map((stage, i) => (
              <SectionReveal key={i} delay={i * 0.1}>
                <div className="glass-card flex items-start gap-4 p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-copper font-heading text-sm font-bold text-copper-light">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-text-secondary">{stage}</p>
                </div>
                {i < solution.architecture.stages.length - 1 && (
                  <div className="ml-[18px] h-6 w-px bg-border" />
                )}
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionReveal className="text-center">
            <span className="eyebrow justify-center">
              <MapIcon className="h-3.5 w-3.5" />
              Roadmap
            </span>
            <h2 className="section-heading mt-3">What comes next</h2>
          </SectionReveal>
          <div className="relative mt-10 border-l border-border pl-6">
            {solution.roadmap.map((item, i) => (
              <SectionReveal key={i} delay={i * 0.08} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-base bg-emerald" />
                <p className="text-sm leading-relaxed text-text-secondary">{item}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionReveal className="flex items-start gap-3 rounded-2xl border border-amber/40 bg-amber/10 p-6">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
            <p className="text-sm leading-relaxed text-text-primary/90">{solution.disclaimer}</p>
          </SectionReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionReveal className="glass-card-elevated flex flex-col items-center gap-5 p-10 text-center">
            <h2 className="font-heading text-2xl font-bold text-text-primary sm:text-3xl">
              Interested in supporting this platform?
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-text-secondary">
              TerraSentinel is an educational prototype today — with a clear path to becoming a real transparency
              tool for investors, regulators and communities. Get in touch to discuss data partnerships, pilot
              deployments, or funding.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="mailto:hello@terrasentinel.example?subject=TerraSentinel%20-%20Let%27s%20talk" className="btn-primary">
                <Mail className="h-4 w-4" />
                Get in touch
              </a>
              <Link href="/methodology" className="btn-secondary">
                Read our data methodology
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
