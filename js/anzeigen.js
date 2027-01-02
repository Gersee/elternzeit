// Große Anzeigen: Bedürfnis antippen, Levelaufstieg, Rückblick auf den Abschnitt, Skill-Listen.
import skills from '../daten/skills.js';
import cfg from '../daten/einstellungen.js';
import { kind as kindSkills, partner as partnerSkills } from '../daten/familie.js';
import { eigene, kinder as kindTexte, herz as herzText } from '../daten/beduerfnisse.js';
import { regeln } from '../daten/herz.js';
import { eigene as sprEigene, kind as sprKind, partner as sprPartner } from '../daten/aufstiege.js';
import { bandeSprueche, bande } from '../daten/geschwister.js';
import { kinder, kindNr } from './kinder.js';
import { G, BEDARF, KINDBEDARF, fuelle, verlustFaktor, skillName, skillDaten, skillStand, stand, xpVon, bekannt, abzug, lerne, wahl } from './zustand.js';
import { el, oeffne, schliesse, dialog, xpBalken } from './ui.js';
import { iconEl } from './icons.js';
import { wirkungVon, freischaltungen } from './wirkung.js';
import { ton, vibriere } from './ton.js';

// ---- Bedürfnis groß zeigen. Die Uhr steht, ein Tipp irgendwohin schließt.
export function zeigeBedarf(wer, k) {
  if (G.halt) return; const S = G.S; let v, name, icon, t, verlust = 0, wem = '';
  if (wer === 'herz') { v = S.herz; name = herzText.name; icon = 'herz'; t = herzText; verlust = regeln.proStunde; }
  else if (wer === 'ich') { v = S.b[k]; [name, icon] = BEDARF[k]; t = eigene[k]; verlust = cfg.verlust[k] * verlustFaktor(k); wem = 'Dein Bedürfnis'; }
  else { const q = kindNr(Number(wer)); if (!kinder().includes(q)) return; v = q.k[k]; [name, icon] = KINDBEDARF[k]; t = kindTexte[k]; verlust = q.bedarf(k); wem = `${q.name} braucht`; if (k === 'windel' && q.stufe >= 8) { name = 'Toilette'; icon = 'tuch'; } }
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
// Der Spruch zum Level: aus daten/aufstiege.js
export function spruch(id, l) { const [art, k] = id.includes(':') ? id.split(':') : ['', id]; return (art.startsWith('kind') ? sprKind : art === 'bande' ? bandeSprueche : art === 'partner' ? sprPartner : sprEigene)[k]?.[l - 2] || ''; }
const FARBEN = ['#ffc93c', '#e5484d', '#4f9fd8', '#6bb04a', '#ff9db0', '#ffffff'];
export const konfetti = (n = 26) => el('div', { class: 'konfetti', 'aria-hidden': 'true' }, Array.from({ length: n }, (_, i) => { const e = el('i'); e.style.left = Math.random() * 100 + '%'; e.style.background = FARBEN[i % 6]; e.style.animationDelay = Math.random() * 0.9 + 's'; e.style.animationDuration = 1.6 + Math.random() * 1.6 + 's'; return e; }));
const punkteText = (st) => st.l >= 10 ? 'Legende. Mehr geht nicht.' : `${st.hat} von ${st.braucht} Punkten bis Level ${st.l + 1}`;
export function skillZeile(id) {
  const st = skillStand(id), s = skillDaten(id), bald = freischaltungen(id).find(([l]) => l > st.l);
  return el('div', { class: 'skillzeile' }, el('b', {}, s.name), el('span', { class: 'marke' }, `Level ${st.l}`), xpBalken(st), el('small', {}, punkteText(st)), el('p', {}, st.l > 1 ? fuelle(spruch(id, st.l)) : fuelle(s.text)), el('small', { class: 'wirkt' }, wirkungVon(id, st.l).map(([a, b]) => `${a}: ${b}`).join(' · ')), bald ? el('small', { class: 'bald' }, fuelle(`Ab Level ${bald[0]}: ${bald[1]}`)) : null);
}

// Großer Auftritt für die ganz großen Nachrichten: Nachwuchs und Einschulung
export const grosseFeier = ({ titel, icon, gross, was, spruch: satz, klein, optionen }) => dialog({ titel, icon: 'herz', art: 'feier', optionen, inhalt: el('div', { class: 'aufstieg finale' }, konfetti(50), el('div', { class: 'buehne' }, el('div', { class: 'strahlen', 'aria-hidden': 'true' }), iconEl(icon, 96)),
  el('h3', {}, fuelle(gross), was ? el('strong', { class: 'was' }, was) : null), el('blockquote', {}, fuelle(satz)), klein ? el('p', {}, fuelle(klein)) : null) });

// ---- Levelaufstieg: die große Feier, für alles, was sich seit dem letzten Mal angesammelt hat
const RUFE = ['Level geschafft!', 'Aufgestiegen!', 'Schau an, schau an', 'Das hat niemand kommen sehen', 'Applaus. Von dir selbst.'];
export async function zeigeAufstiege() {
  while (G.aufstiege.length) {
    const a = G.aufstiege.shift(), st = skillStand(a.id), s = skillDaten(a.id), vor = wirkungVon(a.id, a.von), nach = wirkungVon(a.id, a.nach), legende = a.nach >= 10, frei = freischaltungen(a.id).filter(([l]) => l <= a.nach && (a.neu || l > a.von)), satz = a.neu ? s.text : spruch(a.id, a.nach);
    ton('aufstieg'); vibriere([30, 40, 60]);
    await dialog({ titel: a.neu ? s.kraft ? 'Neue Elternkraft entdeckt!' : 'Neue Fähigkeit entdeckt!' : legende ? 'Legende!' : wahl(RUFE), icon: 'stern', art: 'feier', optionen: [{ text: a.neu ? 'Interessant' : legende ? 'Ich verneige mich vor mir' : 'Weiter so' }], inhalt: el('div', { class: 'aufstieg' + (legende ? ' legende' : '') },
      konfetti(legende ? 50 : 26), el('div', { class: 'buehne' }, el('div', { class: 'strahlen', 'aria-hidden': 'true' }), el('div', { class: 'stufen' }, a.neu ? null : el('span', {}, String(a.von)), a.neu ? null : el('i', { 'aria-hidden': 'true' }), el('strong', {}, el('small', {}, 'Level'), String(a.nach)))),
      s.kraft ? el('span', { class: 'marke kraft' }, 'Elternkraft') : null, el('h3', {}, skillName(a.id)), el('blockquote', {}, fuelle(satz)),
      el('ul', {}, nach.map(([n, w], i) => el('li', {}, `${n}: `, a.neu || vor[i][1] === w ? w : [vor[i][1], ' → ', el('b', {}, w)]))), frei.length ? el('p', { class: 'frei' }, el('b', {}, 'Das geht jetzt: '), fuelle(frei.map(([, n]) => n).join(', '))) : null, xpBalken(st), el('small', {}, punkteText(st))) });
  }
}

// ---- Seitenleiste am Computer: alles auf einen Blick. Auf dem Handy bleibt sie per CSS unsichtbar
let leisteStand = '', leisteZeit = 0;
export function seitenleiste(t) {
  const box = document.getElementById('seite'), S = G.S; if (!S || t - leisteZeit < 400 || !matchMedia('(min-width: 1100px) and (min-height: 600px)').matches) return; leisteZeit = t;
  const k = JSON.stringify([S.xp, S.bekannt, S.inv, S.album.length, S.arbeit, S.tag.taten, S.tag.gut, S.kap]); if (k === leisteStand && box.childElementCount) return; leisteStand = k;
  const z = (i, a) => el('li', {}, iconEl(i, 22), a), ids = Object.keys(skills).filter((i) => S.bekannt.includes(i)).sort((a, b) => skillStand(b).l - skillStand(a).l);
  box.replaceChildren(el('h2', {}, S.ich.name), el('ul', { class: 'lage' }, z('windel', `${S.inv.windeln} Windeln`), z('tuch', `${S.inv.tuecher} Tücher`), z('moehre', `${S.inv.essen} Essen`), z('herz', `${S.album.length} Momente`), z('stern', `${S.tag.gut} Quests`), S.arbeit ? z('laptop', S.arbeit === 'heim' ? 'Homeoffice' : 'Büro') : null),
    el('h3', {}, 'Fähigkeiten'), el('div', { class: 'kurz' }, ids.map((i) => { const s = skillStand(i); return el('div', {}, el('span', {}, skillName(i)), el('b', {}, String(s.l)), xpBalken(s)); })), el('p', {}, 'Laufen: Pfeiltasten, WASD oder klicken. Aktion: Leertaste. Stadtplan: M. Pause: P.'));
}

// ---- Rückblick: vorher und nachher für jeden Skill dieses Abschnitts
export function entwicklung(S = G.S, alt = S.vorher) {
  const ids = [...Object.keys(skills).filter(bekannt), ...Object.keys(kindSkills).filter((k) => G.kapitel.stufe >= kindSkills[k].ab).map((k) => 'kind:' + k), ...kinder().slice(1).flatMap((q) => Object.keys(kindSkills).filter((k) => q.stufe >= kindSkills[k].ab).map((k) => `kind${q.nr}:${k}`)), ...Object.keys(partnerSkills).map((k) => 'partner:' + k), ...(S.babys.length ? Object.keys(bande).map((k) => 'bande:' + k) : [])];
  return ids.map((id) => { const xv = xpVon(id, alt), xn = xpVon(id, S); return { id, neu: !id.includes(':') && !alt.bekannt.includes(id), plus: xn - xv, vor: stand(xv), nach: stand(xn) }; });
}
// Jeder Tag bringt mindestens cfg.levelProTag Aufstiege, solange genug geübt wurde: Was heute dran war und am wenigsten braucht, steigt über Nacht. Liefert, wie viele das waren
export function ueberNacht() {
  const l = entwicklung().filter((e) => !e.neu), fehlt = cfg.levelProTag - l.reduce((n, e) => n + e.nach.l - e.vor.l, 0), rest = (e) => e.nach.braucht - e.nach.hat;
  const reif = l.filter((e) => e.plus > 0 && e.nach.l === e.vor.l && e.nach.l < 10).sort((a, b) => rest(a) - rest(b)).slice(0, Math.max(0, fehlt)); for (const e of reif) lerne(e.id, rest(e)); return reif.length;
}
// gesamt: true = Vergleich mit dem Tag der Geburt, für das Finale
export async function rueckblick(titel, gesamt) {
  const nachts = ueberNacht(), alle = entwicklung(G.S, gesamt ? G.S.beginn : G.S.vorher), bewegt = alle.filter((e) => e.plus > 0 || e.neu).sort((a, b) => (b.nach.l - b.vor.l) - (a.nach.l - a.vor.l) || b.plus - a.plus), rest = alle.filter((e) => !bewegt.includes(e)), auf = bewegt.filter((e) => !e.neu).reduce((n, e) => n + e.nach.l - e.vor.l, 0);
  const zeile = (e) => { const hoch = e.nach.l > e.vor.l; return el('div', { class: 'skillzeile' + (hoch || e.neu ? ' hoch' : '') }, el('b', {}, skillName(e.id)), el('span', { class: 'marke' }, e.neu ? `Neu: Level ${e.nach.l}` : hoch ? `Level ${e.vor.l} → ${e.nach.l}` : `Level ${e.nach.l}`),
    xpBalken(e.nach, e.neu || hoch ? 0 : e.vor.anteil), el('small', {}, e.nach.l >= 10 ? 'Legende' : `${e.neu ? '' : `+${e.plus} ${e.plus === 1 ? 'Punkt' : 'Punkte'}, `}${Math.round(e.nach.anteil * 100)} % bis Level ${e.nach.l + 1}`), hoch && !e.neu ? el('p', {}, fuelle(spruch(e.id, e.nach.l))) : null); };
  G.aufstiege = []; // steht alles hier drin
  await dialog({ titel: gesamt ? 'Das kannst du jetzt alles' : 'Das hast du gelernt', icon: 'buch', text: `${titel}: ${auf ? `${auf} ${auf === 1 ? 'Aufstieg' : 'Aufstiege'}.` : 'kein Aufstieg, aber Übung zählt.'} ${gesamt ? 'Und angefangen hast du mit einer Windel verkehrt herum.' : `${nachts ? `${nachts === 1 ? 'Einer' : nachts} davon im Schlaf: Manches sitzt erst, wenn man liegt. ` : ''}Gelb ist neu dazugekommen.`}`, optionen: [{ text: 'Weiter' }],
    inhalt: el('div', { class: 'rueckblick' }, bewegt.length ? bewegt.map(zeile) : el('p', {}, 'Es wurde vor allem überlebt. Dafür gibt es keinen Balken.'), rest.length ? el('details', {}, el('summary', {}, `Unverändert (${rest.length})`), rest.map((e) => el('p', {}, el('span', {}, skillName(e.id)), el('b', {}, `Level ${e.nach.l}`)))) : null) });
  G.S.vorher = abzug(G.S); for (const b of G.S.babys) b.vorher = { ...b.kxp };
}
