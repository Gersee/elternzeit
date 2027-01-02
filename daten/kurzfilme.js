// Kurzfilme: kleine Slapstick-Szenen vor ausgewählten Momenten. Ein Tipp überspringt sie ganz. Gezeichnet in js/slapstick.js.
// zu:     absurde Situation (ID aus daten/quests/), vor der der Film läuft. Danach knallt der Titel drauf
// id:     'erst_…' = erstes Mal, siehe erste. Höchstens ein Kurzfilm pro Spieltag, erste Male nur einmal pro Spiel. 'herz_…' = bei jedem Herzmoment
// Szene:  dauer, buehne (js/film.js), texte [[ab, Text]], toene [[ab, Name]] (js/ton.js), still [ab, bis] = Musik aus, bebt [[ab, bis, Stärke]], dunkel 0 bis 1
//         texte: statt eines Textes geht auch eine Liste, dann wird einer ausgelost. musik (am Film): tag | nacht | action
//         zoom [[ab, Faktor, x, h]] oder [[ab, Faktor, 'kind']] = auf dieses Gesicht, rufe [{ text, x, h, zeit: [ab, bis], gross, farbe, schief }]
// bild:   in dieser Reihenfolge gemalt, das Letzte liegt vorn. Zeiten in Sekunden, x = Pixel neben der Mitte (-90 bis 90), h = Pixel über dem Boden
//         weg [[ab, x, h, Drehung, Kurve]] (f = fällt, s = sanft, b = bremst), ab / bis = nur dann zu sehen, zittert [ab, bis]
//   wer   Figur: gesicht [[ab, freut | staunt | heult | schlaeft]], schaut [[ab, 0 vorn | 1 hinten | 2 links | 3 rechts | -1 wie sie läuft]], arme, weint, huepft, strampelt, liegt [ab, bis], neigt [[ab, Grad]], nurOben = versinkt im Boden
//   klopft [ab, bis] = pocht wie ein Herz. Kinder unter einem Jahr krabbeln und haben keine Miene
//   icon  gross, teil [[ab, [x, y, Breite, Höhe]]] = nur dieses Stück des Bildes (von 10 mal 10)
//   form  großes Ding aus FORMEN in js/slapstick.js, wert [[ab, Zahl]]
const ROT = '#ff6b6b', GELB = '#ffd75e';
const uaeh = (ab, bis, x = 0) => [{ text: 'UÄÄÄH!', x, h: 92, zeit: [ab, bis], gross: 24, farbe: ROT, schief: -5 }];

// Erste Male, für die Übersicht und den Spielstand. Die IDs stehen in S.filme, nie umbenennen
export const erste = { tagesquest: 'Die erste Tagesquest', kita: 'Das erste Mal Kita', spielplatz: 'Der erste Besuch auf dem Spielplatz, sobald das Kind läuft', wut: 'Der erste Wutanfall', date: 'Der erste Abend zu zweit' };

