// Kaffee oder Tee: wird im Charakterbogen gewählt und verändert die Küche.
// Kaffee ist eine normale Pause (pausen.js, id "kaffee"). Tee muss ziehen. Und dann kommt das Kind.
export const sorten = { kaffee: { name: 'Kaffee', ort: 'Kaffeemaschine' }, tee: { name: 'Tee', ort: 'Wasserkocher' } };
export const tee = {
  aufsetzen: 'Tee aufsetzen', trinken: 'Tee trinken', sperre: 120, zieht: 5,
  gewinn: { schlaf: 9, ruhe: 11 },
  // Chance auf Ablenkung, je nachdem, wo das Kind gerade ist
  ablenkung: { dabei: 0.9, schlaeft: 0.55, sonst: 0.3 },
  dauer: [16, 42], // so viele Minuten ist der Tee dann vergessen
  // Kind ist dabei
  mitKind: [
    ['„KOMM MAL. KOMM SCHNELL. Du musst was gucken.“', 'Es war ein Fussel. Dann der Freund des Fussels. Dann habt ihr dem Fussel ein Haus gebaut, mit Garage.'],
    ['„Ich muss dir was sagen.“ Es folgt eine Pause. Eine sehr lange Pause.', 'Es hat vergessen, was es war. Ihr habt zusammen gesucht. Es war: „Hallo.“'],
    ['Aus dem Flur kommt ein Geräusch, das man nur mit „Plopp“ und „oh“ beschreiben kann.', 'Plopp war die Creme. Oh warst du. Der Flur ist jetzt sehr gepflegt.'],
    ['{kind} hängt an deinem Bein. Das Bein wollte gerade zur Tasse.', 'Du bist mit {kind} am Bein durch die Wohnung gelaufen. Sechs Runden. Es war ein Faultier, du der Baum.'],
    ['Es ist still im Kinderzimmer. Zu still.', 'Alle Taschentücher sind aus der Packung. Einzeln. Es hat sie zugedeckt, damit sie nicht frieren.'],
    ['{kind} hat einen Schuh an. Den anderen hat die Waschmaschine. Sie läuft.', 'Waschmaschinen öffnen sich nach dem Abschalten erst in aller Ruhe. Ihr habt davor gesessen und zugeschaut. Es war wie Kino.'],
  ],
  // Kind schläft oder ist versorgt: Dann kommt eben jemand anders
  ohneKind: [
    ['Es klingelt. Ein Paket für die Nachbarn. Und für deren Nachbarn.', 'Der Paketbote hat auch Kinder. Ihr habt euch alles erzählt. Ihr hattet beide Tränen in den Augen.'],
    ['Du willst nur schnell die Wäsche aufhängen. „Nur schnell.“', 'Elf einzelne Socken. Du hast nach den Partnern gesucht und dabei ein Fotoalbum gefunden.'],
    ['Das Telefon. Tante Renate. „Hast du kurz?“', 'Du hattest nicht kurz. Renate auch nicht.'],
  ],
  // bis = Ziehzeit in Minuten. Ab "bitter" entscheidet der Eisenmagen.
  stufen: [
    { bis: 3, faktor: 0.4, text: 'Heißes Wasser mit einem Gerücht von Tee.' },
    { bis: 9, faktor: 1.5, perfekt: true, text: 'Auf den Punkt. Golden, duftend, WARM. Irgendwo spielt eine Harfe. Merk dir diesen Moment, er war eine Ausnahme.' },
    { bis: 20, faktor: 0.8, text: 'Kräftig. So nennt man das, wenn man es freundlich meint.' },
    { bis: 60, bitter: 4, gut: 'Er ist schwarz, kalt und klebt ein wenig an der Tasse. Du trinkst ihn in einem Zug. Dein Magen zuckt mit den Schultern.', schlecht: 'Dein Gesicht hat sich nach innen gefaltet. Der Löffel steht von allein. Aber: Du bist WACH.' },
    { bis: Infinity, bitter: 6, gut: 'Auf dem Tee wohnt inzwischen etwas. Du grüßt es und trinkst drumherum. Köstlich.', schlecht: 'Das war kein Tee mehr, das war Holzschutz. Immerhin bist du jetzt wetterfest.' },
  ],
};
// Kaffee wurde unterbrochen: kalt trinkst du ihn trotzdem
export const kalterKaffee = ['Er ist kalt. Du trinkst ihn im Vorbeigehen, mit Haut.', 'Dreimal aufgewärmt, jetzt wieder kalt. Du nennst es Eiskaffee.', 'Es schwimmt ein Keksrest darin. Von wem? Egal. Proteine.'];

// Skill "Heißgetränke": proLevel = so viel stärker wirkt jede Tasse je Level über 1.
// kunst: Chance je Level auf ein kleines Kunstwerk | thermo: ab diesem Level rettet manchmal ein Deckel die Wärme
export const zubereitung = {
  proLevel: 0.05, kunst: 0.05, kunstGewinn: { ruhe: 5, ich: 5 }, thermo: 4, thermoProLevel: 0.09, thermoFaktor: 0.85,
  kunstwerke: [
    { level: 1, texte: ['Heute ist er dir aus Versehen perfekt gelungen. Du verrätst es niemandem.', 'Die Farbe stimmt. Der Duft stimmt. Kurz stimmt alles.'] },
    { level: 4, texte: ['Oben drauf schwimmt ein Herz. Na gut, eine Niere. Sie kommt von Herzen.', 'Du hast die gute Tasse genommen. Die vom Flohmarkt. Die vor der Zeit der Plastikbecher.'] },
    { level: 7, texte: ['Mit einer Prise Zimt und einem Lächeln. Du hast dir gerade selbst Trinkgeld gegeben.', 'So muss das schmecken. Du schließt die Augen und bist für einen Schluck in Wien.'] },
  ],
  deckel: ['Aber du hattest einen Deckel drauf. Er ist noch warm. Wer hätte gedacht, dass Glück einen Schraubverschluss hat?', 'Der Thermobecher hat auf dich gewartet. Treu. Dicht. Warm.'],
};
