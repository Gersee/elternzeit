// „Und dann?“: Abends erfindet ihr eine Geschichte. Dreimal wählst du ein Bild, das Spiel dichtet Farbe, Zahl und Namen dazu. Danach fragt das Kind nach.
// Jede Figur: bild = Icon, ein / der / er = passende Formen. Orte: wo = „in einer Burg“
export const regeln = { abStufe: 7, chance: 0.4, minuten: [12, 20], muede: 14, leichter: 1 }; // muede: so viel müder wird das Kind, leichter: danach fällt das Rausschleichen leichter
export const orte = [{ bild: 'burg', wo: 'in einer Burg' }, { bild: 'baum', wo: 'in einem Baum' }, { bild: 'haus', wo: 'in einem Haus' }, { bild: 'pfuetze', wo: 'in einer Pfütze' }, { bild: 'mond', wo: 'auf dem Mond' }, { bild: 'topf', wo: 'in einem Suppentopf' }, { bild: 'schuh', wo: 'in einem Schuh' }, { bild: 'welle', wo: 'unter dem Meer' }];
export const helden = [{ bild: 'pinguin', ein: 'ein Pinguin', der: 'der Pinguin', er: 'Er' }, { bild: 'bagger', ein: 'ein Bagger', der: 'der Bagger', er: 'Er' }, { bild: 'monster', ein: 'ein Monster', der: 'das Monster', er: 'Es' }, { bild: 'loewe', ein: 'ein Löwe', der: 'der Löwe', er: 'Er' }, { bild: 'robo', ein: 'ein Roboter', der: 'der Roboter', er: 'Er' }, { bild: 'ente', ein: 'eine Ente', der: 'die Ente', er: 'Sie' }, { bild: 'elefant', ein: 'ein Elefant', der: 'der Elefant', er: 'Er' }, { bild: 'seepferd', ein: 'ein Seepferdchen', der: 'das Seepferdchen', er: 'Es' }];
export const dinge = [{ bild: 'pommes', viele: 'Pommes' }, { bild: 'keks', viele: 'Kekse' }, { bild: 'krone', viele: 'Kronen' }, { bild: 'banane', viele: 'Bananen' }, { bild: 'hose', viele: 'Hosen' }, { bild: 'kaktus', viele: 'Kakteen' }, { bild: 'schaufel', viele: 'Schaufeln' }, { bild: 'glocke', viele: 'Glocken' }];
export const farben = [['rot', '#e5484d'], ['gelb', '#ffc93c'], ['grün', '#6bb04a'], ['blau', '#4f9fd8'], ['lila', '#9277c9'], ['weiß', '#ffffff']];
export const namen = ['Günther', 'Renate', 'Herr Blubb', 'Prinzessin Uwe', 'Dr. Pups', 'Ingeborg', 'Kevin der Große', 'Frau Schnurz'];
// [wo], [der], [farbe] ... setzt das Spiel ein
export const texte = {
  anfang: 'Es war einmal. Und wo?', held: 'Es war einmal, [wo]. Da wohnte jemand. Und wer?',
  ding: '[wo], da wohnte [ein]. [er] war ganz und gar [farbe] und hieß [name]. Eines Tages fand [der] etwas. Und was?',
  ende: '[zahl] [viele]! So viele hatte [der] noch nie gesehen. [er] teilte sie mit allen. Ende.', knopf: 'Ende. Schlaf schön.',
  frage: 'Zwei Fehler, und {kind} sitzt senkrecht im Bett.', gut: 'Stimmt.', falsch: '„NEIN! Vorhin war das anders!“',
  wo: 'Aber WO hat [der] gewohnt?', wer: 'Und WER war das noch mal?', farbe: 'Aber WELCHE Farbe hatte [der]?', name: 'Und wie HIESS [der]?', was: 'Und WAS hat [der] gefunden?', zahl: 'Und WIE VIELE [viele] waren das?',
};
export const abend = { titel: '„Erzähl mir was!“', text: '„Aber keine aus dem Buch. Eine NEUE. Mit was drin.“ {kind} rückt zur Seite. Du hast ungefähr vier Sekunden, um Schriftsteller{w:in|} zu werden.', ja: 'Es war einmal …', jaZusatz: 'Geschichte erfinden', nein: 'Heute nur ein Lied', neinZusatz: 'Auch schön. Und kürzer',
  gut: ['Der letzte Satz ist noch nicht fertig, da atmet {kind} schon ganz tief. Du erzählst trotzdem zu Ende. Man will ja wissen, wie es ausgeht.', '„Morgen geht es weiter“, murmelt {kind}. Du nickst und hoffst, dass du dir das alles merken kannst.'],
  schlecht: ['„So war das GAR NICHT!“ {kind} erzählt dir jetzt die richtige Fassung. Sie hat Kapitel.', '{kind} ist hellwach und hat Anmerkungen. Du kennst Lektorate, die freundlicher waren.'] };
