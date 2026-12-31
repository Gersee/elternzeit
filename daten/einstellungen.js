// Stellschrauben für die Balance. Hier drehen, wenn das Spiel zu leicht oder zu realistisch ist.
export default {
  tagBeginn: 6 * 60,          // 06:00
  bettzeitAb: 18.5 * 60,      // ab dann zählt "Ins Bett bringen" als Nachtruhe
  tagEnde: 23 * 60,           // 23:00, dann fallen die Augen zu
  startgeld: 120,
  kindergeld: 34,             // gibt es jeden neuen Tag

  // Echte Sekunden pro Spielstunde. Minispiele und Dialoge halten die Uhr an.
  tempo: {
    gemuetlich: { name: 'Elternzeit', sekundenProStunde: 19 },
    normal: { name: 'Alltag', sekundenProStunde: 14 },
    schnell: { name: 'Zwillinge', sekundenProStunde: 10 },
  },

  // Was die eigenen Bedürfnisse pro Spielstunde verlieren
  verlust: { schlaf: 3.8, ruhe: 4.6, ich: 4.6, paar: 3.8, freunde: 3.2 },
  ruheProSchreiStunde: 16,    // zusätzlich, solange das Kind schreit

  // Vorräte zu Beginn und nach einem Einkauf
  vorratStart: { windeln: 5, tuecher: 4, essen: 4 },
  vorratEinkauf: { windeln: 8, tuecher: 8, essen: 7 },
  einkaufKosten: 28,

  // Proben: 55 % bei gleichem Level, 12 % pro Level Unterschied
  probe: { basis: 0.55, proLevel: 0.12, min: 0.08, max: 0.95 },
  // Gesamt-XP, die für Level 1, 2, 3 ... nötig sind
  levelXp: [0, 2, 5, 9, 14, 20, 27, 35, 44, 54],

  // Das zweite Kind: so oft hintereinander muss die Partnerschaft abends mindestens so hoch stehen
  zweites: { partnerschaft: 65, abende: 2, abKapitel: 5, bisKapitel: 10, namen: ['Ida', 'Theo', 'Mila', 'Paul'], bedarf: { hunger: 20, windel: 19, naehe: 16 } },

  questAbstand: 50,           // Mindestabstand zwischen zwei Sonderquests in Spielminuten
  gehtempo: 78,               // Pixel pro Sekunde
  radtempo: 138,

  kita: { bringenAb: 7 * 60 + 15, bringenBis: 9 * 60 + 30, abholenAb: 14 * 60 + 30, abholenBis: 16 * 60 },
};
