import { readFileSync, writeFileSync, existsSync } from 'fs';
function patchOne(F, anchorArr, replArr, sentinel, tag, st) {
  if (!existsSync(F)) { console.log('! ' + F + ' introuvable'); st.ko++; return; }
  let s = readFileSync(F, 'utf8');
  const NL = s.includes('\r\n') ? '\r\n' : '\n';
  const J = (a) => (Array.isArray(a) ? a.join(NL) : a);
  if (s.includes(sentinel)) { console.log('= ' + tag + ' deja fait'); st.skip++; return; }
  const A = J(anchorArr);
  if (!s.includes(A)) { console.log('! ' + tag + ' ancre KO'); st.ko++; return; }
  writeFileSync(F, s.replace(A, J(replArr))); console.log('+ ' + tag); st.ok++;
}
const T = 'src/lib/trichotomy.ts';
const Q = 'src/components/interactive/QuestionnaireFlow.vue';
const st = { ok: 0, ko: 0, skip: 0 };

// 1) type : champ bevRangeExcluded
patchOne(T,
  ['  originRelaxed: boolean;'],
  [
    '  originRelaxed: boolean;',
    '  /** true si des VE faible autonomie ont ete ecartes (profil longue distance). */',
    '  bevRangeExcluded: boolean;',
  ],
  'bevRangeExcluded: boolean', 'type bevRangeExcluded', st);

// 2) calcul du flag (apres le bloc repli origine)
patchOne(T,
  ['    originRelaxed = true;', '  }'],
  [
    '    originRelaxed = true;',
    '  }',
    '  // Note BEV : des VE faible autonomie ont-ils ete ecartes pour ce profil ?',
    "  const bevRangeExcluded =",
    "    (stRef.trips === 'long' || stRef.trips === 'vlong') &&",
    '    DB.some((c) => bevExcludedForRange(c, stRef.trips));',
  ],
  'const bevRangeExcluded', 'calcul bevRangeExcluded', st);

// 3) return
patchOne(T,
  ['    originRelaxed,'],
  ['    originRelaxed,', '    bevRangeExcluded,'],
  'bevRangeExcluded,', 'return bevRangeExcluded', st);

// 4) banniere QF (au-dessus de NoviceResults, comme la note origine)
patchOne(Q,
  ['    <NoviceResults', "      v-if=\"entryMode === 'novice'\""],
  [
    '    <p',
    '      v-if="recResult?.bevRangeExcluded"',
    '      role="status"',
    '      style="margin:0 0 1rem;padding:.7rem 1rem;border-radius:.75rem;background:var(--color-sky-50,#e0f2fe);border:1px solid var(--color-sky-200,#bae6fd);color:var(--color-ink,#1a1a1a);font-size:var(--text-sm,.9rem);line-height:1.4;"',
    '    >',
    "      {{ t('parcours.bev.range_note') }}",
    '    </p>',
    '    <NoviceResults',
    "      v-if=\"entryMode === 'novice'\"",
  ],
  'parcours.bev.range_note', 'QF banniere BEV', st);

console.log('\n' + (st.ko === 0 ? 'OK (ok=' + st.ok + ' skip=' + st.skip + ')' : 'KO=' + st.ko + ' - rien ecrit pour ces ancres'));
