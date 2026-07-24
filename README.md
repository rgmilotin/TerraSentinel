# TerraSentinel

**Making the hidden cost of mining visible — before the damage is done.**

TerraSentinel is a data platform and interactive workshop deliverable that unifies real, sourced
information about Serbia's major mining facilities — location, ownership, output, emissions,
tailings risk, seismic context, and documented incidents — into one dashboard, alongside a
transparent disaster-simulation engine and a forward-looking new-mine-site suitability explorer.

Built for a university sustainable-development workshop on "the hidden cost of mining" in Serbia.

## Tech stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** (custom dark, earthy-industrial theme)
- **Framer Motion** for scroll-reveal and interactive animations
- **Recharts** for the site-suitability radar charts
- **react-leaflet + leaflet** for the interactive facilities map (dynamically imported, client-only)
- **lucide-react** for icons

Everything runs as a single Next.js app — client components + plain TypeScript utility modules
(`src/lib/simulation.ts`, `src/lib/suitability.ts`) for the "business logic". No database, no
external API keys, no separate backend: all data is static, versioned JSON in `src/data/`.

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To verify a production build:

```bash
npm run build
npm run start
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Home — hero, animated national stats, platform overview, trust strip |
| `/facilities` | Interactive map + filterable/sortable directory of all 6 facilities |
| `/facilities/[id]` | Deep-dive per facility: production, emissions, water/tailings, seismic risk, incident timeline, SDGs, sources |
| `/simulator` | Disaster simulation engine — pick a facility, hazard type and severity, get a full incident report |
| `/site-explorer` | New-mine site suitability scoring tool with radar charts and a ranked comparison table |
| `/sdgs` | All 17 UN SDGs mapped to mining's real impacts and TerraSentinel's role |
| `/solution` | Investor-facing "our solution" showcase — problem, solution, architecture, roadmap, CTA |
| `/methodology` | Data provenance, real-vs-modeled policy, and the full aggregated source list |

## Data policy

Every fact on TerraSentinel is either:

- **Real / sourced** — from company ESG disclosures, Serbian/EU institutions, academic literature,
  NGO investigations, court rulings, or credible news reporting, each cited with a live source link, or
- **Modeled estimate** — a reasonable, clearly-labeled estimate (e.g. simulator repair costs,
  site-suitability subscores) computed by a transparent, fully-documented formula, never presented
  as an official figure, or
- **Data gap** — explicitly flagged as unavailable rather than silently omitted or guessed at.

Full sourcing (every facility citation plus national seismic/geological open-data sources) is
aggregated on the `/methodology` page.

## Disclaimer

> TerraSentinel is a decision-support and educational prototype built for a sustainable-development
> workshop. Simulated disaster scenarios use transparent, documented formulas for illustrative and
> planning purposes — they are not certified engineering, seismological, or financial predictions.
> All real-world data is sourced and cited; all modeled figures are clearly labeled. Any real
> operational or investment decision requires qualified professional and regulatory review.

## Project structure

```
src/
  app/                # Next.js App Router pages
  components/          # Shared React components (Nav, Footer, cards, gauges, map, simulator UI...)
  data/                 # Static research data (mines.json, seismic.json, sdgs.json, solution.json)
  lib/
    types.ts            # Shared TypeScript types for the research data
    utils.ts             # Formatting & risk-label helpers
    simulation.ts        # Disaster simulation engine (pure, documented formulas)
    suitability.ts        # New-site suitability scoring engine (pure, documented formulas)
```
