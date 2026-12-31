// Zeit für dich. Theoretisch.
// torpedo: Chance, dass etwas dazwischenkommt, wenn das Kind schläft oder versorgt ist. Ist es dabei, kommen 40 % dazu.
// ohneKind: true = geht nur, wenn das Kind schläft oder betreut ist
export default [
  { id: 'kaffee', name: 'Kaffee trinken', ort: 'kaffeemaschine', minuten: 20, sperre: 120, gewinn: { schlaf: 9, ruhe: 9 }, torpedo: 0.3,
    fertig: ['Warm. Der Kaffee war warm! Du rufst jemanden an, um davon zu erzählen.', 'Leer getrunken, ohne Mikrowelle. Trag dir den Tag im Kalender ein.'],
    gestoert: ['Der Kaffee ist jetzt kalt. Wie alle seine Vorgänger.', '„Was trinkst du? Will auch.“', 'Es klingelt. Paket für die Nachbarn. Alle.'] },
  { id: 'nickerchen', name: 'Hinlegen', ort: 'sofa', minuten: 45, sperre: 150, gewinn: { schlaf: 24, ruhe: 6 }, torpedo: 0.45, ohneKind: true,
    fertig: ['Du hast geschlafen. Welches Jahr ist es?', '„Schlaf, wenn das Baby schläft.“ Einmal hat es geklappt.'],
    gestoert: ['Augen zu. Babyfon an. Augen auf.', 'Unter dir singt ein Plastikschaf. Es hört nicht auf.', 'Der Nachbar entdeckt seine Liebe zur Schlagbohrmaschine.'] },
  { id: 'baden', name: 'Baden', ort: 'badewanne', minuten: 45, sperre: 240, gewinn: { ich: 30, ruhe: 10 }, torpedo: 0.45, ohneKind: true,
    fertig: ['Kein Gummitier hat dich angefasst. Fast keins.', 'Schrumpelige Finger, glatte Seele.'],
    gestoert: ['Eine kleine Hand schiebt sich unter der Tür durch.', '„Was machst du? Warum nackt? Bist du fertig?“', 'Du hast Phantomweinen gehört. Oder war es echt?'] },
  { id: 'runde', name: 'Allein um den Teich', ort: 'teich', minuten: 30, sperre: 180, gewinn: { ich: 16, ruhe: 18 }, torpedo: 0.2, ohneKind: true,
    fertig: ['Du schiebst aus Gewohnheit die Luft vor dir her.', 'Eine Ente hat dich angesehen und nichts gewollt. Herrlich.'],
    gestoert: ['Anruf: „Wo sind eigentlich die Feuchttücher?“', 'Du wippst im Stehen. Ohne Kind. Leute gucken.'] },
  { id: 'freunde', name: 'Freunde treffen', ort: 'cafe', minuten: 45, sperre: 240, gewinn: { freunde: 34, ich: 10, geld: -12 }, torpedo: 0.25, ohneKind: true,
    fertig: ['45 Minuten ohne das Wort Windel. Na gut, zwei Mal.', 'Ihr habt über einen Film gesprochen! Er lief 2019.'],
    gestoert: ['Alle haben abgesagt. Alle haben Kinder.', 'Du zeigst 214 Fotos. Die Freunde müssen dann mal.'] },
  { id: 'arbeiten', name: 'Arbeiten', ort: 'schreibtisch', minuten: 60, sperre: 30, gewinn: { geld: 38, ruhe: -3 }, torpedo: 0.15, ohneKind: true,
    fertig: ['Eine Mail, zu Ende geschrieben. Mit Verb.', 'In der Videokonferenz hast du „Wer will das vorlesen?“ in Kinderstimme gefragt.'],
    gestoert: ['Der Chef kennt jetzt das Lied vom Bagger. Alle Strophen.', 'Kamera an, Brei auf der Schulter.'] },
  { id: 'zweisam', name: 'Zeit zu zweit', ort: 'partner', minuten: 45, sperre: 180, gewinn: { paar: 30, ruhe: 6 }, torpedo: 0.45, ohneKind: true,
    fertig: ['Ihr habt euch angesehen. Beide wach. Verrückt.', 'Ein ganzes Gespräch ohne das Wort Abholzeit.'],
    gestoert: ['Ihr redet über das Kind. Und seht euch Fotos an. Vom Kind. Das nebenan schläft.', '{partner} ist im Satz eingeschlafen. Es war der eigene Satz.', '„Was macht ihr da? Kuscheln? Ich auch!“'] },
];
