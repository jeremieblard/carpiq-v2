/**
 * apply-incr3-patches.js — re-applique etape 0 + incr 3 aux 3 fichiers moteur
 * restaures depuis git. Insensible CRLF/LF. Lancer depuis la racine du repo :
 *   node apply-incr3-patches.js
 */
const fs = require('fs');
const L = 'C:/Users/XPS/Documents/carpiq-v2/src/lib/';

function patch(file, edits) {
  let s = fs.readFileSync(L + file, 'utf8');
  const EOL = s.includes('\r\n') ? '\r\n' : '\n';
  const fix = (t) => t.split('\n').join(EOL);
  for (const [name, oldS, newS] of edits) {
    const o = fix(oldS), nw = fix(newS);
    if (!s.includes(o)) {
      console.error('  X ANCRE INTROUVABLE [' + file + '] : ' + name);
      console.error('    -> colle-moi ce fichier dans le chat, je te le patche.');
      process.exit(1);
    }
    s = s.replace(o, nw);
  }
  fs.writeFileSync(L + file, s);
  console.log('  OK ' + file);
}

const HELPER = `/**
 * Incrément 3 (option B) — réordonne un classement DÉJÀ trié par TCO pour que le
 * top soit l'optimum TCO PARMI les véhicules alignés avec l'archétype (thèmes),
 * en CONSERVANT toute la liste derrière (le spectre du trio novice survit).
 *
 * Sous-ensemble aligné = moitié haute par score d'alignement (somme sur les
 * thèmes) — même seuil que le tri novice. Repli : pool <= 3 ou aucun thème →
 * pas de réordonnancement (déjà TCO pur). Ne supprime jamais de véhicule.
 */
function reorderAlignedFirst(
  scored: RankedVehicle[],
  themes: readonly AxisTheme[],
): RankedVehicle[] {
  const MIN = 3;
  if (scored.length <= MIN || themes.length === 0) return scored;
  const align = (r: RankedVehicle): number =>
    themes.reduce(
      (acc, t) =>
        acc +
        subjectiveAlignment(
          t,
          (r.car as Vehicle & { subjective_scores?: SubjectiveScores }).subjective_scores,
        ),
      0,
    );
  const byAlign = [...scored].sort((a, b) => align(b) - align(a));
  const cut = Math.max(MIN, Math.ceil(byAlign.length / 2));
  const alignedSet = new Set(byAlign.slice(0, cut));
  // \`scored\` est déjà trié par TCO → on préserve cet ordre dans chaque groupe.
  const aligned = scored.filter((r) => alignedSet.has(r));
  const rest = scored.filter((r) => !alignedSet.has(r));
  return [...aligned, ...rest];
}`;

console.log('Patches etape 0 + incr 3 :');

patch('db-builder.ts', [
  ['import SubjectiveScores',
   "import { getCatalogData } from './catalog';",
   "import type { SubjectiveScores } from './types';\nimport { getCatalogData } from './catalog';"],
  ['champ subjective_scores',
   "        isHistorical: item.db_isHistorical ?? false,",
   "        isHistorical: item.db_isHistorical ?? false,\n        subjective_scores: (entry as CatalogEntry & { subjective_scores?: SubjectiveScores }).subjective_scores,"],
]);

patch('scoring.ts', [
  ['import AxisTheme',
   "export interface ScoringStateRef {",
   "import type { AxisTheme } from './novice-axis';\n\nexport interface ScoringStateRef {"],
  ['champ subjectiveThemes',
   "  style_preference?: string | null;",
   "  style_preference?: string | null;\n  subjectiveThemes?: readonly AxisTheme[];"],
]);

patch('recommendation.ts', [
  ['imports incr 3',
   "import type { ScoringStateRef } from './scoring';",
   "import type { ScoringStateRef } from './scoring';\nimport type { SubjectiveScores } from './types';\nimport { subjectiveAlignment } from './novice-axis';\nimport type { AxisTheme } from './novice-axis';"],
  ['helper reorderAlignedFirst',
   "export function rankWithRelaxation(",
   HELPER + "\n\nexport function rankWithRelaxation("],
  ['injection reorder',
   "      scored.sort((a, b) => a.tcoMonthly - b.tcoMonthly);\n      return { rankings: scored, level };",
   "      scored.sort((a, b) => a.tcoMonthly - b.tcoMonthly);\n      const themes = (stRef as ScoringStateRef).subjectiveThemes;\n      const rankings =\n        themes && themes.length > 0 ? reorderAlignedFirst(scored, themes) : scored;\n      return { rankings, level };"],
]);

console.log('Termine. Redemarre le dev server.');
