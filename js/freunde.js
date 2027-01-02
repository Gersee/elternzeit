// Freunde: telefonieren, Besuch, kleine Treffen in der Stadt. Und was danach herumliegt. Inhalte und Stellschrauben in daten/freunde.js.
import { treffen, kontakte, telefon, verdaddeln as vd, gaeste, besuch as be, haken, unordnung as un } from '../daten/freunde.js';
import { schnee } from '../daten/besonders.js';
import { G, klemme, wahl, ziehe, level, lerne, wirke, minuten, uhr, herz, besuchLeer } from './zustand.js';
import { dialog, melde } from './ui.js';
import { spieleSzenen, situationSzenen } from './quests.js';
import { ton, vibriere } from './ton.js';
import { kinder as alle, kindNr, dabei, umDich, alleImBett } from './kinder.js';
import { aufraeumZeit } from './wirkung.js';

const zwischen = ([a, b]) => a + Math.random() * (b - a), tagesende = 23 * 60;
// ---- Treffen und Schneeaktionen: was geht gerade an diesem Ort?
export const aktionen = (S = G.S) => S.tag.sonder === 'schnee' ? [...schnee, ...treffen] : treffen;
export function darf(t, S = G.S, K = G.kapitel) {
  return t.ab <= K.stufe && t.bis >= K.stufe && (S.sperre['m_' + t.id] || 0) <= S.min && (!t.von || S.min >= minuten(t.von)) && (!t.um || S.min <= minuten(t.um))
    && (t.kind === 'dabei' ? dabei().length > 0 : t.kind !== 'ohne' || !dabei().length) && (!t.kitaZeit || !!K.kita) && (!t.abends || alleImBett());
}
export async function triff(t) {
  const S = G.S; S.sperre['m_' + t.id] = S.min + t.sperre; S.rad = false;
  const mit = (e) => ({ ...e, zeit: t.minuten + (e.zeit || 0) }), e = await spieleSzenen({ id: 'm_' + t.id, titel: t.name, szenen: situationSzenen(t.text, t.wege, { gut: mit(t.gut), schlecht: mit(t.schlecht) }) }, 'start', t.icon);
  if (e === 'gut') { herz(5); lerne('entspanntheit', 1); } return e;
}

