// Was zwischen den Kindern passiert: zusammen spielen, streiten, aushecken, sich wecken und anstecken, helfen. Dazu Geschwisterzeit und Familienorden.
// Inhalte und Stellschrauben in daten/geschwister.js, wer wo ist in kinder.js. Den Takt gibt spiel.js vor.
import { regeln as r, phasen, phaseNeu, spiele, spielStart, spielGut, streite, selbst, trennen, wirkung, komplotte, komplottWege, komplottWirkung, fronten, frontWirkung, wandelSatz, zeit, geholfen, bloedsinn, bloedsinnBaby, alarm as alarmTexte, orden } from '../daten/geschwister.js';
import { G, klemme, wahl, ziehe, level, lerne, chance, wirke, vergeht, uhr, herz, skillName, spielLeer, alarmLeer, fuelle } from './zustand.js';
import { familienPhase, lage, kinder, kindNr, dabei, umDich, alleImBett, paare, phase, mitFokus } from './kinder.js';
import { dialog, melde } from './ui.js';
import { plus, preis, mottoWert } from './familienwerte.js';
import { familienrat } from './familienrat.js';
import { motto as rat } from '../daten/familienwerte.js';
import { spieleSzenen, situationSzenen } from './quests.js';
import { minispiel } from './minispiele.js';
import { grosseFeier } from './anzeigen.js';
import { ton, vibriere, musik } from './ton.js';
import { wutMal, streitPlus } from './hausgast.js';
import { wutKuerzer, wutFrist } from './wirkung.js';

const zwischen = ([a, b]) => a + Math.random() * (b - a), harmonie = () => level('bande:harmonie'), unfug = () => level('bande:unfug');
const mitPaar = async (a, b, tu) => { const alt = G.paar; G.paar = [a.nr, b.nr]; try { return await tu(); } finally { G.paar = alt; } };
const namen = (t, laut, leise) => t.replaceAll('{laut}', laut.name).replaceAll('{leise}', leise?.name ?? '{partner}');
const passt = (p) => (q) => q.p[0] <= p && q.p[1] >= p;

// ---- Familienorden
export const hatOrden = (id) => G.S.orden.includes(id);
export async function verleihe(id, a, b) {
  const S = G.S, o = orden.find((q) => q.id === id); if (!o || hatOrden(id) || !S.babys.length) return false; S.orden.push(id); ton('aufstieg'); vibriere([40, 60, 40]); herz(10);
  await mitPaar(a || kindNr(0), b || kinder().at(-1), () => grosseFeier({ titel: 'Familienorden!', icon: o.icon, gross: o.titel, spruch: o.text, klein: 'Steht ab jetzt im Album.', optionen: [{ text: 'An die Wand damit' }] })); return true;
}
// Was sich am Stand ablesen lässt, wird hier geprüft. Alles andere vergibt die Stelle, an der es passiert
export const faellig = (S = G.S) => [['drei', S.babys.length > 1], ['nobel', S.gesamt.frieden >= 5], ['helfer', S.gesamt.helfer >= 5], ['feuerwehr', S.gesamt.gerettet >= 5], ['dicht', harmonie() >= 7], ['duo', unfug() >= 7]].filter(([id, ja]) => ja && !S.orden.includes(id)).map(([id]) => id);
export async function pruefeOrden() { if (G.S.babys.length) for (const id of faellig()) await verleihe(id); }

