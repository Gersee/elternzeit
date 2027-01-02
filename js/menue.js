// Menü im Spiel: Skills von dir, Kind und Partner, das Album, Einstellungen.
import cfg from '../daten/einstellungen.js';
import skills from '../daten/skills.js';
import { kind as kindSkills, partner as partnerSkills } from '../daten/familie.js';
import { typen, eigenschaften } from '../daten/charaktere.js';
import { momente } from '../daten/herz.js';
import kapitel from '../daten/kapitel.js';
import { G, tqGeschafft, VORRAT, opt, optionenSpeichern, bekannt, fuelle, level, hausgast } from './zustand.js';
import { el, oeffne, schliesse } from './ui.js';
import { skillZeile, konfetti } from './anzeigen.js';
import { stimmungText } from './beziehung.js';
import { iconEl } from './icons.js';
import { ton } from './ton.js';
import version from '../daten/version.js';
import { kinder, paare, phase, lage } from './kinder.js';
import { bande, phasen, wandelSatz, orden, ordenLeer } from '../daten/geschwister.js';
import { werte, rituale, motto as rat, band } from '../daten/familienwerte.js';
import { IDS, rang, rangName, summe, entlastung } from './familienwerte.js';
import { karte } from './hausgast.js';
import { figurEditor } from './figureditor.js';
import { alleQuests, folgeVon } from './quests.js';

