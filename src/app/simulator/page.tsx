import type { Metadata } from "next";
import minesData from "@/data/mines.json";
import type { MinesData } from "@/lib/types";
import SectionReveal from "@/components/SectionReveal";
import SimulatorPanel from "@/components/SimulatorPanel";

const mines = minesData as MinesData;

export const metadata: Metadata = {
  title: "Disaster Simulator — TerraSentinel",
  description: "Model seismic events, landslides, tailings dam failures, collapses and storms at any Serbian mining facility."
};

interface SimulatorPageProps {
  searchParams: { facility?: string };
}

export default function SimulatorPage({ searchParams }: SimulatorPageProps) {
  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionReveal className="max-w-3xl">
          <span className="eyebrow">Risk Simulator</span>
          <h1 className="section-heading mt-3">Pressure-test any facility before anything happens</h1>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
            Pick a facility and a hazard type, set a severity, and TerraSentinel generates a structured incident
            report using a transparent, documented formula — estimated structural damage, environmental impact,
            affected population, repair cost, remediation timeline, and a reasoned verdict on whether the site
            could ever be safely reused.
          </p>
        </SectionReveal>

        <div className="mt-10">
          <SimulatorPanel facilities={mines.facilities} initialFacilityId={searchParams.facility} />
        </div>
      </div>
    </div>
  );
}