// ---- Am Handy hängen bleiben. Entspannte Menschen legen es eher weg
export const verdaddelChance = (sog = 0) => klemme(vd.basis + sog - (level(vd.skill) - 1) * vd.proLevel, vd.min, vd.max);
export const verdaddelDauer = () => Math.round(zwischen(vd.dauer) * (1 - (level(vd.skill) - 1) * vd.kuerzer));
async function handyWeg(sog) {
  const wer = umDich();
  if (Math.random() >= verdaddelChance(sog)) { lerne(vd.skill, 1); melde('gut', 'Handy weggelegt', wahl(vd.geschafft), 0, vd.skill); return true; }
  const n = Math.round(klemme(verdaddelDauer(), 10, Math.max(10, tagesende - G.S.min))); lerne(vd.skill, 1); ton('schlecht');
  const chips = wirke({ zeit: n, ...vd.effekt }); for (const q of wer) for (const k in vd.kind) q.k[k] = klemme(q.k[k] + vd.kind[k]);
  await dialog({ titel: vd.titel, text: wahl(vd.texte).replace('%n', n) + (wer.length ? ' {kind} zieht an deinem Ärmel. Schon länger.' : ''), icon: 'handy', chips: [...chips, [vd.hinweis, false]], optionen: [{ text: 'Wie spät ist es?!' }] }); return false;
}
export const stoerChance = () => umDich().length ? klemme(telefon.stoer[0] - level('ablenken') * telefon.stoer[1], 0.1, 1) : 0;
async function anrufen(k) {
  const S = G.S, dazwischen = Math.random() < stoerChance(), f = dazwischen ? 0.5 : 1, e = Object.fromEntries(Object.entries(k.gewinn).map(([b, v]) => [b, v * f])); S.sperre.telefon = S.min + telefon.sperre; if (umDich().length) lerne('ablenken', 1);
  ton('kuss'); herz(3); await dialog({ titel: k.name, icon: 'telefon', text: dazwischen ? wahl(telefon.gestoert) : wahl(k.texte), chips: wirke({ ...e, zeit: Math.round(k.minuten * (dazwischen ? 0.6 : 1)), ...(dazwischen ? { naehe: 8 } : {}) }), optionen: [{ text: 'Auflegen. Und Handy weg' }] });
  await handyWeg(k.sog);
}
// Das Menü am Sofa: anrufen oder einladen
export async function telefonMenue() {
  const S = G.S, zu = (S.sperre.telefon || 0) > S.min ? `Wieder ab ${uhr(S.sperre.telefon)}. Lass die Leute erst mal wirken` : S.min < minuten(telefon.von) || S.min > minuten(telefon.bis) ? 'Um diese Uhrzeit? Da schlafen alle. Hoffentlich' : '', eingeladen = S.tag.besuch.id;
  const o = kontakte.map((k) => ({ text: k.name, zusatz: zu || `${k.minuten} Minuten. ${k.zusatz}. Am Handy hängen bleiben: ${Math.round(verdaddelChance(k.sog) * 100)} %`, aus: !!zu }));
  const nein = eingeladen ? `${gaeste.find((g) => g.id === eingeladen).name}: gegen ${uhr(S.tag.besuch.um)}` : G.kapitel.fest ? 'Heute ist schon genug los' : S.sperre.besuch > S.min ? 'Ein Besuch am Tag reicht. Wirklich' : S.min < minuten(be.von) || S.min > minuten(be.bis) ? `Nur zwischen ${be.von} und ${be.bis} Uhr` : '';
  const i = await dialog({ titel: telefon.titel, text: telefon.text, icon: 'telefon', optionen: [...o, { text: 'Besuch einladen', zusatz: nein || 'Kommt in ein bis zwei Stunden. Vielleicht', aus: !!nein }, { text: 'Niemanden. Nur mal halten' }] });
  if (i < kontakte.length) await anrufen(kontakte[i]); else if (i === kontakte.length) await einladen();
}