// Das Album: oben die geschafften Tagesquests, darunter die Herzmomente
function heldentat(q) {
  const v = G.S.siege[q.id], seite = el('div', { class: 'feier' }, el('div', { class: 'buehne' }, el('div', { class: 'strahlen', 'aria-hidden': 'true' }), iconEl(q.icon, 80)), el('p', {}, fuelle(q.album.text)), el('p', { class: 'orden' }, iconEl('stern', 24), el('span', {}, q.sieg.titel)),
    v ? el('p', { class: 'damals' }, fuelle(`{kind}: ${kapitel[v.stufe - 1].alter}. ${v.pannen ? `Unterwegs ${v.pannen === 1 ? 'einmal' : `${v.pannen}-mal`} unterbrochen. Trotzdem geschafft.` : 'Beim ersten Anlauf. Das glaubt dir niemand.'}`)) : null);
  return el('details', { class: 'tat', ontoggle: (e) => { seite.querySelector('.konfetti')?.remove(); if (e.target.open) { ton('level'); seite.append(konfetti(30)); } } }, el('summary', {}, iconEl(q.icon, 40), el('b', {}, fuelle(q.album.titel))), seite);
}
// Eine erlebte absurde Situation: was verlangt wurde, wie es ausging und was es nach sich zog
function absurdes(id) {
  const S = G.S, q = alleQuests.get(id), [szene, wer] = S.ausgang[id] || [], alt = G.fokus; G.fokus = kinder()[wer] ? wer : 0;
  try { return el('details', {}, el('summary', {}, iconEl(q.icon, 40), el('b', {}, fuelle(q.titel))), el('p', {}, el('i', {}, fuelle(q.satz))), szene ? el('p', {}, fuelle(q.szenen[szene].text)) : null, szene ? el('p', {}, el('b', {}, 'Das Nachspiel: '), S.nachspiel.id === id ? 'Kommt noch.' : fuelle(folgeVon(id, szene)[0])) : null); } finally { G.fokus = alt; }
}
export function album() {
  const S = G.S, l = S.album.map((id) => momente.find((m) => m.id === id)).filter(Boolean), t = tqGeschafft();
  return el('div', { class: 'album' },
    el('h3', {}, 'Geschafft!'), t.length ? t.map(heldentat) : el('p', {}, 'Noch leer. Hier wird jede geschaffte Tagesquest gefeiert. Auch Duschen. Gerade Duschen.'),
    S.babys.length || S.orden.length ? [el('h3', {}, `Familienorden (${S.orden.length} von ${orden.length})`), ...(S.orden.length ? orden.filter((o) => S.orden.includes(o.id)).map((o) => el('details', {}, el('summary', {}, iconEl(o.icon, 40), el('b', {}, fuelle(o.titel))), el('p', {}, fuelle(o.text)))) : [el('p', {}, ordenLeer)])] : null,
    el('h3', {}, `Absurde Situationen (${S.absurd.length}${S.absurd.length > cfg.absurd.max ? '' : ` von höchstens ${cfg.absurd.max}`})`), S.absurd.length ? S.absurd.map(absurdes) : el('p', {}, 'Noch keine. Das ist die Ruhe, in der man noch glaubt, man könne Nein sagen.'),
    S.gast.stand === 2 ? [el('h3', {}, 'Der Tag Besuch'), el('details', {}, el('summary', {}, iconEl(hausgast().icon, 40), el('b', {}, hausgast().name)), el('p', {}, fuelle(hausgast().album)), karte(hausgast(), true))] : null,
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
// ---- Familie: die gemeinsamen Werte, ihr Nutzen und ihr Preis. Gibt es erst ab zwei Kindern
function familienTeil() {
  const S = G.S, r = rang(), next = band.raenge[r + 1], [, name, text] = rangName();
  return el('div', { class: 'skills familie' },
    el('div', { class: 'band' }, iconEl('haus', 44), el('div', {}, el('small', {}, 'Euer Familienband'), el('h3', {}, name), el('p', {}, text)), el('p', { class: 'bonus' }, r ? `Alles trägt sich leichter: Die Kinder brauchen ${Math.round((1 - entlastung()) * 100)} % weniger.` : 'Je stärker die drei Werte, desto leichter trägt sich der Alltag mit mehreren.', next ? ` Noch ${next[0] - summe()} Level bis „${next[1]}“.` : '')),
    el('div', { class: 'ritual' }, el('b', {}, wandelSatz), el('p', { class: 'plus' }, fuelle(lage().leichter)), el('p', { class: 'preis' }, fuelle(lage().schwerer))),
    el('p', { class: 'mottozeile' }, S.motto ? [el('b', {}, `Motto: ${rat.wahl[S.motto].name} `), `${rat.wahl[S.motto].plus}. Der Preis: ${rat.wahl[S.motto].preis}.`] : rat.leer),
    IDS.map((k) => { const id = 'bande:' + k, l = level(id), offen = rituale.filter((q) => q.von === k && l >= q.ab); return el('section', { class: 'wert ' + k }, el('div', { class: 'wertkopf' }, iconEl(werte[k].icon, 30), skillZeile(id)), el('b', {}, 'So förderst du das'), el('ul', {}, werte[k].fuer.map((t) => el('li', {}, fuelle(t)))), offen.length ? el('b', {}, 'Rituale') : null,
      offen.map((q) => el('div', { class: 'ritual' }, el('b', {}, q.name), el('p', {}, fuelle(q.text)), el('p', { class: 'plus' }, fuelle(q.plus)), el('p', { class: 'preis' }, `Preis: ${fuelle(q.preis)}`)))); }),
    el('h3', {}, 'Wer mit wem'), paare().map(([a, b]) => { const p = phase(a, b), q = phasen[p - 1]; return el('p', {}, el('b', {}, `${a.name} und ${b.name}: ${q ? q.name : 'Noch zu klein'}. `), q ? q.text.replaceAll('{gross}', a.name).replaceAll('{klein}', b.name) : 'Sie nehmen sich zur Kenntnis.', phasen[p] ? ` Als Nächstes: ${phasen[p].name}, wenn ${b.name} ${phasen[p].ab} Monate alt ist.` : ''); }));
}
export async function menue(start) { for (;;) { const w = await spielMenue(start); if (w?.gestalte) { const q = w.gestalte; Object.assign(q.figur, await figurEditor({ titel: q.name, text: q.alter, figur: { ...q.figur } })); if (q.b) q.b.gestaltet = true; start = 'kind' + q.nr; continue; } if (w !== 'opt') return w; if (await spielEinstellungen() === 'titel') return 'titel'; } }
function spielMenue(start = 'du') { // liefert 'zurueck', 'opt' oder { gestalte: Kind }
  return new Promise((fertig) => {
    const S = G.S; let reiter = start; const inhalt = el('div', {}), leiste = el('div', { class: 'reiter', role: 'tablist' }), zu = (w) => { schliesse(); fertig(w); };
    const TEILE = {
      du: ['Du', () => { const n = Object.keys(skills).length - S.bekannt.length; return el('div', { class: 'skills' }, el('h3', {}, 'Deine Fähigkeiten'), el('p', {}, `${typen[S.typ].name}. Vorräte: ${Object.entries(VORRAT).map(([k, [t]]) => `${S.inv[k]} ${t}`).join(', ')}.`), Object.entries(skills).filter(([k, s]) => bekannt(k) && !s.kraft).map(([k]) => skillZeile(k)), el('h3', {}, 'Elternkräfte'), el('p', {}, 'Steht in keinem Lebenslauf. Rettet jeden Tag.'), Object.keys(skills).filter((k) => skills[k].kraft).map((k) => bekannt(k) ? skillZeile(k) : el('p', { class: 'skillzeile' }, el('b', {}, '???'), ' Noch nicht entdeckt')), n ? el('p', {}, `${n} Skills schlummern noch in dir. Manche möchtest du vielleicht gar nicht kennen.`) : null); }],
      ...(S.babys.length ? { familie: ['Familie', familienTeil] } : {}),
      ...Object.fromEntries(kinder().map((q) => ['kind' + q.nr, [q.name, () => el('div', { class: 'skills' }, el('p', {}, `${q.alter}.`), (q.nr ? q.eigen : S.eigen.slice(0, S.eigenBekannt)).map((e) => el('p', {}, el('b', {}, eigenschaften[e].name), ' ' + eigenschaften[e].text)), el('button', { class: 'knopf', type: 'button', onclick: () => { ton('klick'); zu({ gestalte: q }); } }, 'Name und Aussehen ändern'), Object.keys(kindSkills).map((k) => skillZeile(`kind${q.nr}:${k}`)))]])),
      partner: [S.partner.name, () => el('div', { class: 'skills' }, el('p', {}, fuelle('Trainierbar im Gespräch. Lob wirkt. Augenrollen nicht. Jeder Paarmoment trainiert euch beide und bringt {partner} auf Ideen.')), el('p', { class: 'zwei' }, iconEl('paar', 26), el('span', {}, fuelle(stimmungText()))), Object.entries(partnerSkills).map(([k]) => skillZeile('partner:' + k)))],
      album: ['Album', () => album()],
    };
    function zeichne() { leiste.replaceChildren(...Object.entries(TEILE).map(([k, [n]]) => el('button', { type: 'button', role: 'tab', 'aria-selected': String(k === reiter), onclick: () => { reiter = k; ton('klick'); zeichne(); } }, n))); inhalt.replaceChildren(TEILE[reiter][1]()); }
    zeichne(); oeffne(el('div', { class: 'dlg' }, leiste, inhalt, el('div', { class: 'optionen menueende' }, el('button', { class: 'knopf mitbild', type: 'button', onclick: () => { ton('klick'); zu('opt'); } }, iconEl('zahnrad', 26), 'Einstellungen'), el('button', { class: 'knopf haupt', type: 'button', onclick: () => zu('zurueck') }, 'Weiter geht’s'))), 'Menü');
  });
}
