// Einstieg: Titelbild, Figuren gestalten, Spiel starten.
import skills from '../daten/skills.js';
import { typen, startpunkte, kindernamen } from '../daten/charaktere.js';
import { G, optionenLaden, neu, laden, loeschen, sicherungen, zurueckholen, unlesbar, saubereFigur, wahl, tagDaten } from './zustand.js';
import { $, el, schirm, schirmWeg, dialog } from './ui.js';
import { figur } from './figuren.js';
import { eingabeStart } from './eingabe.js';
import { tonBereit, ton, musik } from './ton.js';
import { iconEl } from './icons.js';
import { intro } from './intro.js';
import lizenzen from '../daten/lizenzen.js';
import { spiele, verlasse, zeigeTq } from './spiel.js';
import { menue, einstellungen, spielEinstellungen, versionZeile } from './menue.js';
import { zeigeBedarf } from './anzeigen.js';
import { M } from './karte.js';
import { updateWache } from './aktualisieren.js';
import { alsApp } from './geraet.js';
import { zeigeHinweis, hinweisBeimStart, speicherSchuetzen } from './installieren.js';

const HAUT = ['#f9dcc0', '#f2c49b', '#d9a071', '#b57b50', '#8d5a3b', '#5f3b28'], HAAR = ['#e8c069', '#c9873f', '#a63f24', '#6b4226', '#2b2230', '#b9bec4', '#d66a9c'], OBEN = ['#3d7ea6', '#4d8f35', '#d63f45', '#ffc93c', '#9277c9', '#f58b3c', '#4fb3bf', '#3a3a48'], HOSE = ['#3b4a63', '#5a4a3a', '#2f5147', '#6d5a78', '#22262e'];
const FRISUR = { kurz: 'Kurz', lang: 'Lang', dutt: 'Dutt', locken: 'Locken', glatze: 'Glatze' }, NAMEN = [['Anna', 'Lena', 'Aylin', 'Sofia', 'Marie', 'Jana'], ['Tom', 'Jonas', 'Emre', 'Paul', 'David', 'Felix']];
const zufallsFigur = (w) => ({ trinkt: wahl(['kaffee', 'tee']), name: wahl(NAMEN[w ? 0 : 1]), w, haut: wahl(HAUT), haar: wahl(HAAR.slice(0, 5)), frisur: w ? wahl(['lang', 'dutt', 'locken', 'kurz']) : wahl(['kurz', 'locken', 'kurz', 'glatze']), oben: wahl(OBEN), hose: wahl(HOSE), bart: !w && Math.random() < 0.45 });
const zufallsKind = (a, b) => ({ name: wahl(kindernamen), w: Math.random() < 0.5, haut: wahl([a, b]).haut, haar: wahl([a, b]).haar, frisur: wahl(['kurz', 'lang', 'locken']), oben: wahl(OBEN.slice(0, 7)), hose: wahl(HOSE), bart: false });
const malen = (c, f, o) => { const x = c.getContext('2d'); x.clearRect(0, 0, 24, 32); x.drawImage(figur(f, 0, 0, o), 0, 0); };

