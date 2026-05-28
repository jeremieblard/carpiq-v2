/**
 * Chantier 1 — Réalignement des 14 segments divergents du catalogue.
 *
 * Décision (annexe C §4 + arbitrage 2026-05-28) : la LISTE D'EXEMPLES prime sur
 * le seuil numérique 4m. Les citadines emblématiques sont `small` par modèle,
 * pas par centimètre (les citadines 2024 dépassent souvent 4m sans cesser d'être
 * des citadines). Les 14 divergences sont toutes des citadines mal classées par
 * le catalogue (en suv_urban — aberrant, ou en compact — seuil obsolète).
 * DB_V1 avait raison sur les 14. Toutes corrigées vers ['small'].
 *
 * Produit :
 *   - vehicle_catalog.aligned.json : catalogue réaligné
 *   - segment-realignment-diff.md  : diff documenté (livrable annexe C)
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

interface LegacyItem {
  db_id: string;
  db_seg?: string[];
  db_name?: string;
  [k: string]: unknown;
}

const DATA = join(process.cwd(), 'tests', 'fixtures');
const OUT = join(process.cwd(), 'out-realign');

/** Les 14 corrections, avec justification canonique (auditable). */
const CORRECTIONS: Record<string, { to: string[]; reason: string }> = {
  // Cas manifestes : catalogue classait en suv_urban (aberrant)
  clio_hev: { to: ['small'], reason: 'Citadine. Catalogue suv_urban erroné (annexe C §4.3).' },
  e208: { to: ['small'], reason: 'Citadine électrique → garde carrosserie (règle 3). suv_urban erroné.' },
  '208': { to: ['small'], reason: 'Citadine. suv_urban erroné (annexe C §4.3).' },
  corsa: { to: ['small'], reason: 'Citadine. suv_urban erroné.' },
  polo: { to: ['small'], reason: 'Citadine. suv_urban erroné (annexe C §4.3).' },
  // Cas multiple interdit (règle 1)
  yaris_hev: { to: ['small'], reason: 'Citadine. [compact,coupe_sport] interdit (règle 1) + faux.' },
  // Cas "compact" : citadines > 4m, liste d'exemples prime sur seuil (arbitrage 2026-05-28)
  opel_corsa_ice: { to: ['small'], reason: 'Citadine (396cm). Liste prime sur seuil.' },
  opel_corsa_bev: { to: ['small'], reason: 'Citadine électrique (406cm). Règle 3 + liste prime.' },
  seat_ibiza_ice: { to: ['small'], reason: 'Citadine (364cm).' },
  clio5_ice: { to: ['small'], reason: 'Citadine (404cm). Liste prime sur seuil.' },
  sandero_ice: { to: ['small'], reason: 'Citadine (409cm). Liste prime sur seuil.' },
  sandero_hev: { to: ['small'], reason: 'Citadine (423cm). Liste prime sur seuil.' },
  '208_bev_new': { to: ['small'], reason: 'Citadine électrique (406cm). Règle 3 + liste prime.' },
  i20_ice: { to: ['small'], reason: 'Citadine (400cm). Liste prime sur seuil.' },
};

function run(): void {
  const catalog = JSON.parse(
    readFileSync(join(DATA, 'vehicle_catalog.json'), 'utf-8'),
  ) as { catalog: Record<string, { _legacy_db?: Record<string, LegacyItem> }> };

  const diff: string[] = [
    '# Chantier 1 — Diff des 14 segments réalignés',
    '',
    '**Règle d\'arbitrage** : liste d\'exemples canoniques prime sur le seuil 4m.',
    'Toutes les divergences sont des citadines → `small`. DB_V1 correct sur les 14.',
    '',
    '| id | seg catalogue (avant) | seg corrigé | justification |',
    '|---|---|---|---|',
  ];

  let applied = 0;
  const seen = new Set<string>();

  for (const cid in catalog.catalog) {
    const legacy = catalog.catalog[cid]._legacy_db;
    if (!legacy) continue;
    for (const dbId in legacy) {
      const item = legacy[dbId];
      const corr = CORRECTIONS[item.db_id];
      if (!corr) continue;
      const before = JSON.stringify(item.db_seg ?? []);
      item.db_seg = [...corr.to];
      applied++;
      seen.add(item.db_id);
      diff.push(`| ${item.db_id} | ${before} | ${JSON.stringify(corr.to)} | ${corr.reason} |`);
    }
  }

  // Vérif : les 14 doivent être appliquées
  const missing = Object.keys(CORRECTIONS).filter((id) => !seen.has(id));
  diff.push('', `**Appliquées : ${applied}/14.**`);
  if (missing.length) diff.push(`**MANQUANTES : ${missing.join(', ')}**`);

  writeFileSync(join(OUT, 'vehicle_catalog.aligned.json'), JSON.stringify(catalog), 'utf-8');
  writeFileSync(join(OUT, 'segment-realignment-diff.md'), diff.join('\n'), 'utf-8');

  console.log(`Corrections appliquées : ${applied}/14`);
  if (missing.length) console.log(`MANQUANTES : ${missing.join(', ')}`);
  else console.log('Les 14 corrections appliquées avec succès.');
}

run();
