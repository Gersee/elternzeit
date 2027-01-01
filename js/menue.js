// Menü im Spiel: Skills von dir, Kind und Partner, das Album, Einstellungen.
import cfg from '../daten/einstellungen.js';
import skills from '../daten/skills.js';
import { kind as kindSkills, partner as partnerSkills } from '../daten/familie.js';
import { typen, eigenschaften } from '../daten/charaktere.js';
import { momente } from '../daten/herz.js';
import kapitel from '../daten/kapitel.js';
import { G, tqGeschafft, VORRAT, opt, optionenSpeichern, bekannt, fuelle } from './zustand.js';
import { el, oeffne, schliesse } from './ui.js';
import { skillZeile, konfetti } from './anzeigen.js';
import { stimmungText } from './beziehung.js';
import { iconEl } from './icons.js';
import { ton } from './ton.js';
import version from '../daten/version.js';

// Das Album: oben die geschafften Tagesquests, darunter die Herzmomente
function heldentat(q) {
  const v = G.S.siege[q.id], seite = el('div', { class: 'feier' }, el('div', { class: 'buehne' }, el('div', { class: 'strahlen', 'aria-hidden': 'true' }), iconEl(q.icon, 80)), el('p', {}, fuelle(q.album.text)), el('p', { class: 'orden' }, iconEl('stern', 24), el('span', {}, q.sieg.titel)),
    v ? el('p', { class: 'damals' }, fuelle(`{kind}: ${kapitel[v.stufe - 1].alter}. ${v.pannen ? `Unterwegs ${v.pannen === 1 ? 'einmal' : `${v.pannen}-mal`} unterbrochen. Trotzdem geschafft.` : 'Beim ersten Anlauf. Das glaubt dir niemand.'}`)) : null);
  return el('details', { class: 'tat', ontoggle: (e) => { seite.querySelector('.konfetti')?.remove(); if (e.target.open) { ton('level'); seite.append(konfetti(30)); } } }, el('summary', {}, iconEl(q.icon, 40), el('b', {}, fuelle(q.album.titel))), seite);
}
export function album() {
  const S = G.S, l = S.album.map((id) => momente.find((m) => m.id === id)).filter(Boolean), t = tqGeschafft();
  return el('div', { class: 'album' },
    el('h3', {}, 'Geschafft!'), t.length ? t.map(heldentat) : el('p', {}, 'Noch leer. Hier wird jede geschaffte Tagesquest gefeiert. Auch Duschen. Gerade Duschen.'),
    el('h3', {}, 'Herzmomente'), l.length ? l.map((m) => el('details', {}, el('summary', {}, iconEl(m.bild, 40), el('b', {}, fuelle(m.titel))), el('p', {}, fuelle(m.text)))) : el('p', {}, 'Noch leer. Sie kommen, wenn du sie am nötigsten hast.'));
}
export const versionZeile = () => el('p', { class: 'version' }, `Version ${version}`);
export function einstellungen(neuZeichnen) {
  const an = (feld, name) => el('div', { class: 'feld' }, el('span', {}, name), el('div', { class: 'wahl' }, [[true, 'An'], [false, 'Aus']].map(([v, t]) => el('button', { type: 'button', 'aria-pressed': String(opt[feld] === v), onclick: () => { opt[feld] = v; optionenSpeichern(); ton('klick'); neuZeichnen(); } }, t))));
  return el('div', { class: 'einst' }, an('ton', 'Geräusche'), an('musik', 'Musik'), an('wackeln', 'Vibration'), el('div', { class: 'feld' }, el('span', {}, 'Tempo'), el('div', { class: 'wahl' }, Object.entries(cfg.tempo).map(([k, t]) => el('button', { type: 'button', 'aria-pressed': String(opt.tempo === k), onclick: () => { opt.tempo = k; optionenSpeichern(); neuZeichnen(); } }, t.name)))));
}
// Einstellungen mitten im Spiel. Liefert 'zurueck' oder 'titel'. Auf Schauplätzen gibt es den Weg zum Titel nicht, dort wird nicht gespeichert.
export function spielEinstellungen(mitTitel = true) {
  return new Promise((fertig) => {
    const inhalt = el('div', {}), zu = (w) => { ton('klick'); schliesse(); fertig(w); }, zeichne = () => inhalt.replaceChildren(einstellungen(zeichne)); zeichne();
    oeffne(el('div', { class: 'dlg' }, el('header', {}, iconEl('zahnrad', 38), el('h2', { id: 'dlgtitel' }, 'Einstellungen')), inhalt, el('div', { class: 'optionen' }, mitTitel ? el('button', { class: 'knopf', type: 'button', onclick: () => zu('titel') }, 'Speichern und zum Titel') : null, el('button', { class: 'knopf haupt', type: 'button', onclick: () => zu('zurueck') }, 'Zurück')), versionZeile()), 'Einstellungen');
  });
}
export async function menue() { for (;;) { const w = await spielMenue(); if (w !== 'opt') return w; if (await spielEinstellungen() === 'titel') return 'titel'; } }
function spielMenue() { // liefert 'zurueck' oder 'opt'
  return new Promise((fertig) => {
    const S = G.S; let reiter = 'du'; const inhalt = el('div', {}), leiste = el('div', { class: 'reiter', role: 'tablist' }), zu = (w) => { schliesse(); fertig(w); };
    const TEILE = {
      du: ['Du', () => { const n = Object.keys(skills).length - S.bekannt.length; return el('div', { class: 'skills' }, el('h3', {}, 'Deine Fähigkeiten'), el('p', {}, `${typen[S.typ].name}. Vorräte: ${Object.entries(VORRAT).map(([k, [t]]) => `${S.inv[k]} ${t}`).join(', ')}.`), Object.entries(skills).filter(([k, s]) => bekannt(k) && !s.kraft).map(([k]) => skillZeile(k)), el('h3', {}, 'Elternkräfte'), el('p', {}, 'Steht in keinem Lebenslauf. Rettet jeden Tag.'), Object.keys(skills).filter((k) => skills[k].kraft).map((k) => bekannt(k) ? skillZeile(k) : el('p', { class: 'skillzeile' }, el('b', {}, '???'), ' Noch nicht entdeckt')), n ? el('p', {}, `${n} Skills schlummern noch in dir. Manche möchtest du vielleicht gar nicht kennen.`) : null); }],
      kind: [S.kind.name, () => el('div', { class: 'skills' }, S.eigen.slice(0, S.eigenBekannt).map((e) => el('p', {}, el('b', {}, eigenschaften[e].name), ' ' + eigenschaften[e].text)), Object.entries(kindSkills).map(([k]) => skillZeile('kind:' + k)))],
      partner: [S.partner.name, () => el('div', { class: 'skills' }, el('p', {}, fuelle('Trainierbar im Gespräch. Lob wirkt. Augenrollen nicht. Jeder Paarmoment trainiert euch beide und bringt {partner} auf Ideen.')), el('p', { class: 'zwei' }, iconEl('paar', 26), el('span', {}, fuelle(stimmungText()))), Object.entries(partnerSkills).map(([k]) => skillZeile('partner:' + k)))],
      album: ['Album', () => album()],
    };
    function zeichne() { leiste.replaceChildren(...Object.entries(TEILE).map(([k, [n]]) => el('button', { type: 'button', role: 'tab', 'aria-selected': String(k === reiter), onclick: () => { reiter = k; ton('klick'); zeichne(); } }, n))); inhalt.replaceChildren(TEILE[reiter][1]()); }
    zeichne(); oeffne(el('div', { class: 'dlg' }, leiste, inhalt, el('div', { class: 'optionen menueende' }, el('button', { class: 'knopf mitbild', type: 'button', onclick: () => { ton('klick'); zu('opt'); } }, iconEl('zahnrad', 26), 'Einstellungen'), el('button', { class: 'knopf haupt', type: 'button', onclick: () => zu('zurueck') }, 'Weiter geht’s'))), 'Menü');
  });
}
