// Schauplätze: eigene Karte, eigene Uhr, Kinder mit eigenem Kopf. Inhalte in daten/schauplaetze.js.
import daten from '../daten/schauplaetze.js';
import kinder from '../daten/kinder.js';
import { G, level, lerne, klemme, wahl, wirke, fuelle, faktor, vergeht, herz } from './zustand.js';
import { regeln } from '../daten/herz.js';
import cfg from '../daten/einstellungen.js';
import { $, el, dialog, melde, blende } from './ui.js';
import { ausZeichen } from './karte.js';
import { iconEl } from './icons.js';
import { spieleSzenen } from './quests.js';
import { minispiel } from './minispiele.js';
import { ton, musik, vibriere } from './ton.js';
import { dabei as zuhause, fokusKind, mitFokus } from './kinder.js';

export const alle = new Map(daten.map((d) => [d.id, d]));
const ist = (a, b, r) => Math.hypot(a.x - b.x, a.y - b.y) < r;

// Ein eigenes Kind ist die Hauptperson, laufende Geschwister kommen als zusätzliche Verlockungssucher mit: Das macht es schwerer
export function starte(id) { const l = zuhause().filter((q) => q.laeuft), f = fokusKind(); return mitFokus((l.includes(f) ? f : l[0] || f).nr, () => ablauf(id)); }
async function ablauf(id) {
  const d = alle.get(id), S = G.S; if (!d || G.schau) return 'schlecht';
  const vorher = G.halt; G.halt++; // draußen bleibt alles stehen, hier drin läuft es
  await blende(d.titel, d.art === 'fahrt' ? 'Anschnallen.' : 'Die Uhr steht. Der Stress nicht.', 1300);
  await dialog({ titel: d.titel, text: d.auftrag, icon: d.art === 'fahrt' ? 'auto' : 'ausruf', optionen: [{ text: 'Los!' }] });
  const s = G.schau = { d, rest: d.sekunden + (d.gewinn === 'zeit' ? 0 : Math.min(8, level('logistik'))), chaos: 0, gesehen: new Set(), xpFang: 0, fertig: null, redet: null, laeuft: false, zeit: 0, ereignisse: [...(d.ereignisse || [])] };
  if (d.art === 'fahrt') Object.assign(s, { auto: 0, strasse: 0, verkehr: [], naechstes: 1, snack: 0, ruf: 4, wackel: 0 });
  else {
    const { karte, marken } = ausZeichen(d); s.karte = karte; s.p = { ...marken.P, r: 0 };
    s.ziele = d.ziele.map((z) => ({ ...z, ...marken[z.zeichen], ok: false, stand: 0 })); s.pfeil = schauZiel; s.lock = d.verlockungen.map((l) => ({ ...l, ...marken[l.zeichen], sperre: 0 })); s.aus = marken.A && { ...marken.A, name: d.ausgang };
    const gr = d.krabbelt ? -1 : 2, lust = (d.eigenLust || 8) * 0.7 * (0.75 + level('kind:geduld') * 0.1) * faktor('lust');
    const ich = fokusKind(); s.kinder = [d.eigenes === false ? null : { id: 'kind', eigen: true, name: ich.name, look: ich.figur, g: d.krabbelt ? -1 : ich.daten.groesse, tempo: 0.95 * faktor('tempo'), lust, folgt: 8, skill: 'verhandeln', spruch: [] },
      ...(d.eigenes === false || d.krabbelt ? [] : zuhause().filter((q) => q.laeuft && q.nr !== ich.nr).map((q) => ({ id: 'geschwister', name: q.name, look: q.figur, g: q.daten.groesse, tempo: 0.9, lust: lust * 1.25, folgt: 8 + level('bande:harmonie') * 0.4, skill: 'verhandeln', spruch: [] }))),
      ...d.kinder.map((k) => ({ id: k, look: { haut: ['#f2c49b', '#c98f63', '#8d5a3b', '#f6d5b5'][k.length % 4], frisur: k === 'mia' || k === 'lotte' ? 'lang' : k === 'emil' ? 'locken' : 'kurz', hose: '#3b4a63', ...kinder[k] }, g: gr, ...kinder[k] }))].filter(Boolean)
      .map((k, i) => ({ ...k, x: s.p.x + ((i % 3) - 1) * 18, y: s.p.y - 14 - Math.floor(i / 3) * 14, r: 0, bei: 1.5 + i * 0.4, will: k.lust * (0.25 + Math.random() * 0.4), ziel: null, t: 0, weg: null, blase: null }));
    for (const k of s.kinder) if (karte.blockiert(Math.floor(k.x / 16), Math.floor(k.y / 16))) { k.x = s.p.x; k.y = s.p.y; }
  }
  anzeigeBauen(s); musik(d.licht === 'nacht' ? 'nacht' : 'action'); G.halt = 0; s.laeuft = true;
  const e = await new Promise((r) => { s.fertig = (x) => { if (s.laeuft) { s.laeuft = false; r(x); } }; });
  G.halt = vorher + 1; ton(e === 'gut' ? 'level' : 'schlecht'); G.schau = null; $('ziel').hidden = true; $('ziel')._t = '';
  const erg = d.ergebnis[e], chips = wirke(erg.effekt || {});
  if (erg.einkauf) { S.geld -= cfg.einkaufKosten; for (const k in cfg.vorratEinkauf) S.inv[k] = Math.min(20, S.inv[k] + cfg.vorratEinkauf[k]); chips.unshift(['Vorräte aufgefüllt', true]); }
  if (e === 'gut') { S.tag.gut++; herz(regeln.questGut); } S.gesamt.schau++; vergeht(d.minuten);
  if (erg.folge) G.folge = erg.folge;
  musik('tag'); await dialog({ titel: e === 'gut' ? 'Quest erfüllt' : e === 'flucht' ? 'Entkommen?' : 'Quest … nun ja', text: erg.text, chips, icon: e === 'gut' ? 'stern' : 'ausruf' });
  G.halt = vorher; return e;
}

