// Das Herz des Spiels. Stress lässt die Herzanzeige sinken. Bevor sie leer ist, tut das Kind etwas, das alles aufwiegt:
// ein Herzmoment. Er füllt das Herz ganz auf und kommt ins Album. Das Album ist am Ende das, was zählt.
export const regeln = {
  start: 70, proStunde: 9,        // so viel sinkt das Herz pro Spielstunde immer
  proNot: 2.2,                      // zusätzlich für jedes eigene Bedürfnis unter 25
  proSchrei: 13,                    // zusätzlich, solange ein Kind schreit
  zusammenbruch: -14, questGut: 5, aufgabeGut: 2, freude: 4,
  schwelle: 14,                     // darunter kommt der Herzmoment
  geschenk: { schlaf: 10, ruhe: 24, ich: 12, paar: 14, freunde: 8 },
  freudeAlle: [70, 130],            // alle so viele Spielminuten eine kleine Freude, von bis
};

// ab / bis: Kapitel. buehne, akteure, dinge wie in filme.js. eigen: nur bei dieser Eigenschaft. baby: true = nur mit zweitem Kind
export const momente = [
  { id: 'finger', ab: 1, bis: 2, titel: 'Fünf winzige Finger', bild: 'herz', buehne: 'nacht', akteure: [{ wer: 'ich', von: 50, nach: 50, traegt: true }], dinge: [{ icon: 'herz', x: 52, y: 55, fliegt: true }],
    text: 'Du bist so müde, dass du deinen Namen buchstabieren müsstest. Da greift {kind} nach deinem Zeigefinger und hält ihn fest. Ganz fest. Als hättest du all die Jahre nur auf diesen Griff gewartet. Hast du auch.' },
  { id: 'laecheln', ab: 1, bis: 3, titel: 'Das erste Lächeln', bild: 'stern', buehne: 'wohnung', akteure: [{ wer: 'ich', von: 42, nach: 42 }, { wer: 'baby', von: 60, nach: 60, flach: true }], dinge: [{ icon: 'stern', x: 60, y: 45, fliegt: true }],
    text: 'Mitten im Chaos sieht {kind} dich an. Lange. Und dann geht ein Lächeln auf, zahnlos und riesig. Die Hebamme nennt es Reflex. Die Hebamme war nicht dabei.' },
  { id: 'riecht', ab: 1, bis: 4, titel: 'Dieser Geruch', bild: 'ruhe', buehne: 'schlafzimmer', akteure: [{ wer: 'ich', von: 40, nach: 40, traegt: true }, { wer: 'partner', von: 58, nach: 52 }], dinge: [{ icon: 'herz', x: 46, y: 50, fliegt: true }],
    text: '{kind} schläft auf deiner Brust, warm wie ein Brötchen. Du riechst an dem kleinen Kopf. {partner} riecht auch. Ihr steht da wie zwei Leute in einer Bäckerei, die nie wieder gehen wollen.' },
  { id: 'lachen', ab: 2, bis: 4, titel: 'Das Papier-Lachen', bild: 'reden', buehne: 'wohnung', akteure: [{ wer: 'ich', von: 38, nach: 38, huepft: true }, { wer: 'baby', von: 60, nach: 60, huepft: true }], dinge: [{ icon: 'karte', x: 48, y: 40, faellt: true }],
    text: 'Du zerreißt aus Verzweiflung ein Behördenschreiben. {kind} lacht. Zum ersten Mal richtig, aus dem Bauch, bis der Schluckauf kommt. Ihr zerreißt noch elf Schreiben. Es war nie so sinnvolle Post.' },
  { id: 'krabbelt_zu', ab: 4, bis: 5, titel: 'Direkt zu dir', bild: 'kloetze', buehne: 'wohnung', akteure: [{ wer: 'baby', von: 5, nach: 58 }, { wer: 'ich', von: 72, nach: 72 }], dinge: [{ icon: 'herz', x: 70, y: 50, fliegt: true }],
    text: 'Du sitzt auf dem Küchenboden und kannst nicht mehr. {kind} krabbelt vorbei an der Steckdose, der Vase und der verbotenen Schublade. Zu dir. Legt den Kopf auf dein Knie. Bleibt.' },
  { id: 'arme', ab: 5, bis: 7, titel: 'Mit offenen Armen', bild: 'kita', buehne: 'kita', akteure: [{ wer: 'kind', von: 5, nach: 60, huepft: true }, { wer: 'ich', von: 72, nach: 72 }], dinge: [{ icon: 'herz', x: 68, y: 55, fliegt: true }],
    text: '{kind} entdeckt dich am anderen Ende des Raums, lässt alles fallen und rennt los, so schnell zwei sehr neue Beine können. Niemand auf der Welt hat sich je so gefreut, dass du irgendwo auftauchst.' },
  { id: 'keks_geteilt', ab: 5, bis: 8, titel: 'Der halbe Keks', bild: 'keks', buehne: 'park', akteure: [{ wer: 'ich', von: 42, nach: 42 }, { wer: 'kind', von: 60, nach: 52 }], dinge: [{ icon: 'keks', x: 47, y: 30 }],
    text: '{kind} hat noch genau einen Keks. Er wird angesehen, abgeleckt, durchgebrochen. Die größere Hälfte landet in deinem Mund. Sie ist nass und sandig. Sie ist das Beste, was du je gegessen hast.' },
  { id: 'pusten', ab: 6, bis: 9, titel: 'Heile, heile Segen', bild: 'herz', buehne: 'wohnung', akteure: [{ wer: 'ich', von: 45, nach: 45 }, { wer: 'kind', von: 75, nach: 56 }], dinge: [{ icon: 'herz', x: 50, y: 45, fliegt: true }],
    text: 'Du stößt dir den Zeh und sagst sehr viele Wörter nicht. {kind} kommt angelaufen, kniet sich hin und pustet. Ernst, gründlich, mit etwas Spucke. „Wieder gut?“ Ja. Ab jetzt ist alles wieder gut.' },
  { id: 'lieblings', ab: 6, bis: 10, titel: 'Lieblingsmensch', bild: 'paar', buehne: 'strasse', akteure: [{ wer: 'ich', von: 20, nach: 60 }, { wer: 'kind', von: 12, nach: 52, huepft: true }], dinge: [{ icon: 'herz', x: 56, y: 55, fliegt: true }],
    text: 'Eine kleine, klebrige Hand schiebt sich in deine. „Du bist mein Lieblings.“ „Lieblings was?“ „Einfach Lieblings.“ Ihr geht weiter. Du siehst die Straße kurz nicht so gut.' },
  { id: 'decke', ab: 7, bis: 10, titel: 'Zugedeckt', bild: 'bett', buehne: 'nacht', akteure: [{ wer: 'ich', von: 48, nach: 48, flach: true }, { wer: 'kind', von: 85, nach: 60 }], dinge: [{ icon: 'hase', x: 54, y: 6 }],
    text: 'Du bist auf dem Teppich eingeschlafen. Als du aufwachst, liegt eine Puppendecke auf dir. Sie bedeckt genau ein Knie. Neben dir: der Lieblingshase, ausgeliehen. „Leise“, flüstert {kind} dem Radio zu. „{w:Mama|Papa} muss Kraft sammeln.“' },
  { id: 'heiraten', ab: 8, bis: 11, titel: 'Der Antrag', bild: 'stern', buehne: 'park', akteure: [{ wer: 'ich', von: 44, nach: 44 }, { wer: 'kind', von: 58, nach: 56, huepft: true }], dinge: [{ icon: 'stern', x: 50, y: 60, fliegt: true }],
    text: '„Wenn ich groß bin, wohne ich trotzdem noch bei euch. Ich bring euch dann auch Kaffee.“ {kind} meint das vertraglich bindend. Du nimmst dir vor, daran zu denken. Mit fünfzehn. Bei der ersten zugeknallten Tür.' },
  { id: 'loewenzahn', ab: 7, bis: 12, titel: 'Der Löwenzahn', bild: 'baum', buehne: 'park', akteure: [{ wer: 'ich', von: 40, nach: 40 }, { wer: 'kind', von: 95, nach: 52 }], dinge: [{ icon: 'stern', x: 50, y: 32 }],
    text: '{kind} hat etwas für dich gepflückt. Es ist ein Löwenzahn ohne Stiel, dafür mit Ameise. „Den hab ich ausgesucht. Da waren ganz viele. Das war der schönste.“ Er bekommt die gute Vase und die Ameise einen Namen.' },
  { id: 'verteidigt', ab: 9, bis: 12, titel: '„Meine {w:Mama|Papa} kann alles“', bild: 'skill', buehne: 'kita', akteure: [{ wer: 'leopold', von: 30, nach: 30 }, { wer: 'kind', von: 50, nach: 46, huepft: true }, { wer: 'ich', von: 88, nach: 80 }],
    text: 'Du hörst es zufällig durch die Garderobentür. Leopold: „Meine Mutter kann Chinesisch.“ {kind}: „Und {w:meine Mama|mein Papa} kann, dass alles wieder gut wird.“ Du brauchst noch eine Minute hinter der Tür.' },
  { id: 'nachgemacht', ab: 7, bis: 11, titel: 'Wie du', bild: 'hase', buehne: 'wohnung', akteure: [{ wer: 'kind', von: 45, nach: 45 }, { wer: 'ich', von: 90, nach: 78 }], dinge: [{ icon: 'hase', x: 57, y: 4 }],
    text: '{kind} hat Herrn Möhrle auf dem Arm, wippt und flüstert: „Alles gut. Ich bin ja da. Ich geh nicht weg.“ Wort für Wort. Deine Stimme, dein Wippen. Es ist also angekommen. Alles.' },
  { id: 'brief', ab: 10, bis: 13, titel: 'Der Brief', bild: 'karte', buehne: 'wohnung', akteure: [{ wer: 'ich', von: 48, nach: 48 }, { wer: 'kind', von: 74, nach: 62, huepft: true }], dinge: [{ icon: 'karte', x: 53, y: 40 }],
    text: 'Unter der Badezimmertür wird ein Zettel durchgeschoben. „DU BIS DI BESTE {w:MAMA|PAPA} FON DEN GANSEN HAUS“. Es ist ein Mehrfamilienhaus. Du rahmst ihn ein.' },
  { id: 'morgen', ab: 5, bis: 12, titel: 'Sonntagmorgen, 5:58 Uhr', bild: 'bett', buehne: 'schlafzimmer', akteure: [{ wer: 'ich', von: 38, nach: 38, flach: true }, { wer: 'kind', von: 52, nach: 52, huepft: true }, { wer: 'partner', von: 68, nach: 68, flach: true }],
    text: 'Du denkst an letzten Sonntag: Drei Köpfe auf einem Kissen. Kalte Füße in deinen Kniekehlen. Jemand kichert, dann kichern alle. Draußen wird es hell. Ihr seid eine Bande. Ihr seid komplett.' },
  { id: 'schultern', ab: 6, bis: 11, titel: 'Der höchste Punkt der Welt', bild: 'elefant', buehne: 'strasse', akteure: [{ wer: 'ich', von: 10, nach: 80 }, { wer: 'partner', von: 0, nach: 68 }], dinge: [{ icon: 'herz', x: 45, y: 70, fliegt: true }],
    text: '{kind} sitzt auf deinen Schultern und lenkt dich an den Ohren. „Von hier kann ich alles sehen! Sogar morgen!“ Dein Nacken wird das nicht vergessen. Du auch nicht.' },
  { id: 'fremde', ab: 5, bis: 13, titel: 'Die Dame an der Ampel', bild: 'reden', buehne: 'strasse', akteure: [{ wer: 'ich', von: 40, nach: 40 }, { wer: 'kind', von: 52, nach: 52, huepft: true }],
    text: 'Eine alte Dame bleibt stehen und sieht zu, wie du {kind} zum dritten Mal die Mütze aufsetzt. Du wartest auf den Ratschlag. Sie sagt: „Sie machen das wunderbar.“ Und geht einfach weiter. {kind} winkt ihr nach. „Die hat recht.“' },
  { id: 'streit', ab: 8, bis: 13, titel: 'Entschuldigung', bild: 'herz', buehne: 'wohnung', akteure: [{ wer: 'ich', von: 44, nach: 47 }, { wer: 'kind', von: 58, nach: 53 }], dinge: [{ icon: 'herz', x: 50, y: 55, fliegt: true }],
    text: 'Du warst laut. Zu laut. Du kniest dich hin und sagst Entschuldigung. {kind} überlegt und legt dir beide Hände an die Wangen. „Macht nichts. Morgen versuchst du’s wieder.“ Von wem es das wohl hat.' },
  { id: 'regenbogen', ab: 5, bis: 13, titel: 'Tanz in der Küche', bild: 'glocke', buehne: 'wohnung', akteure: [{ wer: 'ich', von: 36, nach: 36, huepft: true }, { wer: 'kind', von: 51, nach: 51, huepft: true }, { wer: 'partner', von: 66, nach: 66, huepft: true }], dinge: [{ icon: 'topf', x: 80, y: 6 }],
    text: 'Das Radio spielt euer Lied. Eure alte Bude, euer altes Lied. Jetzt tanzt ein dritter Mensch mit, auf deinen Füßen, mit einem Nudelsieb auf dem Kopf. Das Essen brennt an. Lass es.' },
  { id: 'warte', ab: 11, bis: 13, titel: 'Noch einmal Hand', bild: 'schuh', buehne: 'strasse', akteure: [{ wer: 'kind', von: 30, nach: 62 }, { wer: 'ich', von: 14, nach: 50 }], dinge: [{ icon: 'herz', x: 56, y: 50, fliegt: true }],
    text: '„Ich kann allein gehen, ich bin schon groß.“ {kind} läuft drei Schritte voraus. Bleibt stehen. Kommt zurück. Nimmt deine Hand. „Nur falls du Angst hast.“' },
  { id: 'erste_seite', ab: 12, bis: 13, titel: 'Vorgelesen bekommen', bild: 'buch', buehne: 'schlafzimmer', akteure: [{ wer: 'ich', von: 42, nach: 42 }, { wer: 'kind', von: 54, nach: 54 }], dinge: [{ icon: 'buch', x: 60, y: 30 }],
    text: 'Zweitausend Abende hast du vorgelesen. Heute nimmt {kind} dir das Buch aus der Hand. „Heute ich.“ Langsam, mit dem Finger unter jedem Wort. „Die … Rau-pe … hat … Hun-ger.“ Du kennst die Geschichte. Du hörst sie zum ersten Mal.' },
  { id: 'geschwisterhand', baby: true, ab: 6, bis: 13, titel: 'Durch die Gitterstäbe', bild: 'schnuller', buehne: 'nacht', akteure: [{ wer: 'kind', von: 44, nach: 44 }, { wer: 'baby', von: 58, nach: 58, flach: true }, { wer: 'ich', von: 92, nach: 82 }], dinge: [{ icon: 'herz', x: 50, y: 40, fliegt: true }],
    text: 'Du schleichst ins Zimmer, um nachzusehen. {kind} hat die Hand durch die Gitterstäbe geschoben. {baby} hält sie fest. Beide schlafen. Du hast heute Unmögliches geleistet und das hier ist das Ergebnis.' },
  { id: 'philosophie', eigen: 'philosoph', ab: 9, bis: 13, titel: 'Eine Theorie über Liebe', bild: 'frage', buehne: 'nacht', akteure: [{ wer: 'kind', von: 46, nach: 46 }, { wer: 'ich', von: 58, nach: 58 }], dinge: [{ icon: 'stern', x: 70, y: 75 }],
    text: '„Wenn man Liebe teilt, wird die dann weniger?“ „Was glaubst du?“ {kind} denkt nach. Lange. „Nee. Bei Keksen ja. Aber Liebe ist, glaub ich, mehr so wie Husten.“' },
];

