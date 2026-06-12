// node apply-ev-range.mjs <chemin_vers_vehicle_catalog.json>
//   ex : node apply-ev-range.mjs src/data/vehicle_catalog.json
// Écrit l'autonomie sur les 2 cibles (engines canonical + _legacy_db legacy),
// sans écraser l'existant. Sauvegarde .bak. ev-range-additions.json à côté.
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const catPath = process.argv[2];
if (!catPath) { console.error('Usage: node apply-ev-range.mjs <vehicle_catalog.json>'); process.exit(1); }
const here = dirname(fileURLToPath(import.meta.url));
const add = JSON.parse(readFileSync(join(here, 'ev-range-additions.json'), 'utf-8'));
const data = JSON.parse(readFileSync(catPath, 'utf-8'));
const catalog = data.catalog;

let applied = 0, skipped = 0;
for (const [eid, engines] of Object.entries(add.engines ?? {})) {
  const e = catalog[eid]; if (!e) continue;
  for (const [ek, km] of Object.entries(engines)) {
    const eng = e.engines?.[ek]; if (!eng) continue;
    if (eng.wltp_range_km) { skipped++; continue; }
    eng.wltp_range_km = km; applied++;
  }
}
for (const [eid, items] of Object.entries(add.legacy ?? {})) {
  const e = catalog[eid]; if (!e) continue;
  for (const [dbId, km] of Object.entries(items)) {
    const it = e._legacy_db?.[dbId]; if (!it) continue;
    if (it.db_wltp_range_km) { skipped++; continue; }
    it.db_wltp_range_km = km; applied++;
  }
}
copyFileSync(catPath, catPath + '.bak');
writeFileSync(catPath, JSON.stringify(data, null, 1));
console.log(`\n✅ ${applied} autonomies écrites, ${skipped} déjà présentes (intactes).`);
console.log(`   Sauvegarde : ${catPath}.bak`);
