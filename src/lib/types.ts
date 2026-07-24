// Shared TypeScript types describing the shape of the research data in `src/data/*.json`.
// These interfaces intentionally use broad string types (rather than strict unions) for
// free-text research fields, since the underlying JSON is sourced research data that we
// do not want to force into an artificially narrow shape.

export type Confidence = "real" | "modeled" | "unavailable" | "n/a" | "real-disputed";

export interface SourceLink {
  label: string;
  url: string;
}

export interface FacilityLocation {
  lat: number;
  lng: number;
  region: string;
  municipality: string;
  note?: string;
}

export interface EmissionField {
  value: string;
  independentMonitoring?: string;
  confidence: string;
  trend?: string;
}

export interface Emissions {
  so2: EmissionField;
  co2: EmissionField;
}

export interface WaterTailings {
  description: string;
  dustImpactZoneM2?: number;
  worstCaseDamFailureM3?: number;
  confidence: string;
}

export interface SeismicRiskInfo {
  zone: string;
  hazardLevel: string;
  note: string;
}

export interface HistoricalIncident {
  date: string;
  type: string;
  description: string;
  source: string;
}

export interface Production {
  summary: string;
  targetCapacity?: string;
  confidence: string;
}

export interface Facility {
  id: string;
  name: string;
  shortName: string;
  compounds: string[];
  operator: string;
  ownershipHistory: string;
  location: FacilityLocation;
  status: string;
  type: string;
  operationalSince?: number;
  production: Production;
  emissions: Emissions;
  waterTailings: WaterTailings;
  seismicRisk: SeismicRiskInfo;
  landslideSusceptibility: string;
  nearbyPopulationEstimate: number;
  healthImpact?: string;
  historicalIncidents: HistoricalIncident[];
  sdgConcerns: number[];
  sources: SourceLink[];
  dataOpacityNote?: string;
}

export interface Regulator {
  name: string;
  role: string;
}

export interface SectorOverview {
  activeCompaniesApprox: number;
  activeConcessionsApprox: number;
  gdpExportShare: string;
  employment: string;
  regulators: Regulator[];
  eitiStatus: string;
  miningWasteCadastre: string;
  confidence: string;
}

export interface MinesData {
  meta: { title: string; note: string; lastUpdated: string };
  facilities: Facility[];
  sectorOverview: SectorOverview;
}

export interface SeismicZone {
  name: string;
  region: string;
  relativeRisk: string;
  note: string;
}

export interface HistoricalEarthquake {
  date: string;
  location: string;
  magnitude: number | null;
  note: string;
}

export interface NationalPark {
  name: string;
  areaKm2: number | null;
  region: string;
  note: string;
}

export interface ProspectiveSite {
  id: string;
  name: string;
  compound: string;
  company: string;
  region: string;
  status: string;
  details: string;
  seismicHazard: string;
  landslideSusceptibility: string;
  distanceToProtectedAreaKm: number;
  distanceToMajorAquiferKm: number;
  existingInfrastructureNearby: boolean;
  suitabilityNotes: string;
}

export interface SitingCriterion {
  factor: string;
  rationale: string;
}

export interface OpenDataSource {
  name: string;
  url: string;
}

export interface SeismicData {
  meta: { title: string; note: string; lastUpdated: string };
  nationalOverview: {
    hazardClassification: string;
    annualEarthquakes: string;
    seismicityType: string;
    strongestRecordedModern: string;
  };
  seismicZones: SeismicZone[];
  historicalEarthquakes: HistoricalEarthquake[];
  hazardMapSource: { authority: string; url: string; method: string };
  geologicalZones: { name: string; region: string; description: string }[];
  landslideRisk: {
    nationalEstimateRange: string;
    hotspot: string;
    majorTriggerEvent: { date: string; description: string };
    miningInducedExamples: string[];
    inventorySource: string;
  };
  hydrogeology: { vojvodinaPannonian: string; macvaJadarArea: string };
  protectedAreas: {
    nationalParksCount: number;
    nationalParks: NationalPark[];
    otherProtectedAreas: string;
  };
  prospectiveNewSiteZones: ProspectiveSite[];
  sitingCriteria: SitingCriterion[];
  openDataSources: OpenDataSource[];
}

export interface SdgGoal {
  number: number;
  title: string;
  color: string;
  miningLink: string;
  platformRole: string;
}

export interface SdgsData {
  meta: { title: string; note: string };
  goals: SdgGoal[];
}

export interface WhyStandsOutRow {
  area: string;
  conventional: string;
  terraSentinel: string;
}

export interface SolutionData {
  brand: { name: string; tagline: string; lineage: string };
  problem: string[];
  solutionOverview: string[];
  whyItStandsOut: WhyStandsOutRow[];
  architecture: { stages: string[] };
  roadmap: string[];
  disclaimer: string;
}

// Hazard types available in the disaster simulator (see src/lib/simulation.ts).
export type HazardType =
  | "seismic"
  | "landslide"
  | "tailings-dam"
  | "collapse"
  | "storm";
