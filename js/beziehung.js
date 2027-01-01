// Ihr zwei: deine Gesten, die Ideen von {partner} und was dann doch dazwischenkommt. Inhalte und Stellschrauben in daten/beziehung.js.
import { regeln as r, gesten, ueberraschungen, anruf, abendanruf, stimmung } from '../daten/beziehung.js';
import { regeln as meister } from '../daten/kniffe.js';
import { partner as partnerSkills } from '../daten/familie.js';
import { G, klemme, wahl, ziehe, level, lerne, bekannt, chance, wirke, vergeht, minuten, herz, skillName, auszeitLeer, BEDARF, KINDBEDARF } from './zustand.js';
import { dialog, blende } from './ui.js';
import { ton, vibriere } from './ton.js';

// Wie eingespielt seid ihr? Mittel aus deinem und dem Beziehungs-Skill von {partner}
export const stufe = () => (level('beziehung') + level('partner:aufmerksam')) / 2;
// Chance auf eine Überraschung, je Gelegenheit
export function ideenChance(S = G.S) { const c = r.chance; return klemme(c.basis + stufe() * c.proStufe + Math.max(0, S.b.paar - c.paarAb) * c.proPaar + S.nachklang * c.proNachklang, c.min, c.max); }
// Chance, dass Gutgemeintes schiefgeht. Je besser {partner} im Alltag ist, desto seltener
export function pannenChance() { const p = r.panne, ids = Object.keys(partnerSkills); return klemme(p.basis - ids.reduce((n, k) => n + level('partner:' + k) - 1, 0) / ids.length * p.proPartner - (level('beziehung') - 1) * p.proDu, p.min, p.max); }
export const stimmungText = () => stimmung.find(([ab]) => ideenChance() >= ab)[1];
export const auszeit = (S = G.S) => ueberraschungen.find((u) => u.id === S.auszeit.id) || null;

// ---- Überraschungen
// lage: da = {partner} ist zu Hause, drin = du bist zu Hause, kita = Kind muss noch hin, abendFrei = heute Abend ist nichts geplant, bald = Uhrzeit der nächsten festen Quest
export function moeglich(lage, S = G.S, st = G.kapitel.stufe) {
  return ueberraschungen.filter((u) => u.ab <= st && u.bis >= st && u.stufe <= stufe() && !S.sperre['u_' + u.id] && S.min >= minuten(u.zeit[0]) && S.min <= minuten(u.zeit[1])
    && (u.wo === 'hier' ? lage.da && lage.drin : !lage.da) && (!u.kind || S.kindOrt === u.kind) && !(u.kind === 'schlaeft' && !S.imBett)
    && S.kindOrt !== 'partner' && (u.art !== 'kita' || lage.kita) && (u.art !== 'abend' || lage.abendFrei) && (u.art !== 'auszeit' || lage.bald > S.min + u.minuten)
    && !(u.art === 'auszeit' && lage.kita && S.min + u.minuten > 8.5 * 60));
}
// Liefert eine Überraschung oder null. Seltenes und Neues hat Vorrang
export function ziehen(lage, S = G.S) {
  if (Math.random() >= ideenChance(S)) return null;
  const [u] = ziehe(moeglich(lage, S).filter((q) => q.nebenbei || S.tag.ueber < r.proTag).map((q) => [q, (q.gewicht || 1) * (1 + q.stufe * 0.3) / (1 + (S.ueber[q.id] || 0))]), 1);
  return u && Math.random() < (u.selten ?? 1) ? u : null;
}