// ---- Zusammen spielen
// Welche zwei könnten jetzt? Beide da, wach, zufrieden genug und alt genug
export const spielPaare = () => G.S.spiel.id || G.S.alarm.art ? [] : paare(dabei().filter((q) => !q.schreit && q.k.muede > 12 && q.k.hunger > 12)).filter(([a, b]) => phase(a, b) > 0);
export const spielChance = (a, b) => klemme(phasen[phase(a, b) - 1].chance + (harmonie() - 1) * r.chance.harmonie + mottoWert('chance', 0), 0, 0.8);
export const spielDauer = (p) => (zwischen(phasen[p - 1].dauer) + (harmonie() - 1) * r.laenger.harmonie + (p > 2 ? (unfug() - 1) * r.laenger.unfug : 0) + plus('bude')) * mottoWert('dauer', 1) * (G.S.tag.regeln ? zeit.regeln.kuerzer : 1);
// Wie wahrscheinlich es kracht, und wie wahrscheinlich sie stattdessen etwas aushecken
export function streitChance(a, b) { const not = [a, b].some((q) => q.k.hunger < 25 || q.k.muede < 25), s = r.streit; return klemme(phasen[phase(a, b) - 1].streit - (harmonie() - 1) * s.harmonie + Math.abs(a.k.naehe - b.k.naehe) * s.unfair + (not ? s.not : 0) + mottoWert('streit', 0) + streitPlus(), s.min, s.max); }
export function komplottChance(a, b) { const g = phasen[phase(a, b) - 1].komplott, k = r.komplott; return g ? klemme((g + (harmonie() - 1) * k.harmonie + (unfug() - 1) * k.unfug + preis('wir') + mottoWert('komplott', 0)) * (G.S.tag.regeln ? k.regeln : 1), 0, k.max) : 0; }
export function beginne(a, b) {
  const S = G.S, p = phase(a, b), q = wahl(spiele.filter(passt(p))), neu = !S.flags['phase_' + 'abcde'[p - 1]], d = spielDauer(p); S.flags['phase_' + 'abcde'[p - 1]] = true;
  S.spiel = { id: q.id, wer: [a.nr, b.nr], bis: S.min + d }; S.gesamt.spiele++; S.sperre.spielen = S.spiel.bis + r.pause; G.paar = [a.nr, b.nr];
  melde('gut', neu ? `${phaseNeu.titel}: ${phasen[p - 1].name}` : q.name, neu ? phasen[p - 1].text : `${q.text} ${Math.random() < 0.4 ? wahl(spielStart) : ''}`, 6500);
  const frei = !umDich().length; if (frei) melde('info', 'Du hast frei', `Bis etwa ${uhr(S.spiel.bis)}. Falls nichts passiert. Es passiert etwas.`, 5000);
}
export const spielPaar = () => G.S.spiel.wer.map(kindNr);
export const brichAb = () => { G.S.spiel = spielLeer(); };
// Was die zwei einander geben, solange sie spielen
export function spielWirkt(h) { const S = G.S; if (!S.spiel.id) return; const [a, b] = spielPaar(), p = phasen[Math.max(0, phase(a, b) - 1)]; for (const q of [a, b]) { q.k.luft = klemme(q.k.luft + (p.luft + q.bedarf('luft')) * h); q.k.naehe = klemme(q.k.naehe + p.naehe * h); } }
// Das Spiel ist aus. Liefert 'gut' | 'streit' | 'komplott'
export function ausgang(a, b) { const x = Math.random(), s = streitChance(a, b), k = (1 - s) * komplottChance(a, b); return x < s ? 'streit' : x < s + k ? 'komplott' : 'gut'; }
export async function endet(wie) {
  const S = G.S, [a, b] = spielPaar(), p = phase(a, b) || 1, spiel = S.spiel.id; wie ||= ausgang(a, b); brichAb();
  await mitPaar(a, b, () => mitFokus(b.nr, async () => {
    lerne('bande:harmonie', wie === 'gut' ? r.xp.spiel : 1); if (p > 2) lerne('bande:unfug', r.xp.unfugSpiel);
    if (wie === 'streit') return streit(a, b, p); if (wie === 'komplott') return komplott(a, b, p);
    herz(4); melde('gut', spiele.find((q) => q.id === spiel)?.name || 'Zusammen gespielt', wahl(spielGut), 5200, 'bande:harmonie');
    for (const id of ['grosses', { 2: 'lachen', 4: 'miteinander', 5: 'eingeschworen' }[p], p >= 3 && 'frieden']) if (id && await verleihe(id, a, b)) break; // höchstens einer auf einmal
  })); return wie;
}

