// Raumdeckung: Ab zwei Kindern teilt ihr euch auf. {partner} übernimmt ein Kind, bis die Kraft ausgeht. Werte und Texte in daten/familie.js.
import { raumdeckung as r, raumdeckungTexte as t } from '../daten/familie.js';
import cfg from '../daten/einstellungen.js';
import { G, klemme, wahl, level, lerne, vergeht, wirke, herz, uhr } from './zustand.js';
import { lage, kinder, kindNr, dabei, insBett } from './kinder.js';
import { dialog, melde } from './ui.js';
import { plus, preis, mottoWert } from './familienwerte.js';

const stufe = () => level('bande:team'), namen = (l) => l.map((n) => kindNr(n).name).join(' und ');
export const plaetze = () => plus('arm', 1);
export const kostet = (l = stufe()) => (r.kostet - (l - 1) * r.proLevel) * mottoWert('kraft', 1) * lage().partner;
export const takt = (l = stufe()) => r.takt[0] - (l - 1) * r.takt[1] - plus('blick');
export const erholt = (n) => { const q = G.S.team; q.kraft = klemme(q.kraft + n); };
export function nacht() { const S = G.S; S.team.wer = []; erholt(r.nachts + S.b.paar / 5 + plus('rat')); }
export function uebernimmt(wer) { const S = G.S; S.team.wer = wer; S.team.um = S.min + takt() / 2; }
// Das Menü am {partner}
export async function aufteilen() {
  const S = G.S, q = S.team, l = dabei(), n = plaetze(), kraft = Math.round(q.kraft), zuWenig = kraft < r.abKraft, o = [];
  const waehle = (wer) => async () => { const tausch = q.wer.length > 0; uebernimmt(wer); if ((S.sperre.team || 0) <= S.min) { lerne('bande:team', 2); S.sperre.team = S.min + 60; } melde('gut', `{partner} nimmt ${namen(wer)}`, (tausch ? t.tausch : wahl(t.nimmt)).replace('%n', namen(wer)), 5500, 'bande:team'); };
  for (const x of l) if (q.wer.join() !== String(x.nr)) o.push({ text: `{partner} nimmt ${x.name}`, zusatz: zuWenig ? 'Kaum noch Kraft' : `Reicht für ungefähr ${uhr(kraft / kostet() * 60).replace(/^0/, '')} Stunden. ${x.name} vermisst dich dabei etwas`, aus: zuWenig, f: waehle([x.nr]) });
  if (n > 1 && l.length > 2) l.forEach((x, i) => l.slice(i + 1).forEach((y) => o.push({ text: `{partner} nimmt ${x.name} und ${y.name}`, zusatz: zuWenig ? 'Kaum noch Kraft' : 'Kostet doppelt so viel Kraft', aus: zuWenig, f: waehle([x.nr, y.nr]) })));
  if (q.wer.length) o.push({ text: 'Alle wieder zu mir', zusatz: '{partner} erholt sich dann langsam', f: () => { q.wer = []; melde('info', 'Übergabe', t.frei); } });
  if (kraft < 75) o.push({ text: '{partner} eine echte Pause geben', zusatz: `${r.pauseDauer} Minuten alle Kinder allein. Gibt Kraft und Partnerschaft zurück`, aus: (S.sperre.teampause || 0) > S.min, f: async () => { q.wer = []; S.sperre.teampause = S.min + 200; vergeht(r.pauseDauer); erholt(r.pause); lerne('bande:team', 2); herz(4); await dialog({ titel: 'Auswechslung', text: t.pause, icon: 'paar', chips: wirke({ paar: 9, ruhe: -4 }) }); } });
  const i = await dialog({ titel: t.titel, text: t.frage, icon: 'paar', chips: [[`Kraft von ${S.partner.name}: ${kraft} %`, kraft >= 40], [`Raumdeckung Level ${stufe()}`, true]], optionen: [...o, { text: 'Lassen, wie es ist' }] }); await o[i]?.f();
}
// Läuft im Alltag mit
export function teamTick(h, da) {
  const S = G.S, q = S.team; if (!S.babys.length) return;
  q.wer = q.wer.filter((n) => kindNr(n).ort === 'dabei' && kinder()[n]); if (!q.wer.length) { q.kraft = klemme(q.kraft + r.erholt * h); return; }
  if (!da) { const n = namen(q.wer); q.wer = []; melde('info', 'Übergabe', t.geht.replace('%n', n), 5000); return; }
  q.kraft = klemme(q.kraft - kostet() * q.wer.length * h); S.b.paar = klemme(S.b.paar - (r.paar + preis('blick')) * h); for (const n of q.wer) kindNr(n).k.naehe = klemme(kindNr(n).k.naehe - r.naehe * mottoWert('naehe', 1) * h);
  if (q.kraft <= 0) { const n = namen(q.wer); q.wer = []; melde('schlecht', '{partner} ist leer', wahl(t.muede).replace('%n', n), 6000); return; }
  if (S.min < q.um) return; q.um = S.min + takt(); const k = kindNr(q.wer[Math.floor(S.min / 7) % q.wer.length]), abends = S.min >= cfg.bettzeitAb, el = level('partner:einschlafen');
  if (abends && !k.alarm && Math.min(k.k.hunger, k.k.windel) > 35 && Math.random() < r.bett[0] + el * r.bett[1]) { insBett(k); erholt(-r.bettKraft); q.wer = q.wer.filter((n) => n !== k.nr); lerne('bande:team', 2); lerne('partner:einschlafen', 1); herz(6); melde('gut', 'Doppelte Bettzeit', wahl(t.bett).replace('%n', k.name), 6000, 'bande:team'); return 'bett'; }
  const [b, v] = Object.entries(k.k).filter(([b]) => k.daten.bedarf[b] && (b !== 'muede' || !abends)).sort((x, y) => x[1] - y[1])[0]; if (v > 62) return;
  const kann = { windel: 'wickeln', hunger: 'kochen', muede: 'einschlafen' }[b], voll = r.fuellt[0] + level('partner:' + (kann || 'sehen')) * r.fuellt[1];
  if (b === 'hunger' && S.inv.essen > 0) S.inv.essen--; else if (b === 'windel' && k.stufe < 8 && S.inv.windeln > 0) S.inv.windeln--; else if (['hunger', 'windel'].includes(b) && !(b === 'windel' && k.stufe >= 8)) return; // ohne Vorräte kann auch {partner} nichts machen
  if (b === 'muede') { k.ort = 'schlaeft'; k.bis = S.min + klemme(125 - k.stufe * 9, 30, 120); return 'schlaf'; }
  k.k[b] = Math.max(k.k[b], Math.min(95, voll)); return b;
}
// Tagsüber: Kannst du kommen? true = {partner} macht heute früher Schluss
export const notrufChance = () => klemme(r.notruf.chance[0] + (stufe() - 1) * r.notruf.chance[1], 0, 0.9);
export async function notruf() {
  const S = G.S, n = r.notruf, ok = Math.random() < notrufChance(); S.team.notruf = S.kap + n.sperre; lerne('bande:team', 1);
  if (ok) { S.tag.frueh = 1; erholt(n.kraft); } await dialog({ titel: 'Notruf', text: ok ? t.notrufJa : wahl(t.notrufNein), icon: 'telefon', chips: wirke(ok ? { paar: n.paar, ruhe: 8 } : { ruhe: -3 }) }); return ok;
}
