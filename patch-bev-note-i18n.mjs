import { readFileSync, writeFileSync, existsSync } from 'fs';
function ins(F, headingLine, note, st) {
  if (!existsSync(F)) { console.log('! ' + F + ' introuvable'); st.ko++; return; }
  let s = readFileSync(F, 'utf8');
  const NL = s.includes('\r\n') ? '\r\n' : '\n';
  const J = (a) => a.join(NL);
  if (s.includes('range_note')) { console.log('= ' + F + ' deja fait'); st.skip++; return; }
  const anchorArr = ['    country: {', headingLine];
  const A = J(anchorArr);
  if (!s.includes(A)) { console.log('! ' + F + ' ancre KO'); st.ko++; return; }
  const block = ['    bev: {', '      range_note: ' + JSON.stringify(note) + ',', '    },'];
  // JSON.stringify donne des double-quotes -> on repasse en simple-quote style fichier
  block[1] = "      range_note: '" + note.replace(/'/g, "\\'") + "',";
  writeFileSync(F, s.replace(A, J([...block, ...anchorArr]))); console.log('+ ' + F); st.ok++;
}
const st = { ok: 0, ko: 0, skip: 0 };
ins('src/i18n/fr.ts', "      heading: 'Votre pays',",   'Pour un usage longue distance, les véhicules électriques à faible autonomie ont été écartés.', st);
ins('src/i18n/en.ts', "      heading: 'Your country',", 'For long-distance use, low-range electric vehicles have been set aside.', st);
ins('src/i18n/de.ts', "      heading: 'Ihr Land',",     'Für Langstreckennutzung wurden Elektrofahrzeuge mit geringer Reichweite ausgeschlossen.', st);
ins('src/i18n/nl.ts', "      heading: 'Uw land',",      'Voor langeafstandsgebruik zijn elektrische voertuigen met beperkt bereik weggelaten.', st);
ins('src/i18n/es.ts', "      heading: 'Tu país',",      'Para uso de larga distancia, se han excluido los vehículos eléctricos de baja autonomía.', st);
ins('src/i18n/it.ts', "      heading: 'Il tuo paese',", 'Per un uso a lunga percorrenza, i veicoli elettrici a bassa autonomia sono stati esclusi.', st);
console.log('\n' + (st.ko === 0 ? 'OK (ok=' + st.ok + ' skip=' + st.skip + ')' : 'KO=' + st.ko));
