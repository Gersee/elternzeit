// Schreibt docs/SPIELINHALTE.md: alle Minispiele, Quests und Fähigkeiten mit dem, was hilft und was steigt.
// Aufruf: npm run uebersicht. Fast alles kommt aus daten/. Von Hand gepflegt wird nur, was fest in js/ steht: MINISPIELE, FEST_SPIELE und FEST_PUNKTE.
// test/uebersicht.test.mjs schlägt an, wenn die Datei veraltet ist oder in js/ eine neue Quelle für Punkte oder ein neuer Minispiel-Einsatz dazukommt.
import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import quests from '../daten/quests/index.js';
import skills from '../daten/skills.js';
import { kind as kindSkills, partner as partnerSkills, speisekarte } from '../daten/familie.js';
import alltag from '../daten/alltag.js';
import kapitel, { festtage } from '../daten/kapitel.js';
import tagesquests, { ohneKind as tqOhne, regeln as tqRegeln } from '../daten/tagesquests.js';
import schauplaetze from '../daten/schauplaetze.js';
import andereKinder from '../daten/kinder.js';
import situationen, { immer } from '../daten/situationen.js';
import kniffe from '../daten/kniffe.js';
import pausen from '../daten/pausen.js';
import ausfluege from '../daten/ausfluege.js';
import kurzfilme, { erste } from '../daten/kurzfilme.js';
import buecher from '../daten/buecher.js';
import jobs, { frage as jobFrage, betreuung, anruf as kitaAnruf } from '../daten/arbeit.js';
import { treffen, haken, unordnung } from '../daten/freunde.js';
import { schnee } from '../daten/besonders.js';
import { gesten, ueberraschungen, anruf, abendanruf, regeln as paarRegeln } from '../daten/beziehung.js';
import { bande, streite, selbst, fronten, komplotte, komplottWege, alarm, zeit, meilensteine, orden } from '../daten/geschwister.js';
import { rituale, werte as familienwerte } from '../daten/familienwerte.js';
import { typen, eigenschaften } from '../daten/charaktere.js';
import { momente } from '../daten/herz.js';
import cfg from '../daten/einstellungen.js';
import hausgaeste, { regeln as gastRegeln } from '../daten/hausgast.js';
import { lesbar, wirkungVon, freischaltungen } from '../js/wirkung.js';
import { BEDARF, KINDBEDARF, VORRAT } from '../js/zustand.js';

