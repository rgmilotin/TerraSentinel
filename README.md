# TerraSentinel

> **Making the hidden cost of mining visible, before the damage is done.**

TerraSentinel is an interactive data platform about mining in Serbia. It brings sourced information on the country's major mining facilities (ownership, output, emissions, tailings, seismic and landslide exposure, documented incidents) into one dashboard, and pairs it with two transparent modelling tools: a **disaster simulator** that stress-tests any facility, and a **site-suitability explorer** that scores candidate locations for new mines.

It was built during the **Sustainable Development workshop at International Students Week in Belgrade (ISWiB), July 2026**, where the challenge was to run a feasibility study for a jadarite (lithium-borate) mine, inspired by the debate around the Jadar project, and to think about how such a project could be assessed responsibly.

The question it asks is not only *"is this mine safe right now?"* but *"what is this mine really costing us, economically, environmentally and socially, and what would it cost if it failed?"*

---

## What's inside

| Page | What it does |
|---|---|
| **Home** `/` | Overview with animated national figures and entry points to every tool |
| **Facilities** `/facilities` | Interactive map plus a filterable, sortable directory (by mineral, status, hazard level) |
| **Facility deep-dive** `/facilities/[id]` | Production, emissions, water and tailings, seismic risk, incident timeline, SDG concerns and full source list for each site |
| **Disaster Simulator** `/simulator` | Choose a facility, a hazard and a severity (1 to 10) and get a structured incident report. Deep-linkable with `?facility=<id>` |
| **Site Explorer** `/site-explorer` | Scores prospective new-mine zones on five weighted criteria, with radar charts and a ranked comparison |
| **SDGs** `/sdgs` | All 17 UN Sustainable Development Goals mapped to mining's real impacts and to the platform's role |
| **Our Solution** `/solution` | Problem, solution, architecture, roadmap and comparison with conventional approaches |
| **Methodology** `/methodology` | Data provenance, the real-vs-modeled policy, siting criteria and the aggregated source list |

### Facilities covered

| ID | Facility | Resources | Status |
|---|---|---|---|
| `bor` | RTB Bor / Serbia Zijin Bor Copper | Copper, gold, silver | Active, expanding |
| `cukaru-peki` | Čukaru Peki (Timok project) | Copper, gold | Active, ramping up |
| `kolubara` | Kolubara Lignite Basin | Lignite | Active, expanding |
| `kostolac` | Kostolac Coal Basin & Thermal Complex | Lignite | Active, expanding |
| `jadar` | Jadar Lithium-Borate Project | Lithium (jadarite), boron | Suspended |
| `rudnik` | Rudnik Mine | Lead, zinc, silver, copper | Active |

The Site Explorer evaluates the Timok Gold Project, the Rudnik expansion zones, and one clearly labelled hypothetical lithium exploration block.

---

## How the models work

Both engines are pure, deterministic TypeScript functions. There is no machine learning and no hidden weighting: every number on screen can be traced back to a formula you can read in a few minutes.

### Disaster simulator (`src/lib/simulation.ts`)

Five hazard types: **seismic event, landslide / slope failure, tailings dam failure, underground collapse, extreme storm / flood.**

1. A **combined score (0 to 10)** blends the chosen severity with the facility's own risk profile. For example, a seismic scenario weights severity at 60% and the site's seismic hazard level at 40%; a tailings scenario is amplified for sites with a large worst-case release volume; collapses are amplified for underground operations.
2. From that score the engine derives:
   - **Structural damage %** (`score × 9`, bounded between 5% and 98%)
   - **Affected population**, from nearby population, damage and a hazard-specific exposure factor
   - **Environmental impact score** (0 to 100), with an extra penalty for tailings and flood scenarios
   - **Estimated repair cost**, from an order-of-magnitude modelled facility value and a hazard cost multiplier
   - **Remediation time** in months, longer for tailings failures