// ---- Streit schlichten. Sie selbst machen lassen ist riskant, trennen klappt immer und lehrt nichts
const beide = (a, b, e) => { const { naehe, luft, ...rest } = e; for (const q of [a, b]) { if (naehe) q.k.naehe = klemme(q.k.naehe + naehe); if (luft) q.k.luft = klemme(q.k.luft + luft); } return wirke(rest); };
export async function streit(a, b, p = phase(a, b) || 1) {
  const S = G.S, l = streite.filter(passt(p)), neu = l.filter((q) => !S.fertig.includes('z_' + q.id)), q = wahl(neu.length ? neu : l); if (neu.length) S.fertig.push('z_' + q.id); S.gesamt.streit++; S.letzteQuest = S.min; ton('weinen'); vibriere([50, 40, 50]);
  const klein = p < 3, c = klemme(chance(['bande:harmonie', selbst.wert])), prozent = (v) => `${Math.round(v * 100)} %`;
  const i = await dialog({ titel: q.titel, text: q.text, icon: 'ausruf', optionen: [...q.wege.map(([t, s, w]) => ({ text: t, zusatz: `${skillName(s)} Level ${level(s)}, ${prozent(chance([s, w]))}` })), { text: selbst.text, zusatz: klein ? 'Dafür ist {klein} noch zu klein' : `${skillName('bande:harmonie')} Level ${harmonie()}, ${prozent(c)}. Klappt es, lernen sie am meisten`, aus: klein }, { text: trennen.text, zusatz: trennen.zusatz }] });
  let text, e, gut = true, allein = false;
  if (q.wege[i]) { const [, s, w, ja, nein] = q.wege[i]; gut = Math.random() < chance([s, w]); lerne(s, gut ? 2 : 1); text = gut ? ja : nein; e = gut ? wirkung.gut : wirkung.schlecht; lerne('bande:harmonie', gut ? r.xp.streitGut : r.xp.streitSchlecht); }
  else if (i === q.wege.length) { allein = gut = Math.random() < c; text = wahl(gut ? selbst.gut : selbst.schlecht); e = gut ? wirkung.selbstGut : wirkung.selbstSchlecht; lerne('bande:harmonie', gut ? r.xp.streitSelbst : r.xp.streitSchlecht); }
  else { text = trennen.satz; e = wirkung.trennen; gut = false; S.sperre.spielen = S.min + 240; }
  ton(gut ? 'gut' : 'schlecht'); const chips = beide(a, b, e); await dialog({ titel: q.titel, text, icon: gut ? 'herz' : 'ausruf', chips });
  if (gut) { S.gesamt.frieden++; S.tag.gut++; herz(5); } if (allein) await verleihe('selbst', a, b); return gut;
}

// ---- Sie hecken etwas aus
export async function komplott(a, b, p = phase(a, b)) {
  const S = G.S, l = komplotte.filter(passt(p)), neu = l.filter((q) => !S.fertig.includes('k_' + q.id)), q = wahl(neu.length ? neu : l.length ? l : komplotte); if (neu.length) S.fertig.push('k_' + q.id); S.gesamt.komplott++; S.letzteQuest = S.min; ton('schlecht');
  S.unordnung = Math.round(klemme(S.unordnung + q.unordnung * preis('meister', 1))); const g = komplottWirkung, nurRuhe = ({ naehe, ...e }) => e;
  const e = await spieleSzenen({ id: 'komplott', titel: q.titel, szenen: situationSzenen(q.text, komplottWege, { gut: nurRuhe(g.gut), schlecht: nurRuhe(g.schlecht) }) }, 'start', g.icon);
  lerne('bande:unfug', r.xp.komplott); lerne('bande:harmonie', 1); if (e === 'gut') { herz(8 + plus('lachen')); S.tag.gut++; beide(a, b, { naehe: g.gut.naehe + plus('meister') }); } await verleihe('komplizen', a, b); return e;
}

// ---- Neue Baustellen: Was bei der Pflege leichter wird, kommt hier wieder dazu
export const frontMoeglich = () => { const p = familienPhase(); return fronten.filter((q) => q.p[0] <= p && q.p[1] >= p); };
export async function front() {
  const S = G.S, l = dabei(), [a, b] = l.slice(-2), alle = frontMoeglich(), neu = alle.filter((q) => !S.fertig.includes('f_' + q.id)), q = wahl(neu.length ? neu : alle); if (!q || !b) return; if (neu.length) S.fertig.push('f_' + q.id); S.letzteQuest = S.min;
  const e = await mitPaar(a, b, () => mitFokus('alle', () => spieleSzenen({ id: 'front', titel: q.titel, szenen: situationSzenen(q.text, q.wege, frontWirkung) }, 'start', frontWirkung.icon))); if (e === 'gut') { S.tag.gut++; herz(6); } lerne('bande:harmonie', e === 'gut' ? 2 : 1); return e;
}
// Neue Phase: einmal sagen, was ab jetzt leichter und was schwerer ist
export async function phasenwechsel() {
  const S = G.S, p = familienPhase(); if (!p || S.flags['wandel_' + 'abcde'[p - 1]]) return; S.flags['wandel_' + 'abcde'[p - 1]] = true; const [a, b] = kinder().slice(-2), w = lage();
  await mitPaar(a, b, () => dialog({ titel: `Ab jetzt: ${phasen[p - 1].name}`, text: p === 1 ? 'So fängt es an.' : wandelSatz, icon: 'kloetze', chips: [[w.leichter, true], [w.schwerer, false]].map(([t, g]) => [fuelle(t), g]), optionen: [{ text: p === 1 ? 'Durchatmen' : 'Natürlich' }] }));
}

