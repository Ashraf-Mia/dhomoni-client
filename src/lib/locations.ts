import data from "@/data/bd-locations.json";

export type Division = { id: string; name: string; bnName: string };
export type District = Division & { divisionId: string };
export type Upazila = Division & { districtId: string };

const divisions: Division[] = data.divisions;
const districts: District[] = data.districts;
const upazilas: Upazila[] = data.upazilas;

export const getDivisions = (): Division[] => divisions;

export const getDistricts = (divisionId?: string): District[] =>
  divisionId ? districts.filter((d) => d.divisionId === divisionId) : districts;

export const getDivisionIdOfDistrict = (districtName: string): string =>
  districts.find((d) => d.name === districtName)?.divisionId ?? "";

export const getUpazilas = (districtName: string): Upazila[] => {
  const district = districts.find((d) => d.name === districtName);
  if (!district) return [];
  return upazilas.filter((u) => u.districtId === district.id);
};
