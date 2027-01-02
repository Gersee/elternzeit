// Besondere Tage: Schnee und Schwimmbad. Werden morgens ausgelost (js/besonders.js), ein Tag hat höchstens eines davon.
// Aktionen sind aufgebaut wie Treffen in daten/freunde.js, dort steht die Erklärung der Felder.
export const regeln = {
  // Schnee: Chance pro Tag, solange es noch keinen gab / schon einen gab. Ohne Schnee bis Heiligabend schneit es dann sicher
  schnee: { ab: 2, bis: 11, hoechstens: 2, chance: 0.16, spaet: 0.4, spaetAb: 9, nochmal: 0.08, tempo: 0.85, rad: 0.66, proLogistik: 0.08 }, // tempo, rad: so schnell geht es draußen voran; jedes Level Logistik holt proLogistik vom Verlust zurück
  // Schwimmbad: ab 4 Jahren. Eine der Fähigkeiten muss mindestens Level "level" haben, jedes weitere Level in einer davon erhöht die Chance
  bad: { ab: 10, bis: 12, hoechstens: 2, skills: ['kind:mut', 'logistik', 'entspanntheit'], level: 3, chance: 0.25, proLevel: 0.04, max: 0.7, von: '09:30', letzte: '17:30', vorlauf: 120 },
};
// Erzählen von Hitze und Juli: kommen an einem Schneetag nicht
export const sommerlich = { quests: ['nicht_raus', 'schnee', 'badeanzug_nass', 'eis_kalt'], situationen: ['jacke_hitze'] };

export const schneemorgen = { titel: 'Es hat geschneit!', knopf: 'RAUS! Also: nach dem Anziehen',
  baby: 'Die Stadt ist weiß und spricht plötzlich leiser. Du hältst {kind} ans Fenster. Zwei sehr große Augen. Eine Flocke landet an der Scheibe, und ihr seht ihr gemeinsam beim Schmelzen zu.',
  gross: '„ES IST ALLES WEG!“ {kind} steht am Fenster. Die Straße, der Rasen, das Auto: weiß. „Wer hat das gemacht?“ Keiner weiß es. Alle wollen raus.',
  tipp: 'Schneeflocken zeigen dir, wo es heute etwas zu erleben gibt. Draußen kommst du langsamer voran.' };
export const badmorgen = { titel: 'Heute ist Schwimmbad', knopf: 'Erst mal Frühstück',
  text: '{kind} steht vor deinem Bett. Schlafanzug, darüber die Badehose, darüber die Schwimmbrille. „Ich bin fertig.“ Es ist sechs Uhr. „Ich bin schon SEHR lange fertig.“',
  tipp: 'Das Familienauto bringt euch hin, bis 17:30 Uhr.' };
export const badfrage = { titel: '„Ist jetzt Schwimmbad?“', text: '{kind} trägt die Schwimmflügel seit dem Morgen. Auch beim Essen. Die Tasche ist gepackt: ein Handtuch, neun Tauchringe, kein Shampoo.',
  ja: 'Auf ins Schwimmbad!', nein: 'Später vielleicht', spaeter: 'Die Tasche bleibt im Auto. {kind} bleibt in der Badehose.' };