// ---- Blödsinn nebenher: Wer gerade nicht spielt, macht es dir schwerer. Liefert { schwer, text } oder null
export function stoerung(nr, zufall = Math.random) {
  const b = r.bloedsinn, l = umDich().filter((q) => q.nr !== nr && !q.alarm); if (!l.length) return null;
  for (const q of ziehe(l.map((x) => [x, 1]), l.length)) {
    const gross = q.stufe >= b.abStufe, p = gross ? Math.min(b.max, b.basis + (unfug() - 1) * b.unfug + preis('lachen')) * (G.S.tag.regeln ? r.komplott.regeln : 1) : b.baby;
    if (zufall() < p) return { schwer: gross ? 1 + preis('bude') : 1, text: fuelle(namen(wahl(gross ? bloedsinn : bloedsinnBaby), q)) };
  } return null;
}
// ---- Ein großes Kind hilft beim kleinen. Liefert das helfende Kind oder null
export function helfer(q) { const h = r.helfer, l = umDich().filter((x) => x.nr !== q.nr && x.stufe >= h.abStufe && x.stufe > q.stufe + 1 && x.k.naehe > 25 && !x.alarm); return l.length && Math.random() < h.basis + (harmonie() - 1) * h.harmonie + (G.S.tag.helfer ? h.amt : 0) + plus('wir') ? l[0] : null; }
export function halfMit(h, q) { const S = G.S; S.gesamt.helfer++; h.k.naehe = klemme(h.k.naehe + r.helfer.naehe); lerne('bande:harmonie', 1); lerne(h.nr ? `kind${h.nr}:selbst` : 'kind0:selbst', 1); G.paar = [h.nr, q.nr]; herz(3); return wahl(geholfen); }