function anzeigeBauen(s) {
  const z = $('ziel'); z.hidden = false; z._t = 'schau';
  const band = (n) => { const b = el('b'), m = el('i', { class: 'mess' }, b); return [el('div', { class: 'zeile' }, el('span', {}, n), m), b, m]; };
  const [a, zb] = band('Zeit'), [b, cb, cm] = band('Chaos'); s.zb = zb; s.cb = cb; s.cm = cm; s.li = (s.ziele || []).map((q) => el('li', { title: q.name }, iconEl(q.bild, 26)));
  z.replaceChildren(el('div', { class: 'schau' }, a, b, s.li.length ? el('ul', { 'aria-label': 'Aufgaben' }, s.li) : ''));
}
function anzeige(s) { s.zb.style.width = klemme(s.rest / s.d.sekunden * 100) + '%'; s.zb.style.background = s.rest < 15 ? '#d63f45' : '#2f6f9f'; s.cb.style.width = s.chaos + '%'; s.cm.className = 'mess' + (s.chaos > 70 ? ' tief' : s.chaos > 40 ? ' mittel' : ''); s.li.forEach((l, i) => l.classList.toggle('ok', s.ziele[i].ok)); }

async function szene(s, id) { // Dialog mitten im Geschehen
  G.halt++; const e = await spieleSzenen({ id: s.d.id, titel: s.d.titel, szenen: s.d.szenen }, id); G.halt--;
  if (e === 'flucht') s.fertig('flucht'); return e;
}