// Spielt die Überraschung. Rückgabe: 'auszeit' | 'kita' | 'abend' | 'geste' | 'nein'
export async function ueberrasche(u) {
  const S = G.S; S.sperre['u_' + u.id] = 9999; if (!u.nebenbei) S.tag.ueber++; S.ueber[u.id] = (S.ueber[u.id] || 0) + 1; S.letzteQuest = S.min; if (u.wo === 'frei') S.tag.frueh = 1;
  ton('kuss'); vibriere([20, 40, 20]); const schief = Math.random() < pannenChance();
  if (u.art === 'geste' || u.art === 'kita') {
    const p = schief && u.panne, e = p || u; lerne('partner:aufmerksam', 1); if (u.art === 'kita') { S.kindOrt = 'kita'; S.kita = 'dort'; } herz(8);
    await dialog({ titel: u.titel, text: wahl(e.texte), icon: u.icon, chips: wirke(e.effekt), optionen: [{ text: p ? 'Der Gedanke zählt. Komm her' : 'Danke, du' }] }); lerne('beziehung', 1); return u.art;
  }
  if (await dialog({ titel: u.titel, text: wahl(u.texte), icon: u.icon, optionen: [{ text: u.ja }, { text: u.nein, zusatz: 'Auch schön' }] }) === 1) {
    wirke({ paar: 6, naehe: 15, ruhe: 3 }); lerne('beziehung', 1); herz(5); return 'nein';
  }
  lerne('beziehung', 1);
  if (u.art === 'abend') { await ausgehen(u, schief); return 'abend'; }
  wirke(u.effekt); S.kindOrt = 'partner'; S.kindBis = S.min + u.minuten; S.auszeit = { id: u.id, anruf: u.weg && schief ? Math.round(S.min + u.minuten * (0.25 + Math.random() * 0.35)) : 0 }; herz(6); return 'auszeit';
}
// Ohne Zwischenfall zurück, das Kind ist schon wieder bei dir
export async function zurueck() {
  const S = G.S, u = auszeit(); S.auszeit = auszeitLeer(); if (!u) return; const k = u.weg ? r.geschafft : { paar: 4 };
  lerne('partner:aufmerksam', 2); lerne('partner:einschlafen', 1); if (u.weg) S.k.luft = Math.max(S.k.luft, 90); S.letzteQuest = S.min; herz(8); await dialog({ titel: 'Sie sind wieder da', text: u.zurueck, icon: u.icon, chips: wirke(k), optionen: [{ text: 'Na, ihr zwei?' }] });
}
const prozent = (p) => !bekannt(p[0]) ? '??? Unbekannter Skill' : `${skillName(p[0])} Level ${level(p[0])}, ${Math.round(chance(p) * 100)} %`;
// Der Anruf von unterwegs. true = der Ausflug geht weiter, false = sie kommen heim
export async function anrufen() {
  const S = G.S, st = G.kapitel.stufe, g = wahl(anruf.gruende.filter((q) => q.ab <= st && q.bis >= st)), probe = g.hilf.slice(1); S.auszeit.anruf = 0; S.letzteQuest = S.min; ton('schlecht'); vibriere([60, 60, 60]);
  const i = await dialog({ titel: anruf.titel, text: g.text, icon: 'alarm', optionen: [{ text: g.hilf[0], zusatz: prozent(probe) }, { text: anruf.vertrauen, zusatz: prozent(g.vertraut) }, { text: anruf.heim, zusatz: 'Gut gemeint war es trotzdem' }] });
  const p = i === 0 ? probe : i === 1 ? g.vertraut : null, ok = p && Math.random() < chance(p); if (p) { lerne(p[0], ok ? 2 : 1); ton(ok ? 'gut' : 'schlecht'); } lerne('beziehung', 1); herz(4);
  if (ok) { await dialog({ titel: 'Gerettet', text: `${i ? g.klappt : g.ja} ${anruf.weiter}`, icon: 'paar', chips: wirke(i ? anruf.effektVertrauen : anruf.effektHilfe) }); return true; }
  lerne('partner:aufmerksam', 1); await dialog({ titel: 'Gut gemeint', text: wahl(anruf.daheim), icon: 'herz', chips: wirke(p ? anruf.effektDaneben : anruf.effektHeim), optionen: [{ text: 'Schön, dass ihr da seid' }] }); return false;
}
// Babysitter: ein Abend zu zweit, vielleicht sogar ein ganzer
async function ausgehen(u, schief) {
  const S = G.S, a = abendanruf, bett = () => { S.kindOrt = 'schlaeft'; S.imBett = true; S.kindBis = 9999; S.tag.bettUm ||= Math.round(S.min); for (const b of S.babys) b.k = { hunger: 90, windel: 90, naehe: 90 }; };
  S.kindOrt = 'partner'; await blende('Ihr zwei', 'Draußen. Im Dunkeln. Ohne Wickeltasche.', 2600, 'warm'); vergeht(45); let ganz = !schief;
  if (schief) {
    const probe = a.hilf.slice(1); ton('schlecht'); vibriere([60, 60, 60]); const i = await dialog({ titel: a.titel, text: wahl(a.gruende), icon: 'alarm', optionen: [{ text: a.hilf[0], zusatz: prozent(probe) }, { text: a.heim, zusatz: 'Gut gemeint war es trotzdem' }] });
    ganz = i === 0 && Math.random() < chance(probe); if (i === 0) lerne(probe[0], ganz ? 2 : 1);
    if (ganz) await dialog({ titel: 'Gerettet', text: a.ja, icon: 'paar' }); else { vergeht(20); bett(); herz(10); lerne('partner:aufmerksam', 2); await dialog({ titel: 'Gut gemeint', text: i === 0 ? a.nein : a.daheim, icon: 'herz', chips: wirke(a.effekt), optionen: [{ text: 'Trotzdem ein schöner Abend' }] }); return; }
  }
  vergeht(75); bett(); herz(15); lerne('beziehung', 2); lerne('partner:aufmerksam', 2); S.nachklang = klemme(S.nachklang + 20); S.tag.gut++;
  await dialog({ titel: 'Ein ganzer Abend', text: u.zurueck, icon: 'paar', chips: wirke(u.effekt), optionen: [{ text: 'Das machen wir wieder' }] });
}

