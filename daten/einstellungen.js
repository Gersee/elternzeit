// Stellschrauben für die Balance. Hier drehen, wenn das Spiel zu leicht oder zu realistisch ist.
export default {
  tagBeginn: 6 * 60,          // 06:00
  bettzeitAb: 18.5 * 60,      // ab dann zählt "Ins Bett bringen" als Nachtruhe
  tagEnde: 23 * 60,           // 23:00, dann fallen die Augen zu
  startgeld: 120,             // Geld ruht seit 1.19.0: Der Wert bleibt im Spielstand, wird aber weder gezeigt noch verändert

  // Wie schnell das ganze Spiel läuft: Uhr, Figuren, Autos und Schauplätze zugleich. Minispiele haben ihre eigene Zeit.
  // Die Schlüssel (gemuetlich, normal, schnell) stehen in gespeicherten Einstellungen, nur Name und Faktor ändern.
  tempo: {
    gemuetlich: { name: 'Langsam', faktor: 0.7 },
    normal: { name: 'Normal', faktor: 0.896 },
    schnell: { name: 'Schnell', faktor: 1.25 },
  },
  sekundenProStunde: 14,      // echte Sekunden pro Spielstunde bei Faktor 1. Dialoge und Minispiele halten die Uhr an
  uhrProLevel: 0.02,          // so viel langsamer läuft die Uhr pro Level "Entspanntheit". Die Figuren laufen gleich schnell weiter

  // Was die eigenen Bedürfnisse pro Spielstunde verlieren
  verlust: { schlaf: 3.8, ruhe: 4.6, ich: 4.6, paar: 3.8, freunde: 3.2 },
  ruheProSchreiStunde: 16,    // zusätzlich, solange das Kind schreit

  // Vorräte zu Beginn und nach einem Einkauf
  vorratStart: { windeln: 5, tuecher: 4, essen: 4 },
  vorratEinkauf: { windeln: 8, tuecher: 8, essen: 7 },

  // Proben: 55 % bei gleichem Level, 12 % pro Level Unterschied
  probe: { basis: 0.55, proLevel: 0.12, min: 0.08, max: 0.95 },
  // Gesamt-XP, die für Level 1, 2, 3 ... nötig sind
  // Jeder Abstand ist größer als der davor (1, 2, 4, 7, 10, 13, 16, 20, 24): Am Anfang geht es schnell, Level 10 bekommt nur, was du wirklich oft machst.
  // Gemessen an ganzen Spielen: Tag 1 bringt die meisten Aufstiege, die letzten Tage noch etwa 6 bis 10.
  // Wer die Zahlen ändert, muss vorhandene Spielstände umrechnen: alte Liste nach levelXpFrueher, KURVE in js/zustand.js erhöhen
  levelXp: [0, 1, 3, 7, 14, 24, 37, 53, 73, 97],
  levelXpFrueher: { 1: [0, 2, 5, 9, 14, 20, 27, 35, 44, 54] }, // Kurve 1 galt bis 1.17.0
  levelProTag: 3,             // so viele Aufstiege gibt es mindestens am Tag. Fehlen welche, steigt über Nacht, was heute geübt wurde und am nächsten dran ist

  // Weitere Kinder. Zwei Wege führen dahin, jeder mit einer Portion Zufall:
  //   lange gut:    Partnerschaft an so vielen Abenden in Folge mindestens so hoch -> Chance jeden Morgen
  //   lange nichts: Partnerschaft so viele Stunden fast auf null, dann EIN Moment zu zweit -> Chance in diesem Moment
  zweites: { max: 2, partnerschaft: 65, abende: 2, chance: 0.7, abKapitel: 5, bisKapitel: 11, abstand: 1, monate: 9,
    durst: { unter: 5, stunden: 8, chance: 0.4, moment: 10 }, // moment: ab so viel Partnerschaft auf einmal zählt es
    quest: 0.5,               // Chance pro Tag und Geschwisterkind auf eine eigene Zufallsquest
    last: [1, 0.97, 0.8] }, // Faktor auf die Bedürfnisse JEDES Kindes bei einem, zwei, drei Kindern: Das zweite verdoppelt den Aufwand fast (1,9), das dritte legt weniger drauf (2,4). Sinkt mit dem Alter, siehe wandel in daten/geschwister.js

  // Absurde Situationen (unmoeglich: true in daten/quests/): höchstens max pro Spiel, feste Quests der Geschichte mitgezählt.
  // Höchstens eine am Tag, sie ersetzt eine Zufallsquest. Die Chance verteilt den Rest auf die verbleibenden Tage und ist nie höher als chance
  absurd: { max: 6, chance: 0.9 },
  questAbstand: 50,           // Mindestabstand zwischen zwei Sonderquests in Spielminuten
  gehtempo: 78,               // Pixel pro Sekunde bei Tempo-Faktor 1
  radtempo: 138,

  kita: { bringenAb: 7 * 60 + 15, bringenBis: 9 * 60 + 30, abholenAb: 14 * 60 + 30, abholenBis: 16 * 60 },
  schule: { bringenAb: 7 * 60, bringenBis: 8 * 60 + 45, abholenAb: 12 * 60 + 30, abholenBis: 14 * 60 }, // gilt für Kinder nach ihrer Einschulung
};
