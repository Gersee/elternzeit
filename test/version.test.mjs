import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import version from '../daten/version.js';
const lies = (p) => readFile(new URL('../' + p, import.meta.url), 'utf8');
test('Versionsnummer ist überall gleich und steht oben in VERSIONEN.md', async () => {
  const liste = [...(await lies('VERSIONEN.md')).matchAll(/^## (\d+\.\d+\.\d+) \(\d{4}-\d\d-\d\d\)\n\n- /gm)].map((m) => m[1]);
  assert.equal(liste[0], version, 'oberster Eintrag in VERSIONEN.md'); assert.equal(JSON.parse(await lies('package.json')).version, version, 'package.json'); assert.equal(new Set(liste).size, liste.length, 'keine Nummer doppelt');
});