// ---- Alarm: Ein Kind wacht nachts auf oder hat einen Wutanfall. Dauert es zu lange, steckt es das nächste an
const nochRuhig = (art) => (art === 'nacht' ? kinder().filter((q) => q.imBett) : dabei().filter((q) => q.stufe >= 3)).filter((q) => !q.alarm);
const frist = (art) => plus('kette') + (art === 'nacht' ? r.nacht.frist + (harmonie() - 1) * r.nacht.proLevel : r.wut.frist + (harmonie() - 1) * r.wut.proLevel + wutFrist(level('deeskalation')));
// Wer wird als Nächstes laut? Chance pro Stunde und Kind
export const wachChance = (q) => Math.max(0.04, (q.stufe <= 4 ? r.nacht.baby : q.stufe <= 8 ? r.nacht.chance : r.nacht.chance / 2) - (harmonie() - 1) * r.nacht.harmonie) * plus('bett', 1);
export const wutChance = (q) => q.stufe < r.wut.ab || q.stufe > r.wut.bis || q.spielt ? 0 : wutMal() * r.wut.chance * (Math.min(q.k.hunger, q.k.muede, q.k.naehe) < 30 ? r.wut.not : 1);
export function alarmPruefen(h) {
  const S = G.S; const allein = !S.babys.length; if (S.alarm.art || S.quest) return;
  if (alleImBett()) { if (allein) return; if (S.tag.wach < r.nacht.hoechstens && S.min > S.tag.bettUm + 30 && S.min < 22.5 * 60) for (const q of kinder()) if (Math.random() < wachChance(q) * h) return schlageAlarm('nacht', q); return; }
  if (S.tag.wut >= (allein ? r.wut.alleinProTag : r.wut.proTag) || (S.sperre.wut || 0) > S.min || S.min > 20 * 60 || S.min < 7.5 * 60) return; const da = dabei(); if (da.length < (allein ? 1 : 2)) return;
  for (const q of da) if (Math.random() < wutChance(q) * h) return schlageAlarm('wut', q);
}
export function schlageAlarm(art, q) {
  const S = G.S, t = alarmTexte[art], andere = nochRuhig(art).filter((x) => x.nr !== q.nr); if (S.spiel.id && art === 'wut') brichAb(); delete S.flags.alarm_max; S.alarm = { art, wer: [q.nr], von: S.min, um: S.min + frist(art) }; S.tag[art === 'nacht' ? 'wach' : 'wut']++; if (art === 'wut') S.sperre.wut = S.min + r.wut.pause;
  ton('weinen'); vibriere([60, 40, 60]); melde('schlecht', namen(t.titel, q), S.babys.length ? `${namen(wahl(t.start), q, wahl(andere))} Zeit bis ungefähr ${uhr(S.alarm.um)}.` : namen(wahl(t.startAllein), q), 7500);
}
// Läuft jede Spielminute mit. Liefert true, wenn gerade eines angesteckt wurde
export function alarmTick(h, partnerDa) {
  const S = G.S, a = S.alarm, t = alarmTexte[a.art]; if (!a.art) return false;
  const nacht = a.art === 'nacht'; a.wer = a.wer.filter((n) => nacht ? kindNr(n).imBett : kindNr(n).ort === 'dabei'); if (!a.wer.length) { S.alarm = alarmLeer(); return false; }
  S.b.ruhe = klemme(S.b.ruhe - r.ruheProStunde * a.wer.length * (1 - level('nerven') * 0.06) * h); S.tag.schrei += h * 0.5; if (nacht) S.b.schlaf = klemme(S.b.schlaf + r.nacht.schlaf * h);
  for (const n of a.wer) { const q = kindNr(n); q.k.naehe = klemme(q.k.naehe - 14 * h); }
  if (!nacht && S.min - a.von > r.wut.vorbei - wutKuerzer(level('deeskalation'))) { for (const n of a.wer) { const q = kindNr(n); q.k.naehe = Math.min(q.k.naehe, 35); } S.alarm = alarmLeer(); melde('info', 'Vorbei', t.vorbei, 6000); return false; }
  if (S.min < a.um) return false;
  const laut = kindNr(a.wer.at(-1)), l = nochRuhig(a.art); a.um = S.min + frist(a.art);
  if (partnerDa && a.wer.length && Math.random() < r.partnerHilft[0] + level('partner:sehen') * r.partnerHilft[1] + (a.wer.length > 1 ? 0.25 : 0)) { const q = kindNr(a.wer.shift()); beruhigt(q, a.art); if (!a.wer.length) S.alarm = alarmLeer(); lerne('partner:sehen', 1); melde('gut', '{partner} nimmt ' + q.name, a.wer.length ? 'Ohne ein Wort. Ihr seht euch kurz an. Raumdeckung.' : 'Ungefragt, auf Socken. Du bleibst liegen und bist verliebt.'); return false; }
  if (!l.length) return false; const q = wahl(l); a.wer.push(q.nr); ton('weinen'); vibriere([80, 40, 80]); melde('schlecht', `${q.name} ist jetzt auch ${nacht ? 'wach' : 'wütend'}`, namen(wahl(t.an), laut, q), 6500); return true;
}
function beruhigt(q, art) { q.k.naehe = Math.max(q.k.naehe, art === 'nacht' ? 75 : 55); }
// Ein Kind aus dem Alarm beruhigen
export async function beruhige(nr) {
  const S = G.S, a = S.alarm, q = kindNr(nr), art = a.art, t = alarmTexte[art], leise = nochRuhig(art)[0] || kinder().find((x) => x.nr !== nr), allein = a.wer.length === 1, anfangs = Math.max(a.wer.length, S.flags.alarm_max || 1); S.flags.alarm_max = anfangs;
  await mitFokus(nr, async () => {
    let gut, text;
    if (art === 'nacht') { gut = await minispiel(fuelle(t.knopf), { art: 'takt', schwer: q.stufe <= 4 ? 0 : 1 }, level('beruhigen'), 'beruhigen'); lerne('beruhigen', gut ? 2 : 1); text = namen(wahl(gut ? t.gut : t.schlecht), q, leise); vergeht(r.nacht.minuten); }
    else {
      const o = t.wege.filter((w) => !w.ab || leise && [q, leise].every((x) => x.stufe >= w.ab) && dabei().includes(leise)), noch = nochRuhig(art).length > 0, l = o.filter((w) => !w.rettet || noch);
      const i = await dialog({ titel: namen(t.titel, q), text: `${q.name} ist außer sich.${a.wer.length > 1 ? ` ${a.wer.filter((n) => n !== nr).map((n) => kindNr(n).name).join(' und ')} auch.` : ''}`, icon: t.icon, optionen: l.map((w) => ({ text: namen(w.text, q, leise), zusatz: w.probe ? `${skillName(w.probe[0])} Level ${level(w.probe[0])}, ${Math.round(chance(w.probe) * 100)} %${w.rettet ? '. Steckt dann niemanden mehr an' : ''}` : `Geschicklichkeit, ${skillName(w.skill)} Level ${level(w.skill)}` })) }), w = l[i];
      gut = w.probe ? Math.random() < chance(w.probe) : await minispiel(fuelle(t.knopf), w.spiel, level(w.skill), w.skill); lerne(w.probe?.[0] || w.skill, (w.punkte || [2, 1])[gut ? 0 : 1]); if (gut) for (const [k, n] of Object.entries(w.kxp || {})) lerne(`kind${nr}:${k}`, n); text = namen(gut ? w.gut : w.schlecht, q, leise); vergeht(r.wut.minuten);
      if (w.rettet) { if (gut) a.um = Math.max(a.um, S.min + 45); melde(gut ? 'gut' : 'schlecht', fuelle(namen(w.text, q, leise)), text, 6000); return; }
    }
    if (!gut) { melde('schlecht', fuelle(t.knopf), text, 5200); return; }
    a.wer = a.wer.filter((n) => n !== nr); beruhigt(q, art); herz(5); ton('gut'); const ende = !a.wer.length, rechtzeitig = ende && allein && anfangs === 1;
    if (ende) { S.alarm = alarmLeer(); delete S.flags.alarm_max; if (rechtzeitig) { S.gesamt.gerettet++; lerne('bande:harmonie', r.xp.getroestet); } if (art === 'nacht') musik('nacht'); }
    melde('gut', q.name, `${text}${rechtzeitig ? ' ' + (S.babys.length ? t.schnell : t.schnellAllein) : ende ? '' : ` Bleibt noch: ${a.wer.map((n) => kindNr(n).name).join(' und ')}.`}`, 6000, 'beruhigen');
    if (ende && anfangs >= kinder().length && anfangs > 1) await verleihe('domino');
  });
}