export function tick(dt, bewegung) {
  const s = G.schau; if (!s?.laeuft) return;
  s.rest -= dt; s.zeit += dt; s.chaos = klemme(s.chaos - dt * 0.9); anzeige(s);
  if (s.chaos >= 100) return s.fertig('schlecht');
  if (s.rest <= 0) return s.fertig(s.d.gewinn === 'zeit' ? 'gut' : 'schlecht');
  if (s.d.art === 'fahrt') return fahrt(s, dt, bewegung);
  for (const k of s.kinder) kind(s, k, dt); ereignis(s);
  if (s.redet) {
    const z = s.redet; if (!ist(s.p, z, 30)) { s.redet = null; return; }
    z.stand += dt * (s.kinder.some((k) => k.ziel && k.eigen) ? 0.35 : 1) * (z.skill ? 0.95 + level(z.skill) * 0.05 : 1);
    if (z.stand >= z.dauer) { s.redet = null; geschafft(s, z); }
  }
}
function kind(s, k, dt) {
  const ich = s.p, vt = 62 * k.tempo * (k.g === -1 ? 0.6 : 1); k.t += dt; if (k.blase && (k.blase.t -= dt) < 0) k.blase = null;
  let zx, zy, nah = 6;
  if (k.bei > 0) { k.bei -= dt; const i = s.kinder.indexOf(k); zx = ich.x + Math.cos(i * 2.1) * 16; zy = ich.y + Math.sin(i * 2.1) * 12 + 4; nah = 8; }
  else if (k.ziel) {
    zx = k.ziel.x; zy = k.ziel.y;
    if (ist(k, k.ziel, 13)) { angekommen(s, k); return; }
  } else {
    k.will -= dt; if (k.klebt && !ist(k, ich, 40)) { zx = ich.x; zy = ich.y; nah = 18; }
    if (k.will <= 0) { const frei = s.lock.filter((l) => l.sperre < s.zeit && !s.kinder.some((q) => q.ziel === l)); k.will = k.lust * (0.8 + Math.random() * 0.5); if (frei.length) { k.ziel = wahl(frei); k.blase = { text: k.ziel.ruf, t: 2.6 }; if (k.eigen) ton('hinweis'); } }
    if (zx === undefined) { if (!k.bummel || k.t > k.bummel.t) k.bummel = { x: k.x + (Math.random() - 0.5) * 50, y: k.y + (Math.random() - 0.5) * 40, t: k.t + 1.4 + Math.random() * 1.6 }; zx = k.bummel.x; zy = k.bummel.y; }
  }
  if (!k.weg || k.t - k.wegT > 0.5) { k.wegT = k.t; k.weg = s.karte.weg(k.x, k.y, zx, zy) || []; }
  while (k.weg.length && Math.hypot(k.weg[0][0] - k.x, k.weg[0][1] - k.y) < 7) k.weg.shift();
  const [px, py] = k.weg.length > 1 ? k.weg[0] : [zx, zy], dx = px - k.x, dy = py - k.y, l = Math.hypot(dx, dy); k.geht = false;
  if (l > (k.weg.length > 1 ? 2 : nah)) { const v = vt * dt * (k.bei > 0 ? 1.35 : 1); k.geht = s.karte.bewege(k, dx / l * v, dy / l * v, 3); if (k.geht) k.r = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 3 : 2) : dy > 0 ? 0 : 1; else if (k.bei <= 0 && !k.ziel) k.bummel = null; }
}
async function angekommen(s, k) {
  const l = k.ziel; k.ziel = null; k.will = k.lust; k.bei = 2.5; l.sperre = s.zeit + 11 + Math.random() * 6; s.chaos = klemme(s.chaos + l.chaos); vibriere(40); ton('schlecht');
  if (l.szene && k.eigen && !s.gesehen.has(l.szene)) { s.gesehen.add(l.szene); await szene(s, l.szene); }
  else { k.blase = { text: k.spruch?.length ? fuelle(wahl(k.spruch)) : l.ruf, t: 2.4 }; melde('schlecht', `${k.name}: ${l.name}`, `Chaos +${l.chaos}`, 1500); }
}
const dabei = (s, z) => s.kinder.filter((k) => ist(k, s.p, 46) && !k.ziel && (!z.eigenes || k.eigen)).length;
export function aktion() { // was der Knopf gerade tut: { text, tu, aus }
  const s = G.schau; if (!s?.laeuft) return null;
  if (s.d.art === 'fahrt') return { text: s.d.snack, aus: s.snack > 0, tu: () => { if (s.snack > 0) return; s.snack = 3.2; s.wackel = 1; s.chaos = klemme(s.chaos - 19 - level('nerven')); ton('gut'); } };
  if (s.redet) return null;
  // Unterwegs zu einer Verlockung? Dann hat Einfangen Vorrang.
  const nah = (f) => s.kinder.filter((k) => f(k) && ist(k, s.p, 32)).sort((a, b) => Math.hypot(a.x - s.p.x, a.y - s.p.y) - Math.hypot(b.x - s.p.x, b.y - s.p.y))[0];
  const flieht = nah((k) => k.ziel); if (flieht) return { text: `${flieht.name}!`, tu: () => fange(s, flieht) };
  const offen = s.ziele.filter((z) => !z.ok), z = (s.d.reihenfolge ? offen.slice(0, 1) : offen).find((q) => ist(q, s.p, 24));
  if (z) { const n = z.kinder ? dabei(s, z) : 0; if (z.kinder && n < z.kinder) return { text: z.eigenes ? 'Kind fehlt' : `${n} von ${z.kinder}`, aus: true, tu: () => melde('info', z.name, z.eigenes ? `Dafür muss {kind} neben dir stehen.` : `Du brauchst ${z.kinder} Kinder in deiner Nähe. Sammel sie ein!`) }; return { text: z.tun, tu: () => erledige(s, z) }; }
  if (!offen.length && s.aus && ist(s.aus, s.p, 24)) return { text: s.aus.name, tu: () => amAusgang(s) };
  const los = nah((k) => k.bei < 3); if (los) return { text: 'Komm mit!', tu: () => fange(s, los) };
  return null;
}
function fange(s, k) {
  k.ziel = null; k.bei = k.folgt * (0.8 + level(k.skill) * 0.1); k.will = k.lust; k.blase = { text: k.spruch?.length ? fuelle(wahl(k.spruch)) : wahl(['Na gut.', 'Menno.', 'Okaaay.', 'Aber nur kurz!']), t: 1.8 }; ton('treffer');
  if (s.xpFang < 3) { s.xpFang++; lerne(k.skill, 1); }
}
// Minispiel mitten im Geschehen. Danach geht es mit der Szene dann oder sonst weiter, wenn es sie gibt. Liefert true | false
async function spielen(s, z) {
  G.halt++; const ok = await minispiel(fuelle(z.spiel.titel || z.name), z.spiel, level(z.skill), z.skill); G.halt--; lerne(z.skill, (z.punkte || [2, 1])[ok ? 0 : 1]);
  const sz = ok ? z.dann : z.sonst; if (sz) await szene(s, sz); return ok;
}
// Was auf die Sekunde genau passiert: eine Szene oder ein Minispiel
function ereignis(s) { const e = s.ereignisse[0]; if (!e || s.zeit <= e.nach) return; s.ereignisse.shift(); if (fokusKind().stufe < (e.ab || 1)) return; if (e.spiel) spielen(s, e); else szene(s, e.szene); }
async function erledige(s, z) {
  if (!z.dauer && !z.szene && !z.spiel) z.dauer = 1.8; // auch Einpacken dauert
  if (z.dauer) { s.redet = z; return; }
  if (z.szene) { const e = await szene(s, z.szene); if (e === 'flucht') return; }
  if (z.spiel && !await spielen(s, z) && !z.sonst) { s.chaos = klemme(s.chaos + 15); melde('schlecht', 'Wieder wach', 'Noch mal von vorn.', 1600); return; }
  geschafft(s, z);
}
// Vor dem Ausgang kann noch etwas kommen, etwa die Schlange an der Kasse. Danach geht es hinaus, so oder so
async function amAusgang(s) {
  const q = s.d.amAusgang; if (!q || s.warDa || fokusKind().stufe < q.ab) return s.fertig('gut'); s.warDa = true;
  G.halt++; const ok = await minispiel(q.name, q.spiel, level(q.skill), q.skill); lerne(q.skill, q.punkte[ok ? 0 : 1]);
  await dialog({ titel: q.name, text: ok ? q.gut : q.schlecht, icon: ok ? 'stern' : 'bonbon', chips: ok ? [] : wirke(q.effektSchlecht) }); G.halt--; s.fertig('gut');
}
async function geschafft(s, z) {
  z.ok = true; ton('gut'); vibriere(15); if (z.effekt) wirke(z.effekt); if (z.dauer && z.szene) { const e = await szene(s, z.szene); if (e === 'flucht') return; }
  if (s.ziele.every((q) => q.ok)) { if (s.aus) melde('quest', 'Alles beisammen', `Jetzt zum Ziel: ${s.aus.name}`); else s.fertig('gut'); }
}
export function schauZiel() { const s = G.schau; if (!s?.karte) return null; const o = s.ziele.filter((z) => !z.ok); return o.length ? (s.d.reihenfolge ? o[0] : o.sort((a, b) => Math.hypot(a.x - s.p.x, a.y - s.p.y) - Math.hypot(b.x - s.p.x, b.y - s.p.y))[0]) : s.aus || null; }

