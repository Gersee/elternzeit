// Passen alle ins Bett? Reine Rechnung für das Minispiel „Quer im Bett“, ohne Oberfläche.
// Ein Teil: { art: 'kind' | 'gross' | 'kram', felder, rot: Vierteldrehungen 0-3, x, y = linke obere Ecke in Feldern }
// Große liegen längs mit dem Kopf oben (rot 0) oder warten quer vor dem Bett (rot 3).
import { bett, posen, kram } from '../daten/querbett.js';

const L = bett.laenge;
// Felder nach k Vierteldrehungen im Uhrzeigersinn, an die Ecke 0/0 geschoben. Die Reihenfolge bleibt: erst der Kopf
export function gedreht(felder, k) {
  let f = felder; for (let i = 0; i < k; i++) f = f.map(([x, y]) => [-y, x]);
  const mx = Math.min(...f.map((q) => q[0])), my = Math.min(...f.map((q) => q[1])); return f.map(([x, y]) => [x - mx, y - my]);
}
export const felderVon = (t) => gedreht(t.felder, t.rot);
export const masse = (t) => { const f = felderVon(t); return [Math.max(...f.map((q) => q[0])) + 1, Math.max(...f.map((q) => q[1])) + 1]; };
export const imBett = (t, B) => { const [w, h] = masse(t); return Number.isInteger(t.x) && Number.isInteger(t.y) && t.x >= 0 && t.y >= 0 && t.x + w <= B && t.y + h <= L; };
// Setzt ein Teil ganz ins Bett. Große rutschen von allein mit dem Kopf aufs Kissen
export function einpassen(t, B) { const [w, h] = masse(t); return { ...t, x: Math.max(0, Math.min(B - w, Math.round(t.x))), y: t.art === 'gross' && !t.rot ? 0 : Math.max(0, Math.min(L - h, Math.round(t.y))) }; }
// Eine Drehung um die eigene Mitte
export function drehe(t, B) {
  const drin = imBett(t, B), [w, h] = masse(t), n = { ...t, rot: t.art === 'gross' ? (t.rot ? 0 : 3) : (t.rot + 1) % 4 }, [a, b] = masse(n);
  n.x = t.x + (w - a) / 2; n.y = t.y + (h - b) / 2; if (!drin) return n; n.x = Math.floor(n.x); n.y = Math.floor(n.y); return einpassen(n, B);
}
const maske = (t, B) => felderVon(t).reduce((m, [x, y]) => m | 1 << (t.y + y) * B + t.x + x, 0);
// Welche Teile liegen übereinander? Liefert Paare von Nummern, nur für Teile im Bett
export function ueberlappt(teile, B) {
  const aus = [], m = teile.map((t) => imBett(t, B) ? maske(t, B) : 0); m.forEach((a, i) => m.forEach((b, j) => { if (i < j && a & b) aus.push([i, j]); })); return aus;
}
export const fertig = (teile, B) => teile.every((t) => imBett(t, B) && (t.art !== 'gross' || !t.rot && !t.y)) && !ueberlappt(teile, B).length;

