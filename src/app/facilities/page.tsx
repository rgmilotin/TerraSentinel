import type { Metadata } from "next";
import minesData from "@/data/mines.json";
import type { MinesData } from "@/lib/types";
import SectionReveal from "@/components/SectionReveal";
import FacilitiesExplorer from "@/components/FacilitiesExplorer";

const mines = minesData as MinesData;

export const metadata: Metadata = {
  title: "Facilities Dashboard — TerraSentinel",
  description: "Interactive map and directory of Serbia's major mining facilities."
};

export default function FacilitiesPage() {
  return (
    <div className="px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionReveal className="max-w-3xl">
          <span className="eyebrow">Facilities Dashboard</span>
          <h1 className="section-heading mt-3">Every major mining facility in Serbia, mapped and profiled</h1>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
            Click a marker or a card to open a full deep-dive: ownership, production, emissions with confidence
            labels, tailings and water risk, seismic and landslide exposure, historical incidents, nearby
            population, and SDG concerns — every figure sourced.
          </p>
        </SectionReveal>

        <div className="mt-10">
          <FacilitiesExplorer facilities={mines.facilities} />
        </div>
      </div>
    </div>
  );
}
