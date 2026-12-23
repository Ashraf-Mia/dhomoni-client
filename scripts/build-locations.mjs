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

const rawDistricts = read("districts.json");
const rawUpazilas = read("upazilas.json");

const byName = (a, b) => a.name.localeCompare(b.name);

const districts = rawDistricts
  .map((d) => ({ id: String(d.id), name: d.name, bnName: d.bn_name ?? "" }))
  .sort(byName);

const districtIds = new Set(districts.map((d) => d.id));

const unresolved = [];
const upazilas = rawUpazilas
  .map((u) => ({
    id: String(u.id),
    districtId: String(u.district_id),
    name: u.name,
    bnName: u.bn_name ?? "",
  }))
  .filter((u) => {
    const ok = districtIds.has(u.districtId);
    if (!ok) unresolved.push(u);
    return ok;
  })
  .sort(byName);

console.log(`Districts: ${districts.length} (expected 64)`);
console.log(`Upazilas: ${upazilas.length} (expected 495)`);

if (unresolved.length) {
  console.error(`Upazilas without a matching district: ${unresolved.length}`);
  console.error("Sample:", JSON.stringify(unresolved[0], null, 2));
  process.exit(1);
}

writeFileSync(
  "src/data/bd-locations.json",
  JSON.stringify({ districts, upazilas }),
);
console.log("Saved src/data/bd-locations.json");
