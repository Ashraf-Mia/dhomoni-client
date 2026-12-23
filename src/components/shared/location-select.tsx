"use client";

import { useMemo, useState } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  getDistricts,
  getDivisionIdOfDistrict,
  getDivisions,
  getUpazilas,
} from "@/lib/locations";

type LocationValue = { district: string; upazila: string };

type Props = LocationValue & {
  onChange: (value: LocationValue) => void;
  showDivision?: boolean;
  divisionLabel?: string;
  districtLabel?: string;
  upazilaLabel?: string;
  disabled?: boolean;
  idPrefix?: string;
};

export default function LocationSelect({
  district,
  upazila,
  onChange,
  showDivision = true,
  divisionLabel = "Division",
  districtLabel = "District",
  upazilaLabel = "Upazila",
  disabled = false,
  idPrefix = "location",
}: Props) {
  const [pickedDivisionName, setPickedDivisionName] = useState("");

  const divisions = useMemo(() => getDivisions(), []);

  const divisionIdByName = useMemo(() => {
    const map = new Map<string, string>();
    for (const d of divisions) {
      map.set(d.name, d.id);
    }
    return map;
  }, [divisions]);

  const divisionNameById = useMemo(() => {
    const map = new Map<string, string>();
    for (const d of divisions) {
      map.set(d.id, d.name);
    }
    return map;
  }, [divisions]);

  const activeDivisionId = district
    ? getDivisionIdOfDistrict(district)
    : (divisionIdByName.get(pickedDivisionName) ?? "");

  const activeDivisionName = district
    ? (divisionNameById.get(activeDivisionId) ?? "")
    : pickedDivisionName;

  const districts = useMemo(
    () => getDistricts(showDivision ? activeDivisionId : ""),
    [activeDivisionId, showDivision],
  );
  const upazilas = useMemo(() => getUpazilas(district), [district]);

  return (
    <div
      className={`grid gap-4 ${showDivision ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
    >
      {showDivision && (
        <div className="space-y-2">
          <Label htmlFor={`${idPrefix}-division`}>{divisionLabel}</Label>
          <Select
            value={activeDivisionName}
            disabled={disabled}
            onValueChange={(value) => {
              setPickedDivisionName(value ?? "");
              onChange({ district: "", upazila: "" });
            }}
          >
            <SelectTrigger id={`${idPrefix}-division`} className="w-full">
              <SelectValue placeholder="Select division" />
            </SelectTrigger>
            <SelectContent>
              {divisions.map((d) => (
                <SelectItem key={d.id} value={d.name}>
                  {d.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor={`${idPrefix}-district`}>{districtLabel}</Label>
        <Select
          value={district}
          disabled={disabled}
          onValueChange={(value) =>
            onChange({ district: value ?? "", upazila: "" })
          }
        >
          <SelectTrigger id={`${idPrefix}-district`} className="w-full">
            <SelectValue placeholder="Select district" />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            {districts.map((d) => (
              <SelectItem key={d.id} value={d.name}>
                {d.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${idPrefix}-upazila`}>{upazilaLabel}</Label>
        <Select
          value={upazila}
          disabled={disabled || !district}
          onValueChange={(value) =>
            onChange({ district, upazila: value ?? "" })
          }
        >
          <SelectTrigger id={`${idPrefix}-upazila`} className="w-full">
            <SelectValue
              placeholder={
                district ? "Select upazila" : "Select district first"
              }
            />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            {upazilas.map((u) => (
              <SelectItem key={u.id} value={u.name}>
                {u.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
