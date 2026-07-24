import Link from "next/link";
import { Radar, ShieldCheck } from "lucide-react";
import minesData from "@/data/mines.json";
import seismicData from "@/data/seismic.json";
import type { MinesData, SeismicData } from "@/lib/types";

const mines = minesData as MinesData;
const seismic = seismicData as SeismicData;

function totalSourceCount(): number {
  const facilitySources = mines.facilities.reduce((sum, f) => sum + f.sources.length, 0);
  return facilitySources + seismic.openDataSources.length;
}

export default function Footer() {
  const sourceCount = totalSourceCount();

  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-copper to-emerald">
                <Radar className="h-5 w-5 text-[#0B0F0D]" strokeWidth={2.5} />
              </span>
              <span className="font-heading text-lg font-bold text-text-primary">
                Terra<span className="text-copper-light">Sentinel</span>
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary">
              Making the hidden cost of mining visible — before the damage is done. A transparency and
              scenario-planning platform for Serbia&apos;s mining sector, built for a sustainable-development
              workshop.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-2 text-xs font-medium text-text-secondary">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald" />
              {sourceCount}+ cited sources · real data + clearly labeled modeled estimates
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-text-primary">Platform</h3>
            <ul className="mt-4 space-y-2 text-sm text-text-secondary">
              <li><Link href="/facilities" className="hover:text-copper-light">Facilities Dashboard</Link></li>
              <li><Link href="/simulator" className="hover:text-copper-light">Disaster Simulator</Link></li>
              <li><Link href="/site-explorer" className="hover:text-copper-light">Site Explorer</Link></li>
              <li><Link href="/sdgs" className="hover:text-copper-light">SDG Alignment</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-text-primary">About</h3>
            <ul className="mt-4 space-y-2 text-sm text-text-secondary">
              <li><Link href="/solution" className="hover:text-copper-light">Our Solution</Link></li>
              <li><Link href="/methodology" className="hover:text-copper-light">Methodology &amp; Data Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 text-xs text-text-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} TerraSentinel. Educational / planning-discussion prototype — not a certified engineering, seismological, or financial prediction.</p>
          <p className="text-text-secondary/70">Built for a sustainable-development workshop on the hidden cost of mining in Serbia.</p>
        </div>
      </div>
    </footer>
  );
}