// ---- Von Hand gepflegt
// Name und Beschreibung je Minispiel. zusatz = was außer dem eingesetzten Skill noch hilft
export const MINISPIELE = {
  zeitpunkt: { name: 'Im richtigen Moment', text: 'Ein Zeiger läuft hin und her. Drücke, wenn er im grünen Bereich steht, mehrmals hintereinander. Ein Fehler ist erlaubt. Ab Skill-Level 4 und 7 fällt je ein Schritt weg, zwei bleiben immer.' },
  takt: { name: 'Wiegen im Takt', text: 'Links und rechts im Rhythmus drücken, immer die gelbe Seite. Beim dritten Fehler ist Schluss.' },
  merken: { name: 'Reihenfolge merken', text: 'Vier Symbole leuchten nacheinander auf. Danach die Reihenfolge fehlerfrei nachtippen.' },
  schleichen: { name: 'Schleichen', text: 'Gedrückt halten, um voranzukommen. Sobald „Augen auf!“ kommt, loslassen. Zweimal erwischt heißt verloren.' },
  formular: { name: 'Formular ausfüllen', text: 'Vier knifflige Fragen auf Zeit beantworten. Beim zweiten Fehler geht der Antrag zurück.' },
  zaehne: { name: 'Zähne putzen', text: 'Über jeden Zahn schrubben und die Bürste wegziehen, bevor der Mund zugeht. Beim dritten Biss ist Schluss.', zusatz: ['kind:geduld'] },
  loeffel: { name: 'Brei-Anflug', text: 'Den vollen Löffel viermal in den offenen Mund ziehen, während der Kopf wackelt. Beim vierten Patzer ist Schluss.', zusatz: ['kind:geduld'] },
  anziehen: { name: 'Anziehen', text: 'Hose, Pulli, Schuhe und Mütze in dieser Reihenfolge auf das zappelnde Kind ziehen. Manches fliegt wieder weg.', zusatz: ['kind:geduld', 'kind:selbst'] },
  tesafilm: { name: 'Tesafilm ab!', text: 'Klebestreifen an der gelben Ecke packen und langsam abziehen. Zu schnell, und sie reißen. Das Kind klebt weiter.' },
  suchen: { name: 'Wo ist es?', text: 'Kram beiseiteziehen, bis das Gesuchte frei liegt, dann antippen. Das Kind wirft Neues dazu.' },
  jonglieren: { name: 'Beides gleichzeitig', text: 'In der Videokonferenz Chef und Kind abwechselnd bei Laune halten und die Kamera ausschalten, wenn das Kind ins Bild läuft.' },
  flecken: { name: 'Das muss raus', text: 'Flecken wegwischen und den vollen Lappen rechtzeitig im Eimer auswaschen. Das Kind macht neue.' },
  lachen: { name: 'Nicht lachen!', text: 'Das Kind regiert mit Unterhose auf dem Kopf, und du musst ernst bleiben. Immer den Mundwinkel festhalten, der gerade nach oben zuckt, links oder rechts. Ist der Lachdruck voll, prustest du los: gut fürs Herz, schlecht fürs Wohnzimmer. Ab „Albernheit“ 5 schwerer.' },
  kiste: { name: 'Ab in die Kiste', text: 'Aufräumen auf Zeit: Spielzeug nach links wischen, Wäsche nach rechts, Müll nach unten. Das Kind räumt zwischendurch mit, mal hinein, mal wieder heraus.', zusatz: ['kind:selbst'] },
  leiser: { name: 'Leiser als du', text: 'Wutanfall. Die eigene Stimme mit dem Finger immer knapp unter dem Geschrei halten und es so nach unten führen. Zu laut macht es schlimmer, zu leise kommt nicht an.', zusatz: ['kind:geduld'] },
  unddann: { name: 'Und dann?', text: 'Dreimal ein Bild wählen, daraus wird eine Gutenachtgeschichte. Danach fragt das Kind nach Farbe, Namen und Anzahl. Beim zweiten Widerspruch sitzt es senkrecht im Bett. Gelingt die Geschichte, ist das Kind müder und das Rausschleichen leichter.' },
  guckmal: { name: 'Guck mal da!', text: 'An der Kasse wandert der Blick des Kindes zu den Süßigkeiten. Auf Ballon, Hund oder Opa tippen, bevor er ankommt. Die letzten zwei Dinge wirken nicht noch mal, das muss man sich merken.', zusatz: ['kind:geduld'] },
  burg: { name: 'Burg gegen Meer', text: 'Eimer auf die drei Türme ziehen und den Graben ausheben. Drei Wellen kommen, jede größer. Steht danach noch genug, ist es geschafft. Das Kind drückt Muscheln hinein oder setzt sich drauf.', zusatz: ['kind:selbst'] },
  schneeball: { name: 'Schneeballschlacht', text: 'Ziehen, zielen, loslassen und rechtzeitig ducken. Gewinnst du zu hoch, kippt die Laune. Am besten gewinnt das Kind knapp.' },
  rodeln: { name: 'Rodelpartie', text: 'Den Schlitten um Bäume, Hunde und Väter lenken. Das Kind lehnt sich mit, meist in die falsche Richtung. Beim dritten Zusammenstoß landet ihr im Busch.', zusatz: ['kind:mut'] },
  stiefel: { name: 'Wessen Stiefel?', text: 'Memory mit 20 Gummistiefeln. Kurz merken, dann sechs Paare aufdecken. Andere Kinder vertauschen ständig zwei, das eigene zeigt manchmal auf den passenden.', zusatz: ['kind:selbst'] },
  psst: { name: 'Psst!', text: 'Im Publikum stehen Kinder auf: antippen, bevor sie losrufen. Kommt das Krokodil, müssen alle schreien, also schnell tippen. Beim dritten Patzer ist Schluss.', zusatz: ['kind:geduld'] },
  glas: { name: 'Alles aus Glas', text: 'Fünf Vasen wackeln unterschiedlich schnell. Festhalten, bevor sie fallen, und zwischendurch aufs eigene Gesicht tippen, damit das Lächeln hält. Beim dritten Patzer ist Schluss.', zusatz: ['kind:geduld'] },
  strophen: { name: 'Alle Strophen', text: 'Links und rechts klatschen, wenn die Note den Strich trifft, und dabei krabbelnde Babys zurück auf die Decke schieben. Am Ende muss die Stimmung noch stimmen.' },
  monster: { name: 'Monsterkontrolle', text: 'Mit der Taschenlampe im dunklen Zimmer vier Augenpaare suchen und so lange anleuchten, bis sie zugeben, dass sie Kleidung sind. Dabei wächst das Gruseln.', zusatz: ['kind:mut'] },
  kette: { name: 'Lichterkette', text: 'Eine Kette mit zusätzlichen Querkabeln: Birnen verschieben, bis sich kein Kabel mehr kreuzt. Danach die eine dunkle Birne finden und antippen.' },
  turm: { name: 'Der Turm', text: 'Sieben Dinge möglichst mittig auf einen Teller stapeln, der sich mit jedem schiefen Stück neigt. Das Essen schwingt dabei immer schneller. Danach einhändig zum Tisch und links und rechts gegenhalten.', zusatz: ['kind:essen'] },
  auge: { name: 'Nur ein Auge', text: 'Halten heißt auf der Bank reden, loslassen heißt hinschauen. Solange man redet, sieht man das Kind nicht, nur der Nacken kribbelt irgendwann. Ein Plumps ist erlaubt. Bei Babys geht es um Sand im Mund.' },
  schlange: { name: 'Alle hinter mir her', text: 'Sieben Kinder einsammeln. Die Reihe hinter einem wird immer länger, und man darf nicht hineinlaufen. Beim dritten Zusammenstoß ist Schluss.' },
  sehen: { name: 'Ich sehe was, was du nicht siehst', text: 'Die Landschaft zieht am Autofenster vorbei. Zehnmal das Gesuchte antippen, bevor es weg ist: erst nur eine Farbe, dann Farbe und Ding, also „ein rotes Haus“. Dauert es zu lange, überlegt es sich das Kind anders.', zusatz: ['kind:geduld'] },
  zootier: { name: 'Das ist ein … äh', text: 'Matsch verdeckt die meisten Buchstaben auf dem Schild. Die fehlenden muss man tippen, viermal. Oft passen mehrere Tiere, nur der Hinweis des Kindes verrät das richtige. Falsches kostet Zeit, beim zweiten ungelösten Schild fragt es jemand anderen.' },
  tauchen: { name: 'Ringe tauchen', text: 'Fünf Ringe vom Beckenboden holen und rechtzeitig Luft schnappen. Fremde Beine kosten Luft. Ein mutiges Kind holt auch mal einen Ring.', zusatz: ['kind:mut'] },
  querbett: { name: 'Quer im Bett', text: 'Abends liegt schon ein Kind im Elternbett. Kind, Partner, dich und alle Kuscheltiere drehen und verschieben, bis alle hineinpassen. Keine Uhr, aber mit jedem Handgriff am Kind schläft es leichter. Wird es wach, ist es vorbei. Wer aufs Sofa ausweicht, spielt nicht.' },
};
// Minispiele, die direkt im Code gestartet werden: [Datei in js/, Minispiel, Skill, wo, [Punkte geschafft, nicht geschafft], steigt außerdem]
export const FEST_SPIELE = [
  ['spiel.js', 'zaehne', 'verhandeln', 'Alltag: abends vor dem Schlafenlegen, ab 10 Monaten', [2, 1], ['kind:geduld', 1]],
  ['spiel.js', 'anziehen', 'improvisation', 'Alltag: beim Rausgehen, ab 1 Jahr, bei Schnee immer', [1, 1], ['kind:selbst', 1]],
  ['spiel.js', 'jonglieren', 'multitasking', 'Arbeit: im Homeoffice oder mit Kind im Büro', [3, 1]],
  ['spiel.js', 'schleichen', 'einschlafen', 'Alltag: alle Kinder zugleich ins Bett', [3, 1]],
  ['spiel.js', 'querbett', 'logistik', 'Abends: Besetzt, ab und zu, sobald ein Kind 1 Jahr alt ist', [3, 1]],
  ['spiel.js', 'lachen', 'haltung', 'Alltag: Quatsch, ab und zu zu Hause, ab 1 Jahr, mit hoher „Albernheit“ öfter', [2, 1]],
  ['spiel.js', 'unddann', 'erzaehlen', 'Alltag: ab und zu abends vor dem Schlafenlegen, ab 2 Jahren', [3, 1]],
  ['geschwister.js', 'takt', 'beruhigen', 'Geschwister: nachts aufgewacht', [2, 1]],
];
// Alles, was im Code feste Punkte bringt: [Datei in js/, Skill, wofür]
export const FEST_PUNKTE = [
  ['beziehung.js', 'partner:einschlafen', 'Auszeit, in der dein Partner das Kind nimmt (+1)'],
  ['freunde.js', 'entspanntheit', 'gelungene Treffen und Schneeaktionen, entspannter Besuch (+1)'],
  ['hausgast.js', 'haltung', 'am Besuchstag dem Gast zuhören (+1)'],
  ['freunde.js', 'ablenken', 'Telefonieren, während ein Kind da ist (+1)'],
  ['freunde.js', 'logistik', 'Aufräumen (+2, sonst +1)'],
  ['geschwister.js', 'bande:harmonie', 'zusammen spielen, Streit klären, gemeinsame Projekte, große Kinder helfen'],
  ['geschwister.js', 'bande:unfug', 'zusammen spielen ab Phase „Nebeneinander“, Streiche, selbst Quatsch anzetteln'],
  ['geschwister.js', 'partner:sehen', 'Partner beruhigt ungefragt ein Kind (+1)'],
  ['geschwister.js', 'beruhigen', 'Kind beruhigen, das nachts wach wird (+2, sonst +1)'],
  ['geschwister.js', 'haltung', 'Familienregeln am Spielteppich festlegen (+1)'],
  ['geschwister.js', 'kind0:selbst', 'großes Kind hilft beim kleinen (+1)'],
  ['spiel.js', 'multitasking', 'Videokonferenz oder Kind im Büro (+3, sonst +1)'],
  ['spiel.js', 'haltung', 'bei Quatsch ernst bleiben (+2, sonst +1)'],
  ['spiel.js', 'kind:albern', 'zusammen lachen, wenn das Kind Quatsch macht (+2)'],
  ['spiel.js', 'erzaehlen', 'Gutenachtgeschichte erfinden (+3, sonst +1)'],
  ['spiel.js', 'improvisation', 'Anziehen beim Rausgehen (+1)'],
  ['spiel.js', 'kind:selbst', 'Anziehen beim Rausgehen (+1)'],
  ['spiel.js', 'entspanntheit', 'gelungene spontane Situationen (+1), Pausen zu Ende bringen (+1, ohne Kind +2)'],
  ['spiel.js', 'partner:sehen', 'Loben (+2), Partner hilft ungefragt (+1)'],
  ...Object.keys(partnerSkills).map((k) => ['spiel.js', 'partner:' + k, '„Etwas zeigen, ohne ‚Nein, so!‘ zu sagen“ (+3)']),
  ['spiel.js', 'zubereiten', 'Kaffee oder Tee (+2, sonst +1)'],
  ['spiel.js', 'magen', 'kalten Kaffee oder bitteren Tee trinken (+1 bis +2)'],
  ['spiel.js', 'sekundenschlaf', 'ungestört hinlegen (+1)'],
  ['spiel.js', 'verhandeln', 'Zähneputzen am Abend (+2, sonst +1)'],
  ['spiel.js', 'logistik', 'Abends das volle Bett umsortieren (+3, sonst +1)'],
  ['spiel.js', 'kind:geduld', 'Zähneputzen am Abend (+1)'],
  ['spiel.js', 'einhand', 'Alltagsaufgaben mit Kind dabei (30 % Chance auf +1)'],
  ['spiel.js', 'bande:harmonie', 'Kichern beim gemeinsamen Zubettgehen (+1)'],
  ['team.js', 'bande:team', 'Kinder aufteilen, doppelte Bettzeit, Partner eine Pause geben (je +2), Notruf (+1)'],
  ['team.js', 'partner:einschlafen', 'Partner bringt ein Kind ins Bett (+1)'],
  ['zustand.js', 'beziehung', 'jeder Moment, der mindestens 4 Partnerschaft bringt (+1 bis +3)'],
  ['zustand.js', 'partner:aufmerksam', 'derselbe Moment (+1 bis +2, höchstens 7 am Tag)'],
];
// Wirkungen, die nur im Code stehen und die wirkungVon() nicht nennt
const NEBENBEI = {
  charme: 'Besuch sagt seltener ab und verläuft öfter entspannt', ablenken: 'Kind stört seltener beim Telefonieren', einhand: 'ab Level 4 zwei Kinder auf einmal trösten',
  'kind:geduld': 'Zähneputzen, Brei und Anziehen leichter, Verlockungen auf Schauplätzen wirken langsamer, Autofahrten ruhiger', 'kind:selbst': 'mehr Zeit beim Anziehen, Kleidung fliegt seltener weg, Schneeanzug geht schneller',
  'kind:essen': 'neues Essen kommt öfter gut an',
};