// Kleine Freuden zwischendurch: Sprechblase am Kind, das Herz steigt ein wenig.
export const freuden = [
  { ab: 1, bis: 2, texte: ['*seufzt im Schlaf*', '*hält deinen Finger*', '*schaut dich an*', '„Agu.“'] },
  { ab: 2, bis: 4, texte: ['*quietscht vor Glück*', '„Brrrrrb!“', '*lacht deine Nase an*', '„Dadada!“'] },
  { ab: 5, bis: 7, texte: ['„Da! Mond!“ (Laterne)', '„{w:Mama|Papa}!“', '*nimmt deine Hand*', '„Lieb.“', '„Mehr Arm!“', '*winkt einem Hund*'] },
  { ab: 8, bis: 10, texte: ['„Ich hab dich lieb wie Nudeln.“', '„Guck mal, was ich kann!“', '„Du riechst nach zu Hause.“', '„Du darfst mitspielen.“', '„Weißt du was? Ich mag dich.“', '„Das ist die schönste Pfütze!“'] },
  { ab: 11, bis: 13, texte: ['„Du bist ganz okay, weißt du?“', '„Darf ich noch mal klein sein? Kurz?“', '„Ich helf dir. Hab ich gelernt.“', '„Hand?“', '„Bis zum Mond. Und dann links.“', '„Heute war schön. Merk dir das.“'] },
];
