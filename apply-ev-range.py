#!/usr/bin/env python3
"""Fusionne les autonomies EV (ev-range-additions.json v2) dans vehicle_catalog.json.

Usage :
    python3 apply-ev-range.py <chemin_vers_vehicle_catalog.json>
  ex : python3 apply-ev-range.py src/data/vehicle_catalog.json

Deux cibles (le builder lit l'une OU l'autre selon le chemin) :
  • engines[<engine>].wltp_range_km        (entrées canonical)
  • _legacy_db[<dbId>].db_wltp_range_km    (entrées legacy)

- N'écrase JAMAIS une valeur déjà présente.
- Sauvegarde l'original en .bak avant d'écrire.
- `ev-range-additions.json` doit être dans le MÊME dossier que ce script.
"""
import json, sys, shutil, os

if len(sys.argv) < 2:
    sys.exit("Usage: python3 apply-ev-range.py <vehicle_catalog.json>")
cat_path = sys.argv[1]
add = json.load(open(os.path.join(os.path.dirname(__file__), 'ev-range-additions.json'), encoding='utf-8'))
data = json.load(open(cat_path, encoding='utf-8'))
catalog = data['catalog']

applied = skipped = 0
# 1) canonical → engines[ek].wltp_range_km
for eid, engines in add.get('engines', {}).items():
    e = catalog.get(eid)
    if not e: continue
    for ek, km in engines.items():
        eng = (e.get('engines') or {}).get(ek)
        if not eng: continue
        if eng.get('wltp_range_km'): skipped += 1; continue
        eng['wltp_range_km'] = km; applied += 1
# 2) legacy → _legacy_db[dbId].db_wltp_range_km
for eid, items in add.get('legacy', {}).items():
    e = catalog.get(eid)
    if not e: continue
    for dbId, km in items.items():
        it = (e.get('_legacy_db') or {}).get(dbId)
        if not it: continue
        if it.get('db_wltp_range_km'): skipped += 1; continue
        it['db_wltp_range_km'] = km; applied += 1

shutil.copy(cat_path, cat_path + '.bak')
json.dump(data, open(cat_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f"\n✅ {applied} autonomies écrites, {skipped} déjà présentes (intactes).")
print(f"   Sauvegarde : {cat_path}.bak")