// ---- Besuch
export const absageChance = (g) => g.absage ? klemme(g.absage - (level('charme') - 1) * be.absageProCharme, 0.05, 1) : 0;
// Was aus dem Besuch wird, mit Gewichten: entspannt, kinder, bleibt, kritik
export function ausgaenge(g, S = G.S) {
  const w = be.gewicht, da = alle().some((q) => q.ort === 'dabei' || q.ort === 'schlaeft' && !q.imBett);
  return [['entspannt', w.entspannt + (level('charme') + level('entspanntheit') - 2) * w.proLevel], ['kinder', da ? g.kinder * w.kinder : 0], ['bleibt', g.bleibt * w.bleibt], ['kritik', w.kritik]];
}
async function einladen() {
  const S = G.S, l = gaeste.filter((g) => g.ab <= G.kapitel.stufe), i = await dialog({ titel: be.titel, text: be.text, icon: 'haus', optionen: [...l.map((g) => ({ text: g.name, zusatz: `${g.zusatz}. ${g.absage ? `Sagt ab: ${Math.round(absageChance(g) * 100)} %` : 'Kommt sicher'}` })), { text: 'Doch lieber Ruhe' }] }); if (!l[i]) return;
  S.tag.besuch = { id: l[i].id, um: Math.round(S.min + zwischen(be.vorlauf)) }; S.sperre.besuch = 9999; melde('quest', 'Eingeladen!', `${l[i].name}: gegen ${uhr(S.tag.besuch.um)}. Sei dann zu Hause.`, 5000);
}
export const unordnungNach = (ok) => Math.max(15, haken.kinder.unordnung[ok ? 0 : 1] - (level('logistik') - 1) * haken.kinder.proLogistik);
export async function verpasst() { const S = G.S; S.tag.besuch = besuchLeer(); await dialog({ titel: 'Keiner da', text: be.verpasst, icon: 'haus', chips: wirke(be.effektVerpasst) }); }
// Es klingelt. Rückgabe: 'abgesagt' | 'entspannt' | 'kinder' | 'bleibt' | 'kritik'
export async function empfangen(g = gaeste.find((q) => q.id === G.S.tag.besuch.id)) {
  const S = G.S; S.tag.besuch = besuchLeer(); S.letzteQuest = S.min; if (!g) return 'abgesagt'; vibriere([30, 40, 30]);
  if (Math.random() < absageChance(g)) { ton('schlecht'); await dialog({ titel: `${g.name}: abgesagt`, text: wahl(be.abgesagt), icon: 'handy', chips: wirke(be.effektAbgesagt), optionen: [{ text: 'Dann eben Kuchen für mich' }] }); return 'abgesagt'; }
  ton('quest'); S.gesamt.besuch++; const [art] = ziehe(ausgaenge(g), 1);
  if (art === 'entspannt') { herz(8); S.tag.gut++; await dialog({ titel: `${g.name}: zu Besuch`, text: wahl(be.entspannt), icon: 'reden', chips: wirke({ ...g.gewinn, zeit: g.minuten }), optionen: [{ text: 'Kommt bald wieder' }] }); lerne('entspanntheit', 1); return art; }
  if (art === 'kinder') for (const q of alle()) if (q.ort === 'schlaeft' && !q.imBett) { q.ort = 'dabei'; q.k.muede = Math.max(q.k.muede, 55); }
  const h = haken[art], kann = kindNr(0).ort === 'dabei' && G.kapitel.stufe >= 5, mit = (e, f) => ({ ...Object.fromEntries(Object.entries(g.gewinn).map(([b, v]) => [b, v * f])), ...Object.fromEntries(Object.entries(e).map(([b, v]) => [b, typeof v === 'number' ? v + (g.gewinn[b] || 0) * f : v])), zeit: g.minuten + (e.zeit || 0) });
  const e = await spieleSzenen({ id: 'besuch_' + art, titel: h.titel, szenen: situationSzenen(h.text, h.wege.filter((w) => kann || !w[1].startsWith('kind:')), { gut: mit(h.gut, 1), schlecht: mit(h.schlecht, 0.6) }) }, 'start', 'haus');
  if (e === 'gut') { herz(5); S.tag.gut++; }
  if (h.unordnung) { S.unordnung = Math.round(klemme(S.unordnung + unordnungNach(e === 'gut'))); melde('schlecht', 'Hier hat es gebebt', 'Spielzeug bis zur Decke. Solange es liegt, kostet die Wohnung Ruhe. Aufräumen kannst du am Sofa.', 6000); }
  S.letzteQuest = S.min; return art;
}
export async function aufraeumen() {
  const S = G.S, kann = kindNr(0).ort === 'dabei' && G.kapitel.stufe >= 5, szenen = structuredClone(un.szenen); szenen.start.text = un.text; szenen.start.optionen.find((o) => o.dann === 'fertig').effekt.zeit = Math.round(aufraeumZeit(level('logistik'))); if (!kann) { szenen.start.optionen = szenen.start.optionen.filter((o) => o.dann !== 'wette'); delete szenen.sortiert.effekt.kxp; }
  const ende = await spieleSzenen({ id: 'aufraeumen', titel: un.titel, szenen }, 'start', 'besen'), e = { kiste: 'gut', halb: 'egal' }[ende] || ende; S.unordnung = e === 'gut' ? 0 : e === 'egal' ? Math.min(S.unordnung, un.rest) : klemme(S.unordnung + un.mehr);
  if (ende === e) lerne('logistik', e === 'gut' ? 2 : 1); if (e === 'gut') { herz(6); const c = wirke({ ruhe: un.fertigRuhe }); melde('gut', 'Aufgeräumt', `${un.fertig} ${c[0]?.[0] || ''}`); } return e;
}