function titelbild(c) { // kleine Straßenszene: Familie läuft, Auto fährt
  const x = c.getContext('2d'); let an = true, t = 0, t0 = performance.now(); const a = zufallsFigur(true), b = zufallsFigur(false), k = { ...zufallsKind(a, b) };
  const bild = (j) => {
    if (!an || !c.isConnected) return; t += Math.min(0.05, (j - t0) / 1000); t0 = j; const d = Math.min(2, devicePixelRatio || 1), w = Math.round(innerWidth * d), h = Math.round(innerHeight * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const z = Math.max(1, Math.round(Math.min(w / 180, h / 200))), B = w / z, H = h / z, m = Math.round(H * 0.4), p = (q, r, e, f, g) => { x.fillStyle = g; x.fillRect(Math.round(q), Math.round(r), Math.ceil(e), Math.ceil(f)); }; x.setTransform(z, 0, 0, z, 0, 0); x.imageSmoothingEnabled = false;
    ['#5f86b8', '#86a7cc', '#f0b98d', '#ffd58a'].forEach((f, i) => p(0, i * m / 4, B, m / 4 + 1, f)); p(B * 0.72, m * 0.52, 26, 26, '#fff0b5'); p(B * 0.72 - 3, m * 0.52 + 4, 32, 18, '#fff0b5');
    const HF = ['#e5706b', '#f4ead2', '#ffe08a', '#9fd3c7', '#f7d9c4']; for (let i = 0; i * 40 < B; i++) { const g = 34 + (i * 17) % 30; p(i * 40, m - g, 37, g, HF[i % 5]); p(i * 40 - 1, m - g - 4, 39, 6, '#6b4226'); for (let q = 0; q < 2; q++) for (let r = 0; r * 15 + 20 < g; r++) p(i * 40 + 7 + q * 15, m - g + 8 + r * 15, 8, 8, (i * 3 + q + r) % 4 ? '#cfe9ec' : '#ffe08a'); }
    p(0, m, B, 26, '#d9d3c3'); for (let i = 0; i < B; i += 16) p(i, m, 1, 26, '#c8c1ae'); p(0, m + 26, B, 3, '#b3ac9a'); p(0, m + 29, B, H, '#6f7781'); for (let i = -((t * 0) % 28); i < B; i += 28) p(i, m + 62, 14, 2, '#f0ebdd');
    M.auto('#4f9fd8')(x, Math.round((t * 42) % (B + 90) - 60), m + 38);
    const gx = (t * 17) % (B + 130) - 60, s = (v) => [0, 1, 0, 2][Math.floor(t * v) % 4]; x.drawImage(figur(a, 3, s(6), {}), Math.round(gx), m - 9); x.drawImage(figur(b, 3, s(6.6), {}), Math.round(gx + 34), m - 9); const lauf = Math.abs(Math.sin(t * 7)) * 5; x.drawImage(figur(k, 3, s(10), { groesse: 2 }), Math.round(gx + 60 + Math.sin(t * 0.9) * 22), m - 8 - lauf);
    if (t % 3 < 1.6) x.drawImage(iconEl('herz', 10), Math.round(gx + 64 + Math.sin(t * 0.9) * 22), Math.round(m - 10 - (t % 3) * 12), 10, 10);
    requestAnimationFrame(bild);
  };
  requestAnimationFrame(bild); return () => { an = false; };
}
function titel() {
  const alt = laden(), c = el('canvas', { class: 'titelbild', 'aria-hidden': 'true' }), los = (f) => () => { tonBereit(); ton('klick'); halt(); f(); };
  G.S = null; schirm(el('div', {}, c, el('div', { class: 'seite titel' }, el('h1', {}, 'Elternzeit'), el('p', {}, 'Absurd anstrengend. Absolut wunderbar.'), unlesbar() ? el('p', { class: 'hinweiszeile', role: 'status' }, alt ? 'Dein letzter Spielstand ließ sich nicht öffnen. „Fortsetzen“ nimmt die letzte Sicherung, der andere Stand bleibt aufgehoben.' : 'Dein Spielstand lässt sich mit dieser Version nicht öffnen. Er bleibt auf diesem Gerät aufgehoben, auch wenn du neu anfängst.') : null, el('div', { class: 'optionen' },
    alt ? el('button', { class: 'knopf haupt', type: 'button', onclick: los(() => { G.S = alt; G.kapitel = tagDaten(alt); schirmWeg(); starten(); }) }, 'Fortsetzen', el('small', {}, `${alt.kind.name}, ${tagDaten(alt).alter}`)) : null,
    el('button', { class: alt ? 'knopf' : 'knopf haupt', type: 'button', onclick: los(async () => { if (alt && !await dialog({ titel: 'Wirklich neu starten?', text: `Der Spielstand mit ${alt.kind.name} wird durch die neue Familie ersetzt. Das lässt sich nicht rückgängig machen.`, optionen: [{ text: 'Abbrechen' }, { text: 'Ja, neu starten' }] })) return titel(); editor(); }) }, alt ? 'Neu starten' : 'Eltern werden'),
    el('button', { class: 'knopf', type: 'button', onclick: los(optionenSeite) }, 'Einstellungen')), versionZeile()), el('button', { class: 'knopf lizenzknopf', type: 'button', onclick: los(lizenzSeite) }, 'Lizenzen')));
  const halt = titelbild(c);
}
// Lizenzhinweise: Liste aus daten/lizenzen.js, der volle Text kommt beim Aufklappen aus der mitgelieferten Datei
function lizenzSeite() {
  const volltext = (l) => { const t = el('pre', { tabindex: 0, 'aria-label': `Lizenztext ${l.name}` }, 'Lädt …'); let da = false; return el('details', { ontoggle: async (e) => { if (!e.target.open || da) return; da = true; try { const r = await fetch(l.text); if (!r.ok) throw new Error(r.status); t.textContent = await r.text(); } catch { da = false; t.textContent = `Gerade nicht ladbar. Der Text liegt hier: ${l.text}`; } } }, el('summary', {}, 'Lizenztext anzeigen'), t); };
  schirm(el('div', { class: 'seite' }, el('h1', {}, 'Lizenzen'), el('div', { class: 'bogen lizenzen' }, el('p', {}, 'Dieses Spiel nutzt Open-Source-Schriften. Danke an alle, die daran gearbeitet haben!'),
    lizenzen.map((l) => el('section', {}, el('h2', {}, l.name), el('p', {}, `${l.art}. ${l.rechte}.`), el('p', {}, `Lizenz: ${l.lizenz}`), el('p', {}, el('a', { href: l.quelle, target: '_blank', rel: 'noopener noreferrer' }, 'Zur Quelle')), volltext(l))),
    el('p', {}, 'Das Spiel selbst steht unter der MIT-Lizenz. Copyright (c) 2026 Gersee. ', el('a', { href: 'https://github.com/Gersee/elternzeit/blob/main/LICENSE', target: '_blank', rel: 'noopener noreferrer' }, 'Zur MIT-Lizenz')), el('p', {}, 'Weitere fremde Bibliotheken sind nicht enthalten.')), el('div', { class: 'reihe' }, el('button', { class: 'knopf haupt', type: 'button', onclick: titel }, 'Zurück'))));
}
// Sicherungen entstehen von allein, bevor eine neue Version einen Spielstand zum ersten Mal überschreibt
function sicherungsTeil() {
  const l = sicherungen(); if (!l.length) return null;
  const hole = async (s) => { if (await dialog({ titel: 'Sicherung zurückholen?', text: 'Dein jetziger Spielstand wird dafür selbst zur Sicherung. Du kannst also wieder zurück. Im echten Leben undenkbar.', optionen: [{ text: 'Abbrechen' }, { text: 'Zurückholen' }] }) !== 1) return optionenSeite(); if (zurueckholen(s.stand)) return titel(); await dialog({ titel: 'Hat nicht geklappt', text: 'Der Browser lässt gerade kein Speichern zu. Dein Spielstand ist unverändert.' }); optionenSeite(); };
  return el('div', { class: 'bogen' }, el('h2', {}, 'Sicherungen'), el('p', {}, 'Vor jedem Update hebt das Spiel deinen Stand auf. Hier holst du ihn zurück.'), el('div', { class: 'optionen' }, l.map((s) => el('button', { class: 'knopf', type: 'button', onclick: () => hole(s) }, `${s.S.kind.name}, ${tagDaten(s.S).alter}`, el('small', {}, `${s.version ? `Version ${s.version}` : 'Vor Version 1.6.0'}, gesichert am ${new Date(s.zeit).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })}`)))));
}
function optionenSeite() { schirm(el('div', { class: 'seite' }, el('h1', {}, 'Einstellungen'), el('div', { class: 'bogen' }, einstellungen(optionenSeite)), sicherungsTeil(), el('div', { class: 'reihe' }, el('button', { class: 'knopf haupt', type: 'button', onclick: titel }, 'Zurück'), alsApp() ? null : el('button', { class: 'knopf', type: 'button', onclick: () => zeigeHinweis() }, 'Spielstand sichern'), laden() || unlesbar() || sicherungen().length ? el('button', { class: 'knopf', type: 'button', onclick: async () => { if (!await dialog({ titel: 'Spielstand löschen?', text: 'Auch alle Sicherungen werden gelöscht. Das lässt sich nicht rückgängig machen. Im Gegensatz zu Fingerfarbe. Nein, doch, genauso.', optionen: [{ text: 'Löschen' }, { text: 'Behalten' }] })) loeschen(true); optionenSeite(); } }, 'Spielstand löschen') : null), versionZeile())); }

function editor() {
  const ichW = Math.random() < 0.5, D = { ich: zufallsFigur(ichW), partner: zufallsFigur(!ichW), typ: wahl(Object.keys(typen)), punkte: {} }; D.kind = zufallsKind(D.ich, D.partner);
  const sicht = Object.keys(skills).filter((k) => skills[k].sichtbar); let seite = 0;
  const FOLGE = [['ich', 'Wer bist du?', 'Ausgeschlafen. Ein letztes Mal.'], ['partner', 'Mit wem?', 'Ihr werdet euch oft im Flur begegnen.'], ['kind', 'Und das wird euer Kind', 'Aussehen: planbar. Der Rest wird ausgelost.'], ['typ', 'Was für ein Elternteil wirst du?', 'Vermutlich ein müdes. Aber darüber hinaus?']];
  const wuerfel = (w) => { if (w === 'ich' || w === 'partner') D[w] = zufallsFigur(w === 'ich' ? D.ich.w : D.partner.w); else if (w === 'kind') D.kind = zufallsKind(D.ich, D.partner); else { D.typ = wahl(Object.keys(typen)); D.punkte = {}; for (let i = 0; i < startpunkte; i++) { const k = wahl(sicht); D.punkte[k] = (D.punkte[k] || 0) + 1; } } };
  const fertig = async () => { neu(saubereFigur(D.ich), saubereFigur(D.partner), saubereFigur(D.kind), { typ: D.typ, punkte: D.punkte }); G.kapitel = tagDaten(); await intro(); starten(); };
  const zeichne = () => {
    const [w, t, u] = FOLGE[seite], f = D[w], knoepfe = el('div', { class: 'reihe unten' }, el('button', { class: 'knopf', type: 'button', onclick: () => (seite ? (seite--, zeichne()) : titel()) }, 'Zurück'), el('button', { class: 'knopf', type: 'button', onclick: () => { wuerfel(w); ton('klick'); zeichne(); } }, 'Zufall'), el('button', { class: 'knopf haupt', type: 'button', onclick: () => { ton('klick'); if (++seite >= FOLGE.length) fertig(); else zeichne(); } }, seite === 3 ? 'Es geht los' : 'Weiter'));
    let mitte;
    if (w === 'typ') { const rest = startpunkte - Object.values(D.punkte).reduce((a, b) => a + b, 0), grund = (k) => typen[D.typ].skills[k] ?? 1;
      mitte = el('div', { class: 'bogen' }, el('div', { class: 'typen' }, Object.entries(typen).map(([k, q]) => el('button', { class: 'knopf', type: 'button', 'aria-pressed': String(D.typ === k), onclick: () => { D.typ = k; zeichne(); } }, q.name, el('small', {}, q.text)))), el('p', {}, rest ? `Noch ${rest} ${rest === 1 ? 'Punkt' : 'Punkte'} aus dem Geburtsvorbereitungskurs verteilen:` : 'Alles verteilt. Mehr wusste der Kurs auch nicht.'), sicht.map((k) => el('div', { class: 'punktzeile' }, el('b', {}, skills[k].name), el('span', {}, `Level ${Math.min(6, grund(k) + (D.punkte[k] || 0))}`), el('button', { class: 'knopf', type: 'button', 'aria-label': `${skills[k].name} weniger`, disabled: !D.punkte[k], onclick: () => { D.punkte[k]--; zeichne(); } }, '−'), el('button', { class: 'knopf', type: 'button', 'aria-label': `${skills[k].name} mehr`, disabled: !rest || grund(k) + (D.punkte[k] || 0) >= 6, onclick: () => { D.punkte[k] = (D.punkte[k] || 0) + 1; zeichne(); } }, '+')))); }
    else {
      const c = el('canvas', { width: 24, height: 32, role: 'img', 'aria-label': 'Vorschau' }), o = { groesse: w === 'kind' ? 3 : 0 }; malen(c, f, o);
      const farben = (n, feld, l) => el('div', { class: 'feld' }, el('span', {}, n), el('div', { class: 'farben' }, l.map((q, i) => { const b = el('button', { type: 'button', 'aria-label': `${n} ${i + 1}`, 'aria-pressed': String(f[feld] === q), onclick: () => { f[feld] = q; zeichne(); } }); b.style.background = q; return b; })));
      const wahlen = (n, feld, l) => el('div', { class: 'feld' }, el('span', {}, n), el('div', { class: 'wahl' }, l.map(([v, q]) => el('button', { type: 'button', 'aria-pressed': String(f[feld] === v), onclick: () => { f[feld] = v; if (feld === 'w' && w !== 'kind') { if (NAMEN.flat().includes(f.name)) f.name = wahl(NAMEN[v ? 0 : 1]); if (v) f.bart = false; } zeichne(); } }, q))));
      const name = el('input', { value: f.name, maxlength: 14, autocomplete: 'off', oninput: (e) => { f.name = e.target.value; } });
      mitte = el('div', { class: 'bogen' }, el('div', { class: 'figurwahl' }, c, el('div', { class: 'skills' }, el('label', { class: 'feld' }, el('span', {}, 'Name'), name), w === 'kind' ? null : wahlen(w === 'ich' ? 'Ich bin' : 'Das ist', 'w', [[true, 'Mama'], [false, 'Papa']]))), w === 'ich' ? wahlen('Ohne das geht morgens nichts', 'trinkt', [['kaffee', 'Kaffee'], ['tee', 'Tee']]) : null, wahlen('Frisur', 'frisur', Object.entries(FRISUR).filter(([k]) => w !== 'kind' || k !== 'glatze')), farben('Haarfarbe', 'haar', HAAR), farben('Haut', 'haut', HAUT), farben('Oberteil', 'oben', OBEN), farben('Hose', 'hose', HOSE), w !== 'kind' && !f.w ? wahlen('Bart', 'bart', [[true, 'Ja'], [false, 'Nein']]) : null);
    }
    const oben = $('schirm').scrollTop, gleich = zeichne.letzte === seite; schirm(el('div', { class: 'seite editor' }, el('div', {}, el('h2', {}, t), el('p', {}, u)), mitte, knoepfe)); if (gleich) $('schirm').scrollTop = oben; zeichne.letzte = seite;
  };
  zeichne();
}
async function starten() { speicherSchuetzen(); const wie = await spiele(); if (wie === 'ende') loeschen(); titel(); }

optionenLaden(); eingabeStart($('welt'), $('stick'));
addEventListener('pointerdown', tonBereit); addEventListener('keydown', tonBereit);
$('beduerfnisse').onclick = (e) => { const b = e.target.closest('[data-b]'); if (b) zeigeBedarf('ich', b.dataset.b); };
$('kindleiste').onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) zeigeBedarf(b.dataset.wer, b.dataset.k); };
$('tq').onclick = () => zeigeTq();
$('herz').onclick = () => zeigeBedarf('herz');
$('menue').onclick = async () => { if (G.halt) return; tonBereit(); if (G.schau) return void await spielEinstellungen(false); if (await menue() === 'titel') verlasse(); };
titel(); hinweisBeimStart(); updateWache();
