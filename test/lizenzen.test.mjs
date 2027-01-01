// Jede fremde Datei braucht einen Eintrag samt vollständigem Lizenztext.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import lizenzen from '../daten/lizenzen.js';
const lies = (p) => readFile(new URL('../' + p, import.meta.url), 'utf8');
test('Fremdes Material ist mit Urheber, Lizenz und vollem Text genannt', async () => {
  const schriften = (await readdir(new URL('../fonts', import.meta.url))).filter((f) => !f.endsWith('.txt'));
  assert.deepEqual(lizenzen.flatMap((l) => l.dateien).sort(), schriften.sort(), 'Schrift ohne Eintrag in daten/lizenzen.js');
  const doku = await lies('LIZENZEN.md');
  for (const l of lizenzen) { const t = await lies(l.text); assert.ok(t.startsWith(l.rechte), l.name); assert.match(t, /SIL OPEN FONT LICENSE Version 1\.1/); assert.match(t, /OTHER DEALINGS IN THE FONT SOFTWARE/); assert.match(l.quelle, /^https:\/\//); assert.ok(doku.includes(l.rechte) && doku.includes(l.text), `${l.name} fehlt in LIZENZEN.md`); }
});
test('Keine unbemerkten Bibliotheken', async () => {
  const p = JSON.parse(await lies('package.json')); for (const k of ['dependencies', 'devDependencies', 'optionalDependencies', 'peerDependencies']) assert.equal(p[k], undefined, `${k}: Lizenz prüfen und in daten/lizenzen.js eintragen`);
});
