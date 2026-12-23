"use client";

import { useState } from "react";
import LocationSelect from "@/components/shared/location-select";

export default function Home() {
  const [loc, setLoc] = useState({ district: "", upazila: "" });

  return (
    <main className="mx-auto max-w-xl space-y-6 p-8">
      <h1 className="text-3xl text-primary">Location test</h1>
      <LocationSelect {...loc} onChange={setLoc} />
      <p className="text-sm text-muted-foreground">
        Selected: {loc.district || "-"} / {loc.upazila || "-"}
      </p>
    </main>
  );
}
