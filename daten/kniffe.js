// Alltagskniffe: Was du kannst, macht neue Dinge möglich. Ab einem bestimmten Level taucht am passenden Ort eine neue Aktion auf.
// skill, level: ab wann | ort: Station in der Welt | ab / bis: Kapitel | minuten, sperre: Dauer und Pause bis zum nächsten Mal
// kind: 'dabei' = nur mit Kind, leer = egal | partner: true = nur, wenn {partner} zu Hause ist
// braucht: wird erst angeboten, wenn dieses Kinderbedürfnis unter 80 liegt
// Mit jedem Level über dem nötigen steigt die Chance auf ein Meisterstück: Dann wirkt alles anderthalbfach.
export const regeln = { meister: 0.08, meisterMax: 0.5, faktor: 1.5 };
export default [
  { id: 'fuerzwei', skill: 'zubereiten', level: 3, ort: 'kaffeemaschine', ab: 1, bis: 13, name: 'Zwei Tassen zubereiten', partner: true, minuten: 12, sperre: 300, effekt: { paar: 11, ruhe: 6, schlaf: 4 },
    texte: ['Eine für dich, eine für {partner}. Ihr trinkt im Stehen, Schulter an Schulter, und schaut in den Hof wie in ein Kino.', 'Zwei Tassen, ein Gespräch, kein Kind im Bild. Vier Minuten lang seid ihr ein Café.'] },
  { id: 'vorkochen', skill: 'kochen', level: 4, ort: 'herd', ab: 1, bis: 13, name: 'Vorkochen für schlechte Zeiten', minuten: 35, sperre: 1440, effekt: { essen: 4, geld: -8, ruhe: 5 },
    texte: ['Vier Dosen, beschriftet. „Dienstag“, „Notfall“, „Notfall 2“ und „Frag nicht“. Das Gefrierfach lächelt.', 'Du kochst heute für dein zukünftiges, müdes Ich. Es wird weinen vor Dankbarkeit.'] },
  { id: 'festessen', skill: 'kochen', level: 7, ort: 'herd', ab: 5, bis: 13, name: 'Alle essen dasselbe. Gemeinsam', kind: 'dabei', partner: true, braucht: 'hunger', minuten: 40, sperre: 1440, effekt: { hunger: 60, naehe: 20, paar: 12, essen: -1, kxp: { essen: 2 } },
    texte: ['Ein Topf, drei Teller, EIN Gericht. Niemand sagt „Bäh“. Ihr wagt nicht, euch anzusehen, aus Angst, es könnte aufhören.', '{kind} sagt „Mmmh“. {partner} sagt „Mmmh“. Du sagst nichts, du speicherst.'] },
  { id: 'bruellen', skill: 'deeskalation', level: 4, ort: 'teich', ab: 6, bis: 13, name: 'Zusammen über den Teich brüllen', kind: 'dabei', braucht: 'naehe', minuten: 12, sperre: 480, effekt: { naehe: 26, ruhe: 10, kxp: { geduld: 1 } },
    texte: ['Einmal tief Luft holen, dann alles raus. Danach sagt {kind}: „Jetzt du.“ Du hast elf Gründe.', '{kind} brüllt, bis es kichert. Die Enten haben schon Schlimmeres gehört. Von dir.'] },
  { id: 'nest', skill: 'beruhigen', level: 4, ort: 'sofa', ab: 1, bis: 13, name: 'Kuschelnest bauen', kind: 'dabei', braucht: 'naehe', minuten: 20, sperre: 300, effekt: { naehe: 45, ruhe: 8, schlaf: 4 },
    texte: ['Drei Decken, alle Kissen, ein Kopf auf deinem Arm. Der Arm schläft ein. Der Rest von dir hat Urlaub.', 'Ihr seid jetzt zwei Siebenschläfer. {kind} bestimmt, wann Frühling ist.'] },
  { id: 'ritze', skill: 'spuernase', level: 4, ort: 'sofa', ab: 1, bis: 13, name: 'In die Sofaritze greifen', minuten: 5, sperre: 1440, effekt: { geld: 6, tuecher: 1, ich: 4 },
    texte: ['Sechs Euro, ein Feuchttuch, ein Ohrring von 2019 und etwas Weiches. Du nimmst die ersten drei.', 'Ein Fünfer und ein Brief der Steuer. Du legst den Brief zurück. Er hatte es gut dort.'] },
  { id: 'rakete', skill: 'basteln', level: 4, ort: 'schreibtisch', ab: 5, bis: 13, name: 'Aus dem Karton wird eine Rakete', kind: 'dabei', braucht: 'luft', minuten: 30, sperre: 400, effekt: { luft: 45, naehe: 15, ich: 5, kxp: { geduld: 1 } },
    texte: ['Der Start verzögert sich, weil der Kapitän aufs Klo muss. Dann: Mars. Auf dem Mars gibt es Reiswaffeln.', 'Der teure Inhalt des Pakets liegt unbeachtet daneben. Der Karton fliegt bereits.'] },
  { id: 'werkstatt', skill: 'reparieren', level: 4, ort: 'schreibtisch', ab: 5, bis: 13, name: 'Spielzeugsprechstunde', kind: 'dabei', braucht: 'luft', minuten: 20, sperre: 400, effekt: { luft: 28, naehe: 15, ich: 8, kxp: { selbst: 2 } },
    texte: ['Der Bagger hustet, die Puppe hat Rad ab, der Kreisel Schwindel. {kind} assistiert mit dem Schraubenzieher und großem Ernst.', 'Patient Feuerwehrauto kann wieder heulen. Du bereust es nach vier Sekunden. {kind} nicht.'] },
  { id: 'atmen', skill: 'nerven', level: 4, ort: 'badewanne', ab: 1, bis: 13, name: 'Drei Minuten auf dem Wannenrand', minuten: 3, sperre: 240, effekt: { ruhe: 13 },
    texte: ['Einatmen. Ausatmen. Unter der Tür erscheinen vier Finger. Du winkst ihnen. Ausatmen.', 'Du sitzt da und hörst dem Wasserhahn beim Tropfen zu. Er will nichts von dir. Ein guter Hahn.'] },
  { id: 'erstatten', skill: 'buerokratie', level: 4, ort: 'klo', ab: 2, bis: 13, name: 'Den Antrag auf dem Klo ausfüllen', minuten: 12, sperre: 1440, effekt: { geld: 28, ruhe: -2, ich: 4 },
    texte: ['Abgeschlossene Tür, fester Untergrund, Kugelschreiber. Du bekommst 28 Euro zurück und weißt jetzt, wo dein Büro ist.', 'Feld 9c ausgefüllt, im Sitzen, in Bestzeit. Das Amt ahnt nicht, wo du sitzt. Es ahnt es vielleicht.'] },
  { id: 'hut', skill: 'erzaehlen', level: 4, ort: 'kinderbett', ab: 4, bis: 13, name: 'Eine Geschichte aus dem Hut ziehen', kind: 'dabei', braucht: 'naehe', minuten: 15, sperre: 300, effekt: { naehe: 30, luft: 18, ruhe: 5, kxp: { geduld: 1 } },
    texte: ['Es war einmal ein Drache, der Angst vor Teppichen hatte. Du weißt selbst nicht, wie es ausgeht. Ihr seid beide sehr gespannt.', '„Und dann?“ Und dann kam ein Wal mit Regenschirm. „Und DANN?“ Du bist heute in Form.'] },
  { id: 'mitliegen', skill: 'sekundenschlaf', level: 4, ort: 'kinderbett', ab: 1, bis: 13, name: 'Dich kurz dazulegen', kind: 'dabei', minuten: 15, sperre: 300, effekt: { schlaf: 13, naehe: 15 },
    texte: ['Du spielst „Wer schläft zuerst?“. Du gewinnst. Jedes Mal. In unter einer Minute.', '{kind} deckt dich zu, mit einem Waschlappen. Du hattest lange keinen so erholsamen Waschlappen.'] },
  { id: 'kitzeln', skill: 'wickeln', level: 5, ort: 'wickeltisch', ab: 1, bis: 6, name: 'Kitzelpause auf dem Wickeltisch', kind: 'dabei', braucht: 'naehe', minuten: 8, sperre: 240, effekt: { naehe: 32, ruhe: 6 },
    texte: ['Links am Fuß sitzt der Lachknopf. Du drückst ihn. Mehrmals. Wissenschaftlich motiviert.', 'Die Füße schmecken laut {kind} hervorragend. Du bestätigst das.'] },
  { id: 'stammplatz', skill: 'charme', level: 4, ort: 'cafe', ab: 1, bis: 13, name: 'Plaudern am Stammplatz', minuten: 15, sperre: 300, effekt: { freunde: 15, ich: 5, geld: -4 },
    texte: ['„Wie immer?“ Du hast ein WIE IMMER. Jemand kennt dich, und es geht nicht um Nasentropfen.', 'Die Bedienung hat auch Zwillinge. Ihr nickt euch zu wie zwei Matrosen.'] },
  { id: 'griffbereit', skill: 'logistik', level: 4, ort: 'haustuer', ab: 1, bis: 13, name: 'Die Wickeltasche neu packen', minuten: 10, sperre: 1440, effekt: { ruhe: 9, windeln: 1, tuecher: 2 },
    texte: ['Unten lagen eine Windel, Größe 1, und zwei Packungen Tücher aus einer anderen Zeit. Jetzt ist alles griffbereit. Du auch.', 'Du packst für morgen, als würde morgen etwas nach Plan laufen. Ein schönes Gefühl.'] },
  { id: 'enten', skill: 'halbwissen', level: 4, ort: 'teich', ab: 4, bis: 13, name: 'Vortrag über Enten', kind: 'dabei', braucht: 'luft', minuten: 20, sperre: 300, effekt: { luft: 35, naehe: 12, ich: 5 },
    texte: ['„Die mit dem grünen Kopf ist der Chef.“ Die Ente sieht dich an. Sie lässt es gelten.', 'Du erklärst, warum Enten nicht frieren. Es stimmt sogar. Du bist selbst überrascht.'] },
  { id: 'kasse', skill: 'ablenken', level: 4, ort: 'supermarkt', ab: 4, bis: 13, name: 'Farben suchen an der Kasse', kind: 'dabei', braucht: 'luft', minuten: 8, sperre: 300, effekt: { luft: 22, naehe: 10, ruhe: 4, kxp: { geduld: 1 } },
    texte: ['„Ich sehe was, was du nicht siehst, und das ist GELB.“ Die ganze Schlange spielt mit. Es war der Gouda.', 'An den Schokoriegeln vorbei, ohne ein Wort über Schokoriegel. Die Kassiererin salutiert.'] },
  { id: 'koenigreich', skill: 'improvisation', level: 5, ort: 'spielplatz', ab: 4, bis: 13, name: 'Ein Königreich aus Stöcken', kind: 'dabei', braucht: 'luft', minuten: 30, sperre: 400, effekt: { luft: 40, naehe: 15, ich: 8, kxp: { mut: 1 } },
    texte: ['Der Stock ist ein Zepter, der Stein ein Minister, du bist das Pferd. Der Minister regiert besonnen.', 'Ihr habt eine Flagge, eine Hymne und einen Feiertag. Der Feiertag ist heute.'] },
];