// ---- Autofahrt: drei Spuren, von oben
function fahrt(s, dt, b) {
  s.snack = Math.max(0, s.snack - dt); s.wackel = Math.max(0, s.wackel - dt * 0.9); s.chaos = klemme(s.chaos + dt * (4.1 - level('kind:geduld') * 0.12)); s.strasse += dt * 170;
  const drift = s.wackel > 0 ? Math.sin(s.zeit * 6) * 50 : 0; s.auto = klemme(s.auto + (b.x * 125 + drift) * dt, -46, 46);
  s.naechstes -= dt; if (s.naechstes <= 0) { s.naechstes = 0.75 + Math.random() * 0.7; s.verkehr.push({ x: wahl([-38, 0, 38]), y: -190, v: 75 + Math.random() * 60, f: wahl(['#4f9fd8', '#ffc93c', '#ffffff', '#6bb04a', '#9277c9']), lkw: Math.random() < 0.25 }); }
  for (const v of s.verkehr) { v.y += v.v * dt; const l = v.lkw ? 40 : 28; if (!v.hit && Math.abs(v.x - s.auto) < 17 && Math.abs(v.y - 40) < l * 0.5 + 13) { v.hit = true; v.v = -60; s.chaos = klemme(s.chaos + 20); ton('hupe'); vibriere(70); melde('schlecht', 'Vollbremsung!', wahl(['„NOCH MAL!“', 'Die Reiswaffeln sind jetzt vorne.', 'Der Schnuller ist unter dem Bremspedal.']), 1500); } }
  s.verkehr = s.verkehr.filter((v) => v.y < 260 && v.y > -260);
  s.ruf -= dt; if (s.ruf <= 0) { s.ruf = 5 + Math.random() * 3; s.blase = { text: wahl(s.d.rufe), t: 2.6 }; s.chaos = klemme(s.chaos + 6); } if (s.blase && (s.blase.t -= dt) < 0) s.blase = null;
  ereignis(s);
}
