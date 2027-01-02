// Oberfläche: Anzeigen, Meldungen, Dialoge. Texte landen immer über textContent im Dokument.
import { G, opt, tqAktiv, BEDARF, KINDBEDARF, fuelle, uhr, klemme, skillName, skillStand } from './zustand.js';
import { lesbar } from './wirkung.js';
import { iconEl } from './icons.js';
import { ton } from './ton.js';
import { eingabeStopp } from './eingabe.js';
import cfg from '../daten/einstellungen.js';
import { kinder } from './kinder.js';
import { IDS, rangName } from './familienwerte.js';
import { werte as familienwerte } from '../daten/familienwerte.js';

export const $ = (id) => document.getElementById(id);
export function el(name, attrs = {}, ...kinder) {
  const e = document.createElement(name);
  for (const [k, v] of Object.entries(attrs)) k === 'class' ? (e.className = v) : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === true ? e.setAttribute(k, '') : v !== false && v != null && e.setAttribute(k, v);
  e.append(...kinder.flat().filter((x) => x != null && x !== false)); return e;
}
// Warten, das die Pause kennt: Solange pausiert ist, geht es nicht weiter. Alles, was von allein weiterläuft, muss darüber laufen
export const warte = (ms) => new Promise((r) => { const weiter = () => (G.pausiert ? setTimeout(weiter, 120) : r()); setTimeout(weiter, ms); });
export function mess(v) { const b = el('b'); b.style.width = klemme(v) + '%'; return el('i', { class: 'mess' + (v < 25 ? ' tief' : v < 50 ? ' mittel' : '') }, b); }
export function zeigeFarbe(e, f) { e.style.background = f; return e; }

// Punktebalken eines Skills: ab = Anteil zu Beginn (blau), der Rest ist neu dazugekommen (gelb)
export function xpBalken(st, ab = st.anteil) { const a = el('b'), b = el('b', { class: 'neu' }); a.style.width = Math.min(ab, st.anteil) * 100 + '%'; b.style.width = Math.max(0, st.anteil - ab) * 100 + '%'; return el('i', { class: 'xp', role: 'img', 'aria-label': st.l >= 10 ? 'Höchstes Level' : `${st.hat} von ${st.braucht} Punkten` }, a, b); }
// Kopfzeile der Minispiele: Skill, Level und was es gerade bringt
let kopfDaten = null;
export const setzeSpielKopf = (skill, l, o) => { kopfDaten = { skill, l, o }; };
export function spielKopf() {
  if (!kopfDaten) return null; const { skill, l, o } = kopfDaten;
  return el('div', { class: 'spielkopf' }, skill ? el('div', {}, el('b', {}, `${skillName(skill)} Level ${l}`), el('span', {}, lesbar(o.art, l, o.schwer || 0).map(([a, b]) => `${a}: ${b}`).join(', '))) : null, o.hinweis ? el('div', { class: 'schwer' }, fuelle(o.hinweis)) : null);
}

