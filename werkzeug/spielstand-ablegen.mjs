// Legt einen prall gefüllten Spielstand der aktuellen Version unter test/spielstaende/ ab. Einmal pro Veröffentlichung ausführen.
// Vorhandene Dateien bleiben unberührt: Sie stehen für Stände, die echte Spielerinnen und Spieler noch auf dem Gerät haben.
// Für alte Versionen: node werkzeug/spielstand-ablegen.mjs <Ordner mit altem Stand> <Version>
import { writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const wurzel = resolve(process.argv[2] || fileURLToPath(new URL('..', import.meta.url))), hole = (p) => import(pathToFileURL(`${wurzel}/${p}`)), still = (p) => hole(p).catch(() => ({}));
let text = null; globalThis.localStorage = { getItem: () => null, setItem: (k, v) => { if (k === 'elternzeit-spielstand') text = v; }, removeItem() {} };
const Z = await hole('js/zustand.js'), quests = (await hole('daten/quests/index.js')).default, buecher = (await hole('daten/buecher.js')).default, { momente } = await hole('daten/herz.js'), tq = (await still('daten/tagesquests.js')).default || [];
const version = process.argv[3] || (await hole('daten/version.js')).default;
const figur = (name, w) => Z.saubereFigur({ name, w, haut: '#d9a071', haar: '#a63f24', frisur: 'locken', oben: '#4d8f35', hose: '#2f5147', bart: !w, trinkt: 'tee' });
const s = Z.neu(figur('Aylin', true), figur('Emre', false), figur('Juna', true), { typ: 'planer', punkte: {} });
Object.assign(s, { kap: 9, herz: 41, min: 845, geld: 333, x: 168, y: 158, eigenBekannt: 2, paarAbende: 1, letzteQuest: 700 });
['xp', 'kxp', 'pxp'].forEach((t) => Object.keys(s[t]).forEach((k, i) => { s[t][k] += i % 7 + 1; }));
Object.keys(s.b).forEach((k, i) => { s.b[k] = 31 + i * 7; }); Object.keys(s.k).forEach((k, i) => { s.k[k] = 22 + i * 9; }); Object.keys(s.inv).forEach((k, i) => { s.inv[k] = 2 + i; });
s.bekannt = Object.keys(s.xp); s.album = momente.slice(0, 4).map((m) => m.id); s.buecher = buecher.slice(0, 3).map((b) => b.titel); s.buch = { nr: 4, x: 200, y: 210 };
s.fertig = quests.slice(0, 40).map((q) => q.id); s.quests = quests.slice(41, 44).map((q) => ({ id: q.id, ab: 900 }));
const ziel = quests.find((q, i) => i > 44 && Object.values(q.szenen).some((z) => z.gehe)); s.quest = { id: ziel.id, szene: Object.keys(ziel.szenen).find((k) => ziel.szenen[k].gehe) };
s.flags = { probelauf: true }; s.sperre = { loben: 900 }; s.gesamt = { ...s.gesamt, taten: { wickeln: 12, kochen: 5 }, quests: 40, knast: 1, sterne: 27, schau: 6 };
if ('babys' in s) Object.assign(s, { babys: [{ name: 'Theo', seit: 7, k: { hunger: 44, windel: 55, naehe: 66 } }], arbeit: 'heim', arbeitGefragt: 9, tqAb: 11, paarNull: 2.5, teeRekord: 90 }); else s.baby = { name: 'Theo', k: { hunger: 44, windel: 55, naehe: 66 } };
if (tq.length) { s.fertig.push('tg_' + tq[0].id); s.tq = { ...s.tq, id: tq[1].id, schritt: 1, pannen: 2 }; if ('siege' in s) s.siege = { [tq[0].id]: { stufe: 5, pannen: 3 } }; }
if ('ueber' in s) Object.assign(s, { nachklang: 42, ueber: { gekocht: 3, spielplatz: 1 }, kindOrt: 'partner', kindBis: 930, auszeit: { id: 'grosserausflug', anruf: 880 } });
if ('unordnung' in s) { s.unordnung = 45; s.tag.sonder = 'schnee'; s.tag.besuch = { id: 'kim', um: 905 }; Object.assign(s.gesamt, { schnee: 1, bad: 1, besuch: 2 }); }
if (s.gxp) { // ab 1.10.0: Geschwister mit eigenem Leben, Familienwerte, Raumdeckung
  const b = Z.geschwisterkind(figur('Theo', false), 7); Object.assign(b, { k: { hunger: 44, windel: 55, muede: 61, naehe: 66, luft: 72 }, ort: 'kita', kita: 'dort', fertig: ['g_brei', 'g_krabbeln'] }); Object.keys(b.kxp).forEach((k, i) => { b.kxp[k] = 3 + i; b.vorher[k] = Math.min(b.vorher[k], b.kxp[k]); }); const c = Z.geschwisterkind(figur('Mila', true), 9); c.ort = 'schlaeft'; c.bis = 905;
  Object.assign(s, { babys: [b, c], gxp: { harmonie: 17, unfug: 12, team: 8 }, motto: 'unfug', orden: ['lachen', 'grosses'], team: { wer: [], kraft: 47, um: 0, notruf: 11 } }); Object.assign(s.gesamt, { spiele: 9, streit: 5, frieden: 3, komplott: 2, helfer: 4, gerettet: 1 }); Object.assign(s.flags, { familienwerte: true, phase_a: true, wandel_a: true }); s.sperre.motto = 9999; s.quests[0].wer = 1;
}
if (s.absurd) { // ab 1.16.0: absurde Situationen mit Ausgang und Nachspiel
  const l = quests.filter((q) => q.unmoeglich && s.fertig.includes(q.id)), ende = (q) => Object.keys(q.szenen).find((k) => q.szenen[k].ende); s.absurd = l.map((q) => q.id); l.slice(0, 2).forEach((q, i) => { s.ausgang[q.id] = [ende(q), i]; }); s.nachspiel = { id: l[1].id, um: 940 };
}
if (s.filme) { s.filme = ['kita', 'wut']; s.tag.film = 1; } // ab 1.17.0: schon gezeigte erste Male
if (s.gast) s.gast = { id: 'basti', stand: 2, gut: 3 }; // ab 1.20.0: wer am Besuchstag da war
Z.speichern();
const ordner = new URL('../test/spielstaende/', import.meta.url); await mkdir(ordner, { recursive: true });
await writeFile(new URL(`${version}.json`, ordner), text + '\n', { flag: 'wx' }).then(() => console.log(`test/spielstaende/${version}.json angelegt`), (e) => { if (e.code !== 'EEXIST') throw e; console.error(`${version}.json gibt es schon und bleibt unverändert.`); process.exitCode = 1; });
