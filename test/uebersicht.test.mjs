// Hält docs/SPIELINHALTE.md aktuell. Schlägt etwas an: werkzeug/uebersicht.mjs ergänzen, falls nötig, dann npm run uebersicht.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
globalThis.document = { createElement: () => ({ getContext: () => new Proxy({}, { get: () => () => {}, set: () => true }) }), getElementById: () => null, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const { erzeuge, MINISPIELE, FEST_SPIELE, FEST_PUNKTE } = await import('../werkzeug/uebersicht.mjs'), { arten } = await import('../js/minispiele.js');
const { default: quests } = await import('../daten/quests/index.js'), { default: tagesquests } = await import('../daten/tagesquests.js');
const ordner = new URL('../js/', import.meta.url), code = {};
for (const d of await readdir(ordner)) if (d.endsWith('.js')) code[d] = await readFile(new URL(d, ordner), 'utf8');
const funde = (muster) => [...new Set(Object.entries(code).flatMap(([d, t]) => [...t.matchAll(muster)].map((m) => `${d} ${m[1]}`)))].sort();

test('docs/SPIELINHALTE.md ist aktuell', async () => {
  const da = await readFile(new URL('../docs/SPIELINHALTE.md', import.meta.url), 'utf8');
  assert.ok(da === erzeuge(), 'docs/SPIELINHALTE.md ist veraltet. Bitte „npm run uebersicht“ ausführen und die Datei mit einchecken.');
  assert.doesNotMatch(da, /undefined|NaN|\[object|\{[a-zA-Z|]+\}/);
});
test('Übersicht: jede Quest und jede Tagesquest hat ihre Zeile', () => {
  const t = erzeuge(), teil = (a, b) => t.slice(t.indexOf(`\n## ${a}\n`), t.indexOf(`\n## ${b}\n`));
  assert.equal((teil('Quests', 'Tagesquests').match(/^\| \*\*/gm) || []).length, quests.length);
  assert.equal((teil('Tagesquests', 'Skills').match(/^\| \*\*/gm) || []).length, tagesquests.length);
});
test('Übersicht: jedes Minispiel ist beschrieben', () => { assert.deepEqual(Object.keys(MINISPIELE).sort(), [...arten].sort()); });
test('Übersicht: fest eingebaute Minispiele stehen in FEST_SPIELE', () => {
  const da = funde(/art: '([a-z]+)'/g).filter((f) => arten.includes(f.split(' ')[1]));
  assert.deepEqual(da, [...new Set(FEST_SPIELE.map(([d, art]) => `${d} ${art}`))].sort());
});
test('Übersicht: fest eingebaute Skillpunkte stehen in FEST_PUNKTE', () => {
  const bekannt = new Set(FEST_PUNKTE.map(([d, id]) => `${d} ${id}`));
  for (const f of funde(/lerne\('([a-z0-9]+(?::[a-z]+)?)'/g)) assert.ok(bekannt.has(f), `${f}: in werkzeug/uebersicht.mjs bei FEST_PUNKTE ergänzen`);
  for (const [d, id] of FEST_PUNKTE) assert.ok(code[d]?.includes('lerne('), `${d} ${id}: gibt es nicht mehr`);
  // Zusammengesetzte Skillnamen: „Etwas zeigen“ und die Gerichte (spiel.js), Effekte aus daten/ (zustand.js)
  assert.deepEqual(funde(/lerne\('([a-z]+:)' \+/g), ['spiel.js kind:', 'spiel.js partner:', 'zustand.js partner:'], 'Neue Punktequelle: in werkzeug/uebersicht.mjs aufnehmen und hier eintragen');
});
