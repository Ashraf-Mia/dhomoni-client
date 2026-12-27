"use client";

import { useState } from "react";
import { RotateCcw, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import BloodGroupSelect from "@/components/shared/blood-group-select";
import FieldError from "@/components/shared/field-error";
import LocationSelect from "@/components/shared/location-select";

export type SearchFilters = {
  bloodGroup: string;
  district: string;
  upazila: string;
};

type Props = {
  initial: SearchFilters;
  onSearch: (filters: SearchFilters) => void;
  onReset: () => void;
  showReset: boolean;
};

export default function SearchForm({
  initial,
  onSearch,
  onReset,
  showReset,
}: Props) {
  const [bloodGroup, setBloodGroup] = useState(initial.bloodGroup);
  const [location, setLocation] = useState({
    district: initial.district,
    upazila: initial.upazila,
  });
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!bloodGroup) {
      setError("Select a blood group to search");
      return;
    }
    onSearch({ bloodGroup, ...location });
  };

  return (
    <Card>
      <CardContent className="py-6">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid gap-4 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="search-bloodGroup">Blood group</Label>
              <BloodGroupSelect
                id="search-bloodGroup"
                value={bloodGroup}
                onChange={(value) => {
                  setBloodGroup(value);
                  setError("");
                }}
              />
              <FieldError message={error} />
            </div>

            <div className="lg:col-span-3">
              <LocationSelect
                idPrefix="search"
                district={location.district}
                upazila={location.upazila}
                onChange={setLocation}
              />
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            Division, district and upazila are optional. Leave them empty to
            search all of Bangladesh.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button type="submit" size="lg" className="sm:min-w-40">
              <Search className="size-4" />
              Search
            </Button>
            {showReset && (
              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={onReset}
              >
                <RotateCcw className="size-4" />
                Reset
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
