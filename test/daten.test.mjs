// Prüft die Inhalte in daten/: Jeder Verweis muss stimmen. Nach jeder Änderung an Texten oder Quests laufen lassen.
import test from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
globalThis.document = { createElement: () => ({ getContext: () => new Proxy({}, { get: () => () => {}, set: () => true }) }), getElementById: () => null, hidden: false, addEventListener() {} };
globalThis.addEventListener = () => {}; const si = globalThis.setInterval; globalThis.setInterval = (...a) => { const t = si(...a); t.unref(); return t; };
const lade = async (p) => (await import(`../${p}`));
const { default: quests } = await lade('daten/quests/index.js'), { default: skills } = await lade('daten/skills.js'), { default: kapitel, festtage } = await lade('daten/kapitel.js'), { default: alltag } = await lade('daten/alltag.js'), { default: pausen } = await lade('daten/pausen.js');
const { default: schau } = await lade('daten/schauplaetze.js'), { default: kinder } = await lade('daten/kinder.js'), { default: filme } = await lade('daten/filme.js'), { default: formulare } = await lade('daten/formulare.js'), { default: ausfluege } = await lade('daten/ausfluege.js'), { default: buecher } = await lade('daten/buecher.js');
const { bande } = await lade('daten/geschwister.js'), { kind, partner } = await lade('daten/familie.js'), { typen, eigenschaften } = await lade('daten/charaktere.js'), herz = await lade('daten/herz.js');
const { iconNamen } = await lade('js/icons.js'), { arten } = await lade('js/minispiele.js'), { stadt, ausZeichen } = await lade('js/karte.js'), Z = await lade('js/zustand.js');
const orte = stadt().orte, icons = new Set(typeof iconNamen === 'function' ? iconNamen() : iconNamen), qid = new Set(quests.map((q) => q.id)), sid = new Set(schau.map((s) => s.id)), fid = new Set(filme.map((f) => f.id).filter(Boolean));
const skillOk = (s) => s.startsWith('bande:') ? s.slice(6) in bande : s.startsWith('kind:') ? s.slice(5) in kind : s.startsWith('partner:') ? s.slice(8) in partner : s in skills;
const FELDER = new Set([...Object.keys(Z.BEDARF), ...Object.keys(Z.KINDBEDARF), ...Object.keys(Z.VORRAT), 'geld', 'zeit', 'xp', 'kxp', 'pxp', 'kind', 'teleport', 'merke', 'film', 'chaos', 'sek']);
function effekt(e, wo) { for (const [k, v] of Object.entries(e || {})) { assert.ok(FELDER.has(k), `${wo}: unbekannter Effekt ${k}`); if (k === 'xp') for (const s in v) assert.ok(s in skills, `${wo}: ${s}`); if (k === 'kxp') for (const s in v) assert.ok(s in kind, `${wo}: ${s}`); if (k === 'pxp') for (const s in v) assert.ok(s in partner, `${wo}: ${s}`); if (k === 'teleport') assert.ok(orte[v], `${wo}: Ort ${v}`); if (k === 'film') assert.ok(fid.has(v), `${wo}: Film ${v}`); } }
function szenen(sz, starts, wo, enden) {
  const gesehen = new Set(), offen = [...starts];
  while (offen.length) { const id = offen.pop(); if (gesehen.has(id)) continue; gesehen.add(id); const s = sz[id], w = `${wo}/${id}`; assert.ok(s, `${w} fehlt`); effekt(s.effekt, w);
    if (s.gehe) { assert.ok(orte[s.gehe], `${w}: Ort ${s.gehe}`); assert.ok(s.hinweis && s.dann, w); offen.push(s.dann); continue; }
    assert.ok(s.text, `${w}: Text fehlt`); if (s.ende) { assert.ok(enden.includes(s.ende), `${w}: ende ${s.ende}`); continue; } assert.ok(s.optionen?.length, `${w}: Sackgasse`);
    for (const o of s.optionen) { assert.ok(o.text && o.dann, `${w}: Option`); effekt(o.effekt, w); offen.push(o.dann); if (o.probe || o.spiel || o.schauplatz) { assert.ok(o.sonst, `${w}: sonst fehlt bei „${o.text}“`); offen.push(o.sonst); } if (o.probe) assert.ok(skillOk(o.probe[0]), `${w}: ${o.probe[0]}`); if (o.schauplatz) assert.ok(sid.has(o.schauplatz), `${w}: ${o.schauplatz}`); if (o.spiel) spiel(o.spiel, w); if (o.skill) assert.ok(skillOk(o.skill), w); } }
  for (const id in sz) assert.ok(gesehen.has(id), `${wo}: Szene ${id} ist nie erreichbar`);
}
function spiel(s, w) { assert.ok(arten.includes(s.art), `${w}: Minispiel ${s.art}`); if (s.art === 'merken') { assert.equal(s.symbole.length, 4, w); s.symbole.forEach((i) => assert.ok(icons.has(i), `${w}: Icon ${i}`)); } if (s.art === 'zeitpunkt') assert.ok(s.schritte.length >= 2, w); if (s.art === 'suchen') assert.ok(icons.has(s.ziel), `${w}: Icon ${s.ziel}`); if (s.art === 'formular') assert.ok(formulare[s.satz], w); }

