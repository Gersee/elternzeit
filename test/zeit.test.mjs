// Zeitangaben in Texten müssen zur Uhr passen: entweder vergeht die Zeit wirklich, oder der Text nennt keine.
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const { default: quests } = await import('../daten/quests/index.js');
const Z = await import('../js/zustand.js');
const tags = quests.filter((q) => q.ausloeser !== 'nacht'), szenen = tags.flatMap((q) => Object.entries(q.szenen).map(([k, s]) => [`${q.id}/${k}`, s]));

test('„Nur kurz raus“ endet mit Hunger statt mit Dunkelheit', () => {
  const s = quests.find((q) => q.id === 'kurz_raus').szenen.abend;
  assert.match(s.text, /Hunger/); assert.doesNotMatch(s.text, /dunkel/i); assert.ok(s.effekt.hunger < 0); assert.ok(s.effekt.zeit > 0);
});
test('Ergebnistexte am Tag nennen keine feste Uhrzeit', () => {
  const gewohnheit = ['verhaften/milde']; // „täglich um 18 Uhr“ ist eine Verabredung, keine Zeitansage
  for (const [wo, s] of szenen) if (s.ende && !gewohnheit.includes(wo)) assert.doesNotMatch(s.text, /\b(Um|um|bis|Bis|Punkt) \d\d? Uhr|\d\d?:\d\d Uhr/, wo);
});
test('Wer im Ergebnis „nach … Minuten“ oder „Stunden“ sagt, lässt die Uhr laufen', () => {
  const lang = /\b(eine (halbe|ganze) Stunde|Eine halbe Stunde|Nach einer( halben)? Stunde|(Zehn|Zwanzig|Dreißig|Vierzig|Fünfzig) Minuten|Nach (zwölf|vierzig|40) Minuten|(Zwei|Drei|Neun|13) Stunden)\b/;
  for (const [wo, s] of szenen) if (s.ende && lang.test(s.text)) assert.ok(s.effekt?.zeit >= 10, `${wo}: ${s.text}`);
});
test('Späteste Startzeit: nur bei Zeitquests und nie vor dem ausgelosten Beginn', () => {
  const l = quests.filter((q) => q.spaet); assert.ok(l.length); for (const q of l) { assert.match(q.spaet, /^\d\d:\d\d$/); assert.equal(q.ausloeser, 'zeit'); assert.ok(Z.minuten(q.spaet) >= Z.minuten(q.um) + 90, q.id); }
});
