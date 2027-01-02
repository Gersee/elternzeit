// Die dreizehn Kapitel von der Geburt bis zur Einschulung.
// kind:   trage = Baby in der Trage, wagen = Kinderwagen draußen, laeuft = Kind läuft selbst (groesse 1-4)
// monat:  Alter in Monaten. Bestimmt, wann ein Geschwisterkind frühestens kommt (neun Monate)
// bedarf: Punkte (von 100), die das Kind pro Spielstunde verliert
// quests: Story-Quests, die in jedem Spiel an diesem Tag kommen; ab = frühestens um.
// extra:  so viele Quests werden zusätzlich aus dem Vorrat ausgelost (vorrat: true in daten/quests/). Standard: 3
// festtage (unten): eigene Tage, die pro Spiel an wechselnder Stelle dazwischenkommen. Sie erben Alter und Bedarf vom Kapitel davor.
// kita:   true = Kind wird gebracht und geholt
export default [
  { titel: 'Woche 2', alter: '14 Tage', monat: 0.5, motto: 'Die Klinik hat euch einfach gehen lassen. Mit Kind.',
    kind: 'trage', groesse: 1, bedarf: { hunger: 27, windel: 25, muede: 20, naehe: 18, luft: 0 }, partnerFrei: true,
    extra: 1, quests: [{ id: 'keine_anleitung', ab: '06:00' }, { id: 'feuchttuecher', ab: '08:00' }] },
  { titel: 'Monat 3', alter: '3 Monate', monat: 3, motto: 'Der Staat gratuliert. In Form von 23 Seiten.',
    kind: 'trage', groesse: 1, bedarf: { hunger: 24, windel: 24, muede: 20, naehe: 18, luft: 7 },
    quests: [{ id: 'elterngeld', ab: '09:00' }] },
  { titel: 'Monat 6', alter: '6 Monate', monat: 6, motto: 'Der erste Brei. Die Küche war mal weiß.',
    kind: 'wagen', groesse: 1, bedarf: { hunger: 22, windel: 21, muede: 18, naehe: 17, luft: 9 },
    quests: [{ id: 'breistart', ab: '08:00' }] },
  { titel: 'Monat 10', alter: '10 Monate', monat: 10, motto: 'Es kann krabbeln. Ihr habt es geübt, ihr seid selbst schuld.',
    kind: 'wagen', groesse: 1, bedarf: { hunger: 20, windel: 20, muede: 16, naehe: 18, luft: 10 },
    quests: [{ id: 'liegestreik', ab: '07:00' }] },
  { titel: 'Der erste Geburtstag ist rum', alter: '1 Jahr', monat: 12, motto: 'Eingewöhnung. Eine Person wird weinen.',
    kind: 'laeuft', groesse: 1, bedarf: { hunger: 18, windel: 19, muede: 14, naehe: 17, luft: 11 }, kita: true,
    quests: [{ id: 'eingewoehnung', ab: '07:00' }] },
  { titel: 'Das Seuchenjahr', alter: '1½ Jahre', monat: 18, motto: 'Zwölf Infekte im Jahr sind normal. Es ist März, ihr habt neun.',
    kind: 'laeuft', groesse: 1, bedarf: { hunger: 17, windel: 18, muede: 13, naehe: 18, luft: 10 }, kita: true,
    quests: [] },
  { titel: 'Nein.', alter: '2 Jahre', monat: 24, motto: 'Ein kleiner Mensch entdeckt den eigenen Willen. Leider deinen auch.',
    kind: 'laeuft', groesse: 2, bedarf: { hunger: 17, windel: 16, muede: 12, naehe: 17, luft: 11 }, kita: true,
    quests: [] },
  { titel: 'Projekt Töpfchen', alter: '2½ Jahre', monat: 30, motto: 'Ab heute ohne Windel. Mutig, aber gut.',
    kind: 'laeuft', groesse: 2, bedarf: { hunger: 16, windel: 19, muede: 11, naehe: 15, luft: 11 },
    quests: [] },
  { titel: 'Herr Möhrle', alter: '3 Jahre', monat: 36, motto: 'Ein Hase, einarmig, unwaschbar, unersetzlich.',
    kind: 'laeuft', groesse: 2, bedarf: { hunger: 16, windel: 13, muede: 10, naehe: 15, luft: 11 }, kita: true,
    extra: 2, quests: [{ id: 'kuscheltier', ab: '17:45' }] },
  { titel: 'Warum?', alter: '4 Jahre', monat: 48, motto: 'Darum. Warum? Weil. Warum?',
    kind: 'laeuft', groesse: 3, bedarf: { hunger: 15, windel: 12, muede: 9, naehe: 14, luft: 12 }, kita: true,
    quests: [{ id: 'tesafilm', ab: '15:00' }] },
  { titel: 'Topfschlagen', alter: '5 Jahre', monat: 60, motto: 'Neun Kinder. Acht Unverträglichkeiten. Ein Wohnzimmer.',
    kind: 'laeuft', groesse: 3, bedarf: { hunger: 15, windel: 11, muede: 8, naehe: 13, luft: 12 },
    extra: 2, quests: [{ id: 'geburtstagskuchen', ab: '07:00' }, { id: 'kindergeburtstag', ab: '13:30' }] },
  { titel: 'Der letzte Sommer', alter: '6 Jahre, minus sechs Wochen', monat: 70.5, motto: 'Urlaub. Also: dasselbe in Badehose.',
    kind: 'laeuft', groesse: 4, bedarf: { hunger: 15, windel: 11, muede: 8, naehe: 13, luft: 12 },
    extra: 1, quests: [{ id: 'urlaub', ab: '07:00' }] },
  { titel: 'Einschulung', alter: '6 Jahre', monat: 72, motto: 'Gestern war es noch 51 Zentimeter lang.',
    kind: 'laeuft', groesse: 4, bedarf: { hunger: 14, windel: 10, muede: 8, naehe: 12, luft: 10 },
    extra: 1, quests: [{ id: 'schultuete', ab: '06:30' }, { id: 'einschulung', ab: '10:30' }, { id: 'erster_abend', ab: '19:00' }] },
];

export const festtage = {
  // nach: eines dieser Kapitel wird pro Spiel ausgelost
  weihnachten: { titel: 'Heiligabend', nach: [9, 10, 11], motto: 'Das Fest der Liebe. Und der Batterien, die nicht dabei waren.', kita: false, partnerFrei: true, fest: 'weihnachten',
    extra: 0, quests: [{ id: 'weihnachtsbaum', ab: '07:15' }, { id: 'plaetzchen', ab: '09:30' }, { id: 'heiligabend', ab: '16:00' }] },
  geburtstag: { titel: 'Dritter Geburtstag', nach: [8], alter: 'heute genau 3', monat: 36, motto: 'Drei Kerzen, ein Wunsch, sehr viel Konfetti.', kita: false, partnerFrei: true, fest: 'geburtstag',
    extra: 0, quests: [{ id: 'heute_drei', ab: '06:30' }, { id: 'das_pferd', ab: '08:45' }, { id: 'gast_will_auch', ab: '14:30' }, { id: 'geburtstagsbett', ab: '18:00' }] },
  // Ein Tag Besuch. Titel, Motto und Quests kommen vom ausgelosten Gast (daten/hausgast.js, zusammengesetzt in tagDaten)
  hausgast: { titel: 'Besuch', nach: [9, 10, 11], motto: 'Es ist jemand da. Den ganzen Tag.', kita: true, fest: 'hausgast', extra: 0, quests: [] },
};