3. A **reusability verdict**: fully reusable, partially reusable, or not economically reusable. A tailings breach with heavy damage is treated as a likely permanent closure because of its contamination legacy.
4. The **SDGs affected**: the facility's baseline concerns, joined with those each hazard type typically surfaces.

### Site suitability (`src/lib/suitability.ts`)

Each candidate site gets five subscores from 0 to 100, combined into one weighted score:

| Criterion | Weight |
|---|---|
| Seismic hazard | 25% |
| Landslide susceptibility | 20% |
| Distance from major aquifers | 20% |
| Distance from protected areas | 20% |
| Existing infrastructure nearby | 15% |

Scores of **70+** are marked *Favourable*, **45 to 70** *Mixed / Caution*, and below 45 *Unfavourable*.

---

## Data policy

Every value on the platform falls into one of three categories, and the interface shows which one with a confidence badge:

- **Real / sourced**: taken from company ESG disclosures, Serbian and EU institutions, academic literature, NGO investigations, court rulings or credible reporting, each with a link.
- **Modeled estimate**: a clearly labelled estimate produced by a documented formula (for example simulator costs or suitability subscores). Never presented as an official figure.
- **Data gap**: explicitly marked as unavailable instead of being guessed or silently left out.

The datasets were compiled from public sources as of **July 2026**. Seismic and landslide exposure are expressed as qualitative levels (Low, Moderate, Elevated, High), not as survey-grade engineering values.

---

## Tech stack

- **Next.js 14** (App Router) with **TypeScript**
- **Tailwind CSS** with a custom dark, earth-toned theme
- **Framer Motion** for scroll reveals and animated counters
- **Recharts** for the suitability radar charts
- **React Leaflet** with CARTO dark basemap tiles for the facilities map (loaded client-side only)
- **lucide-react** icons

There is no database, backend or API key. All research data lives in versioned JSON files, so the whole site can be built and served as a single Next.js app.

---

## Getting started

Requires **Node.js 18.17 or newer**.

```bash
git clone https://github.com/rgmilotin/TerraSentinel.git
cd TerraSentinel
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

Lint:

```bash
npm run lint
```

---

## Project structure

```
src/
├── app/                    Next.js routes (one folder per page)
├── components/             Map, simulator panel, gauges, cards, navigation...
├── data/
│   ├── mines.json          Facility profiles and sector overview
│   ├── seismic.json        Seismic zones, geology, protected areas, candidate sites, siting criteria
│   ├── sdgs.json           The 17 SDGs mapped to mining impacts
│   └── solution.json       Content for the "Our Solution" page
└── lib/
    ├── simulation.ts       Disaster simulation engine
    ├── suitability.ts      Site suitability engine
    ├── types.ts            Types describing the JSON datasets
    └── utils.ts            Formatting and risk-label helpers
```

### Updating the data

To add or correct a facility, edit `src/data/mines.json`. The map, directory, deep-dive page and simulator pick it up automatically. Add a source link for every `real` value, and if the facility should have its own replacement-value estimate in the simulator, add its ID to `BASE_CAPEX_USD` in `src/lib/simulation.ts` (otherwise a default is used).

---

## Roadmap

- Live seismic feeds (EMSC, USGS) alongside the historical simulator
- RGZ GeoSrbija GIS layers for precise fault traces, aquifer boundaries and protected-area polygons
- Automatic ingestion of company ESG reports to keep emissions and production figures current
- Tailored views and report exports for regulators, investors and affected communities
- Alignment with EITI-style extractive-industry transparency standards

---

## Background

TerraSentinel adapts the approach of **GeoSentinel**, an early-warning platform for underground infrastructure built at HackTM 2026: combining many data sources and keeping every alert explainable. Here, that approach is applied to the long-term economic, environmental and social cost of mining.

Built at **ISWiB 2026**, Belgrade, Sustainable Development workshop.

---

## Disclaimer

TerraSentinel is an educational and decision-support prototype. Simulated scenarios use simple, documented formulas for illustration and discussion. They are **not** certified engineering, seismological or financial predictions. Any real operational, investment or permitting decision requires qualified professional and regulatory review.
