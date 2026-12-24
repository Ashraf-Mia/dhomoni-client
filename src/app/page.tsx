"use client";

import { useState } from "react";
import LocationSelect from "@/components/shared/location-select";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

export default function Home() {
  const [loc, setLoc] = useState({ district: "", upazila: "" });

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-xl flex-1 space-y-6 p-8">
        <h1 className="text-3xl text-primary">Location test</h1>
        <LocationSelect {...loc} onChange={setLoc} />
        <p className="text-sm text-muted-foreground">
          Selected: {loc.district || "-"} / {loc.upazila || "-"}
        </p>
      </main>

      <Footer />
    </div>
  );
}
