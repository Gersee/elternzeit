// Minispiele. Jedes liefert true (geschafft) oder false. lvl = Skill-Level (1-10), schwer = Zuschlag.
// Wie stark ein Level wirkt, steht in js/wirkung.js. hinweis = Zeile, warum es gerade schwerer ist, wandert = grüner Bereich bewegt sich.
//   zeitpunkt   Zeiger im grünen Bereich stoppen            { schritte: ['Text', ...] }
//   takt        abwechselnd links und rechts im Rhythmus    {}
//   merken      Reihenfolge ansehen und nachtippen           { symbole: [4 Icon-Namen] }
//   schleichen  gedrückt halten, bei offenen Augen loslassen { text }
//   zaehne, loeffel, anziehen, tesafilm   mit dem Finger, siehe handspiele.js
//   querbett    alle ins Bett drehen und schieben            { kinder: [Nummern] }, siehe querbett.js
//   lachen, kiste, leiser, guckmal, unddann   Quatsch, Aufräumen, Wut, Kasse, Gutenachtgeschichte, siehe chaosspiele.js
//   burg, schneeball, rodeln   nur an besonderen Orten, siehe draussenspiele.js
//   stiefel, psst, glas, strophen, monster, kette, turm   nur an einem Ort, siehe drinnenspiele.js
//   auge, schlange, sehen, zootier, tauchen   nur an einem Ort, siehe unterwegsspiele.js
//   formular    knifflige Fragen auf Zeit                    { satz: Name aus daten/formulare.js }
import formulare from '../daten/formulare.js';
import { el, oeffne, schliesse, warte } from './ui.js';
import { iconEl } from './icons.js';
import { ton, vibriere } from './ton.js';
import { G, klemme, fuelle } from './zustand.js';
import { pauseKnopf } from './pause.js';
import { HAND, flaeche } from './handspiele.js';
import { querbett } from './querbett.js';
import { CHAOS, unddann } from './chaosspiele.js';
import { DRAUSSEN } from './draussenspiele.js';
import { DRINNEN } from './drinnenspiele.js';
import { UNTERWEGS } from './unterwegsspiele.js';
import { werte } from './wirkung.js';
import { spielKopf, setzeSpielKopf } from './ui.js';

