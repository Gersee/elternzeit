// Große Anzeigen: Bedürfnis antippen, Levelaufstieg, Rückblick auf den Abschnitt, Skill-Listen.
import skills from '../daten/skills.js';
import cfg from '../daten/einstellungen.js';
import { kind as kindSkills, partner as partnerSkills } from '../daten/familie.js';
import { eigene, kinder, herz as herzText } from '../daten/beduerfnisse.js';
import { regeln } from '../daten/herz.js';
import { G, BEDARF, KINDBEDARF, fuelle, faktor, verlustFaktor, skillName, skillDaten, skillStand, stand, xpVon, bekannt, abzug } from './zustand.js';
import { el, oeffne, schliesse, dialog, xpBalken } from './ui.js';
import { iconEl } from './icons.js';
import { wirkungVon } from './wirkung.js';
import { ton, vibriere } from './ton.js';

// ---- Bedürfnis groß zeigen. Die Uhr steht, ein Tipp irgendwohin schließt.
export function zeigeBedarf(wer, k) {
  if (G.halt) return; const S = G.S; let v, name, icon, t, verlust = 0, wem = '';
  if (wer === 'herz') { v = S.herz; name = herzText.name; icon = 'herz'; t = herzText; verlust = regeln.proStunde; }
  else if (wer === 'ich') { v = S.b[k]; [name, icon] = BEDARF[k]; t = eigene[k]; verlust = cfg.verlust[k] * verlustFaktor(k); wem = 'Dein Bedürfnis'; }
  else { const b = wer === 'baby'; v = (b ? S.baby.k : S.k)[k]; [name, icon] = KINDBEDARF[k]; t = kinder[k]; verlust = b ? cfg.zweites.bedarf[k] * 0.75 : G.kapitel.bedarf[k] * faktor('bedarf', k); wem = `${b ? S.baby.name : S.kind.name} braucht`; if (!b && k === 'windel' && G.kapitel.stufe >= 8) { name = 'Toilette'; icon = 'tuch'; } }
  const art = v < 25 ? ' tief' : v < 50 ? ' mittel' : '', b = el('b'), std = v / (verlust || 1), start = performance.now(); b.style.width = v + '%';
  return new Promise((fertig) => {
    const zu = () => { if (performance.now() - start < 250) return; d.removeEventListener('click', zu); ton('klick'); schliesse(); document.activeElement?.blur?.(); fertig(); };
    const d = document.getElementById('dlg'), zeile = (a, x) => el('p', {}, el('b', {}, a), ' ', fuelle(x)), knopf = el('button', { class: 'knopf haupt', type: 'button' }, 'Alles klar');
    ton('klick'); oeffne(el('div', { class: 'dlg bedarf' }, el('header', {}, iconEl(icon, 84), el('div', {}, wem ? el('span', {}, wem) : null, el('h2', {}, name), el('strong', {}, `${Math.round(v)} %`))),
      el('i', { class: 'mess gross' + art, role: 'meter', 'aria-label': name, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(v) }, b),
      el('p', { class: 'lage' }, fuelle(t.lage[v < 25 ? 2 : v < (wer === 'herz' ? 80 : 60) ? 1 : 0])), zeile('Bedeutet:', t.text), zeile('Füllt sich durch:', t.hilft), zeile('Bei null:', t.leer),
      wer !== 'herz' && verlust ? zeile('Reicht noch:', std < 1 ? 'keine Stunde' : std < 1.5 ? 'etwa eine Stunde' : `etwa ${Math.round(std)} Stunden`) : null, knopf), name);
    d.addEventListener('click', zu); knopf.focus({ preventScroll: true });
  });
}

// ---- Skill-Zeile mit Level, Punkten und Wirkung
const punkteText = (st) => st.l >= 10 ? 'Legende. Mehr geht nicht.' : `${st.hat} von ${st.braucht} Punkten bis Level ${st.l + 1}`;
export function skillZeile(id) {
  const st = skillStand(id), s = skillDaten(id);
  return el('div', { class: 'skillzeile' }, el('b', {}, s.name), el('span', { class: 'marke' }, `Level ${st.l}`), xpBalken(st), el('small', {}, punkteText(st)), el('p', {}, s.text), el('small', { class: 'wirkt' }, wirkungVon(id, st.l).map(([a, b]) => `${a}: ${b}`).join(' · ')));
}

