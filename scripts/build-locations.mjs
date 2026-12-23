import { readFileSync, writeFileSync } from "node:fs";

const read = (file) => {
  const text = readFileSync(`.tmp/${file}`, "utf-8").replace(/^\uFEFF/, "");
  const parsed = JSON.parse(text);

  if (Array.isArray(parsed)) {
    const table = parsed.find(
      (x) => x?.type === "table" && Array.isArray(x.data),
    );
    return table ? table.data : parsed;
  }
  return parsed.data ?? parsed;
};

const byName = (a, b) => a.name.localeCompare(b.name);

const divisions = read("divisions.json")
  .map((d) => ({ id: String(d.id), name: d.name, bnName: d.bn_name ?? "" }))
  .sort(byName);
const divisionIds = new Set(divisions.map((d) => d.id));

const districtsBad = [];
const districts = read("districts.json")
  .map((d) => ({
    id: String(d.id),
    divisionId: String(d.division_id),
    name: d.name,
    bnName: d.bn_name ?? "",
  }))
  .filter((d) => {
    const ok = divisionIds.has(d.divisionId);
    if (!ok) districtsBad.push(d);
    return ok;
  })
  .sort(byName);
const districtIds = new Set(districts.map((d) => d.id));

const upazilasBad = [];
const upazilas = read("upazilas.json")
  .map((u) => ({
    id: String(u.id),
    districtId: String(u.district_id),
    name: u.name,
    bnName: u.bn_name ?? "",
  }))
  .filter((u) => {
    const ok = districtIds.has(u.districtId);
    if (!ok) upazilasBad.push(u);
    return ok;
  })
  .sort(byName);

console.log(`Divisions: ${divisions.length} (expected 8)`);
console.log(`Districts: ${districts.length} (expected 64)`);
console.log(`Upazilas: ${upazilas.length} (expected 495)`);

if (districtsBad.length || upazilasBad.length) {
  console.error("Unmatched districts:", districtsBad.length, districtsBad[0]);
  console.error("Unmatched upazilas:", upazilasBad.length, upazilasBad[0]);
  process.exit(1);
}

writeFileSync(
  "src/data/bd-locations.json",
  JSON.stringify({ divisions, districts, upazilas }),
);
console.log("Saved src/data/bd-locations.json");