// ---- Anzeige oben
let messer = null, kindBau = '';
export function hudStart() {
  messer = {};
  $('beduerfnisse').replaceChildren(...Object.entries(BEDARF).map(([k, [n, i]]) => { const b = el('b'), m = el('i', { class: 'mess', role: 'meter', 'aria-label': n, 'aria-valuemin': 0, 'aria-valuemax': 100 }, b); messer[k] = [m, b]; return el('button', { type: 'button', 'aria-label': `${n} ansehen`, 'data-b': k }, iconEl(i, 22), m); }));
  $('menue').replaceChildren(iconEl('buch', 34)); $('plan').replaceChildren(iconEl('karte', 32)); $('pause').replaceChildren(iconEl('pause', 32)); kindBau = '';
  $('hud').hidden = false; $('seite').hidden = false; document.body.classList.add('imSpiel');
}
// Wo ist das Kind, in einem Bild
const wo = (q) => q.alarm ? ['alarm', 'schreit'] : q.spielt ? ['kloetze', 'spielt mit Geschwistern'] : q.betreut || q.ort === 'partner' ? ['paar', fuelle('bei {partner}')] : q.ort === 'schlaeft' ? ['mond', 'schläft'] : q.ort === 'kita' ? [q.einrichtung || 'kita', q.einrichtung === 'schule' ? 'in der Schule' : 'in der Kita'] : ['herz', 'bei dir'];
// Das Familienschild: Harmonie, Unfug und Raumdeckung, immer im Blick. Gibt es erst ab zwei Kindern
let schildStand = '';
function familienschild() {
  const S = G.S, b = $('familie'); b.hidden = !!G.schau || !S.babys.length; if (b.hidden) { schildStand = ''; return; }
  const l = IDS.map((k) => [k, skillStand('bande:' + k)]), t = l.map(([, s]) => s.l + ':' + s.hat).join() + S.motto; if (t === schildStand) return; const neu = schildStand && t !== schildStand; schildStand = t;
  b.title = rangName()[1]; b.setAttribute('aria-label', `Familienwerte ansehen. ${l.map(([k, s]) => `${familienwerte[k].kurz} Level ${s.l}`).join(', ')}`);
  b.replaceChildren(...l.map(([k, s]) => { const f = el('b'); f.style.width = Math.max(6, s.anteil * 100) + '%'; return el('span', { class: k + (S.motto === k ? ' motto' : '') }, iconEl(familienwerte[k].icon, 18), el('strong', {}, String(s.l)), el('i', {}, f)); }));
  if (neu) { b.classList.remove('wuchs'); void b.offsetWidth; b.classList.add('wuchs'); }
}
export function hudNeu(ziel) {
  const S = G.S; if (!S) return;
  $('uhr').textContent = uhr(S.min); $('tag').textContent = G.kapitel.fest ? G.kapitel.titel : G.kapitel.alter; $('geld').textContent = `${Math.round(S.geld)} €`;
  for (const k in messer) { const v = S.b[k], [m, b] = messer[k]; b.style.width = v + '%'; m.className = 'mess' + (v < 25 ? ' tief' : v < 50 ? ' mittel' : ''); m.setAttribute('aria-valuenow', Math.round(v)); }
  const box = $('kindleiste'); box.hidden = !!G.schau; $('plan').hidden = !!G.schau; $('herz').hidden = !!G.schau; $('herz').style.setProperty('--v', S.herz + '%'); $('herz').classList.toggle('not', S.herz < 25); $('herz').title = `Herz ${Math.round(S.herz)}`;
  const alle = kinder(), bau = alle.map((q) => q.name + q.stufe).join() + G.kapitel.titel;
  if (bau !== kindBau) {
    kindBau = bau;
    const teil = (q) => el('section', { 'aria-label': q.name }, el('h3', {}, q.name), Object.keys(q.k).filter((x) => x !== 'luft' || q.daten.bedarf.luft).map((x) => el('button', { type: 'button', class: 'ring', 'data-k': x, 'data-wer': q.nr, 'aria-label': `${q.name}: ${KINDBEDARF[x][0]} ansehen` }, iconEl(x === 'windel' && q.stufe >= 8 ? 'tuch' : KINDBEDARF[x][1], 26))), alle.length > 1 ? el('span', { class: 'ort', role: 'img', 'data-wer': q.nr }) : null);
    box.replaceChildren(...alle.map(teil)); document.getElementById('links').classList.toggle('viele', alle.length > 1); document.getElementById('hud').classList.toggle('viele', alle.length > 1);
  }
  if (!G.schau) for (const r of box.querySelectorAll('.ring')) {
    const q = alle[r.dataset.wer]; if (!q) continue; const v = q.k[r.dataset.k], weg = q.ort !== 'dabei' || q.betreut;
    r.style.setProperty('--v', Math.max(3, v)); r.style.setProperty('--f', v < 25 ? '#ff6b61' : v < 50 ? '#ffc93c' : '#7cc95a'); r.classList.toggle('not', v < 25 && !weg); r.style.opacity = weg ? 0.4 : 1;
  }
  if (!G.schau) for (const o of box.querySelectorAll('.ort')) { const q = alle[o.dataset.wer], [i, t] = wo(q); if (o._i !== i) { o._i = i; o.replaceChildren(iconEl(i, 20)); o.setAttribute('aria-label', `${q.name}: ${t}`); o.title = t; o.parentElement.classList.toggle('alarm', i === 'alarm'); } }
  familienschild();
  const tqb = $('tq'), tq = G.schau ? null : tqAktiv(); tqb.hidden = !tq; if (tq) { const t = `${fuelle(tq.titel)} (${G.S.tq.schritt}/${tq.schritte.length})`; if (tqb._t !== t) { tqb._t = t; tqb.setAttribute('aria-label', `Tagesquest ansehen. ${t}`); tqb.replaceChildren(iconEl('stern', 24), el('span', {}, t)); } }
  const z = $('ziel');
  if (G.schau) return;
  if (!ziel) { z.hidden = true; z._t = ''; return; }
  const t = ziel.icon + ziel.text; if (z._t !== t) { z._t = t; z.replaceChildren(iconEl(ziel.icon, 26), el('span', {}, ziel.text)); } z.hidden = false;
}