export default [
  { id: 'absurd_banane', zu: 'banane', titel: 'Knack', kurz: true, szenen: [{ dauer: 5.6, buehne: 'kueche', texte: [[0, 'Eine ganze Banane.'], [1.7, ''], [2.5, '…'], [3.8, '']],
    toene: [[1.6, 'knack'], [2.1, 'plumps'], [3, 'zirp'], [3.9, 'sirene']], still: [1.6, 3.9], bebt: [[3.9, 5.6, 2]], zoom: [[0, 1], [2.5, 1], [3.2, 2.4, 'kind', 's'], [3.85, 2.6, 'kind'], [3.95, 1.1, 0, 40]],
    bild: [
      { wer: 'ich', weg: [[0, 54], [3.95, 54], [5.4, 84, 0, 0, 'b']], schaut: [[0, 2], [2.6, 0]], gesicht: [[2.6, 'staunt']], neigt: [[3.9, 0], [4.2, 14]] },
      { wer: 'kind', weg: [[0, -10]], gesicht: [[0, 'freut'], [1.65, 'staunt'], [3.9, 'heult']], huepft: [0, 1.3], sprung: 4, arme: [0, 2.1], zittert: [3.2, 3.9], weint: [4, 9] },
      { icon: 'banane', gross: 1.3, weg: [[0, -10, 42], [2.1, -10, 42], [2.5, -32, 4, 0, 's']], teil: [[0, [0, 0, 10, 10]], [1.6, [0, 4, 10, 6]]] },
      { icon: 'banane', gross: 1.3, ab: 1.6, teil: [[0, [0, 0, 10, 4]]], weg: [[1.6, -9, 43], [2.1, 14, -8, 130, 'f'], [2.3, 19, 4, 200, 'b'], [2.5, 24, -8, 260, 'f']] }],
    rufe: [{ text: 'KNACK', x: 30, h: 76, zeit: [1.6, 2.5], farbe: GELB, schief: 8 }, ...uaeh(3.95, 9, -10)] }] },

  { id: 'absurd_abbiss', zu: 'abbiss', titel: 'Der Täter', kurz: true, szenen: [{ dauer: 5.8, buehne: 'wohnung', texte: [[0, 'Ein runder Keks.'], [1.4, ''], [2.3, 'Da fehlt was.'], [4.3, '']],
    toene: [[1.1, 'knack'], [2.3, 'huch'], [3.1, 'klick'], [3.6, 'klick'], [4.3, 'tusch']], still: [2.2, 5.8], zoom: [[0, 1], [1.9, 1], [2.3, 2.3, -22, 24, 's'], [3, 2.3, -22, 24], [3.05, 1.5, 0, 34], [4.2, 1.5, 0, 34], [4.35, 2.5, 'kind']],
    bild: [
      { wer: 'ich', weg: [[0, 100], [2.6, 100], [3.7, 48]], schaut: [[3.7, 0]], gesicht: [[3.7, 'staunt']], arme: [4.3, 9] },
      { wer: 'kind', weg: [[0, -6]], gesicht: [[0, 'freut'], [1.1, 'schlaeft'], [1.9, 'staunt']], schaut: [[0, 0], [3, 2], [3.5, 3], [4.25, 0]], neigt: [[0.9, 0], [1.1, 8], [1.35, 0]] },
      { icon: 'keks', gross: 1.5, weg: [[0, -34, 4], [0.7, -34, 4], [1.05, -10, 10, 0, 's'], [1.25, -10, 10], [1.7, -34, 8, 0, 's']], teil: [[0, [0, 0, 10, 10]], [1.15, [0, 0, 6, 10]]] },
      ...[-16, -2, 8].map((x, i) => ({ icon: 'keks', gross: 0.3, ab: 1.15, weg: [[1.15, -6, 24], [1.6 + i * 0.1, x, 0, 200, 'f']] }))],
    rufe: [{ text: 'HAPS', x: 22, h: 60, zeit: [1.1, 1.9], farbe: GELB, schief: 8 }, { text: 'WER WAR DAS?', x: -6, h: 62, zeit: [4.35, 9], gross: 9, farbe: ROT }] }] },

  { id: 'absurd_mond', zu: 'mond', titel: 'Die Leiter', kurz: true, szenen: [{ dauer: 5.8, buehne: 'nacht', texte: [[0, 'Er sieht so nah aus.'], [1.7, '„Dann hol die Leiter.“'], [4, 'Ein Stück fehlt noch.']],
    toene: [[0.35, 'hopp'], [0.7, 'hopp'], [1.05, 'hopp'], [2.5, 'klick'], [2.9, 'klick'], [3.3, 'klick'], [4, 'zirp'], [4.9, 'huch']], still: [3.8, 5.8], zoom: [[0, 1.15, 0, 50], [3.8, 1.15, 0, 50], [5, 1, 0, 60, 's']],
    bild: [
      { form: 'mond', weg: [[0, 26, 96]], wert: [[0, -2], [4.2, -2], [4.4, 0]] },
      { form: 'leiter', ab: 1.9, weg: [[1.9, 110], [2.5, 26, 0, 0, 'b']], wert: [[2.5, 24], [3.5, 36, 0, 0, 's']] },
      { wer: 'ich', weg: [[0, -56], [1.9, -56], [2.5, -40]], schaut: [[0, 3], [3.9, 0]], gesicht: [[3.9, 'staunt']] },
      { wer: 'kind', weg: [[0, 4], [1.4, 8], [2.7, 8], [3.7, 26, 34], [5.8, 26, 34]], schaut: [[0, 0], [2.7, 1], [4.6, 0]], huepft: [0, 1.4], sprung: 16, arme: [0, 4.6], gesicht: [[0, 'freut'], [4.6, 'staunt']] }] }] },

  { id: 'absurd_loch', zu: 'loch_mitnehmen', titel: 'Vorsicht, Loch', kurz: true, szenen: [{ dauer: 5.8, buehne: 'park', texte: [[0, 'Ein Loch. Selbst gegraben.'], [1.9, '„So, wir gehen!“'], [3.3, ''], [4.3, 'Das Loch geht mit.']],
    toene: [[0.3, 'daneben'], [0.7, 'daneben'], [1.1, 'daneben'], [1.5, 'daneben'], [2.9, 'pfeif'], [3.4, 'plumps'], [4.3, 'zirp']], still: [2.9, 5.8], bebt: [[3.4, 3.7, 3]], zoom: [[0, 1], [3.6, 1], [4.3, 1.8, 4, 22, 's']],
    bild: [
      { form: 'haufen', weg: [[0, 62]], wert: [[0, 2], [1.8, 15]] }, { form: 'loch', weg: [[0, 8]] },
      { wer: 'ich', weg: [[0, -100], [1.6, -100], [2.9, 4], [3.1, 8], [3.4, 8, -30, 0, 'f']], schaut: [[2.9, 0]], arme: [2.9, 9], gesicht: [[2.9, 'staunt'], [4.4, 'schlaeft']], nurOben: 0 }, { form: 'lochrand', weg: [[0, 8]] },
      { wer: 'kind', weg: [[0, 40]], schaut: [[0, 2], [3.5, 0]], gesicht: [[3.5, 'staunt'], [4.3, 'freut']], huepft: [0, 1.7], sprung: 4 },
      { icon: 'schaufel', gross: 1.1, weg: [[0, 27, 8, -30], [0.4, 30, 16, 40], [0.8, 27, 8, -30], [1.2, 30, 16, 40], [1.7, 27, 8, -30], [2, 27, 2, 0]] },
      ...[0.4, 0.8, 1.2].map((t) => ({ icon: 'keks', gross: 0.35, ab: t, bis: t + 0.5, weg: [[t, 24, 14], [t + 0.25, 44, 46, 90, 'b'], [t + 0.5, 62, 10, 180, 'f']] }))],
    rufe: [{ text: 'PLUMPS', x: 8, h: 54, zeit: [3.4, 4.2], farbe: GELB, schief: -6 }] }] },

  { id: 'absurd_kaese', zu: 'kaese_loecher', titel: 'Durchblick', kurz: true, szenen: [{ dauer: 5.6, buehne: 'kueche', texte: [[0, 'Käsebrot. Was soll da schiefgehen?'], [1.7, ''], [2.3, 'Jemand hat ein Loch gefunden.'], [4.2, '']],
    toene: [[1.2, 'hopp'], [2.4, 'klick'], [2.9, 'klick'], [3.4, 'klick'], [4.2, 'huch']], still: [1.6, 5.6], zoom: [[0, 1], [1.5, 1], [2.1, 2.3, -14, 34, 's'], [4, 2.3, -14, 34], [4.1, 1.3, 0, 36]],
    bild: [
      { wer: 'ich', weg: [[0, 48]], schaut: [[0, 2], [4.1, 0]], gesicht: [[4.1, 'staunt']] },
      { wer: 'kind', weg: [[0, -14]], gesicht: [[0, 'freut'], [4, 'staunt']] },
      { form: 'kaese', weg: [[0, -50, 0], [0.9, -50, 0], [1.4, -14, 18, 0, 's'], [3.9, -14, 18], [4.15, -50, 6, 0, 's']], wert: [[0, 5], [1.39, 5], [1.4, 0], [2.3, 0], [2.4, -2], [2.8, -2], [2.9, 2], [3.3, 2], [3.4, 0], [3.69, 0], [3.7, 9], [3.89, 9], [3.9, 5]] }],
    rufe: [{ text: 'DA IST NICHTS DRIN!', x: 0, h: 84, zeit: [4.2, 9], gross: 13, farbe: ROT }] }] },

  { id: 'absurd_eis', zu: 'eis_kalt', titel: 'Schockgefrostet', kurz: true, szenen: [{ dauer: 5.9, buehne: 'park', texte: [[0, 'Eine Stunde angestanden.'], [1.7, ''], [2.6, 'Eis. Überraschend kalt.'], [4.2, '']],
    toene: [[1.2, 'kuss'], [1.9, 'hinweis'], [3.7, 'knack'], [4.2, 'knack'], [4.25, 'sirene']], still: [1.5, 4.2], bebt: [[4.2, 5.9, 2]], zoom: [[0, 1], [1.5, 1], [2.1, 2, 'kind', 's'], [4.1, 2, 'kind'], [4.2, 1.05, 0, 40]],
    bild: [
      { wer: 'ich', weg: [[0, 48], [4.3, 48], [5.7, 78, 0, 0, 'b']], schaut: [[0, 2], [2.4, 0]], gesicht: [[2.4, 'staunt']] },
      { wer: 'kind', weg: [[0, -8]], gesicht: [[0, 'freut'], [1.5, 'staunt'], [4.2, 'heult']], huepft: [0, 0.9], sprung: 6, zittert: [2.4, 4.2], weint: [4.3, 9] },
      { icon: 'eis', gross: 1.3, weg: [[0, -32, 6], [0.8, -32, 6], [1.15, -18, 12, 20, 's'], [1.35, -18, 12, 20], [1.6, -32, 6, 0, 's'], [4.2, -32, 6], [4.7, -46, -4, -110, 'f']] },
      { form: 'eisblock', weg: [[0, -8]], ab: 1.9, bis: 4.2, wert: [[0, 1], [3.69, 1], [3.7, 2]] },
      ...[-30, 14, 26].map((x, i) => ({ icon: 'flocke', gross: 0.6, ab: 1.9, bis: 4.2, weg: [[1.9, x, 62 - i * 8], [4.2, x + 6, 20 - i * 4, 160]] })),
      ...[-46, -28, 18, 34].map((x, i) => ({ icon: 'eiszapfen', gross: 0.7, ab: 4.2, bis: 5.2, weg: [[4.2, -8, 30], [4.5, x * 0.7, 50 + i * 5, 120, 'b'], [5, x, -8, 300, 'f']] }))],
    rufe: [{ text: 'SCHLECK', x: 26, h: 54, zeit: [1.15, 1.9], farbe: GELB, schief: 8 }, { text: 'KALT!', x: -8, h: 90, zeit: [4.25, 9], gross: 26, farbe: '#9fe0e6', schief: -5 }] }] },

  { id: 'absurd_ballon', zu: 'ballon', titel: 'Mach’s gut, Günther', kurz: true, szenen: [{ dauer: 6, buehne: 'strasse', texte: [[0, 'Das ist Günther.'], [1.4, 'Kurz an der Nase kratzen …'], [2.6, ''], [3.5, 'Mach’s gut, Günther.'], [4.6, '']],
    toene: [[1.8, 'pfeif'], [2.3, 'hopp'], [2.65, 'hopp'], [3, 'hopp'], [4.6, 'sirene']], still: [1.8, 4.6], bebt: [[4.6, 6, 2]], zoom: [[0, 1.5, -10, 40], [1.6, 1.5, -10, 40], [2.3, 1, 0, 50, 's']],
    bild: [
      { wer: 'ich', weg: [[0, 50], [2.1, 50], [2.5, 26]], schaut: [[0, 2], [2.5, 0]], gesicht: [[2.5, 'staunt']], arme: [2.2, 4], huepft: [2.5, 3.7], sprung: 18 },
      { wer: 'kind', weg: [[0, -14]], gesicht: [[0, 'freut'], [2.1, 'staunt'], [4.6, 'heult']], huepft: [0, 1.2], sprung: 3, weint: [4.7, 9], arme: [2.6, 4.5] },
      { icon: 'ballon', gross: 1.7, weg: [[0, 0, 36], [0.6, 2, 38], [1.2, -1, 36], [1.8, 0, 36], [2.6, 10, 72, 8, 's'], [3.4, -2, 112, -8], [4.4, 14, 175, 8], [5.4, 4, 260]] },
      { icon: 'taube', gross: 1.1, ab: 3, weg: [[3, 100, 104], [3.7, 22, 104], [4, 20, 104], [4.6, -110, 128]] }],
    rufe: uaeh(4.65, 9, -14) }] },

  { id: 'absurd_stuhl', zu: 'stuhl', titel: 'Rein, raus', kurz: true, szenen: [{ dauer: 6, buehne: 'kueche', texte: [[0, '„Ich will in den Stuhl!“'], [1.2, '„Ich will NICHT in den Stuhl!“'], [2.4, ''], [4.6, 'Es gibt noch eine dritte Möglichkeit.']],
    toene: [[0.6, 'hopp'], [1.5, 'hopp'], [2.3, 'hopp'], [2.8, 'hopp'], [3.2, 'hopp'], [3.5, 'hopp'], [3.8, 'hopp'], [4.1, 'hopp'], [4.5, 'plumps'], [4.9, 'zirp']], still: [4.5, 6],
    bild: [
      { form: 'stuhl', weg: [[0, 30]] },
      { wer: 'kind', weg: [[0, -12], [0.5, -12], [0.7, 10, 50], [0.9, 30, 24], [1.4, 30, 24], [1.6, 10, 50], [1.8, -12], [2.2, -12], [2.35, 10, 50], [2.5, 30, 24], [2.75, 30, 24], [2.9, 10, 50], [3, -12], [3.15, -12], [3.3, 30, 24], [3.45, 30, 24], [3.6, -12], [3.75, -12], [3.9, 30, 24], [4, 30, 24], [4.15, -12], [4.3, -14, 50], [4.55, -24, 18, 0, 'f']], schaut: [[0, 0]], gesicht: [[0, 'freut'], [1, 'heult'], [1.9, 'freut'], [2.6, 'heult'], [3.1, 'freut'], [3.3, 'heult'], [3.6, 'freut'], [3.9, 'heult'], [4.5, 'freut']], arme: [0.5, 9] },
      { wer: 'ich', weg: [[0, -46], [0.5, -30], [0.9, 2], [1.4, 2], [1.8, -36], [2.2, -36], [2.5, 2], [2.75, 2], [3, -36], [3.3, 2], [3.6, -36], [3.9, 2], [4.15, -36], [4.5, -30]], schaut: [[0, 3], [4.5, 0]], gesicht: [[4.5, 'schlaeft']], liegt: [4.5, 9] }],
    rufe: [[0.9, 1.5, 'REIN!', 1], [1.8, 2.3, 'RAUS!', 0], [2.5, 2.9, 'REIN!', 1], [3, 3.25, 'RAUS!', 0], [3.3, 3.55, 'REIN!', 1], [3.6, 3.85, 'RAUS!', 0], [3.9, 4.1, 'REIN!', 1], [4.15, 4.45, 'RAUS!', 0]].map(([a, b, text, rein]) => ({ text, x: rein ? 34 : -34, h: 96, zeit: [a, b], gross: 19, farbe: rein ? GELB : ROT, schief: rein ? 6 : -6 })) }] },

  { id: 'absurd_kuscheltier', zu: 'kuscheltier', titel: 'Zur selben Zeit', kurz: true, szenen: [
    { dauer: 2.5, buehne: 'schlafzimmer', texte: [[0, 'Zähne geputzt. Alles ist gut.'], [1.4, '']], toene: [[1.5, 'huch']], still: [1.4, 9], zoom: [[0, 1.2, 0, 40], [1.4, 1.2, 0, 40], [1.8, 2.5, 'kind', 's']],
      bild: [{ wer: 'ich', weg: [[0, 44], [1, 56]], schaut: [[0, 0]], gesicht: [[0, 'freut'], [1.9, 'staunt']] }, { wer: 'kind', weg: [[0, -6]], schaut: [[0, 0], [0.8, 2], [1.1, 3], [1.4, 0]], gesicht: [[0, 'freut'], [1.4, 'staunt']], zittert: [1.9, 9] }] },
    { dauer: 2, buehne: 'kita', texte: [[0, 'Zur selben Zeit, in der Kita.']], toene: [[0.3, 'zirp'], [1.2, 'zirp']], still: [0, 9], dunkel: 0.35, zoom: [[0, 1.3, 0, 30], [2, 1.9, 0, 30]],
      bild: [{ form: 'bank', weg: [[0, 0]] }, { icon: 'hase', gross: 1.4, weg: [[0, 0, 15], [1, 0, 15], [1.15, 0, 17, -12], [1.35, 0, 17, 12], [1.55, 0, 17, -12], [1.7, 0, 15]] }] },
    { dauer: 2.3, buehne: 'nacht', texte: [[0, '']], toene: [[0.1, 'sirene'], [1, 'sirene']], still: [0, 9], bebt: [[0.2, 9, 2]],
      bild: [{ form: 'nachtstrasse', weg: [[0, 0]], wert: [[0, 2], [0.4, 2], [2, 30]] }], rufe: [{ text: 'WO IST', x: 0, h: 126, zeit: [0.15, 9], gross: 16, farbe: ROT, schief: -4 }, { text: 'HERR MÖHRLE?!', x: 0, h: 106, zeit: [0.3, 9], gross: 22, farbe: ROT, schief: -4 }] }] },

  { id: 'absurd_haeufchen', zu: 'haeufchen', titel: 'Ein kurzer Abschied', kurz: true, szenen: [{ dauer: 6, buehne: 'bad', texte: [[0, 'Ins Klo! Zum ersten Mal!'], [1.9, 'Und weg damit.'], [3.1, 'Es hat noch gewinkt.'], [4.4, '']],
    toene: [[0.1, 'gut'], [2.1, 'wusch'], [4.4, 'sirene']], still: [2, 4.4], bebt: [[4.4, 6, 2]], zoom: [[0, 1], [2, 1], [2.3, 1.7, 22, 34, 's'], [3.9, 1.7, 22, 34], [4.35, 1.1, 0, 40]],
    bild: [
      { form: 'haeufchen', gross: 1.4, weg: [[0, 27, 23], [2.2, 27, 23], [2.5, 21, 28], [2.8, 33, 25], [3.1, 21, 22], [3.4, 31, 18], [3.9, 27, -4, 0, 'f']], wert: [[0, 0], [2.39, 0], [2.4, 1]], bis: 3.9 },
      { form: 'toilette', weg: [[0, 30]], wert: [[0, 0], [2.19, 0], [2.2, 1], [3.9, 1], [4, 0]] },
      { wer: 'kind', weg: [[0, -12]], schaut: [[0, 0], [2.2, 3], [3.9, 0]], gesicht: [[0, 'freut'], [3.9, 'staunt'], [4.4, 'heult']], huepft: [0, 1.9], arme: [0, 1.9], weint: [4.5, 9] },
      { wer: 'ich', weg: [[0, 68], [1.8, 68], [2.1, 60], [4.4, 60], [5.6, 84, 0, 0, 'b']], schaut: [[0, 0], [1.8, 2], [3.9, 0]], gesicht: [[0, 'freut'], [3.9, 'staunt']], huepft: [0, 1.7], arme: [0, 1.8] },
      ...[-60, -34, 10, 40, 74].map((x, i) => ({ icon: ['stern', 'herz', 'bonbon', 'stern', 'herz'][i], gross: 0.6, bis: 1.9, weg: [[0, x, 110 + i * 9], [1.9, x + 6, 6 + i * 9, 200]] }))],
    rufe: [{ text: 'WUSCH', x: 26, h: 62, zeit: [2.2, 3], farbe: '#9fe0e6', schief: 6 }, ...uaeh(4.45, 9, -12)] }] },

  { id: 'absurd_badeanzug', zu: 'badeanzug_nass', titel: 'Nass', kurz: true, szenen: [{ dauer: 6.2, buehne: 'park', texte: [[0, 'Endlich! Ab ins Wasser!'], [1.6, ''], [2.7, 'Moment.'], [4, '']],
    toene: [[0.9, 'hopp'], [1.5, 'plumps'], [1.55, 'wusch'], [2.7, 'zirp'], [4, 'sirene'], [5, 'sirene']], still: [2, 6.2], bebt: [[4, 6.2, 2]], zoom: [[0, 1], [2.2, 1], [2.8, 2.3, 'kind', 's'], [3.9, 2.3, 'kind'], [4, 1, 0, 40]],
    bild: [
      { wer: 'ich', weg: [[0, 66]], schaut: [[0, 2], [2, 0]], gesicht: [[2, 'freut'], [3.9, 'staunt']], huepft: [4.9, 9], sprung: 5 },
      { wer: 'kind', weg: [[0, -90], [0.9, -50], [1.2, -24, 58, 0, 'b'], [1.5, 2, 2, 0, 'f']], schaut: [[1.5, 0]], arme: [0.8, 2], gesicht: [[1.5, 'freut'], [2.5, 'staunt'], [4, 'heult']], zittert: [3.3, 4], weint: [4.1, 9] },
      { form: 'becken', weg: [[0, 2]], wert: [[0, 0], [1.5, 0], [1.6, 5], [1.9, 0], [4, 0], [4.8, 6]] },
      ...[-44, -24, -8, 14, 30, 46].map((x, i) => ({ icon: 'wasser', gross: 0.45, ab: 1.5, bis: 2.3, weg: [[1.5, 2, 12], [1.8, x * 0.7, 54 + (i % 3) * 14, 0, 'b'], [2.2, x, 0, 0, 'f']] })),
      { icon: 'ente', gross: 1, weg: [[0, 24, 10], [1.5, 24, 10], [1.7, 28, 40, 30, 'b'], [2, 30, 10, 0, 'f'], [4.4, 30, 10], [6.2, 44, 44]] },
      { form: 'flut', weg: [[0, 0]], ab: 4.5, wert: [[4.5, 0], [6.2, 42]] }],
    rufe: [{ text: 'NASS!', x: 2, h: 94, zeit: [4.05, 9], gross: 28, farbe: '#9fe0e6', schief: -5 }] }] },

  { id: 'absurd_mond_folgt', zu: 'mond_folgt', titel: 'Der Verfolger', kurz: true, szenen: [{ dauer: 6.4, buehne: 'nacht', texte: [[0, 'Ihr geht.'], [1.5, 'Ihr bleibt stehen.'], [2.9, 'Ihr schleicht.'], [4.3, 'IHR RENNT!']],
    toene: [[1.5, 'bremse'], [2.1, 'huch'], [3, 'klick'], [3.4, 'klick'], [3.8, 'klick'], [4.3, 'pfeif'], [5.5, 'bremse'], [5.8, 'huch']], still: [1.5, 4.3],
    bild: [
      { form: 'mond', gross: 1.2, weg: [[0, -62, 90], [1.5, 6, 92], [1.6, 10, 92], [1.75, 6, 92], [2.9, 6, 92], [4.1, 34, 92], [4.4, 34, 92], [5.5, -48, 92], [5.8, -44, 86, 0, 's']], wert: [[0, 1], [1.8, 1], [1.9, 2], [2.8, 2], [2.9, 1], [4.2, 1], [4.5, -2], [5.6, 2]] },
      { wer: 'ich', weg: [[0, -72], [1.5, -4], [2.9, -4], [4.1, 24], [4.4, 24], [5.5, -58]], schaut: [[0, -1], [1.8, 0], [2.9, -1], [4.1, 0], [4.4, -1], [5.6, 0]], gesicht: [[0, ''], [2, 'staunt']] },
      { wer: 'kind', weg: [[0, -46], [1.5, 22], [2.9, 22], [4.1, 50], [4.4, 50], [5.5, -30]], schaut: [[0, -1], [1.6, 2], [1.9, 3], [2.2, 0], [2.9, -1], [4.1, 0], [4.4, -1], [5.6, 0]], gesicht: [[0, ''], [2.1, 'staunt']], arme: [5.6, 9] }],
    rufe: [{ text: '?', x: 22, h: 72, zeit: [2.1, 2.9], gross: 22, farbe: GELB }, { text: 'ER IST IMMER NOCH DA!', x: 0, h: 64, zeit: [5.7, 9], gross: 12, farbe: ROT }] }] },

  // ---- Das Herz ist fast leer, und dann ist es wieder voll. Davor und danach bei jedem Herzmoment (js/spiel.js)
  { id: 'herz_leer', titel: 'Das Herz ist fast leer', kurz: true, musik: 'nacht', szenen: [{ dauer: 3.4, buehne: 'wohnung', texte: [[0, 'Das Herz ist fast leer.'], [2, 'Und dann …']],
    toene: [[0.3, 'zirp'], [1.2, 'schlecht'], [2.1, 'kuss']], zoom: [[0, 1.5, -10, 44], [1.9, 1.5, -10, 44], [2.6, 1.15, 0, 44, 's']],
    bild: [
      { form: 'herz', weg: [[0, -12, 66], [1.2, -12, 64], [1.4, -12, 56, -9, 's'], [3.4, -12, 56, -9]], wert: [[0, 0.3], [1.2, 0.1]] },
      { wer: 'ich', weg: [[0, -12]], schaut: [[0, 0], [2.3, 3]], gesicht: [[0, 'schlaeft']], neigt: [[0, 0], [1, 5], [2, -4], [2.3, 0]] },
      { wer: 'kind', ab: 2, weg: [[2, 104], [3.4, 62]] }] }] },
  { id: 'herz_voll', titel: 'Das Herz ist wieder voll', kurz: true, musik: 'nacht', szenen: [{ dauer: 4.4, buehne: 'wohnung', texte: [[0, ''], [1.9, ['Voll. Bis obenhin.', 'Ach ja. Deshalb.', 'So. Weiter geht’s.', 'Genau dafür.']]],
    toene: [[1.3, 'hopp'], [1.7, 'treffer'], [1.9, 'gut'], [2.4, 'level'], [3.2, 'kuss']], zoom: [[0, 1.15, 0, 44], [1.2, 1.15, 0, 44], [1.8, 1.4, -4, 50, 's']],
    bild: [
      { form: 'herz', weg: [[0, -12, 56, -9], [1.7, -12, 56, -9], [2, -12, 62, 0, 's']], wert: [[0, 0.1], [1.7, 0.1], [2.5, 1]], klopft: [2.4, 9] },
      { wer: 'ich', weg: [[0, -12]], schaut: [[0, 3], [1.9, 0]], gesicht: [[0, ''], [1.9, 'freut']], arme: [2.4, 9], huepft: [2.4, 3.6], sprung: 5 },
      { wer: 'kind', weg: [[0, 62], [1.1, 26]], schaut: [[0, -1], [1.2, 0]], gesicht: [[0, 'freut']], arme: [1.2, 9], huepft: [2.4, 9], sprung: 5 },
      { icon: 'herz', gross: 0.9, bis: 1.75, weg: [[0, 62, 44], [1.1, 26, 44], [1.3, 26, 44], [1.5, 8, 92, 0, 'b'], [1.75, -12, 78, 0, 'f']] },
      ...[-48, -30, 10, 30, -12].map((x, i) => ({ icon: 'herz', gross: 0.5, ab: 2.4 + i * 0.12, weg: [[2.4 + i * 0.12, -12, 78], [3.2 + i * 0.12, x, 104 - (i % 2) * 16, 0, 'b'], [4.4, x * 1.15, 120]] }))] }] },

  // ---- Erste Male
  { id: 'erst_tagesquest', titel: 'Nur eine Kleinigkeit', kurz: true, szenen: [{ dauer: 5.6, buehne: 'wohnung', texte: [[0, 'Oh. Ein Zettel.'], [1.9, '„Nur eine Kleinigkeit für heute.“'], [3.4, '']],
    toene: [[0.2, 'wusch'], [1.7, 'gut'], [2.6, 'klick'], [2.9, 'klick'], [3.2, 'klick'], [3.5, 'klick'], [3.8, 'klick'], [4.4, 'huch']], still: [3.4, 5.6], zoom: [[0, 1], [4.1, 1], [4.6, 1.9, 'ich', 's']],
    bild: [
      { wer: 'ich', weg: [[0, -30], [1.5, 0]], schaut: [[0, -1], [1.5, 0]], arme: [1.1, 2.2], gesicht: [[1.5, 'freut'], [3.3, 'staunt']] },
      { form: 'zettel', weg: [[0, -90, 130, -20], [0.5, -50, 104, 20, 's'], [1, -20, 84, -20, 's'], [1.6, 0, 62, 0, 's'], [2.2, 0, 62], [2.5, 0, 24, 0, 's']], wert: [[0, 14], [2.6, 14], [3.8, 120, 0, 0, 'f'], [5, 220]] }],
    rufe: [{ text: 'RRRRRATSCH', x: 50, h: 40, zeit: [2.9, 4], gross: 13, farbe: GELB, schief: 80 }] }] },

  { id: 'erst_kita', titel: 'Eine Person weint', kurz: true, szenen: [{ dauer: 7, buehne: 'park', texte: [[0, 'Es wird nicht loslassen.'], [1.9, ''], [2.9, 'Es hat losgelassen.'], [4.2, 'Eine Person weint. Die andere isst schon Apfelschnitze.']],
    toene: [[0.3, 'daneben'], [0.9, 'daneben'], [1.5, 'daneben'], [2, 'gut'], [2.15, 'pfeif'], [2.85, 'plumps'], [3.3, 'zirp'], [4.2, 'sirene'], [5.5, 'hinweis']], still: [2.8, 4.2], bebt: [[2.85, 3, 2]], zoom: [[0, 1], [3.2, 1], [3.8, 2.2, 'ich', 's'], [4.2, 2.2, 'ich'], [4.5, 1, 0, 40]],
    bild: [
      { form: 'kitahaus', weg: [[0, 42]], wert: [[0, 0], [1.7, 0], [2, 1], [2.7, 1], [2.85, 0]] },
      { wer: 'kind', weg: [[0, -78], [1.7, -34], [2.1, -34], [2.65, 56]], bis: 2.75, gesicht: [[0, 'heult'], [1.9, 'freut']], schaut: [[0, 0], [2.1, -1]], weint: [0, 1.8], arme: [1.9, 2.1] },
      { wer: 'kind', ab: 5.2, weg: [[5.2, 18, -10], [5.45, 18, 14, 0, 'b']], nurOben: -33, gesicht: [[0, 'staunt']], schaut: [[0, 0]] }, { form: 'fensterrahmen', weg: [[0, 42]] },
      { wer: 'ich', weg: [[0, -64], [1.7, -20], [2.8, -20], [4.2, -20], [4.6, -44]], schaut: [[0, -1], [2.1, 3], [3.2, 0]], gesicht: [[0, ''], [3.2, 'staunt'], [4.2, 'heult']], weint: [4.3, 9] }],
    rufe: [{ text: 'RUMMS', x: 56, h: 64, zeit: [2.85, 3.4], farbe: GELB, schief: 6 }, { text: 'BIST DU NOCH DA?', x: 26, h: 96, zeit: [5.5, 9], gross: 12 }] }] },

  { id: 'erst_spielplatz', titel: 'Das beste Spielgerät', kurz: true, szenen: [{ dauer: 6.2, buehne: 'park', texte: [[0, 'Eine Rutsche! Eine Schaukel!'], [1.9, 'Und dein Kind findet …'], [3.5, 'Einen Stock.'], [4.9, 'Den besten Stock der Welt.']],
    toene: [[0.2, 'gut'], [3.1, 'hopp'], [3.5, 'aufstieg']], zoom: [[0, 1], [2.9, 1], [3.5, 2, 'kind', 's'], [4.7, 2, 'kind'], [5.1, 1, 0, 40, 's']],
    bild: [
      { form: 'rutsche', weg: [[0, -54]] }, { form: 'schaukel', weg: [[0, 62]], wert: [[0, -6], [0.8, 6], [1.6, -6], [2.4, 6], [3.2, -5], [4, 5], [5, -4], [6, 4]] },
      { icon: 'stock', gross: 1.2, bis: 3.3, weg: [[0, 14, -4]] },
      { wer: 'ich', weg: [[0, -44], [1.4, -28]], schaut: [[0, -1], [1.4, 0], [3, 3], [4.9, 0]], arme: [0, 2.4], gesicht: [[0, 'freut'], [4.9, 'staunt']] },
      { wer: 'kind', weg: [[0, -100], [1.5, -56], [2, -56], [3.1, 12]], schaut: [[0, -1], [1.5, 0], [2, -1], [3.1, 0]], gesicht: [[1.5, ''], [3.3, 'freut']], arme: [3.4, 9], huepft: [4.9, 9] },
      { icon: 'stock', gross: 1.4, ab: 3.3, weg: [[3.3, 12, 20], [3.6, 12, 44, 0, 's']] },
      ...[-22, 46, 12].map((x, i) => ({ icon: 'stern', gross: 0.5, ab: 3.6, weg: [[3.6, 12, 60], [4.2, x, 78 - (i % 2) * 20, 180, 'b'], [5.4, x * 1.3, 96, 400]] }))] }] },

  { id: 'erst_wut', titel: 'Vier Sekunden', kurz: true, szenen: [{ dauer: 6, buehne: 'wohnung', texte: [[0, '„Nein, die blaue Tasse ist in der Spülmaschine.“'], [1.6, '3 … 2 … 1 …'], [2.9, '']],
    toene: [[1.6, 'klick'], [2, 'klick'], [2.4, 'klick'], [2.9, 'sirene'], [3.5, 'plumps'], [4.1, 'knack'], [4.4, 'sirene']], still: [1.5, 6], bebt: [[2.9, 6, 3]], zoom: [[0, 1], [1.5, 1], [2.7, 2.7, 'kind'], [2.9, 1.05, 0, 36]],
    bild: [
      { form: 'bild', weg: [[0, 30, 84], [2.9, 30, 84], [3.1, 30, 82, 24], [3.5, 34, -4, 60, 'f'], [3.6, 34, 4, 74, 'b'], [3.7, 34, -4, 84, 'f']] },
      { icon: 'vase', gross: 1.3, weg: [[0, 80, 0], [2.9, 80, 0], [3.3, 76, 4, 10], [3.6, 82, 0, -10], [3.9, 78, 4, 30], [4.1, 84, -2, 90, 'f']] },
      { wer: 'ich', weg: [[0, 48], [2.9, 48], [3.3, 56]], schaut: [[0, 2], [2, 0]], gesicht: [[2, 'staunt']], neigt: [[2.9, 0], [3.2, 12], [3.8, 4], [4.4, 14], [5, 5], [5.6, 13]], arme: [3, 9] },
      { wer: 'kind', bis: 2.9, weg: [[0, -14]], schaut: [[0, 0]], gesicht: [[0, ''], [1.5, 'staunt'], [2.3, 'heult']], zittert: [1.7, 9] },
      { wer: 'kind', ab: 2.9, weg: [[2.9, -24], [3.2, -20, 6], [3.5, -26], [3.8, -20, 6], [4.1, -26], [4.4, -20, 6], [4.7, -26], [5, -20, 6], [5.3, -26], [5.6, -20, 6], [6, -26]], schaut: [[0, 0]], gesicht: [[0, 'heult']], liegt: [0, 9], strampelt: [0, 9], arme: [0, 9], weint: [2.9, 9] },
      ...[-60, 4, 20].map((x, i) => ({ icon: ['kloetze', 'schuh', 'ente'][i], gross: 0.8, weg: [[0, x, -6], [2.9, x, -6], ...[3.2, 3.5, 3.8, 4.1, 4.4, 4.7, 5, 5.3, 5.6].map((t, n) => [t, x + n * (i - 1), n % 2 ? -6 : 16 + i * 5, n * 25])] }))],
    rufe: [{ text: 'DIE BLAUE!!!', x: -10, h: 92, zeit: [2.95, 9], gross: 23, farbe: ROT, schief: -5 }] }] },

  { id: 'erst_date', titel: 'Drei Sekunden zu zweit', kurz: true, szenen: [{ dauer: 7, buehne: 'wohnung', texte: [[0, 'Endlich. Nur ihr zwei.'], [1.7, 'Drei Sekunden später.'], [4.6, ''], [5.2, '„Ich hab nicht geschlafen!“ – „Ich auch nicht!“']],
    toene: [[0.3, 'kuss'], [2, 'schnarch'], [3.2, 'schnarch'], [4.6, 'huch']], still: [1.7, 7], zoom: [[0, 1], [1.6, 1], [3.8, 1.8, 0, 46], [4.6, 1.8, 0, 46], [4.7, 1.1, 0, 40]],
    bild: [
      { form: 'sofa', weg: [[0, 0]] },
      { wer: 'partner', weg: [[0, 30, 8], [1.3, 15, 8]], schaut: [[0, 0]], gesicht: [[0, 'freut'], [1.7, 'schlaeft'], [4.6, 'staunt']], neigt: [[1.7, 0], [2.3, -13], [4.6, -13], [4.7, 0]], huepft: [4.6, 5] },
      { wer: 'ich', weg: [[0, -30, 8], [1.3, -13, 8]], schaut: [[0, 0]], gesicht: [[0, 'freut'], [1.7, 'schlaeft'], [4.6, 'staunt']], neigt: [[1.7, 0], [2.3, 13], [4.6, 13], [4.7, 0]], huepft: [4.6, 5] },
      { form: 'kerze', weg: [[0, 66]] },
      ...[0, 0.5].map((t, i) => ({ icon: 'herz', gross: 0.8, ab: t, bis: t + 1.3, weg: [[t, i * 10 - 4, 66], [t + 1.3, 6 - i * 14, 104]] })),
      { icon: 'herz', gross: 0.8, ab: 1.7, bis: 2.4, weg: [[1.7, 0, 90], [2.4, 4, -10, 60, 'f']] }],
    rufe: [...[2, 2.8, 3.6].map((t, i) => ({ text: 'Z'.repeat(i + 1), x: 24 + i * 12, h: 74 + i * 12, zeit: [t, 4.6], gross: 12 + i * 3, farbe: '#9fe0e6' })), { text: 'HUCH!', x: 0, h: 92, zeit: [4.6, 5.6], gross: 24, farbe: GELB }] }] },
];