const mischen = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
function buehne(titel, ...teile) { const b = el('div', { class: 'spiel', tabindex: -1, autofocus: true }, el('h2', {}, titel), pauseKnopf(), spielKopf(), ...teile); oeffne(b, titel); return b; }
const punkte = (n) => { const e = Array.from({ length: n }, () => el('i')); return [el('div', { class: 'punkte' }, e), e]; };
async function schluss(info, ok) { info.textContent = ok ? 'Geschafft!' : 'Daneben!'; ton(ok ? 'gut' : 'schlecht'); vibriere(ok ? 20 : 80); await warte(650); schliesse(); return ok; }
// Bildschleife, die Tabwechsel abfängt
function schleife(f) { let an = true, t0 = performance.now(); const g = (t) => { if (!an) return; const dt = Math.min(0.05, (t - t0) / 1000); t0 = t; if (!G.pausiert) f(dt); requestAnimationFrame(g); }; requestAnimationFrame(g); return () => { an = false; }; }
const taste = (f) => { const h = (e) => { if ((e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') && !e.repeat) { e.preventDefault(); f(e); } }; document.addEventListener('keydown', h, true); return () => document.removeEventListener('keydown', h, true); };

const SPIELE = {
  zeitpunkt(titel, o, lvl, schwer) {
    return new Promise((fertig) => {
      const alle = o.schritte, n = Math.max(2, alle.length - (lvl >= 4) - (lvl >= 7)), schritte = alle.slice(0, n), { breite, tempo } = werte.zeitpunkt(lvl, schwer), plus = (1 - werte.zeitpunkt(1, schwer).breite / breite) * 50;
      const zone = el('div', { class: 'zone' }, el('i'), el('i')), zeiger = el('div', { class: 'zeiger' }), info = el('p', { class: 'info' }), [pb, pe] = punkte(n), knopf = el('button', { class: 'drueck', type: 'button' }, 'Jetzt!');
      buehne(titel, info, el('div', { class: 'schiene' }, zone, zeiger), pb, knopf);
      let i = 0, fehler = 0, x = 0, r = 1, za = 0, aus = false;
      const neu = () => { za = 5 + Math.random() * (90 - breite); zone.style.left = za + '%'; zone.style.width = breite + '%'; info.textContent = schritte[i]; };
      for (const q of zone.children) q.style.width = plus + '%'; // heller Rand: so viel bringt dein Level
      neu(); let wr = 1;
      const stopp = schleife((dt) => { if (o.wandert) { za += wr * dt * 17; if (za > 97 - breite) wr = -1; if (za < 3) wr = 1; zone.style.left = za + '%'; } x += r * dt * (tempo + i * 10); if (x > 100) { x = 100; r = -1; } if (x < 0) { x = 0; r = 1; } zeiger.style.left = x + '%'; });
      const druck = async (e) => {
        e.preventDefault(); if (aus) return;
        if (x >= za - 1 && x <= za + breite + 1) { pe[i++].className = 'an'; ton('treffer'); vibriere(10); } else { fehler++; ton('daneben'); vibriere(50); info.textContent = fehler < 2 ? 'Knapp vorbei. Noch ein Versuch!' : ''; if (fehler < 2) return; }
        if (i >= n || fehler >= 2) { aus = true; stopp(); ab(); fertig(await schluss(info, i >= n)); } else neu();
      };
      const ab = taste(druck); knopf.addEventListener('pointerdown', druck); knopf.focus();
    });
  },
  takt(titel, o, lvl, schwer) {
    return new Promise((fertig) => {
      const { schritte: n, fenster } = werte.takt(lvl, schwer), info = el('p', { class: 'info' }, 'Wiegen: immer die gelbe Seite drücken'), band = el('b'), [pb, pe] = punkte(n);
      const k = [el('button', { class: 'drueck', type: 'button', 'aria-label': 'Links' }, 'Links'), el('button', { class: 'drueck', type: 'button', 'aria-label': 'Rechts' }, 'Rechts')];
      buehne(titel, info, pb, el('div', { class: 'uhrband' }, band), el('div', { class: 'zwei' }, k));
      let i = 0, seite = Math.random() < 0.5 ? 0 : 1, rest = 1.6, fehler = 0, aus = false;
      const zeig = () => k.forEach((b, j) => b.classList.toggle('jetzt', j === seite)); zeig();
      const weiter = async (ok) => {
        if (aus) return; pe[i++].className = ok ? 'an' : 'aus'; ton(ok ? 'treffer' : 'daneben'); if (!ok) { fehler++; vibriere(50); }
        if (fehler > 2 || i >= n) { aus = true; stopp(); document.removeEventListener('keydown', h, true); fertig(await schluss(info, fehler <= 2)); return; }
        seite = Math.random() < 0.75 ? 1 - seite : seite; rest = fenster; k.forEach((b) => b.classList.remove('jetzt')); setTimeout(zeig, 60);
      };
      const stopp = schleife((dt) => { if (aus) return; rest -= dt; band.style.width = klemme(rest / fenster * 100) + '%'; if (rest <= 0) weiter(false); });
      const h = (e) => { const s = ['ArrowLeft', 'KeyA'].includes(e.code) ? 0 : ['ArrowRight', 'KeyD'].includes(e.code) ? 1 : -1; if (s >= 0 && !e.repeat) { e.preventDefault(); weiter(s === seite); } };
      document.addEventListener('keydown', h, true); k.forEach((b, j) => b.addEventListener('pointerdown', (e) => { e.preventDefault(); weiter(j === seite); }));
    });
  },
  merken(titel, o, lvl, schwer) {
    return new Promise(async (fertig) => {
      const { anzahl: n, zeigen } = werte.merken(lvl, schwer), folge = Array.from({ length: n }, () => Math.floor(Math.random() * 4)), info = el('p', { class: 'info' }, 'Reihenfolge merken …'), [pb, pe] = punkte(n);
      for (let i = 2; i < n; i++) if (folge[i] === folge[i - 1] && folge[i] === folge[i - 2]) folge[i] = (folge[i] + 1) % 4;
      let i = 0, bereit = false;
      const k = o.symbole.map((s, j) => el('button', { type: 'button', 'aria-label': s, onpointerdown: (e) => { e.preventDefault(); tipp(j); } }, iconEl(s, 52)));
      buehne(titel, info, el('div', { class: 'symbole' }, k), pb);
      const blitz = async (j, kl, ms) => { k[j].classList.add(kl); await warte(ms); k[j].classList.remove(kl); };
      const h = (e) => { const j = '1234'.indexOf(e.key); if (j >= 0 && !e.repeat) { e.preventDefault(); tipp(j); } };
      document.addEventListener('keydown', h, true);
      async function tipp(j) {
        if (!bereit) return;
        const ok = j === folge[i]; blitz(j, ok ? 'an' : 'falsch', 160); ton(ok ? 'treffer' : 'daneben');
        if (ok) pe[i++].className = 'an';
        if (!ok || i >= n) { bereit = false; document.removeEventListener('keydown', h, true); fertig(await schluss(info, ok)); }
      }
      await warte(500); for (const j of folge) { ton('klick'); await blitz(j, 'an', zeigen); await warte(130); }
      info.textContent = 'Jetzt du!'; bereit = true;
    });
  },
  schleichen(titel, o, lvl, schwer) {
    return new Promise((fertig) => {
      const info = el('p', { class: 'info' }, o.text || 'Halten zum Schleichen. Bei „Augen auf“ sofort loslassen!'), auge = el('div', { class: 'auge' }, 'z z z'), weg = el('b'), [pb, pe] = punkte(2), knopf = el('button', { class: 'drueck', type: 'button' }, 'Schleichen');
      buehne(titel, info, auge, el('div', { class: 'uhrband' }, weg), pb, knopf); weg.style.background = '#4d8f35';
      const w = werte.schleichen(lvl, schwer); let halt = false, strecke = 0, phase = 'schlaf', t = 1.2 + Math.random(), fehler = 0, aus = false, gnade = 0;
      const setz = (p, text, s) => { phase = p; auge.className = 'auge ' + p; auge.textContent = text; t = s; };
      const stopp = schleife(async (dt) => {
        if (aus) return; t -= dt; gnade -= dt;
        if (halt) strecke += dt * w.tempo; weg.style.width = klemme(strecke) + '%';
        if (t <= 0) { if (phase === 'schlaf') setz('gleich', 'Hm?', w.warnung); else if (phase === 'gleich') setz('wach', 'Augen auf!', 0.7 + Math.random() * 0.7); else setz('schlaf', 'z z z', 0.8 + Math.random() * 1.6); }
        if (phase === 'wach' && halt && gnade <= 0) { pe[fehler++].className = 'aus'; ton('daneben'); vibriere(60); gnade = 0.9; strecke = Math.max(0, strecke - 12); }
        if (strecke >= 100 || fehler >= 2) { aus = true; stopp(); ab(); fertig(await schluss(info, strecke >= 100)); }
      });
      const an = (e) => { e.preventDefault(); halt = true; }, los = () => { halt = false; };
      const td = (e) => { if (['Space', 'Enter', 'KeyE'].includes(e.code)) { e.preventDefault(); halt = true; } }, tu = () => los();
      knopf.addEventListener('pointerdown', an); addEventListener('pointerup', los); addEventListener('pointercancel', los); document.addEventListener('keydown', td, true); document.addEventListener('keyup', tu, true);
      const ab = () => { removeEventListener('pointerup', los); removeEventListener('pointercancel', los); document.removeEventListener('keydown', td, true); document.removeEventListener('keyup', tu, true); };
      knopf.focus();
    });
  },
  formular(titel, o, lvl, schwer) {
    return new Promise((fertig) => {
      const n = 4, fragen = mischen(formulare[o.satz]).slice(0, n), info = el('p', { class: 'info' }, 'Zwei Fehler, und der Antrag geht zurück'), frage = el('div', { class: 'formular' }), band = el('b'), antworten = el('div', { class: 'optionen' }), [pb, pe] = punkte(n), { zeit } = werte.formular(lvl, schwer);
      buehne(titel, info, el('div', { class: 'uhrband' }, band), frage, antworten, pb);
      let i = -1, rest = 0, fehler = 0, aus = false;
      const neu = () => { const q = fragen[++i]; rest = zeit; frage.textContent = q.frage; antworten.replaceChildren(...q.antworten.map((a, j) => el('button', { class: 'knopf', type: 'button', onclick: () => ant(j === q.richtig) }, a))); };
      const ant = async (ok) => { if (aus) return; pe[i].className = ok ? 'an' : 'aus'; ton(ok ? 'treffer' : 'daneben'); if (!ok) fehler++; if (fehler >= 2 || i >= n - 1) { aus = true; stopp(); fertig(await schluss(info, fehler < 2)); } else neu(); };
      const stopp = schleife((dt) => { if (aus) return; rest -= dt; band.style.width = klemme(rest / zeit * 100) + '%'; if (rest <= 0) ant(false); });
      neu();
    });
  },
};
Object.assign(SPIELE, HAND, { querbett, unddann });
for (const [art, plan] of Object.entries({ ...CHAOS, ...DRAUSSEN, ...DRINNEN, ...UNTERWEGS })) SPIELE[art] = (titel, o, lvl, schwer) => { const q = plan(o, lvl, schwer); return flaeche(titel, fuelle(q.hinweis), q.zeit, q.aufbau, q.greifen); };
export const arten = Object.keys(SPIELE);
export function minispiel(titel, o, lvl, skill) { setzeSpielKopf(skill, lvl, o); return SPIELE[o.art](titel, o, lvl, o.schwer || 0); }