// ---- Deine Gesten
// Alles, was du schon kannst, dazu die nächste Idee als Vorgeschmack
export function gestenListe(S = G.S) {
  const l = level('beziehung'), kann = gesten.filter((g) => g.level <= l).map((g) => { const zu = g.ohneKind && S.kindOrt === 'dabei' ? 'Erst, wenn {kind} schläft oder versorgt ist' : (S.sperre['g_' + g.id] || 0) > S.min ? 'Heute schon gemacht. Wirkt noch' : g.effekt.essen < 0 && S.inv.essen < -g.effekt.essen ? 'Dafür ist der Kühlschrank zu leer' : ''; return { g, text: g.name, zusatz: zu || g.zusatz, aus: !!zu }; });
  const bald = gesten.find((g) => g.level > l); return [...kann.filter((x) => !x.aus).reverse(), ...kann.filter((x) => x.aus), ...(bald ? [{ text: bald.name, zusatz: `Ab Level ${bald.level} in „Zu zweit bleiben“`, aus: true }] : [])];
}
export async function gestenMenue() {
  const l = gestenListe(), i = await dialog({ titel: 'Für euch zwei', text: 'Kleine Dinge, oft. Die großen kommen dann von allein.', icon: 'paar', optionen: [...l, { text: 'Später' }] });
  if (!l[i]) return false; await geste(l[i].g); return true;
}
const halb = (e) => Object.fromEntries(Object.entries(e).map(([k, v]) => [k, (BEDARF[k] || KINDBEDARF[k]) && v > 0 ? v / 2 : v]));
export async function geste(g) {
  const S = G.S, dazwischen = !!g.stoer && Math.random() < g.stoer * (S.kindOrt === 'dabei' ? 1 : 0.5); S.sperre['g_' + g.id] = S.min + g.sperre; S.nachklang = klemme(S.nachklang + g.hall * (dazwischen ? 0.5 : 1)); ton('kuss');
  lerne('beziehung', 2); await dialog({ titel: g.name, text: dazwischen ? g.stoert : wahl(g.gut), icon: dazwischen ? 'herz' : 'paar', chips: wirke(dazwischen ? halb(g.effekt) : g.effekt), optionen: [{ text: dazwischen ? 'Eltern eben' : 'Schön' }] });
}

// ---- Alltagskniffe: Wirkung, manchmal als Meisterstück
export const meisterChance = (k) => klemme((level(k.skill) - k.level) * meister.meister, 0, meister.meisterMax);
export function kniffAnwenden(k) {
  const S = G.S, kunst = Math.random() < meisterChance(k); S.sperre['k_' + k.id] = S.min + k.sperre;
  const e = Object.fromEntries(Object.entries(k.effekt).map(([b, v]) => [b, kunst && (BEDARF[b] || KINDBEDARF[b]) && v > 0 ? v * meister.faktor : v])); lerne(k.skill, 1); if (k.partner) lerne('beziehung', 1);
  return { kunst, chips: wirke({ ...e, zeit: k.minuten }) };
}
