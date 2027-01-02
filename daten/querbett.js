// „Quer im Bett“: Abends liegt manchmal schon jemand im Elternbett. Das Minispiel dazu steht in js/querbett.js, die Regeln zum Passen in js/bettplan.js.
export const regeln = {
  abStufe: 5,               // ab einem Jahr kommt ein Kind von allein angetapst
  erstes: 0.5, sonst: 0.3,  // Chance pro Abend: beim ersten Mal, danach
  abstand: 2,               // so viele Tage liegen mindestens dazwischen
  mit: 0.75,                // Chance, dass auch das nächste Geschwisterkind schon drinliegt
};
// Das Bett in Feldern: so breit mit einem, zwei, drei Kindern. Vier Felder lang ist es immer
export const bett = { breite: [4, 5, 6], laenge: 4, frei: [3, 2, 2] }; // frei: so viele Felder bleiben höchstens übrig, der Rest ist Kuscheltier
// So schlafen Kinder. felder: [Spalte, Zeile], das erste ist der Kopf, das letzte die Füße. gross: erst ab dieser Stufe (drei Jahre), vorher sind sie kürzer
export const posen = [
  { id: 'pfeil', name: 'Pfeil', bis: 8, felder: [[0, 0], [1, 0], [2, 0]] },
  { id: 'banane', name: 'Banane', bis: 8, felder: [[0, 0], [1, 0], [1, 1]] },
  { id: 'brett', name: 'Brett', ab: 9, felder: [[0, 0], [1, 0], [2, 0], [3, 0]] },
  { id: 'seestern', name: 'Seestern', ab: 7, felder: [[1, 0], [1, 1], [0, 1], [2, 1]] },
  { id: 'blitz', name: 'Blitz', ab: 9, felder: [[0, 0], [1, 0], [1, 1], [2, 1]] },
  { id: 'blitz2', name: 'Blitz', ab: 9, felder: [[0, 1], [1, 1], [1, 0], [2, 0]] },
  { id: 'haken', name: 'Haken', ab: 9, felder: [[0, 0], [1, 0], [2, 0], [2, 1]] },
  { id: 'haken2', name: 'Haken', ab: 9, felder: [[0, 1], [1, 1], [2, 1], [2, 0]] },
];
// Muss alles mit ins Bett. Zwei Felder oder eines
export const kram = [
  { name: 'das Bilderbuch', dativ: 'dem Bilderbuch', icon: 'buch', felder: [[0, 0], [1, 0]] },
  { name: 'das Nilpferdkissen', dativ: 'dem Nilpferdkissen', icon: 'mond', felder: [[0, 0], [1, 0]] },
  { name: 'der Hase', dativ: 'dem Hasen', icon: 'hase', felder: [[0, 0]] },
  { name: 'der Bagger', dativ: 'dem Bagger', icon: 'bagger', felder: [[0, 0]] },
  { name: 'die Ente', dativ: 'der Ente', icon: 'ente', felder: [[0, 0]] },
  { name: 'der Roboter', dativ: 'dem Roboter', icon: 'robo', felder: [[0, 0]] },
];
// WER = wer im Bett liegt, LIEGT = liegt oder liegen
export const texte = {
  titel: 'Besetzt',
  anfang: [
    'Zähne geputzt, Licht aus, endlich. Du hebst die Decke. Da LIEGT schon WER. Quer. Wie lange schon, weiß niemand.',
    'Du freust dich seit dem Mittag auf dieses Bett. WER offenbar auch. Zwei Meter Matratze, und für dich bleibt ein Streifen in Lineal-Breite.',
    'Im Elternbett LIEGT WER. Die Füße auf deinem Kissen, der Kopf auf dem anderen. Das ist anatomisch interessant.',
  ],
  sortieren: 'Umsortieren, ganz leise', sortierenZusatz: 'Drehen und schieben, bis alle reinpassen',
  sofa: 'Aufs Sofa ausweichen', sofaZusatz: 'Kein Risiko. Kein Rücken',
  spiel: 'Quer im Bett',
  gut: [
    'Alle drin, keiner wach. Du hast genau so viel Platz, wie du breit bist. Eine kleine Hand sucht dein Gesicht, findet die Nase und bleibt da.',
    'Passt. Es passt wirklich. Warme Füße an deinen Rippen, leises Schnaufen von links. Es gibt keinen besseren Ort. Nur größere.',
    '{partner} flüstert: „Wie hast du das gemacht?“ Du flüsterst: „Kofferraum. Sommerurlaub. Gleiches Prinzip.“',
  ],
  schlecht: [
    'Zwei offene Augen im Dunkeln. „Ist schon morgen?“ Nein. Aber jetzt wird es lange nicht mehr Nacht.',
    'Eine Drehung zu viel. Jetzt wird im Bett gesessen und erzählt. Es geht um Schnecken. Es geht lange um Schnecken.',
  ],
  sofaText: [
    'Das Sofa ist kürzer als du und riecht nach Keks. Irgendwo drückt ein Baustein. Im Bett schlafen alle wunderbar.',
    'Du deckst dich mit einer Spieldecke zu. Darauf: eine Straße mit Kreisverkehr. Du schläfst im Kreisverkehr.',
  ],
};
// Was sich dabei ändert
export const wirkung = { gut: { schlaf: 8, paar: 4 }, schlecht: { schlaf: -6, ruhe: -4 }, sofa: { schlaf: -4, paar: -2 }, minuten: 20 };
