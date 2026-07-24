"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Facility } from "@/lib/types";
import { hazardScoreFromLabel, riskColor, statusMeta } from "@/lib/utils";

// NOTE: this component must be dynamically imported with `ssr: false` wherever it is
// used, since react-leaflet / leaflet touch the `window` object.

function makeIcon(facility: Facility): L.DivIcon {
  const maxHazardScore = Math.max(
    hazardScoreFromLabel(facility.seismicRisk.hazardLevel),
    hazardScoreFromLabel(facility.landslideSusceptibility)
  );
  const fill = riskColor(["", "Low", "Moderate", "Elevated", "High"][maxHazardScore]);
  const ring = statusMeta(facility.status).color;

  return L.divIcon({
    className: "",
    html: `<div style="
        width:22px;height:22px;border-radius:9999px;
        background:${fill};
        border:3px solid ${ring};
        box-shadow:0 0 0 3px rgba(11,15,13,0.55), 0 0 14px ${fill}99;
      "></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
    popupAnchor: [0, -12]
  });
}

interface FacilityMapProps {
  facilities: Facility[];
  height?: string;
  center?: [number, number];
  zoom?: number;
  singleFacility?: boolean;
}

export default function FacilityMap({
  facilities,
  height = "520px",
  center = [44.1, 20.9],
  zoom = 7,
  singleFacility = false
}: FacilityMapProps) {
  const router = useRouter();

  return (
    <div
      style={{ height }}
      className="overflow-hidden rounded-2xl border border-border"
    >
      <MapContainer
        center={singleFacility && facilities[0] ? [facilities[0].location.lat, facilities[0].location.lng] : center}
        zoom={zoom}
        scrollWheelZoom={!singleFacility}
        dragging={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/attributions">CARTO</a> &copy; OpenStreetMap contributors'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {facilities.map((facility) => (
          <Marker
            key={facility.id}
            position={[facility.location.lat, facility.location.lng]}
            icon={makeIcon(facility)}
            eventHandlers={
              singleFacility
                ? {}
                : {
                    click: () => router.push(`/facilities/${facility.id}`)
                  }
            }
          >
            <Popup>
              <div className="min-w-[200px]">
                <p className="font-heading text-sm font-bold text-text-primary">{facility.shortName}</p>
                <p className="mt-1 text-xs text-text-secondary">{facility.compounds.join(", ")}</p>
                <p className="mt-1 text-xs font-semibold" style={{ color: statusMeta(facility.status).color }}>
                  {statusMeta(facility.status).label}
                </p>
                {!singleFacility && (
                  <Link
                    href={`/facilities/${facility.id}`}
                    className="mt-2 inline-block text-xs font-semibold text-copper-light hover:text-copper"
                  >
                    View facility →
                  </Link>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
