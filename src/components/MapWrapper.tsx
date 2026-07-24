"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

// react-leaflet touches `window` at import time, so it must be loaded client-side only.
// This wrapper is itself a Client Component, which is required for `ssr: false` to be
// a valid option for next/dynamic in the App Router.
const FacilityMap = dynamic(() => import("./FacilityMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[520px] w-full items-center justify-center rounded-2xl border border-border bg-surface">
      <Loader2 className="h-6 w-6 animate-spin text-copper-light" />
    </div>
  )
});

export default FacilityMap;