// Alle Plätze eines Teils mit den Handgriffen, die sie kosten. Nur Kinder kosten etwas: jede Drehung und jedes Verschieben
function plaetze(t, B) {
  const aus = new Map(); let jetzt = t;
  for (let k = 0; k < (t.art === 'gross' ? 2 : 4); k++) {
    if (k) jetzt = drehe(jetzt, B); if (t.art === 'gross' && jetzt.rot) continue; const [w, h] = masse(jetzt);
    for (let y = 0; y <= (t.art === 'gross' ? 0 : L - h); y++) for (let x = 0; x <= B - w; x++) { const n = { ...jetzt, x, y }, m = maske(n, B), kosten = t.art === 'kind' ? k + (x !== jetzt.x || y !== jetzt.y) : 0; if (!aus.has(m) || aus.get(m).kosten > kosten) aus.set(m, { m, kosten, teil: n }); }
  }
  return [...aus.values()].sort((a, b) => a.kosten - b.kosten);
}
// Billigste Lösung: { kosten, teile } oder null. Große zuerst, sie haben am wenigsten Auswahl
export function loese(teile, B) {
  const rang = (t) => t.art === 'gross' ? 0 : t.art === 'kind' ? 1 : 3 - t.felder.length / 4, folge = teile.map((_, i) => i).sort((a, b) => rang(teile[a]) - rang(teile[b])), wo = teile.map((t) => plaetze(t, B)); let beste = null;
  const suche = (n, voll, kosten, weg) => {
    if (beste && kosten >= beste.kosten) return; if (n === folge.length) { const l = []; weg.forEach((p, i) => { l[folge[i]] = p.teil; }); beste = { kosten, teile: l }; return; }
    for (const p of wo[folge[n]]) { if (beste && kosten + p.kosten >= beste.kosten) return; if (!(p.m & voll)) suche(n + 1, voll | p.m, kosten + p.kosten, [...weg, p]); }
  };
  suche(0, 0, 0, []); return beste;
}

// Ein großer Mensch: drei oder vier Felder lang, mit angezogenem Knie eines breiter. seite: 0 = gerade, -1 links, 1 rechts
export function gross(lang, seite) { const f = Array.from({ length: lang }, (_, y) => [seite < 0 ? 1 : 0, y]); if (seite) f.splice(3, 0, [seite < 0 ? 0 : 1, 2]); return f; }
const nimm = (l, z) => l[Math.floor(z() * l.length)];
// Baut ein Bett, in das am Ende sicher alle passen und in dem jetzt mindestens ein Kind im Weg liegt.
// grosse: [Länge, ...], kinder: [Stufe, ...]. Liefert { B, teile: [Große, Kinder, Kram], kosten }
export function baue(grosse, kinder, z = Math.random) {
  const n = Math.min(kinder.length, 3), B = bett.breite[n - 1];
  for (let versuch = 0; versuch < 400; versuch++) {
    const ziel = versuch < 150 ? n + 1 : 1, frei = bett.frei[n - 1] + Math.floor(versuch / 60), teile = []; let voll = 0;
    grosse.forEach((lang, i) => teile.push({ art: 'gross', wer: i, felder: gross(lang, versuch < 200 && z() < 0.4 ? z() < 0.5 ? -1 : 1 : 0), rot: 3, x: 0, y: L + 1 }));
    const lege = (t) => { for (let i = 0; i < 40; i++) { t.rot = Math.floor(z() * 4); const [w, h] = masse(t); if (w > B || h > L) continue; t.x = Math.floor(z() * (B - w + 1)); t.y = Math.floor(z() * (L - h + 1)); const m = maske(t, B); if (!(m & voll)) { voll |= m; teile.push(t); return true; } } return false; };
    if (!kinder.slice(0, 3).every((st, i) => { const p = nimm(posen.filter((q) => (q.ab ?? 1) <= st && (q.bis ?? 99) >= st), z); return lege({ art: 'kind', wer: i, pose: p.name, felder: p.felder }); })) continue;
    let rest = B * L - teile.reduce((s, t) => s + t.felder.length, 0) - frei, da = true; if (rest < -frei) continue; const vorrat = [...kram];
    for (rest = Math.max(1, rest); rest > 0 && da;) { const q = nimm(vorrat.filter((k) => k.felder.length <= rest), z); if (!q) break; vorrat.splice(vorrat.indexOf(q), 1); rest -= q.felder.length; da = lege({ art: 'kram', ...q }); }
    if (!da) continue; const l = loese(teile, B); if (l && l.kosten >= ziel) return { B, teile, kosten: l.kosten };
  }
  return { B, teile: [...grosse.map((lang, i) => ({ art: 'gross', wer: i, felder: gross(lang, 0), rot: 3, x: 0, y: L + 1 })), ...kinder.slice(0, 3).map((_, i) => ({ art: 'kind', wer: i, pose: 'Pfeil', felder: posen[0].felder, rot: 0, x: 0, y: i }))], kosten: 2 * n };
}
