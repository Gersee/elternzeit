// Die Standardsituationen, die den ganzen Tag wiederkehren.
// braucht:  welches Kinderbedürfnis die Aufgabe füllt (hunger, windel, muede, naehe, luft)
// ort:      Station(en) in der Welt, "ueberall" = geht an jeder Stelle
// verbrauch: Vorräte, die draufgehen
// spiel:    Minispiel: zeitpunkt | takt | merken | schleichen | formular | zaehne | loeffel | anziehen  (Beschreibung in js/minispiele.js)
// schauplatz: wird stattdessen als eigene Karte gespielt, wenn der Ort in kapitel.js für heute eingetragen ist
// baby:     true = geht auch für das zweite Kind, egal in welchem Kapitel
// spielAlternative: in diesen Kapiteln kommt mit dieser Chance ein anderes Minispiel
// erschwert: macht das Minispiel schwerer, der erste passende Eintrag gilt: ab / bis (Kapitel), wenn / ausser (Merkmal aus merke),
//           schwer (1-3), text (steht im Minispiel), wandert: true = der grüne Bereich bewegt sich
// ab / bis: in welchen Kapiteln (1-13) es die Aufgabe gibt
export default [
  { id: 'wickeln', baby: true, name: 'Wickeln', braucht: 'windel', ort: ['wickeltisch', 'cafe'], ab: 1, bis: 7, skill: 'wickeln', minuten: 15,
    verbrauch: { windeln: 1, tuecher: 1 },
    spiel: { art: 'zeitpunkt', schritte: ['Windel auf', 'Luft anhalten', 'Abwischen', 'Beine einfangen', 'Zukleben'] },
    erschwert: [{ wenn: 'liegestreik', ausser: 'wickeltechnik', schwer: 2, wandert: true, text: 'Liegestreik! {kind} dreht sich weg, das Grün wandert mit.' }, { wenn: 'liegestreik', schwer: 1, wandert: true, text: 'Liegestreik, aber du hast eine Technik. Es wandert trotzdem.' }, { ab: 4, schwer: 1, text: '{kind} krabbelt beim Wickeln davon.' }],
    gut: ['Sauber. Für ungefähr elf Minuten.', 'Sitzt. Nichts quillt. Kunst.', 'Eine Hand am Kind, eine an der Creme, eine am Handy. Moment.', 'Boxenstopp in Bestzeit.'],
    schlecht: ['Die Windel sitzt. Verkehrt herum.', 'Es hat genau den Moment ohne Windel genutzt.', 'Der Body ist hin. Deiner auch.'] },
  { id: 'toepfchen', name: 'Aufs Klo', braucht: 'windel', ort: ['klo', 'cafe'], ab: 8, bis: 13, skill: 'improvisation', minuten: 12, verbrauch: { tuecher: 1 },
    spiel: { art: 'zeitpunkt', schritte: ['Rennen', 'Hose runter', 'Singen', 'Applaudieren'] },
    erschwert: [{ bis: 9, schwer: 2, text: '„Muss nicht!“ Sehr wenig Zeit.' }, { schwer: 1, text: '„Ich kann das alleine!“' }],
    gut: ['Tosender Applaus für eine Körperfunktion.', 'Ihr winkt gemeinsam zum Abschied.', '„Fertig!“ hallt durchs ganze Viertel.'],
    schlecht: ['Knapp daneben ist auch im Bad.', '„Muss nicht.“ Drei Sekunden später: musste.'] },
  { id: 'fuettern', baby: true, name: 'Füttern', braucht: 'hunger', ort: ['herd'], ab: 1, bis: 2, skill: 'kochen', minuten: 20, verbrauch: { essen: 1 },
    spiel: { art: 'merken', symbole: ['flasche', 'tuch', 'herz', 'mond'] },
    gut: ['Satt. Bäuerchen in Orchesterstärke.', 'Exakt 37 Grad. Dein Handgelenk ist jetzt ein Thermometer.', 'Das Kind schläft beim Trinken ein. Dein Arm auch.'],
    schlecht: ['Ein Schwall zurück. Du trägst jetzt Milch.', 'Zu heiß, zu kalt, zu Dienstag.'] },
  { id: 'kochen', name: 'Essen machen', braucht: 'hunger', ort: ['herd'], ab: 3, bis: 13, skill: 'kochen', minuten: 25, verbrauch: { essen: 1 },
    spiel: { art: 'merken', symbole: ['moehre', 'topf', 'nudel', 'banane'] }, spielAlternative: { ab: 3, bis: 6, chance: 0.6, art: 'loeffel' },
    erschwert: [{ ab: 7, schwer: 1, text: 'Sonderwünsche: {kind} hat eine Liste.' }],
    gut: ['Drei Bissen gegessen. Der Guide Michelin ruft an.', 'Nudeln ohne alles. Chefkoch-Niveau.', 'Die Möhre wurde berührt. Das zählt.', 'Es hat Brokkoli gegessen. Aus Versehen, aber gegessen.'],
    schlecht: ['Das Grüne hat das Weiße berührt. Alles muss weg.', 'Gestern Leibgericht, heute Körperverletzung.', 'Der Teller ist leer. Der Boden ist voll.'] },
  { id: 'schlafen', name: 'Schlafen legen', braucht: 'muede', ort: ['kinderbett'], ab: 1, bis: 13, skill: 'einschlafen', minuten: 20,
    spiel: { art: 'schleichen' },
    erschwert: [{ ab: 7, schwer: 2, text: '{kind} hört jetzt auch Socken.' }, { ab: 4, schwer: 1, text: '{kind} kann sich am Gitter hochziehen.' }],
    gut: ['Es schläft. Beweg dich nicht. Atme später.', 'Rückwärts, auf Socken, ohne Knacken. Ninja.', 'Augen zu. Jetzt schnell alles, wozu du nie kommst!'],
    schlecht: ['Dein Knie hat geknackt. Das Kind ist hellwach.', 'Eine Diele. Immer dieselbe Diele.'] },
  { id: 'troesten', baby: true, name: 'Trösten', braucht: 'naehe', ort: 'ueberall', ab: 1, bis: 13, skill: 'beruhigen', minuten: 12,
    spiel: { art: 'takt' },
    erschwert: [{ ab: 7, schwer: 1, text: 'Trotzphase: {kind} möchte getröstet werden, aber nicht so.' }],
    gut: ['Der kleine Kopf wird schwer auf deiner Schulter. Dafür machst du das.', 'Schluchzer, Seufzer, Lächeln.', 'Wieder gut. Die Ursache bleibt unter Verschluss.'],
    schlecht: ['Falsches Lied. Falsche Tonart. Falscher Elternteil.', 'Zu doll gewippt. Dir ist schlecht.'] },
  { id: 'spielplatz', name: 'Anschubsen', braucht: 'luft', ort: ['spielplatz'], ab: 2, bis: 13, skill: 'nerven', minuten: 30, nebenbei: { naehe: 25 }, schauplatz: 'spielplatz',
    spiel: { art: 'zeitpunkt', schritte: ['Höher!', 'Noch höher!', 'Bis zum Mond!', 'Noch mal!'] },
    gut: ['„Noch mal!“ sagt das Kind. Zum neunzigsten Mal.', 'Sand in der Brotdose, Glück im Gesicht.', 'Du kennst alle Kinder hier beim Namen und keinen Erwachsenen.'],
    schlecht: ['Eine Schaufel wurde entwendet. Es kommt zu diplomatischen Spannungen.', 'Der Sand ist jetzt in deinen Schuhen. Für immer.'] },
  { id: 'einkaufen', name: 'Einkaufen', ort: ['supermarkt'], ab: 1, bis: 13, skill: 'logistik', minuten: 30, einkauf: true, schauplatz: 'supermarkt',
    spiel: { art: 'merken', symbole: ['windel', 'tuch', 'moehre', 'kaffee'] },
    gut: ['Alles dabei. Du misstraust dir selbst.', 'Windeln, Tücher, Essen. Und Kerzen. Warum Kerzen?'],
    schlecht: ['Alles vergessen außer den Reiswaffeln. Du musst noch mal rein, das kostet Zeit.', 'Der Zettel liegt daheim. Du kaufst nach Gefühl, und das Gefühl sagt Gouda.'] },
];