// ---- Texte und Namen
const dreh = (t) => String(t).replace(/\{w:([^|}]*)\|([^}]*)\}|\{[pgk]:([^|}]*)\|([^}]*)\}/g, (_, a, b, c, d) => `${a ?? c}/${b ?? d}`)
  .replace(/\{(\w+)\}/g, (_, k) => `[${{ ich: 'Du', kind: 'Kind', partner: 'Partner', baby: 'Baby', mittel: 'mittleres Kind', gross: 'großes Kind', klein: 'kleines Kind', trank: 'Kaffee/Tee', ptrank: 'Kaffee/Tee' }[k] || k}]`).replaceAll('|', '/').replace(/\s*\n\s*/g, ' ');
const kurz = (t, max = 150) => { const s = dreh(t).split(/(?<=[.!?…][“]?)\s+(?=[A-ZÄÖÜ„[])/); let aus = s[0]; for (const x of s.slice(1)) { if ((aus + ' ' + x).length > max) break; aus += ' ' + x; } return aus; };
const normal = (id) => id.replace(/^kind\d?:/, 'kind:');
export const skillName = (id) => { id = normal(id); const [a, k] = id.split(':'), t = { kind: [kindSkills, 'Kind: '], partner: [partnerSkills, 'Partner: '], bande: [bande, 'Familie: '] }[a]; const d = t ? t[0][k] : skills[id]; if (!d) throw new Error(`Skill ${id} gibt es nicht`); return (t?.[1] || '') + d.name; };
const ALTER = kapitel.map((k, i) => i === 11 ? 'fast 6 Jahre' : k.alter);
const alter = (ab = 1, bis = 13) => ab === bis ? ALTER[ab - 1] : bis >= 13 ? ab <= 1 ? 'immer' : `ab ${ALTER[ab - 1]}` : `${ALTER[ab - 1]} bis ${ALTER[bis - 1]}`;
const liste = (a) => a.length ? a.join(', ') : '–';
const tabelle = (kopf, zeilen) => [`| ${kopf.join(' | ')} |`, `| ${kopf.map(() => '---').join(' | ')} |`, ...zeilen.map((z) => `| ${z.join(' | ')} |`), ''].join('\n');
const spanne = (w) => { const a = Math.min(...w), b = Math.max(...w); return a === b ? `${a}` : `${a} bis ${b}`; };
const wirkungen = (e = {}) => liste(Object.entries(e).flatMap(([k, v]) => { const n = BEDARF[k] || KINDBEDARF[k] || VORRAT[k]; return n ? [`${n[0]} ${v > 0 ? '+' : '−'}${Math.abs(v)}`] : []; }));

// ---- Was hilft, was steigt
// Sammelt aus Szenen alle Skills (Proben und Minispiele) und alle festen Extrapunkte
function auswerten(szenen, extraEffekte = []) {
  const proben = new Map(), spiele = new Map(), orte = new Set(), plus = new Map(), merk = (m, k, v) => m.set(k, [...(m.get(k) || []), v]);
  const punkte = (id, n) => { if (n > 0) plus.set(id, Math.max(n, plus.get(id) || 0)); };
  const effekt = (e) => { if (!e) return;
    for (const [k, v] of Object.entries(e.xp || {})) punkte(k, v); for (const [k, v] of Object.entries(e.kxp || {})) punkte('kind:' + k, v); for (const [k, v] of Object.entries(e.pxp || {})) punkte('partner:' + k, v);
    const m = paarRegeln.moment; if (e.paar >= m.ab) { punkte('beziehung', m.du.find(([ab]) => e.paar >= ab)[1]); punkte('partner:aufmerksam', m.er.find(([ab]) => e.paar >= ab)[1]); } };
  for (const s of szenen) { effekt(s.effekt); for (const o of s.optionen || []) { effekt(o.effekt); if (o.probe) merk(proben, normal(o.probe[0]), o.probe[1]); if (o.spiel) merk(spiele, normal(o.skill || ''), o.spiel.art); if (o.schauplatz) orte.add(o.schauplatz); } }
  extraEffekte.forEach(effekt);
  return { proben, spiele, orte, plus };
}
const ortName = (id) => schauplaetze.find((s) => s.id === id).titel;
const zeigProben = (m) => [...m].map(([k, w]) => `${skillName(k)} (${spanne(w)})`);
const zeigSpiele = (m) => [...m].flatMap(([k, arten]) => [...new Set(arten)].map((a) => `${k ? skillName(k) : 'kein Skill'} (Minispiel „${MINISPIELE[a].name}“)`));
const hilft = (a) => liste([...zeigProben(a.proben), ...zeigSpiele(a.spiele), ...[...a.orte].map((o) => `Schauplatz „${ortName(o)}“`)]);
const steigt = (a) => liste([...a.plus].map(([k, n]) => `${skillName(k)} +${n}`));
const ausWegen = (wege, effekte = []) => auswerten([{ optionen: wege.map(([, s, w, , , extra]) => ({ ...(w.art ? { spiel: w, skill: s } : { probe: [s, w] }), effekt: extra })) }], effekte);

// ---- Quests
const AUSLOESER = { tuer: 'beim Rausgehen', abend: 'abends, wenn das Kind schläft', nacht: 'nachts', date: 'am geplanten Abend zu zweit', meilenstein: 'eigener Meilenstein jüngerer Kinder', folge: 'als Folge eines Ereignisses' };
const aktionName = (id) => id === 'kita' ? 'dem Bringen in die Kita' : `„${alltag.find((a) => a.id === id).name}“`;
const festAn = new Map([...kapitel.map((k, i) => [k, ALTER[i]]), ...Object.values(festtage).map((f) => [f, f.titel])].flatMap(([k, n]) => k.quests.map((q) => [q.id, { tag: n, ab: q.ab, fest: !!k.fest }])));
function bedingung(w) { return w.skill ? `nur mit ${skillName(w.skill[0])} ab Level ${w.skill[1]}` : w.eigen ? `nur bei „${eigenschaften[w.eigen].name}“` : w.typ ? `nur als „${typen[w.typ].name}“` : 'nur nach einem früheren Ereignis'; }
function wann(q) {
  if (q.gast) { const [, g, a] = q.id.split('_'); return `${hausgaeste.find((x) => x.id === g).name}, ${gastRegeln.zeiten[a] ? `ab ${gastRegeln.zeiten[a]} Uhr` : 'gleich morgens'}`; }
  const t = [], f = festAn.get(q.id), m = meilensteine.find((x) => x.quest === q.id);
  if (f) t.push(`${f.tag}, ab ${f.ab} Uhr`); else if (m) t.push(`jüngeres Kind: ${ALTER[m.stufe - 1]}, ab ${m.ab} Uhr`); else if (q.vorrat) t.push(alter(q.ab, q.bis) + (q.um ? `, ab ${q.um} Uhr` : ''));
  if (q.ausloeser.startsWith('aktion:')) t.push(`nach ${aktionName(q.ausloeser.slice(7))}`); else if (q.ausloeser !== 'zeit' && !(m && q.ausloeser === 'meilenstein')) t.push(AUSLOESER[q.ausloeser]);
  if (q.kitaZeit) t.push('während der Kita'); if (q.zweit) t.push('ab zwei Kindern'); if (q.dritt) t.push('ab drei Kindern'); if (q.wenn) t.push(bedingung(q.wenn)); return t.join(', ');
}
const GRUPPEN = [
  ['Absurde Situationen', `Was kein Mensch erfüllen kann. Pro Spiel kommen zufällig höchstens ${cfg.absurd.max} davon, nie mehr als eine am Tag. Jede hat absurde Wege, auf denen man es wirklich tut, und vernünftige. Was klappt, hängt vom Skill ab. Jeder Ausgang hat später am Tag ein Nachspiel (\`daten/nachspiele.js\`).`, (q) => q.unmoeglich, absurdTabelle],
  ['Feste Quests der Geschichte', 'Kommen in jedem Spiel am angegebenen Tag.', (q) => festAn.has(q.id) && !festAn.get(q.id).fest],
  ['Heiligabend und dritter Geburtstag', 'Kommen in jedem Spiel, der Festtag liegt an wechselnder Stelle.', (q) => festAn.get(q.id)?.fest],
  ['Auftritte am Tag Besuch', 'Je Gast fünf, es kommt pro Spiel nur einer. Wer das ist, steht unter „Tag Besuch“.', (q) => q.gast],
  ['Meilensteine der Geschwister', 'Ab dem zweiten Kind, sobald das jüngere Kind alt genug ist.', (q) => meilensteine.some((m) => m.quest === q.id)],
  ['Quests mit mehreren Kindern', 'Werden ausgelost, sobald es Geschwister gibt.', (q) => q.vorrat && (q.zweit || q.dritt)],
  ['Zufallsquests', 'Werden ausgelost, jede höchstens einmal pro Spiel. Sortiert nach dem Alter des Kindes.', (q) => q.vorrat],
  ['Abend zu zweit', 'Nur nach einer Verabredung mit dem Partner.', (q) => q.ausloeser === 'date'],
  ['Nachts', 'Können in der Nacht kommen.', (q) => q.ausloeser === 'nacht'],
  ['Folgequests', 'Starten nur nach einem bestimmten Ereignis, etwa nach einem Schauplatz oder rund um den Nachwuchs.', () => true],
];
// Absurde Situationen: je Weg ein Spiegelstrich mit dem Skill, getrennt nach absurd und vernünftig
function absurdTabelle(l) {
  const wege = (q, absurd) => Object.values(q.szenen).flatMap((s) => s.optionen || []).filter((o) => !!o.absurd === absurd).map((o) => `• ${dreh(o.text)}${o.probe ? `: **${skillName(o.probe[0])} (${o.probe[1]})**` : o.spiel ? `: **${o.skill ? skillName(o.skill) : 'Geschicklichkeit'} (Minispiel „${MINISPIELE[o.spiel.art].name}“)**` : ''}`).join('<br>');
  return tabelle(['Situation', 'Das Kind verlangt', 'Wann', 'Absurde Wege', 'Vernünftige Wege', 'Steigt zusätzlich'], [...l].sort((a, b) => stufeVon(a) - stufeVon(b)).map((q) => [`**${dreh(q.titel)}**`, dreh(q.satz), wann(q), wege(q, true), wege(q, false), steigt(questWert(q))]));
}
const hausgastTeil = () => tabelle(['Gast', 'Wer', 'Bringt', 'Kostet', 'Kann helfen', 'Steigt dabei'], hausgaeste.map((g) => [`**${g.name}**`, g.vorstellung.art, g.vorstellung.bringt, g.vorstellung.kostet, `${dreh(g.hilfe.text)}<br>${wirkungen(g.hilfe.effekt)}`, steigt(auswerten([], [g.hilfe.effekt]))]))
  + '\n**Wenn die Tür zu ist:**\n\n' + tabelle(['Gelungene Auftritte', 'Wirkung', 'Herz'], gastRegeln.ende.map((x) => [`ab ${x.ab}`, wirkungen(x.effekt), `+${x.herz}`]));
const stufeVon = (q) => q.ab ?? kapitel.findIndex((k) => k.quests.some((x) => x.id === q.id)) + 1;
const questWert = (q) => auswerten(Object.values(q.szenen));
function questTeil() {
  const rest = new Set(quests);
  return GRUPPEN.map(([titel, text, passt, eigene]) => { const l = [...rest].filter(passt); l.forEach((q) => rest.delete(q)); if (!l.length) return ''; if (l.every((q) => q.vorrat)) l.sort((a, b) => a.ab - b.ab || a.bis - b.bis);
    return `### ${titel} (${l.length})\n\n${text}\n\n` + (eigene ? eigene(l) : tabelle(['Quest', 'Worum es geht', 'Wann', 'Skills, die helfen', 'Steigt zusätzlich'], l.map((q) => { const a = questWert(q); return [`**${dreh(q.titel)}**`, kurz(q.szenen.start.text), wann(q), hilft(a), steigt(a)]; }))); }).join('\n');
}
function tagesquestTeil() {
  const z = (w) => liste(zeigProben(ausWegen(w).proben));
  return tabelle(['Tagesquest', 'Worum es geht', 'Wann', 'Skills, die helfen, je Etappe', 'Belohnung'], tagesquests.map((q) => { const a = auswerten([], [q.belohnung.effekt]); return [`**${dreh(q.titel)}**`, kurz(q.idee), `${alter(q.ab, q.bis)}, bis ${q.frist} Uhr`, q.schritte.map((s, i) => `${i + 1}. ${z(s.wege)}`).join('<br>'), `je ein Level: ${q.belohnung.skills.map(skillName).join(' und ')}<br>${wirkungen(q.belohnung.effekt)}${a.plus.size ? `<br>${steigt(a)}` : ''}`]; }))
    + `\n**Welche kommt?** Je höher deine Level in diesen Skills, desto eher wird die Tagesquest ausgelost:\n\n${tagesquests.map((q) => `- ${dreh(q.titel)}: ${liste(q.skills.map(skillName))}`).join('\n')}\n`
    + `\n**Kind schläft oder ist nicht da?** Dann stört jemand anders, und statt der Etappe oben gilt eine dieser Szenen:\n\n${[['Kind schläft', tqOhne.schlaeft], ['Kind ist weg', tqOhne.weg]].flatMap(([n, l]) => l.map((s) => `- ${n}: ${kurz(s.text, 90)} Hilfreich: ${z(s.wege)}`)).join('\n')}\n`;
}

// ---- Minispiele: alle Einsätze aus den Daten und aus dem Code
// extra = was außer dem eingesetzten Skill steigt: [Skill, Punkte, Skill, Punkte, ...]
const plusAus = (e) => { const l = Object.entries(e?.kxp || {}).flatMap(([k, n]) => ['kind:' + k, n]); return l.length ? l : undefined; };
function einsaetze() {
  const l = [], szenen = (bereich, sz, p = [3, 1]) => { for (const s of sz) for (const o of s.optionen || []) if (o.spiel) l.push({ art: o.spiel.art, skill: o.skill, bereich, p: o.punkte || p }); };
  for (const a of alltag) for (const art of new Set([a.spiel.art, a.spielAlternative?.art].filter(Boolean))) l.push({ art, skill: a.skill, bereich: `Alltag: ${a.name}`, p: [2, 1] });
  for (const [, art, skill, bereich, p, extra] of FEST_SPIELE) l.push({ art, skill, bereich, p, extra });
  for (const q of quests) szenen(`Quest „${dreh(q.titel)}“`, Object.values(q.szenen));
  for (const s of schauplaetze) { for (const z of s.ziele || []) if (z.spiel) l.push({ art: z.spiel.art, skill: z.skill, bereich: `Schauplatz „${s.titel}“: ${dreh(z.name)}`, p: z.punkte || [2, 1], extra: plusAus(s.szenen?.[z.dann]?.effekt) }); for (const e of s.ereignisse || []) if (e.spiel) l.push({ art: e.spiel.art, skill: e.skill, bereich: `Schauplatz „${s.titel}“, unterwegs im Geschehen${e.ab ? `, ab ${ALTER[e.ab - 1]}` : ''}`, p: e.punkte, extra: plusAus(s.szenen?.[e.dann]?.effekt) }); if (s.amAusgang) l.push({ art: s.amAusgang.spiel.art, skill: s.amAusgang.skill, bereich: `Schauplatz „${s.titel}“: beim Bezahlen, ab ${ALTER[s.amAusgang.ab - 1]}`, p: s.amAusgang.punkte }); szenen(`Schauplatz „${s.titel}“`, Object.values(s.szenen || {})); }
  for (const o of unordnung.szenen.start.optionen) if (o.spiel) l.push({ art: o.spiel.art, skill: o.skill, bereich: 'Aufräumen nach Besuch, Streichen und Quatsch', p: o.punkte || [3, 1], extra: plusAus(unordnung.szenen[o.dann].effekt) }); for (const w of alarm.wut.wege) if (w.spiel) l.push({ art: w.spiel.art, skill: w.skill, bereich: 'Wutanfall, von 1½ bis 5 Jahren', p: w.punkte || [2, 1], extra: plusAus(w) });
  for (const q of schnee) for (const [, s, w, , , e] of q.wege || []) if (w.art) l.push({ art: w.art, skill: s, bereich: `Schneetag: ${q.name}, ${alter(q.ab, q.bis)}`, p: [3, 1], extra: plusAus(e) });
  return l;
}
function minispielTeil() {
  const alle = einsaetze();
  return Object.entries(MINISPIELE).map(([art, m]) => {
    const l = alle.filter((e) => e.art === art), ids = [...new Set(l.map((e) => e.skill).filter(Boolean))], a = lesbar(art, 1, 0), b = lesbar(art, 10, 0), extra = [...new Map(l.filter((e) => e.extra).flatMap((e) => Array.from({ length: e.extra.length / 2 }, (_, i) => [e.extra[i * 2], { bereich: e.bereich, id: e.extra[i * 2], n: e.extra[i * 2 + 1] }]))).values()], orte = [...new Set(l.map((e) => e.bereich))], punkte = (i) => spanne(l.map((e) => e.p[i]));
    const je = ids.map((id) => `${skillName(id)} (${new Set(l.filter((e) => e.skill === id).map((e) => e.bereich)).size}×)`);
    return `### ${m.name}\n\n${m.text}\n\n- **Skills, die helfen:** ${liste(je)}${m.zusatz ? `. Dazu immer: ${liste(m.zusatz.map(skillName))}` : ''}\n- **Was ein höheres Level bringt (Level 1 → 10):** ${a.map(([n, v], i) => `${n} ${v} → ${b[i][1]}`).join(', ')}\n- **Skills, die steigen:** der eingesetzte Skill, +${punkte(0)}${punkte(0) === punkte(1) ? ', auch wenn es schiefgeht' : ` bei Erfolg und +${punkte(1)}, wenn es schiefgeht`}${extra.map((e) => `. Außerdem ${skillName(e.id)} +${e.n} (${e.bereich})`).join('')}\n- **Kommt vor in:** ${orte.join(' · ')}\n- **Name im Code:** \`${art}\`\n`;
  }).join('\n');
}

// ---- Alles Weitere
const alltagTeil = () => tabelle(['Aufgabe', 'Alter', 'Minispiel', 'Skill, der hilft und steigt', 'Füllt'], alltag.map((a) => [`**${a.name}**`, alter(a.ab, a.bis), `${MINISPIELE[a.spiel.art].name}${a.spielAlternative ? ` oder ${MINISPIELE[a.spielAlternative.art].name}` : ''}${a.schauplatz ? `, manchmal Schauplatz „${ortName(a.schauplatz)}“` : ''}`, skillName(a.skill), a.einkauf ? 'Vorräte' : KINDBEDARF[a.braucht][0]]))
  + `\n**Beim Kochen ab 1 Jahr** wählst du, was auf den Tisch kommt:\n\n` + tabelle(['Gericht', 'Hilft', 'Steigt zusätzlich'], speisekarte.map((g) => { const a = auswerten(g.probe ? [{ optionen: [g] }] : [], [g]); return [g.name, hilft(a), steigt(a)]; }));
function schauplatzTeil() {
  return tabelle(['Schauplatz', 'Aufgabe', 'Skills, die helfen', 'Steigt bei Erfolg', 'Steigt auch, wenn es schiefgeht'], schauplaetze.map((d) => {
    const a = auswerten(Object.values(d.szenen || {})), e = (x) => steigt(auswerten([], [d.ergebnis[x]?.effekt])), ziele = (d.ziele || []).filter((z) => z.skill).map((z) => `${skillName(z.skill)}${z.spiel ? ` (Minispiel „${MINISPIELE[z.spiel.art].name}“)` : ' (geht schneller)'}`), zwischendurch = (d.ereignisse || []).filter((z) => z.spiel).map((z) => `${skillName(z.skill)} (Minispiel „${MINISPIELE[z.spiel.art].name}“)`), fangen = [...new Set((d.kinder || []).map((k) => andereKinder[k].skill))].map((s) => `${skillName(s)} (Kinder einfangen)`);
    return [`**${d.titel}**`, kurz(d.auftrag), liste([...new Set([...zeigProben(a.proben), ...zeigSpiele(a.spiele), ...ziele, ...zwischendurch, ...fangen, ...(d.art === 'fahrt' ? ['Nerven aus Stahl (Reiswaffeln beruhigen mehr)'] : [])])]), e('gut'), e('schlecht')]; }));
}
// Wo ein Skill gefragt ist, als Zahl je Bereich
function gefragt() {
  const z = {}, zaehl = (spalte, ids) => { for (const id of new Set(ids.filter(Boolean).map(normal))) ((z[id] ||= {})[spalte] = (z[id][spalte] || 0) + 1); }, aus = (a) => [...a.proben.keys(), ...a.spiele.keys()];
  for (const q of quests) zaehl('quests', aus(questWert(q))); for (const q of tagesquests) zaehl('tq', q.schritte.flatMap((s) => s.wege.map((w) => w[1]))); for (const q of situationen) zaehl('spontan', q.wege.map((w) => w[1]));
  const sonst = (...ids) => zaehl('sonst', ids); for (const a of alltag) sonst(a.skill); for (const g of speisekarte) sonst(g.probe?.[0]); for (const e of FEST_SPIELE) sonst(e[2]); for (const q of [...jobs, ...treffen, ...schnee, ...Object.values(haken), ...streite, ...fronten]) sonst(...(q.wege || []).map((w) => w[1]));
  sonst(...komplottWege.map((w) => w[1])); for (const w of alarm.wut.wege) sonst(w.probe?.[0] || w.skill); for (const s of schauplaetze) sonst(s.amAusgang?.skill, ...(s.ereignisse || []).map((e) => e.skill), ...aus(auswerten(Object.values(s.szenen || {}))), ...(s.ziele || []).map((x) => x.skill), ...(s.kinder || []).map((k) => andereKinder[k].skill));
  for (const f of Object.values(jobFrage)) sonst(...aus(auswerten(Object.values(f.szenen)))); for (const q of [betreuung.oma, kitaAnruf.partner, kitaAnruf.bluff]) sonst(q.probe[0]); for (const g of anruf.gruende) sonst(g.hilf[1], g.vertraut[0]); sonst(abendanruf.hilf[1]); sonst(...aus(auswerten(Object.values(unordnung.szenen))));
  for (const l of [zeit.zusammen.jung, zeit.zusammen.wege]) sonst(...l.map((w) => w[1])); sonst('bande:harmonie'); return z;
}
function skillTeil() {
  const z = gefragt(), zeile = (id, d) => {
    const w1 = wirkungVon(id, 1), w10 = wirkungVon(id, 10), nurProbe = w1[0][0].startsWith('Chance bei'), frei = freischaltungen(id), quellen = [...FEST_PUNKTE.filter((q) => normal(q[1]) === id).map((q) => q[2]), ...buecher.filter((b) => b.skill === id).map((b) => `Ratgeber „${b.titel}“ (+${b.xp})`)];
    const bringt = [nurProbe ? '' : w1.map(([n, v], i) => `${n}: ${v} → ${w10[i][1]}`).join('<br>'), NEBENBEI[id] || '', frei.length ? `Schaltet frei: ${frei.map(([l, n]) => `${dreh(n)} (Level ${l})`).join(', ')}` : ''].filter(Boolean).join('<br>'), n = (s) => z[id]?.[s] || '–';
    return [`**${d.name}**`, dreh(d.text), bringt ? dreh(bringt) : 'bessere Chance bei Proben', n('quests'), n('tq'), n('spontan'), n('sonst'), quellen.join('<br>') || '–'];
  }, kopf = ['Skill', 'Beschreibung', 'Was er bringt (Level 1 → 10)', 'Quests', 'Tagesquests', 'Spontan', 'Sonst', 'Steigt auch durch'], t = (titel, l, pre) => `### ${titel}\n\n${tabelle(kopf, l.map(([k, d]) => zeile(pre + k, d)))}`;
  const e = Object.entries(skills);
  return [t('Deine Skills', e.filter(([, d]) => !d.kraft), ''), t('Elternkräfte', e.filter(([, d]) => d.kraft), ''), t('Skills des Kindes', Object.entries(kindSkills), 'kind:'), t('Skills des Partners', Object.entries(partnerSkills), 'partner:'), t('Familienwerte, ab zwei Kindern', Object.entries(bande), 'bande:')].join('\n');
}
const situationTeil = () => `Zwei dieser Auswege werden jeweils ausgelost, dazu kommt ein allgemeiner. Allgemeine Auswege: ${liste([...ausWegen(immer).proben].map(([k, w]) => `${skillName(k)} (${spanne(w)})`))}.\n\n` + tabelle(['Situation', 'Alter', 'Ort', 'Skills, die helfen'], [...situationen].sort((a, b) => a.ab - b.ab || a.bis - b.bis).map((q) => [kurz(q.text, 120), alter(q.ab, q.bis), q.ort === 'drin' ? 'drinnen' : q.ort ? 'draußen' : 'überall', liste(zeigProben(ausWegen(q.wege).proben))]));
const wegeZeile = (q, name, wo, effekte = []) => { const a = ausWegen(q.wege || [], effekte); return [`**${dreh(name)}**`, wo, q.schauplatz ? `Schauplatz „${ortName(q.schauplatz)}“` : hilft(a), steigt(a)]; };
const KOPF = ['Was', 'Wann', 'Skills, die helfen', 'Steigt zusätzlich'];
const arbeitTeil = () => tabelle(KOPF, [
  ...Object.values(jobFrage).map((f) => { const a = auswerten(Object.values(f.szenen)); return [`**${f.titel}**`, 'morgens, mit 3, 4 und 5 Jahren', hilft(a), steigt(a)]; }),
  ['**Oma anrufen**', 'wenn niemand aufpasst', `${skillName(betreuung.oma.probe[0])} (${betreuung.oma.probe[1]})`, '–'], ['**Kita ruft an**', 'während der Arbeit', liste([kitaAnruf.partner, kitaAnruf.bluff].map((q) => `${skillName(q.probe[0])} (${q.probe[1]})`)), steigt(auswerten([], [{ paar: 5 }]))],
  ...jobs.map((q) => wegeZeile(q, kurz(q.text, 90), q.wo === 'heim' ? 'Homeoffice' : 'Büro'))]);
const freundeTeil = () => tabelle(KOPF, [...treffen.map((q) => wegeZeile(q, q.name, alter(q.ab, q.bis), [q.gut, q.schlecht])), ...Object.values(haken).map((q) => wegeZeile(q, `Besuch: ${q.titel}`, 'nach einer Einladung', [q.gut, q.schlecht])), (() => { const a = auswerten(Object.values(unordnung.szenen)); return ['**Aufräumen**', 'nach Besuch mit Kindern, Streichen oder Quatsch', hilft(a), steigt(a)]; })()]);
const schneeTeil = () => tabelle(KOPF, schnee.map((q) => wegeZeile(q, q.name, alter(q.ab, q.bis), [q.gut, q.schlecht])));
const paarTeil = () => '**Deine Gesten**, freigeschaltet durch „Zu zweit bleiben“:\n\n' + tabelle(['Geste', 'Ab Level', 'Wirkung', 'Skills, die steigen'], gesten.map((g) => [dreh(g.name), g.level, wirkungen(g.effekt), steigt(auswerten([], [g.effekt]))]))
  + '\n**Überraschungen vom Partner.** „Zu zweit bleiben“ und „Partner: Denkt an dich“ machen sie wahrscheinlicher, alle Partner-Skills senken die Gefahr, dass etwas schiefgeht:\n\n' + tabelle(['Überraschung', 'Ab Stufe', 'Wirkung', 'Skills, die steigen'], ueberraschungen.map((u) => [dreh(u.titel), u.stufe, wirkungen(u.effekt), steigt(auswerten([], [u.effekt]))]))
  + '\n**Wenn das Telefon klingelt,** während der Partner mit dem Kind unterwegs ist:\n\n' + tabelle(['Anruf', 'Skills, die helfen'], [...anruf.gruende.map((g) => [kurz(g.text, 110), `${skillName(g.hilf[1])} (${g.hilf[2]}), ${skillName(g.vertraut[0])} (${g.vertraut[1]})`]), ['Anruf vom Babysitter am Abend zu zweit', `${skillName(abendanruf.hilf[1])} (${abendanruf.hilf[2]})`]]);
const zeitTeil = () => '**Pausen.** „Glück“ sorgt dafür, dass seltener etwas dazwischenkommt. Was dabei steigt, steht bei den Skills. Zeit zu zweit zählt als Partnermoment.\n\n' + tabelle(['Pause', 'Dauer', 'Wirkung', 'Nur ohne Kind'], pausen.map((p) => [p.name, `${p.minuten} Minuten`, wirkungen(p.gewinn), p.ohneKind ? 'ja' : 'nein']))
  + '\n**Alltagskniffe** erscheinen erst ab dem nötigen Level. Jedes weitere Level erhöht die Chance auf ein Meisterstück mit anderthalbfacher Wirkung. Der Skill selbst steigt um 1:\n\n' + tabelle(['Kniff', 'Nötig', 'Alter', 'Wirkung', 'Steigt zusätzlich'], kniffe.map((k) => [k.name, `${skillName(k.skill)} ab Level ${k.level}`, alter(k.ab, k.bis), wirkungen(k.effekt), steigt(auswerten([], [k.effekt]))]))
  + '\n**Ausflüge** mit dem Familienauto:\n\n' + tabelle(['Ausflug', 'Nötig', 'Alter', 'Schauplatz'], ausfluege.map((a) => [a.name + (a.sonder ? ', nur am Schwimmbadtag' : ''), a.braucht[1] > 1 ? `${skillName(a.braucht[0])} ab Level ${a.braucht[1]}` : '–', alter(a.ab), liste([a.anfahrt, a.schauplatz].filter(Boolean).map(ortName))]));
function geschwisterTeil() {
  const h = skillName('bande:harmonie'), x = (n, wo, hilf, st) => [`**${dreh(n)}**`, wo, hilf, st], wege = (w) => hilft(ausWegen(w));
  return tabelle(KOPF, [...streite.map((q) => x(`Streit: ${q.titel}`, 'nach gemeinsamem Spielen', `${wege(q.wege)}, oder selbst klären lassen: ${h} (${selbst.wert})`, h)), ...fronten.map((q) => x(`Neue Baustelle: ${q.titel}`, 'zufällig', wege(q.wege), h)),
    x(`Streiche: ${komplotte.map((k) => k.titel).join(', ')}`, 'nach gemeinsamem Spielen', wege(komplottWege), `${skillName('bande:unfug')}, ${h}`), x('Kind wacht nachts auf', 'abends und nachts', `Beruhigen (Minispiel „${MINISPIELE.takt.name}“)`, `${h}, wenn niemand angesteckt wird`),
    x('Wutanfall', 'tagsüber, auch beim ersten Kind allein', hilft(auswerten([{ optionen: alarm.wut.wege }])), `${h}, wenn niemand angesteckt wird`), x(`Spielteppich: ${zeit.zusammen.name}`, 'mit sehr jungem Geschwisterkind', wege(zeit.zusammen.jung), h), x(`Spielteppich: ${zeit.zusammen.name}`, 'später', wege(zeit.zusammen.wege), h)])
    + '\n**Familienwerte fördern:**\n\n' + Object.entries(familienwerte).map(([k, w]) => `- ${skillName('bande:' + k)}: ${w.fuer.map(dreh).join('; ')}`).join('\n') + '\n\n**Rituale** werden durch Familienwerte freigeschaltet:\n\n' + tabelle(['Ritual', 'Nötig', 'Vorteil', 'Preis'], rituale.map((r) => [r.name, `${skillName('bande:' + r.von)} ab Level ${r.ab}`, dreh(r.plus), dreh(r.preis)]));
}
function startTeil() {
  const gew = (o = {}, n) => Object.entries(o).filter(([k]) => n(k)).map(([k, g]) => `${n(k)} ${g > 1 ? 'öfter' : g === 0 ? 'nie' : g < 1 ? 'seltener' : 'normal'}`), q = (k) => `„${dreh(quests.find((x) => x.id === k).titel)}“`, s = (k) => `Schauplatz „${ortName(k)}“`;
  return '**Elterntypen** bestimmen Startlevel und was öfter vorkommt:\n\n' + tabelle(['Typ', 'Startlevel', 'Kommt öfter oder seltener'], Object.values(typen).map((t) => [`**${t.name}**`, liste(Object.entries(t.skills).map(([k, n]) => `${skillName(k)} ${n}`)), liste([...gew(t.quests, q), ...gew(t.schau, s)])]))
    + '\n**Eigenschaften des Kindes**, zwei pro Spiel. „Zappelig“ erschwert Zähneputzen, Brei und Anziehen:\n\n' + tabelle(['Eigenschaft', 'Startlevel', 'Minispiele', 'Kommt öfter oder seltener'], Object.values(eigenschaften).map((e) => [`**${e.name}**`, liste(Object.entries(e.kind || {}).map(([k, n]) => `${kindSkills[k].name} ${n}`)), e.zappelig > 0 ? 'zappelig, schwerer' : e.zappelig < 0 ? 'ruhig, leichter' : '–', liste([...gew(e.quests, q), ...gew(e.schau, s)])]));
}
const sammelTeil = () => `**Herzmomente (${momente.length}):** ${momente.map((m) => dreh(m.titel)).join(' · ')}\n\n**Familienorden (${orden.length}):** ${orden.map((o) => dreh(o.titel)).join(' · ')}\n\n**Tagesquest-Titel (${tagesquests.length}):** ${tagesquests.map((q) => dreh(q.sieg.titel)).join(' · ')}\n`;

export const ZAHLEN = { quests: quests.length, tagesquests: tagesquests.length };
export function erzeuge() {
  const teile = [['Minispiele', Object.keys(MINISPIELE).length, minispielTeil], ['Quests', quests.length, questTeil], ['Tagesquests', tagesquests.length, tagesquestTeil], ['Skills', null, skillTeil], ['Alltagsaufgaben', alltag.length, alltagTeil], ['Schauplätze', schauplaetze.length, schauplatzTeil], ['Spontane Situationen', situationen.length, situationTeil],
    ['Pausen, Kniffe, Ausflüge', null, zeitTeil], ['Partner', null, paarTeil], ['Freunde und Besuch', null, freundeTeil], ['Tag Besuch', hausgaeste.length, hausgastTeil], ['Arbeit', null, arbeitTeil], ['Schneetag', null, schneeTeil], ['Geschwister', null, geschwisterTeil], ['Spielstart', null, startTeil], ['Kurzfilme', kurzfilme.length, filmTeil], ['Album', null, sammelTeil]];
  const p = cfg.probe, pz = (x) => `${Math.round(x * 100)} %`;
  return `# Spielinhalte

Alle Minispiele, Quests und Fähigkeiten im Überblick: was hilft und was steigt. Achtung, verrät alles.

Diese Datei wird erzeugt. Nicht von Hand ändern, sondern \`npm run uebersicht\` ausführen. \`npm test\` meldet, wenn sie veraltet ist.

${teile.map(([t, n]) => `- [${t}](#${t.toLowerCase().replaceAll(',', '').replaceAll(' ', '-')})${n ? ` (${n})` : ''}`).join('\n')}

## So liest du die Liste

- **Jeder Skill, den du einsetzt, steigt.** Eine Probe bringt ihm 2 Punkte bei Erfolg und 1 Punkt, wenn sie misslingt. Ein Minispiel in einer Quest bringt 3 oder 1. Das gilt überall und steht deshalb nicht jedes Mal dabei.
- **„Steigt zusätzlich“** nennt Skills, die feste Extrapunkte bekommen, mit dem höchsten möglichen Wert. Je nach gewähltem Weg bekommst du nur einen Teil davon.
- **Zahl in Klammern** hinter einem Skill: Schwierigkeit von 1 bis 10. Bei gleichem Level klappt es zu ${pz(p.basis)}, jedes Level Unterschied macht ${pz(p.proLevel)} aus, mindestens ${pz(p.min)}, höchstens ${pz(p.max)}.
- **Minispiel in Klammern:** Der Skill macht dieses Minispiel leichter.
- **Partnermomente:** Alles ab ${paarRegeln.moment.ab} Partnerschaft trainiert „Zu zweit bleiben“ und „Partner: Denkt an dich“.
- **Punkte für ein Level:** Level 2 bis 10 brauchen insgesamt ${cfg.levelXp.slice(1).join(', ')} Punkte. Jeder Schritt kostet mehr als der davor.
- **Mindestens ${cfg.levelProTag} Aufstiege am Tag:** Fehlen abends welche, steigt über Nacht, was heute geübt wurde und am wenigsten Punkte braucht.
- **Mit „Kind:“, „Partner:“ und „Familie:“** beginnen Skills, die nicht dir allein gehören.
- **Platzhalter** wie [Kind] oder [Partner] stehen für die Namen im Spiel.

${teile.map(([t, , f]) => `## ${t}\n\n${EINLEITUNG[t] ? EINLEITUNG[t] + '\n\n' : ''}${f()}`).join('\n')}`.replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}
const filmTeil = () => `| Film | Wann |\n|---|---|\n${kurzfilme.map((f) => `| **${f.titel}** | ${f.zu ? `Vor der absurden Situation „${quests.find((q) => q.id === f.zu).titel}“` : f.id.startsWith('erst_') ? erste[f.id.slice(5)] : f.id === 'herz_leer' ? 'Vor jedem Herzmoment' : 'Nach jedem Herzmoment'} |`).join('\n')}\n`;
const EINLEITUNG = {
  Kurzfilme: 'Kleine Animationen ohne Einfluss auf Skills. Erste Male laufen einmal pro Spiel und höchstens eines am Tag, absurde Situationen mit Film haben Vorrang. Ein Tipp überspringt.',
  Minispiele: 'Die Zahl hinter einem Skill sagt, an wie vielen Stellen er dieses Minispiel leichter macht.',
  Tagesquests: `Alle ${tqRegeln.abstand.join(' bis ')} Tage kündigt sich morgens eine an. Jede Etappe lässt sich mit einem der genannten Skills lösen. Schläft das Kind, ist es 1 leichter als mit wachem Kind, ist es gar nicht da, 2 leichter. Jede Unterbrechung macht den nächsten Versuch um ${tqRegeln.leichter} leichter, höchstens um ${tqRegeln.hoechstens}.`,
  Skills: 'Die Zahlen sagen, in wie vielen Quests, Tagesquests, spontanen Situationen und sonstigen Stellen ein Skill gefragt ist. So siehst du, was oft und was kaum gebraucht wird.',
  Alltagsaufgaben: 'Eine geschaffte Aufgabe bringt dem Skill 2 Punkte, sonst 1.',
  Schauplätze: 'Eigene Karten mit eigener Uhr. Überall hilft „Logistik“, denn du läufst schneller. „Kind: Geduld“ hält dein Kind länger von Verlockungen ab. Wer andere Kinder einfängt, trainiert den genannten Skill bis zu dreimal pro Besuch.',
  'Spontane Situationen': 'Platzen zufällig in den Alltag, höchstens zwei am Tag. Gelingt eine, steigt auch „Entspanntheit“.',
  'Freunde und Besuch': 'Gelungene Treffen trainieren auch „Entspanntheit“. Sie schützt zugleich davor, nach dem Telefonieren am Handy hängen zu bleiben.',
  'Tag Besuch': `Einmal pro Spiel, am Tag nach dem mit 3, 4 oder 5 Jahren, bleibt ein ausgeloster Gast von morgens bis abends. Solange er da ist, redet er alle ${gastRegeln.redet.join(' bis ')} Minuten dazwischen (Freunde +${gastRegeln.freunde}, Ruhe ${gastRegeln.ruhe}), Wutanfälle sind ${String(gastRegeln.wut).replace('.', ',')}-mal so wahrscheinlich, und die Gefahr für Streit unter Geschwistern steigt um ${Math.round(gastRegeln.streit * 100)} Prozentpunkte. Zuhören bringt Freunde und kostet Ruhe, um Hilfe bitten geht einmal. Je mehr Auftritte gelingen, desto schöner das Ende.`,
  Schneetag: 'Gelungene Aktionen trainieren auch „Entspanntheit“.', Geschwister: 'Erst ab zwei Kindern, bis auf den Wutanfall.',
};

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) { await writeFile(new URL('../docs/SPIELINHALTE.md', import.meta.url), erzeuge()); console.log('docs/SPIELINHALTE.md geschrieben'); }