export const schnee = [
  { id: 'flocken', icon: 'flocke', ort: 'haustuer', ab: 2, bis: 4, name: 'Die erste Schneeflocke', kind: 'dabei', sperre: 1440, minuten: 15,
    text: '{kind} ist verpackt wie ein Umzugskarton. Man sieht noch: eine Nase. Auf der Nase landet eine Flocke. Es passiert lange nichts. Dann passiert ein Gesicht.', wege: [
      ['Leise mitstaunen', 'entspanntheit', 2, '{kind} schielt auf die eigene Nase und gluckst. Ihr steht da, bis euch beiden die Wimpern weiß werden. Du merkst dir das. Für immer.', 'Du staunst zu laut. {kind} niest, erschrickt vor dem Niesen und dann vor dem Schnee.'],
      ['Ein Foto machen. Nur eins', 'multitasking', 3, 'Scharf! Beide Augen offen! EINE Flocke! Es wird das Bild, das jahrelang im Flur hängt.', '64 Fotos von einem Ärmel. Die Flocke war ein Star und ist weitergezogen.'],
      ['Das passende Lied summen', 'beruhigen', 3, 'Du summst, es schneit, im Tuch wird es still. Kurz ist die Welt genau so groß wie ihr zwei.', 'Dir fällt nur die Werbung vom Möbelhaus ein. {kind} hört trotzdem höflich zu. Dann nicht mehr.'] ],
    gut: { naehe: 30, luft: 30, ruhe: 12 }, schlecht: { naehe: 10, luft: 20, ruhe: -2 } },
  { id: 'schneemann', icon: 'schneemann', ort: 'haustuer', ab: 5, bis: 13, name: 'Einen Schneemann bauen', kind: 'dabei', sperre: 1440, minuten: 40,
    text: 'Drei Kugeln, eine Möhre, zwei Knöpfe von deinem guten Mantel. {kind} hat Pläne: „Er soll aussehen wie {partner}. Aber netter.“', wege: [
      ['Mit Bauplan und Statik', 'basteln', 4, 'Er steht! Er hat Taille! Ein Nachbar fragt, ob ihr auch Carports macht.', 'Der Kopf rollt. Die Einfahrt hinunter. {kind} winkt ihm nach. „Der geht zur Arbeit.“'],
      ['Aus dem nehmen, was da ist', 'improvisation', 4, 'Nase: Banane. Augen: Keksrollen. Hut: Nudelsieb. Er sieht aus wie ein Genie, das keiner einlädt. Ihr liebt ihn.', 'Ihr habt nur noch Gewürzgurken. Er wirkt beleidigt. Passanten wechseln die Seite.'],
      ['{kind} ist der Chef, du schiebst', 'kind:selbst', 3, '„Mehr Bauch.“ Du schiebst. „MEHR Bauch.“ Am Ende ist er nur Bauch. Er ist vollkommen.', 'Der Chef hat kalte Hände und kündigt. Fristlos. Du stehst da mit einer Kugel von achtzig Kilo.'] ],
    gut: { luft: 45, naehe: 25, ich: 8, ruhe: 5, kxp: { geduld: 1 } }, schlecht: { luft: 30, naehe: 10, ruhe: -5 } },
  { id: 'schippen', icon: 'schaufel', ort: 'haustuer', ab: 2, bis: 13, name: 'Schnee schippen, gleich für alle', kind: '', sperre: 1440, minuten: 25,
    text: 'Räumpflicht ab sieben. Es ist nicht mehr sieben. Hinter drei Gardinen bewegt sich etwas. Du hast eine Schaufel, und {kind} hat auch eine. Sie ist zwölf Zentimeter lang.', wege: [
      ['Den ganzen Gehweg, auch vor den Nachbarn', 'logistik', 3, 'Frau Petersen bringt Punsch, Herr Yilmaz die zweite Schaufel. Nach zehn Minuten schippt das halbe Haus und redet. Endlich weißt du, wie alle heißen.', 'Hinter dir schneit es wieder zu. Du schippst jetzt seit 25 Minuten denselben Meter.'],
      ['Einen schnurgeraden Weg, mit Würde', 'haltung', 3, 'Schnurgerade, Kante wie mit dem Lineal. Die Gardinen nicken.', 'Ausgerutscht. Würdevoll, mit halber Drehung. Hinter der Gardine hält jemand eine Neun hoch.'],
      ['{kind} ist der Schneepflug', 'ablenken', 4, '„BRRRRMMM!“ Auf Bauch und Ellenbogen. Der Weg ist frei, der Pflug glücklich und sehr nass.', 'Der Schneepflug fährt alles zurück. Er arbeitet gründlich.'] ],
    gut: { freunde: 15, ruhe: 5, luft: 10 }, schlecht: { ruhe: -6, schlaf: -4, freunde: 4 } },
  { id: 'schneeball', icon: 'ball', ort: 'spielplatz', ab: 7, bis: 13, name: 'Schneeballschlacht', kind: 'dabei', sperre: 1440, minuten: 25,
    text: '{kind} hat einen Schneeball. Er ist so groß wie {kind}s Kopf und wird mit beiden Armen getragen. Der Blick sagt: Du.', wege: [
      // Statt einer Schwierigkeit ein Minispiel. Dahinter: was zusätzlich wirkt, wenn es klappt
      ['Annehmen! Zur Schlacht!', 'reflexe', { art: 'schneeball' }, 'Knapp verloren, sagst du. {kind} reißt die Arme hoch und fällt vor Freude um. Du hast Schnee im Ohr und bist der glücklichste Zweite der Stadt.', 'Das war zu ernst, zu einseitig oder zu nass. {kind} setzt sich in den Schnee und möchte neue Regeln. Und eine neue Familie.', { kxp: { mut: 1, albern: 1 } }],
      ['Dramatisch getroffen umfallen', 'erzaehlen', 3, '„Sagt meiner Familie … die Brotdose ist … in der Spülmaschine …“ {kind} lacht, bis der Schluckauf kommt.', 'Du fällst sehr echt. Ein fremder Vater ruft fast den Notarzt. Du winkst ihm aus dem Schnee.'],
      ['Regeln aushandeln. Genfer Art', 'verhandeln', 5, 'Keine Köpfe, kein Eis, Kakaopause um drei. Beide Seiten unterzeichnen im Schnee.', '„Regel eins: Ich werfe.“ „Und Regel zwei?“ „ICH WERFE.“ Die Verhandlung ist gescheitert. An deinem Ohr.'] ],
    gut: { luft: 45, naehe: 22, freunde: 8, ich: 6 }, schlecht: { luft: 32, naehe: 12, ruhe: -5 } },
  { id: 'rodeln', icon: 'schlitten', ort: 'teich', ab: 5, bis: 13, name: 'Zum Rodelhügel', kind: 'dabei', sperre: 1440, schauplatz: 'rodelberg' },
  { id: 'kakao', icon: 'kaffee', ort: 'kaffeemaschine', ab: 5, bis: 13, name: 'Kakao nach dem Schnee', kind: 'dabei', sperre: 1440, minuten: 20,
    text: 'Vier rote Backen, zwei Pfützen im Flur, ein Handschuh fehlt. Jetzt hilft nur noch eins. Mit Sahne.', wege: [
      ['Genau richtig warm', 'zubereiten', 3, 'Nicht zu heiß, nicht zu kalt. {kind} trägt den Sahnebart bis zum Abendessen und stellt sich allen als Opa vor.', '„ZU HEISS.“ Pusten. „ZU KALT.“ Du hast den Moment dazwischen verpasst. Er dauerte vier Sekunden.'],
      ['Alle zusammen unter eine Decke', 'beruhigen', 3, 'Eine Decke, zwei Tassen, vier kalte Füße an deinem Bauch. Draußen schneit es weiter. Ihr habt nichts dagegen.', 'Eine Decke, zwei Tassen, eine Bewegung. Die Decke hat jetzt auch Kakao getrunken.'] ],
    gut: { naehe: 30, hunger: 15, ruhe: 14, ich: 5 }, schlecht: { naehe: 15, hunger: 10, ruhe: -4 } },
];