// ---- Geschwisterzeit: was du selbst dafür tust
export async function geschwisterzeit() {
  const S = G.S, z = zeit, frei = (k) => (S.sperre['gz_' + k] || 0) <= S.min, l = paare(dabei()).filter(([a, b]) => phase(a, b) > 0 && !a.spielt && !b.spielt), o = [], min = z.minuten;
  const pw = l.length > 1 ? l[Math.floor(S.tag.taten % l.length)] : l[0], [a, b] = pw || [], jung = pw && phase(a, b) < 3, altesPaar = G.paar; if (pw) G.paar = [a.nr, b.nr];
  try {
    if (pw) {
      o.push({ text: z.anregen.name, zusatz: frei('anregen') ? z.anregen.zusatz : `Wieder ab ${uhr(S.sperre.gz_anregen)}`, aus: !frei('anregen'), f: async () => { S.sperre.gz_anregen = S.min + z.sperre.anregen; vergeht(min.anregen); const ok = Math.random() < klemme(z.anregen.klappt[0] + (harmonie() - 1) * z.anregen.klappt[1], 0, 0.95); await dialog({ titel: z.anregen.name, text: wahl(ok ? jung ? z.anregen.jung : z.anregen.text : z.anregen.nein), icon: 'kloetze' }); if (ok) beginne(a, b); } });
      o.push({ text: z.zusammen.name, zusatz: frei('zusammen') ? z.zusammen.zusatz : 'Für heute reicht es', aus: !frei('zusammen'), f: async () => {
        S.sperre.gz_zusammen = S.min + z.sperre.zusammen; const wege = jung ? z.zusammen.jung : z.zusammen.wege, i = await dialog({ titel: z.zusammen.name, icon: 'paar', optionen: wege.map(([t, s, w]) => ({ text: t, zusatz: `${skillName(s)} Level ${level(s)}, ${Math.round(chance([s, w]) * 100)} %` })) }), [t, s, w, ja, nein] = wege[i], ok = Math.random() < chance([s, w]);
        lerne(s, ok ? 2 : 1); lerne('bande:harmonie', z.zusammen.xp[ok ? 0 : 1]); vergeht(min.zusammen); const chips = beide(a, b, ok ? z.zusammen.gut : z.zusammen.schlecht); if (ok) { herz(6); S.tag.gut++; } ton(ok ? 'gut' : 'schlecht'); await dialog({ titel: t, text: ok ? ja : nein, icon: ok ? 'herz' : 'ausruf', chips }); } });
    }
    for (const q of dabei().filter((x) => !x.spielt)) o.push({ text: z.allein.name.replace('{kind}', q.name), zusatz: frei('allein_' + 'abc'[q.nr]) ? z.allein.zusatz : 'Heute schon gehabt', aus: !frei('allein_' + 'abc'[q.nr]), f: async () => { S.sperre['gz_allein_' + 'abc'[q.nr]] = 9999; vergeht(min.allein); q.k.naehe = klemme(q.k.naehe + z.allein.naehe); for (const x of dabei()) if (x.nr !== q.nr) x.k.naehe = klemme(x.k.naehe + z.allein.andere); herz(6); await mitFokus(q.nr, () => dialog({ titel: z.allein.name, text: wahl(q.stufe < 5 ? z.allein.jung : z.allein.texte), icon: 'herz', chips: wirke({ ruhe: 3 }) })); } });
    if (pw && a.stufe >= r.helfer.abStufe) o.push({ text: z.aufgabe.name, zusatz: S.tag.helfer ? 'Gilt heute schon' : z.aufgabe.zusatz, aus: !!S.tag.helfer, f: async () => { S.tag.helfer = 1; vergeht(min.aufgabe); a.k.naehe = klemme(a.k.naehe + z.aufgabe.naehe); lerne('bande:harmonie', z.aufgabe.xp); lerne(`kind${a.nr}:selbst`, 2); await dialog({ titel: z.aufgabe.name, text: wahl(z.aufgabe.texte), icon: 'krone' }); } });
    if (kinder().some((q) => q.stufe >= 7)) o.push({ text: z.regeln.name, zusatz: S.tag.regeln ? 'Gilt heute schon. Offiziell' : z.regeln.zusatz, aus: !!S.tag.regeln, f: async () => { S.tag.regeln = 1; vergeht(min.regeln); for (const q of dabei()) q.k.naehe = klemme(q.k.naehe + z.regeln.naehe); lerne('haltung', 1); await dialog({ titel: z.regeln.name, text: wahl(z.regeln.texte), icon: 'buch' }); } });
    if (pw) o.push({ text: z.quatsch.name, zusatz: frei('quatsch') ? z.quatsch.zusatz : 'Für heute reicht der Quatsch', aus: !frei('quatsch'), f: async () => { S.sperre.gz_quatsch = S.min + z.sperre.quatsch; vergeht(min.quatsch); lerne('bande:unfug', z.quatsch.xp); S.unordnung = Math.round(klemme(S.unordnung + z.quatsch.unordnung)); herz(6); await dialog({ titel: z.quatsch.name, text: wahl(jung ? z.quatsch.jung : z.quatsch.texte), icon: 'monster', chips: [...beide(a, b, z.quatsch.effekt), ['Unordnung', false]] }); } });
    o.unshift({ text: rat.titel, zusatz: (S.sperre.motto || 0) > S.min ? `Motto: ${rat.wahl[S.motto]?.name}. Gilt bis morgen` : `${S.motto ? `Motto: ${rat.wahl[S.motto].name}. ` : ''}${rat.zusatz}`, aus: (S.sperre.motto || 0) > S.min, f: familienrat });
    const i = await dialog({ titel: z.titel, text: z.text, icon: 'kloetze', optionen: [...o, { text: 'Später' }] }); await o[i]?.f();
  } finally { G.paar = altesPaar; }
}