// ---- Meldungen
const ICON = { level: 'stern', skill: 'stern', gut: 'herz', schlecht: 'ausruf', info: 'reden', quest: 'ausruf' };
export function melde(art, titel, text = '', dauer, skill) { // skill: zeigt den Punktestand darunter
  if (G.schau && (art === 'level' || art === 'skill')) { text = ''; dauer = 1700; } // auf Schauplätzen kurz fassen
  const m = el('div', { class: art }, iconEl(ICON[art] || art, 30), el('h3', {}, fuelle(titel)), text ? el('p', {}, fuelle(text)) : null, skill ? (() => { const s = skillStand(skill); return el('div', { class: 'mxp' }, el('span', {}, `${skillName(skill)} ${s.l}`), xpBalken(s), el('span', {}, s.l >= 10 ? 'Legende' : `${s.hat}/${s.braucht}`)); })() : null), box = $('meldungen');
  box.append(m); while (box.children.length > 2) box.firstChild.remove();
  ton(art === 'level' || art === 'skill' ? 'level' : art === 'schlecht' ? 'schlecht' : 'hinweis');
  warte(dauer || 2600 + (titel.length + text.length) * 38).then(() => m.remove());
}

// ---- Dialoge: genau einer zur Zeit
export function oeffne(inhalt, titel) {
  const d = $('dlg'); eingabeStopp(); G.halt++;
  d.replaceChildren(inhalt); d.setAttribute('aria-label', titel || 'Dialog'); d.oncancel = (e) => e.preventDefault();
  if (!d.open) d.showModal(); d.scrollTop = 0;
}
export function schliesse() { const d = $('dlg'); G.halt--; if (d.open) d.close(); d.replaceChildren(); }
export function dialog({ titel, text, chips = [], optionen = [{ text: 'Weiter' }], icon = 'reden', inhalt, art = '' }) {
  return new Promise((fertig) => {
    const start = performance.now(), knoepfe = optionen.map((o, i) => el('button', { class: 'knopf' + (optionen.length === 1 ? ' haupt' : ''), type: 'button', disabled: !!o.aus, onclick: () => { if (performance.now() - start < 280) return; ton('klick'); schliesse(); fertig(i); } },
      el('span', {}, fuelle(o.text)), o.zusatz ? el('small', { class: o.zusatzArt || '' }, fuelle(o.zusatz)) : null));
    oeffne(el('div', { class: 'dlg ' + art }, el('header', {}, iconEl(icon, 38), el('h2', { id: 'dlgtitel' }, fuelle(titel))), text ? el('p', {}, fuelle(text)) : null, inhalt, chips.length ? el('div', { class: 'chips' }, chips.map(([t, gut]) => el('span', { class: gut ? '' : 'minus' }, t))) : null, el('div', { class: 'optionen' }, knoepfe)), titel);
    knoepfe.find((k) => !k.disabled)?.focus({ preventScroll: true });
  });
}

// ---- Große Einblendungen
// text: ein Absatz oder eine Liste von Absätzen
export async function blende(titel, text, ms = 1900, art = '') {
  const b = $('blende'); G.halt++; eingabeStopp();
  b.className = art; b.firstElementChild.replaceChildren(el('h1', {}, fuelle(titel)), ...[text || []].flat().map((t) => el('p', {}, fuelle(t)))); b.hidden = false;
  await new Promise((r) => { warte(ms).then(r); b.onclick = r; });
  b.hidden = true; b.onclick = null; G.halt--;
}
// Nach der Bildschirmtastatur lässt iOS die Seite manchmal verschoben stehen
export function ansichtZurueck() { document.activeElement?.blur?.(); scrollTo(0, 0); }
export function schirm(inhalt, durch = false) { ansichtZurueck(); const s = $('schirm'); s.className = durch ? 'durch' : ''; s.replaceChildren(inhalt); s.hidden = false; s.scrollTop = 0; }
export function schirmWeg() { ansichtZurueck(); $('schirm').hidden = true; $('schirm').replaceChildren(); }
export const tempoFaktor = () => cfg.tempo[opt.tempo].faktor;