// ---- Levelaufstieg: zeigt alles, was sich seit dem letzten Mal angesammelt hat
export async function zeigeAufstiege() {
  while (G.aufstiege.length) {
    const a = G.aufstiege.shift(), st = skillStand(a.id), s = skillDaten(a.id), vor = wirkungVon(a.id, a.von), nach = wirkungVon(a.id, a.nach);
    ton('level'); vibriere(30);
    await dialog({ titel: a.neu ? 'Neuer Skill entdeckt' : 'Level geschafft!', icon: 'stern', text: a.neu ? s.text : null, optionen: [{ text: a.neu ? 'Interessant' : 'Weiter so' }], inhalt: el('div', { class: 'aufstieg' },
      el('h3', {}, skillName(a.id)), el('div', { class: 'stufen' }, a.neu ? null : el('span', {}, String(a.von)), a.neu ? null : el('i', { 'aria-hidden': 'true' }), el('strong', {}, `Level ${a.nach}`)),
      el('ul', {}, nach.map(([n, w], i) => el('li', {}, `${n}: `, a.neu || vor[i][1] === w ? w : [vor[i][1], ' → ', el('b', {}, w)]))), xpBalken(st), el('small', {}, punkteText(st))) });
  }
}

// ---- Rückblick: vorher und nachher für jeden Skill dieses Abschnitts
export function entwicklung(S = G.S) {
  const ids = [...Object.keys(skills).filter(bekannt), ...Object.keys(kindSkills).filter((k) => G.kapitel.stufe >= kindSkills[k].ab).map((k) => 'kind:' + k), ...Object.keys(partnerSkills).map((k) => 'partner:' + k)];
  return ids.map((id) => { const xv = xpVon(id, S.vorher), xn = xpVon(id, S); return { id, neu: !id.includes(':') && !S.vorher.bekannt.includes(id), plus: xn - xv, vor: stand(xv), nach: stand(xn) }; });
}
export async function rueckblick(titel) {
  const alle = entwicklung(), bewegt = alle.filter((e) => e.plus > 0 || e.neu).sort((a, b) => (b.nach.l - b.vor.l) - (a.nach.l - a.vor.l) || b.plus - a.plus), rest = alle.filter((e) => !bewegt.includes(e)), auf = bewegt.filter((e) => e.nach.l > e.vor.l && !e.neu).length;
  const zeile = (e) => { const hoch = e.nach.l > e.vor.l; return el('div', { class: 'skillzeile' + (hoch || e.neu ? ' hoch' : '') }, el('b', {}, skillName(e.id)), el('span', { class: 'marke' }, e.neu ? `Neu: Level ${e.nach.l}` : hoch ? `Level ${e.vor.l} → ${e.nach.l}` : `Level ${e.nach.l}`),
    xpBalken(e.nach, e.neu || hoch ? 0 : e.vor.anteil), el('small', {}, e.nach.l >= 10 ? 'Legende' : `${e.neu ? '' : `+${e.plus} ${e.plus === 1 ? 'Punkt' : 'Punkte'}, `}${Math.round(e.nach.anteil * 100)} % bis Level ${e.nach.l + 1}`)); };
  G.aufstiege = []; // steht alles hier drin
  await dialog({ titel: 'Das hast du gelernt', icon: 'buch', text: `${titel}: ${auf ? `${auf} ${auf === 1 ? 'Aufstieg' : 'Aufstiege'}.` : 'kein Aufstieg, aber Übung zählt.'} Gelb ist neu dazugekommen.`, optionen: [{ text: 'Weiter' }],
    inhalt: el('div', { class: 'rueckblick' }, bewegt.length ? bewegt.map(zeile) : el('p', {}, 'Heute wurde vor allem überlebt. Dafür gibt es keinen Balken.'), rest.length ? el('details', {}, el('summary', {}, `Unverändert (${rest.length})`), rest.map((e) => el('p', {}, el('span', {}, skillName(e.id)), el('b', {}, `Level ${e.nach.l}`)))) : null) });
  G.S.vorher = abzug(G.S);
}