test('Quests: eindeutig, vollständig, ohne Sackgassen', () => {
  assert.equal(qid.size, quests.length);
  for (const q of quests) { szenen(q.szenen, ['start'], q.id, ['gut', 'schlecht', 'egal']); if (q.vorrat) { assert.ok(q.ab <= q.bis && /^\d\d:\d\d$/.test(q.um), q.id); } const a = q.ausloeser; assert.ok(['zeit', 'tuer', 'abend', 'nacht', 'date', 'folge', 'meilenstein', 'aktion:kita'].includes(a) || alltag.some((t) => 'aktion:' + t.id === a), `${q.id}: ${a}`); if (q.wenn?.skill) assert.ok(skillOk(q.wenn.skill[0])); if (q.wenn?.eigen) assert.ok(q.wenn.eigen in eigenschaften); if (q.wenn?.typ) assert.ok(q.wenn.typ in typen); }
});
test('Kapitel und Festtage verweisen auf vorhandene Quests', () => { assert.equal(kapitel.length, 13); for (const k of [...kapitel, ...Object.values(festtage)]) for (const q of k.quests) assert.ok(qid.has(q.id), q.id); });
test('Alltag und Pausen', () => { for (const a of alltag) { if (a.ort !== 'ueberall') a.ort.forEach((o) => assert.ok(orte[o], a.id)); assert.ok(a.skill in skills); spiel(a.spiel, a.id); if (a.schauplatz) assert.ok(sid.has(a.schauplatz)); } for (const p of pausen) assert.ok(p.ort === 'partner' || orte[p.ort], p.id); for (const b of buecher) assert.ok(b.skill in skills); for (const a of ausfluege) { assert.ok(sid.has(a.schauplatz)); assert.ok(a.braucht[0] in skills); } });
test('Jedes Bedürfnis lässt sich in jedem Kapitel stillen', () => { kapitel.forEach((k, i) => { for (const b in k.bedarf) if (k.bedarf[b]) assert.ok(alltag.some((a) => (a.braucht === b) && a.ab <= i + 1 && a.bis >= i + 1), `Kapitel ${i + 1}: ${b}`); }); });
test('Stationen in der Stadt sind zu Fuß erreichbar', () => { const k = stadt(), s = orte.elternbett; for (const [n, o] of Object.entries(k.orte)) if (n !== 'zelle') { const w = k.weg(s.x, s.y, o.x, o.y); assert.ok(w, n); const e = w.at(-1) || [s.x, s.y]; assert.ok(Math.hypot(e[0] - o.x, e[1] - o.y) < 22, `${n}: Weg endet ${Math.hypot(e[0] - o.x, e[1] - o.y)} px entfernt`); } for (const [x, y] of k.buchplaetze) { const w = k.weg(s.x, s.y, x, y); assert.ok(w && Math.hypot(w.at(-1)[0] - x, w.at(-1)[1] - y) < 16, `Buchplatz ${x / 16},${y / 16}`); } });
test('Schauplätze: Karten, Ziele, Szenen', () => {
  for (const d of schau) {
    for (const e of ['gut', 'schlecht', 'flucht']) if (d.ergebnis[e]) { assert.ok(d.ergebnis[e].text); effekt(d.ergebnis[e].effekt, d.id); if (d.ergebnis[e].folge) assert.ok(qid.has(d.ergebnis[e].folge)); }
    const mitten = d.ereignisse || []; for (const e of mitten) if (e.spiel) { spiel(e.spiel, d.id); assert.ok(e.name && e.skill in skills && d.szenen[e.dann] && d.szenen[e.sonst] && e.punkte.length === 2 && e.nach < d.sekunden, `${d.id}: ${e.name}`); } const gleich = mitten.flatMap((e) => [e.szene, e.dann, e.sonst]).filter(Boolean);
    if (d.art === 'fahrt') { szenen(d.szenen, gleich, d.id, ['weiter', 'flucht']); continue; }
    const { karte, marken } = ausZeichen(d), b = d.karte[0].length; d.karte.forEach((r, i) => assert.equal(r.length, b, `${d.id} Zeile ${i}`)); assert.ok(marken.P, d.id); d.kinder.forEach((k) => assert.ok(k in kinder, k)); if (d.ausgang) assert.ok(marken.A, d.id);
    for (const z of [...d.ziele, ...d.verlockungen]) { const m = marken[z.zeichen]; assert.ok(m, `${d.id}: ${z.zeichen}`); assert.ok(icons.has(z.bild), `${d.id}: ${z.bild}`); assert.ok(karte.weg(marken.P.x, marken.P.y, m.x, m.y), `${d.id}: ${z.name} nicht erreichbar`); if (z.spiel) { spiel(z.spiel, d.id); assert.ok(z.skill in skills); if (z.dann) assert.ok(d.szenen[z.dann] && d.szenen[z.sonst], `${d.id}: ${z.name}`); } } if (d.amAusgang) { const q = d.amAusgang; assert.ok(d.ausgang && q.name && q.gut && q.schlecht && q.ab >= 1, d.id); spiel(q.spiel, d.id); assert.ok(q.skill in skills); assert.equal(q.punkte.length, 2); effekt(q.effektSchlecht, d.id); }
    szenen(d.szenen, [...d.ziele, ...d.verlockungen].flatMap((z) => [z.szene, z.dann, z.sonst]).filter(Boolean).concat(gleich), d.id, ['weiter', 'flucht']);
  }
});
test('Filme und Herzmomente', () => {
  const B = ['wohnung', 'schlafzimmer', 'strasse', 'park', 'strand', 'kita', 'auto', 'zelle', 'nacht'], pruefe = (s, w) => { assert.ok(B.includes(s.buehne), w); for (const a of s.akteure) assert.ok(['ich', 'partner', 'kind', 'baby'].includes(a.wer) || a.wer in kinder, `${w}: ${a.wer}`); for (const d of s.dinge || []) assert.ok(icons.has(d.icon), `${w}: ${d.icon}`); };
  for (const f of filme) for (const s of f.szenen) pruefe(s, f.id || 'Tag ' + f.tag); for (const m of herz.momente) { pruefe(m, m.id); assert.ok(icons.has(m.bild), m.id); if (m.eigen) assert.ok(m.eigen in eigenschaften); }
  for (let st = 1; st <= 13; st++) { assert.ok(herz.momente.filter((m) => m.ab <= st && m.bis >= st && !m.eigen && !m.baby).length >= 3, `Kapitel ${st}: zu wenige Herzmomente`); assert.ok(herz.freuden.some((f) => f.ab <= st && f.bis >= st)); }
});
test('Eigenschaften und Typen gewichten nur Vorhandenes', () => { for (const [n, e] of [...Object.entries(eigenschaften), ...Object.entries(typen)]) { for (const q in e.quests || {}) assert.ok(qid.has(q), `${n}: ${q}`); for (const s in e.schau || {}) assert.ok(sid.has(s), `${n}: ${s}`); for (const s in e.skills || {}) assert.ok(s in skills); } });
test('Platzhalter und verbotene Zeichen', async () => { const { readFile, readdir } = await import('node:fs/promises'); for (const d of ['daten', 'daten/quests']) for (const f of await readdir(new URL(`../${d}`, import.meta.url))) if (f.endsWith('.js')) { const t = (await readFile(new URL(`../${d}/${f}`, import.meta.url), 'utf8')).split('\n').filter((l) => !l.trim().startsWith('//')).join('\n'); for (const m of t.matchAll(/'[^'\n]*'/g)) for (const p of m[0].matchAll(/\{([^}]*)\}/g)) assert.match(p[1], /^(ich|kind|partner|baby|mittel|gross|klein|laut|leise|p?trank|[wpgk]:[^|]*\|.*)$/, `${f}: {${p[1]}}`); } });
test('Spielstand: kaputte und manipulierte Daten', () => {
  let roh = null; localStorage.getItem = () => roh; const f = { name: 'A', w: true, haut: '#ffffff', haar: '#000000', oben: '#111111', hose: '#222222' };
  for (const x of ['', '{', '[]', 'null', '{"v":1}', '{"v":1,"kap":99,"ich":{},"partner":{},"kind":{}}']) { roh = x; assert.equal(Z.laden(), null, x); }
  const s = Z.neu(f, f, f); assert.equal(s.plan.length, 15); const b = JSON.parse(JSON.stringify(s)); b.ich.name = '<img src=x onerror=alert(1)>'; b.ich.haar = 'url(javascript:1)'; b.b.schlaf = 'x'; b.plan = ['1', '__proto__']; b.typ = 'constructor'; b.herz = 1e9; b.album = [{}, 'finger']; roh = JSON.stringify(b);
  const l = Z.laden(); assert.doesNotMatch(l.ich.name, /[<>]/); assert.match(l.ich.haar, /^#/); assert.equal(l.b.schlaf, 55); assert.equal(l.plan.length, 15); assert.ok(l.typ in typen); assert.ok(l.herz <= 100); assert.deepEqual(l.album, ['finger']);
});
test('Zwanzig Spiele sind zwanzig verschiedene Spiele', () => { const f = { name: 'A', w: true, haut: '#ffffff', haar: '#000000', oben: '#111111', hose: '#222222' }, s = new Set(); for (let i = 0; i < 20; i++) { const n = Z.neu(f, f, f); s.add([n.typ, n.eigen.sort(), n.plan].join()); } assert.ok(s.size >= 17); });

test('Schauplätze: keine Szene steht doppelt in der Datei, sonst verdeckt eine die andere', () => {
  let ort = '', da = new Set(); for (const z of readFileSync(new URL('../daten/schauplaetze.js', import.meta.url), 'utf8').split('\n')) { const o = z.match(/\bid: '(\w+)', /), s = z.match(/^      (\w+): \{ /); if (o && !s) { ort = o[1]; da = new Set(); } if (s) { assert.ok(!da.has(s[1]), `${ort}: ${s[1]}`); da.add(s[1]); } }
});
