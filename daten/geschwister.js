// Geschwister: zusammen spielen, streiten, aushecken, sich gegenseitig wecken. Und was du als Elternteil daran drehen kannst.
// Platzhalter: {gross} und {klein} = die zwei, um die es geht. {g:Schwester|Bruder} nach {gross}, {k:sie|er} nach {klein}
export const regeln = {
  takt: 20, pause: 110,          // Blick alle so viele Spielminuten, ob sie von allein spielen. Danach so lange nicht mehr
  chance: { harmonie: 0.045 },   // kommt pro Level zur Chance der Phase dazu
  laenger: { harmonie: 1.6, unfug: 1 }, // so viele Minuten länger spielen sie pro Level allein
  // Wie es endet. streit: je unfairer die Nähe verteilt ist (unfair, pro Punkt Unterschied) und je hungriger oder müder jemand ist, desto eher
  streit: { harmonie: 0.035, unfair: 0.005, not: 0.18, min: 0.07, max: 0.92 },
  komplott: { harmonie: 0.01, unfug: 0.035, regeln: 0.4, max: 0.6 }, // regeln: Faktor an Tagen mit klaren Regeln
  kichern: { harmonie: 0.03, unfug: 0.035, max: 0.7 }, // abends, alle zugleich ins Bett
  // Blödsinn nebenher: Jedes weitere Kind, das gerade nicht spielt, macht dir die Minispiele schwerer, mit dieser Chance
  bloedsinn: { abStufe: 5, basis: 0.1, unfug: 0.075, max: 0.85, baby: 0.35 },
  wecken: 0.55, weckenHarmonie: 0.03, // Chance pro Stunde, dass Geschrei ein schlafendes Geschwisterkind weckt
  // Alarm: Eines schreit. Bist du nicht schnell genug, steckt es das nächste an. frist in Minuten, mit Harmonie etwas mehr
  nacht: { chance: 0.2, baby: 0.34, harmonie: 0.008, frist: 14, proLevel: 1.2, hoechstens: 2, schlaf: -5, minuten: 10 },
  wut: { ab: 6, bis: 11, chance: 0.1, not: 2, pause: 130, proTag: 3, frist: 13, proLevel: 1.5, vorbei: 55, minuten: 8, deeskalation: { vorbei: 3, frist: 0.8 }, alleinProTag: 1 },
  ruheProStunde: 16,             // so viel Ruhe kostet jedes Kind im Alarm pro Stunde
  partnerHilft: [0.05, 0.05],    // Chance, dass {partner} bei Alarm eines übernimmt: Grundwert und pro Level "Sieht, was zu tun ist"
  helfer: { abStufe: 6, basis: 0.08, harmonie: 0.05, amt: 0.25, schneller: 0.35, naehe: -6 }, // großes Kind hilft beim kleinen: geht schneller, kostet es aber Nähe
  nachts: 9,                     // so viel Schlaf kostet jedes Baby unter vier Monaten pro Nacht
  xp: { spiel: 2, unfugSpiel: 1, streitGut: 3, streitSelbst: 4, streitSchlecht: 1, komplott: 3, getroestet: 1 },
};
// Was geht, hängt am Alter: ab = so viele Monate ist das Kleine, gross = so alt muss das Große mindestens sein.
// dauer: Minuten, die du für dich hast. luft / naehe: so viel geben sie sich pro Stunde selbst. streit / komplott: Grundwerte dieser Phase
export const phasen = [
  { name: 'Beschnuppern', ab: 0, gross: 24, dauer: [7, 11], chance: 0.1, luft: 25, naehe: 0, streit: 0.5, komplott: 0, text: '{gross} guckt. {klein} guckt zurück, ungefähr. Mehr als zehn Minuten am Stück geht das nicht gut, und zwar wegen {gross}.' },
  { name: 'Publikum', ab: 6, gross: 30, dauer: [11, 17], chance: 0.13, luft: 34, naehe: 8, streit: 0.45, komplott: 0.03, text: '{klein} kann lachen und tut es bei jedem Auftritt von {gross}. {gross} hat endlich das Publikum, das du nie warst.' },
  { name: 'Nebeneinander', ab: 18, gross: 36, dauer: [16, 24], chance: 0.15, luft: 38, naehe: 8, streit: 0.66, komplott: 0.1, text: 'Sie spielen im selben Raum, mit demselben Auto, aber nicht dasselbe Spiel. Hier entstehen die großen Konflikte unserer Zeit.' },
  { name: 'Miteinander', ab: 34, gross: 48, dauer: [24, 34], chance: 0.17, luft: 42, naehe: 12, streit: 0.6, komplott: 0.16, text: 'Rollen, Regeln, Revolutionen: {klein} spielt jetzt richtig mit. Meistens den Hund.' },
  { name: 'Eingeschworen', ab: 54, gross: 66, dauer: [30, 42], chance: 0.19, luft: 45, naehe: 14, streit: 0.5, komplott: 0.24, text: 'Sie haben Geheimnisse. Gemeinsame. Du hast sehr viel Zeit für dich und ein sehr schlechtes Gefühl dabei.' },
];
export const phaseNeu = { titel: 'Neue Geschwisterphase' };

// Werte, die nicht einem Kind, sondern der Familie gehören. Alle wachsen, alle haben zwei Seiten
export const bande = {
  harmonie: { name: 'Harmonie', text: 'Wie gut sie sich vertragen. Wächst beim Spielen, nach geklärtem Streit und mit Zeit, die du hineinsteckst. Nachteil: Ein gutes Team liegt abends kichernd unter einer Decke.' },
  unfug: { name: 'Die hecken was aus', text: 'Wächst von allein, sobald niemand hinsieht. Sie beschäftigen sich länger. Nur womit, das erfährst du später. Und wer dir nebenher Blödsinn macht, macht jeden Handgriff schwerer.' },
  team: { name: 'Raumdeckung', text: 'Wie gut {partner} und du euch aufteilt: du das eine, {partner} das andere. Kostet {partner} Kraft und jedes Mal ein wenig Zeit zu zweit.' },
};
// Sprüche beim Aufstieg auf Level 2 bis 10
export const bandeSprueche = { harmonie: [
  'Sie haben sich angesehen und niemand hat geweint. Ein Anfang.',
  '{gross} teilt ein Spielzeug. Das kaputte. Es zählt trotzdem.',
  '{klein} weint, und {gross} holt den Hasen. Ungefragt. Du tust, als hättest du etwas im Auge.',
  'Zum ersten Mal sagt eines „wir“ und meint nicht dich.',
  'Sie trösten sich gegenseitig. Auch dann, wenn du der Grund warst.',
  'Sie haben eine eigene Sprache. Dein Name kommt darin vor. Oft.',
  '{klein} schläft nur noch mit der Socke von {gross} ein.',
  '{gross} gibt freiwillig das letzte Stück ab. Du fragst vorsichtig, ob es Fieber hat.',
  'Unzertrennlich. Irgendwann werden sie zusammen über dich lachen. Herzlich, am Küchentisch, mit eigenen Schlüsseln.',
], unfug: [
  'Sie haben sich angeguckt. Dann dich. Dann wieder sich. Da war etwas.',
  'Der erste gemeinsame Plan. Er bestand aus Wasser.',
  'Es ist still. Früher hast du dich darüber gefreut.',
  '{klein} lenkt ab, {gross} holt die Kekse. Sie haben Schichten.',
  'Sie räumen ihre Spuren auf. Schlecht, aber der Gedanke ist da.',
  'Die Nachbarschaft grüßt euch jetzt mit einem gewissen Abstand.',
  'Es gibt ein Klopfzeichen. Der Hund vom Kiosk kennt es auch.',
  'Sie haben ein Alibi vorbereitet. Für morgen.',
  'Zwei Köpfe, ein Genie. Sollten sie je eine Bank gründen, investiere. Sollten sie je eine betreten, ruf an.',
], team: [
  '„Du links, ich rechts.“ Ihr meintet verschiedene Links. Aber die Richtung stimmt.',
  'Ihr übergebt ein Kind im Vorbeigehen, ohne dass es aufhört zu kauen.',
  'Ein Blick genügt. Der Blick heißt: „Windel. Du.“',
  'Ab jetzt schafft {partner} zwei auf einmal. Eines davon unter dem Arm, wie Brot.',
  'Ihr habt einen Plan an der Wand. Niemand liest ihn. Ihr könnt ihn auswendig.',
  'Doppelte Bettzeit, zwei Zimmer, eine Uhrzeit. Im Flur klatscht ihr ab.',
  'Trainerteams aus der Bundesliga möchten bei euch hospitieren.',
  'Ihr wechselt fliegend. Die Kinder merken es erst beim Zähneputzen.',
  'Zwei Eltern, ein Organismus. Er ist müde, aber er hat vier Arme.',
] };

// ---- Zusammen spielen. p: in welchen Phasen (1 bis 5, siehe oben)
export const spiele = [
  { id: 'gucken', p: [1, 1], icon: 'herz', name: 'Baby angucken', text: '{gross} liegt neben {klein} auf dem Teppich und zählt Zehen. Es sind zehn. Es sind jedes Mal zehn.' },
  { id: 'singen', p: [1, 2], icon: 'reden', name: 'Konzert für eine Person', text: '{gross} singt {klein} das Lied vom Bagger vor. {klein} kann nicht weg. Es ist das perfekte Publikum.' },
  { id: 'socken', p: [1, 2], icon: 'schuh', name: 'Socke an, Socke aus', text: '{gross} zieht {klein} eine Socke an. {klein} zieht sie aus. Eine ruhige, ehrliche Arbeit.' },
  { id: 'kuckuck', p: [2, 2], icon: 'tuch', name: 'Kuckuck', text: '{gross} ist weg. {gross} ist da! {klein} hält das für Zauberei und möchte, dass es nie aufhört.' },
  { id: 'vorlesen', p: [4, 5], icon: 'buch', name: 'Vorlesen', text: '{gross} liest {klein} vor. Die Hälfte ist erfunden. Es ist die bessere Hälfte.' },
  { id: 'club', p: [5, 5], icon: 'schloss', name: 'Der geheime Club', text: 'An der Tür hängt ein Schild: „Zutrit ferboten.“ Gezeichnet: der Vorstand. Man hört Stempel.' },
  { id: 'zirkus', p: [5, 5], icon: 'stern', name: 'Zirkus', text: '{gross} ist Direktor, {klein} ist alle Tiere. Eintritt: zwei Kekse. Du hast leider, leider keine zwei Kekse.' },
  { id: 'hoehle', p: [3, 5], icon: 'haus', name: 'Höhle unterm Tisch', text: 'Eine Decke, zwei Stühle, Zutritt für Erwachsene verboten. Du bist ausdrücklich nicht gekränkt.' },
  { id: 'baby', p: [2, 2], icon: 'schnuller', name: 'Baby bespaßen', text: '{gross} setzt sich einen Topf auf. {klein} lacht so, dass es umfällt. Das Programm läuft in Endlosschleife.' },
  { id: 'turm', p: [2, 3], icon: 'kloetze', name: 'Turm bauen, Turm umwerfen', text: '{gross} baut. {klein} wirft um. Beide halten sich für den wichtigeren Teil des Projekts.' },
  { id: 'hund', p: [3, 4], icon: 'hase', name: 'Hund und Besitzer', text: '{klein} ist der Hund. {gross} ist streng. Der Hund bekommt Reiswaffeln und ist sehr einverstanden.' },
  { id: 'laden', p: [4, 5], icon: 'geld', name: 'Kaufladen', text: 'Eine Banane kostet heute elf Geld. {klein} zahlt mit einem Schuh. {gross} gibt zwei Schuhe raus.' },
  { id: 'konzert', p: [3, 4], icon: 'topf', name: 'Großes Topfkonzert', text: 'Zwei Kochlöffel, vier Töpfe, kein Takt. Es ist laut, aber niemand ruft dich. Du hältst das aus. Gern sogar.' },
  { id: 'schiff', p: [4, 5], icon: 'welle', name: 'Das Sofa ist ein Schiff', text: 'Der Boden ist Lava und gleichzeitig Meer. {gross} ist Kapitän, {klein} ist die Ladung.' },
  { id: 'schule', p: [4, 5], icon: 'buch', name: 'Schule spielen', text: '{gross} unterrichtet. Thema heute: wie man stillsitzt. {klein} bekommt eine schlechte Note und einen Keks.' },
  { id: 'arzt', p: [3, 5], icon: 'herz', name: 'Arztpraxis', text: '{klein} hat „Bein“. Therapie: elf Pflaster. Die Praxis rechnet privat ab.' },
  { id: 'monster', p: [3, 4], icon: 'monster', name: 'Monster und Fänger', text: 'Runden um den Küchentisch, abwechselnd kreischend. Aber fröhlich. Der Unterschied liegt in der Tonhöhe.' },
];
export const spielStart = ['Sie spielen. Miteinander. Nicht hingucken, sonst hört es auf.', 'Plötzlich braucht dich niemand. Du stehst im Flur und weißt nicht, wohin mit deinen Händen.', 'Das ist sie, die Stelle, für die man ein zweites Kind bekommt.'];
export const spielGut = [
  '{gross} bringt dir {klein} zurück, mit Haarspangen an den Ohren. „Fertig gespielt.“ Niemand weint. Du prüfst das zweimal.',
  'Ende ohne Verletzte. {klein} gibt {gross} einen Kuss auf die Jacke. Du hast es gesehen. Das kann dir keiner nehmen.',
  '„Morgen weiter“, sagt {gross}. {klein} nickt wie nach einer guten Besprechung.',
  'Sie räumen sogar zusammen auf: {gross} räumt ein, {klein} räumt aus. Im Mittel ist es ordentlich.',
];

// ---- Streit. wege: [was du tust, Skill, Wert, klappt, klappt nicht]. Dazu kommen immer "Sollen sie selbst klären" und "Trennen"
export const streite = [
  { id: 'zurueck', p: [1, 2], titel: 'Rückgabe', text: '„Kann das Baby jetzt wieder weg?“, fragt {gross}. Nicht böse. Eher wie an der Kasse. {klein} fängt an zu weinen, {gross} auch.', wege: [
    ['Fotos von {gross} als Baby holen', 'erzaehlen', 3, '„Das bin ICH?“ {gross} vergleicht. Nase gegen Nase. {klein} darf vorerst bleiben, auf Probe.', '{gross} sieht die Fotos an und stellt fest: „Da war ich allein mit euch.“ Ja. Das sitzt.'],
    ['Beide nehmen. Irgendwie. Alle Arme', 'beruhigen', 4, 'Links eines, rechts eines. Dein Rücken unterschreibt das nicht, aber alle atmen wieder.', 'Dir fehlt ein Arm. Den ganzen Nachmittag schon. {gross} merkt genau, welcher.'] ] },
  { id: 'schoss', p: [1, 3], titel: 'Besetzt', text: '{klein} liegt auf deinem Schoß. {gross} möchte auf deinen Schoß. Jetzt. Seit zwei Tagen wollte {gross} nicht auf deinen Schoß.', wege: [
    ['„Hilf mir mal halten, ich brauche einen Profi“', 'ausreden', 4, '{gross} setzt sich kerzengerade hin und hält {klein} wie eine volle Schüssel. Niemand atmet. Es ist sehr schön.', '„Ich bin kein Profi. Ich bin ein Kind.“ Dagegen lässt sich wenig sagen.'],
    ['{klein} kurz ablegen und {gross} ganz festhalten', 'haltung', 4, 'Drei Minuten gehören nur {gross}. {klein} meckert und überlebt. Danach will {gross} dem Baby die Decke bringen.', '{klein} schreit, {gross} sagt: „Siehst du, es will auch nicht.“'] ] },
  { id: 'streicheln', p: [1, 2], titel: 'Nur gestreichelt', text: '{gross} hat {klein} gestreichelt. Mit dem Ellenbogen. „Ganz lieb!“, sagt {gross}. {klein} ist anderer Meinung.', wege: [
    ['Zusammen „so ganz leicht“ üben, am Hasen', 'nerven', 4, 'Der Hase wird gestreichelt, bis er glänzt. Dann {klein}. Leicht wie ein Blatt. Ihr staunt beide.', 'Der Hase hat jetzt nur noch ein Ohr. Gut, dass ihr am Hasen geübt habt.'],
    ['{gross} eine Aufgabe geben: Chef vom Schnuller', 'ablenken', 4, '{gross} bewacht den Schnuller wie ein Kronjuwel. Ellenbogen werden dafür nicht gebraucht.', 'Der Schnuller ist in der Waschmaschine. „In Sicherheit“, sagt {gross}.'] ] },
  { id: 'blau', p: [3, 5], titel: 'Der blaue Becher', text: 'Es gibt zwei blaue Becher. Sie sind gleich. {gross} will den von {klein}. {klein} will den von {gross}. Tauschen wollen beide auf keinen Fall.', wege: [
    ['Ein Gericht einberufen, mit Zeugen', 'verhandeln', 5, 'Nach elf Minuten Verhandlung fällt das Urteil: Beide Becher heißen ab jetzt Peter. Der Frieden hält.', 'Der wichtigste Zeuge ist der Hase. Er widerspricht sich. Jetzt weinen alle drei.'],
    ['Oh, guck mal, ein GELBER Becher', 'ablenken', 5, 'Zwei Köpfe drehen sich. Der blaue Becher steht allein da. Er hatte nie eine Chance gegen Gelb.', 'Jetzt wollen beide den gelben. Es gibt nur einen gelben. Das war ein Fehler.'] ] },
  { id: 'angeguckt', p: [3, 5], titel: '„Sie guckt mich an!“', text: '{klein} guckt {gross} an. Das ist der ganze Vorwurf. {gross} trägt ihn mit Tränen vor. {klein} guckt weiter.', wege: [
    ['Mit sehr ernstem Gesicht ein Guckverbot erlassen', 'haltung', 5, 'Alle gucken jetzt an die Decke. Dort ist ein Fleck. Der Fleck ist interessant. Ihr gebt ihm einen Namen.', 'Du musst lachen. Das war nicht professionell. {gross} zieht vorübergehend aus, bis zum Flur.'],
    ['Die Geschichte vom Guckmonster erfinden', 'erzaehlen', 4, 'Das Guckmonster ernährt sich von Blicken und wird satt. Beide füttern es. Gemeinsam.', 'Nun haben beide Angst vor dem Guckmonster. Du auch ein bisschen.'] ] },
  { id: 'turm_kaputt', p: [2, 4], titel: 'Der Turm', text: 'Vierzig Klötze, eine Stunde Arbeit von {gross}. Dann kam {klein}. Man hört den Schrei bis zum Supermarkt.', wege: [
    ['Sofort wieder aufbauen, höher als vorher', 'reparieren', 5, 'Einundvierzig Klötze. {klein} darf den letzten setzen. Er hält. Kurz ist es sehr still und sehr schön.', 'Der zweite Turm fällt ohne Hilfe um. {gross} sieht dich an, als hättest du geblinzelt.'],
    ['Erst mal nur festhalten und atmen', 'beruhigen', 4, '{gross} schluchzt in deinen Pulli, {klein} klopft auf den Rücken, der am nächsten ist. Es ist deiner.', 'Du hältst {gross}. {klein} will auch. Du hast zwei Arme und drei Klötze im Knie.'] ] },
  { id: 'wer_erster', p: [3, 5], titel: 'Wer war Erster?', text: 'Beide waren Erster an der Tür. Es gibt nur eine Tür. {gross} hat Argumente, {klein} hat Zähne.', wege: [
    ['„Hier ist noch eine Tür, die ist für Zweite. Mit Glitzer“', 'ausreden', 5, 'Nun wollen beide Zweiter sein. Du hast nichts gelöst, aber es ist leise.', '„Da ist kein Glitzer.“ Kinder überprüfen so etwas. Immer.'],
    ['Die Gebissspur verarzten und die Lage erklären', 'medizin', 4, 'Zwei Pflaster, eines davon an der richtigen Person. Alle sind sehr tapfer.', 'Das Pflaster hat Dinosaurier. Jetzt ist {klein} auch verletzt, und zwar überall.'] ] },
  { id: 'mitte', p: [3, 5], titel: 'Der Platz in der Mitte', text: 'Auf dem Sofa ist die Mitte frei. Eben noch wollte dort niemand sitzen. Nun ist die Mitte der einzige Ort auf der Welt.', wege: [
    ['Dich selbst in die Mitte setzen', 'improvisation', 4, 'Links ein Kind, rechts ein Kind, du in der Mitte. Genau das wollten sie. Du übrigens auch.', 'Sie sitzen jetzt beide AUF dir. Die Mitte ist nicht verschwunden, sie ist nur höher.'],
    ['Die Sitzordnung auslosen', 'glueck', 5, 'Das Los fällt auf den Hasen. Der Hase sitzt in der Mitte. Alle akzeptieren das Ergebnis.', 'Das Los fällt auf {klein}. {gross} zweifelt das Verfahren an, laut und in der Sache zu Recht.'] ] },
  { id: 'krumm', p: [4, 5], titel: 'Der größere Keks', text: 'Du hast einen Keks geteilt. In der Mitte. Glaubst du. {gross} holt ein Lineal.', wege: [
    ['Vom größeren Stück abbeißen, bis es stimmt', 'magen', 3, 'Nach vier Bissen sind beide Hälften gleich groß: weg. Erstaunlicherweise ist das gerecht.', 'Jetzt ist die andere größer. Du kennst dieses Problem aus der Steuererklärung.'],
    ['Eine Regel: Einer teilt, der andere sucht aus', 'verhandeln', 4, '{gross} teilt so genau wie ein Labor. {klein} nimmt das linke. Sie geben sich die Hand.', '{klein} sucht aus: beide. Die Regel hatte eine Lücke.'] ] },
  { id: 'nachmachen', p: [4, 5], titel: '„Mach das nicht nach!“', text: '„Hör auf!“ „Hör auf!“ „Mama!“ „Mama!“ {klein} macht alles nach. {gross} auch, aus Rache. Es ist ein Spiegel mit Ton.', wege: [
    ['Etwas vormachen, das sich nachzumachen lohnt: Zähne putzen', 'ausreden', 5, 'Beide putzen. Um die Wette, ohne Diskussion. Du bist ein Genie und erzählst es niemandem, weil niemand zuhört.', '„Zähne putzen!“ „Zähne putzen!“ Sie machen DICH nach. Mit deiner Stimme. Es tut weh.'],
    ['Einfach aushalten', 'nerven', 6, 'Nach sechs Minuten wird es ihnen zu langweilig. Du hast nicht gezuckt. Der Nachbar schon.', 'Nach sechs Minuten machst du selbst mit. Danach ist nichts mehr zu retten, aber alle lachen.'] ] },
  { id: 'haare', p: [2, 3], titel: 'Haare', text: '{klein} hat Haare in der Hand. Sie gehören {gross}. Sie sind auch noch an {gross} dran.', wege: [
    ['Die Finger einzeln lösen, wie eine Bombe', 'reflexe', 5, 'Ringfinger, kleiner Finger, frei. Die Frisur ist gerettet, die Würde fast.', 'Jetzt hat {klein} DEINE Haare. Aus dieser Lage ist noch niemand würdevoll herausgekommen.'],
    ['{klein} etwas Besseres zum Ziehen geben', 'ablenken', 4, 'Eine Packung Feuchttücher. Tuch für Tuch für Tuch. Teuer, aber still.', '{klein} prüft das Angebot und bleibt bei den Haaren.'] ] },
];
export const selbst = { text: '„Das könnt ihr selbst klären“', wert: 4,
  gut: ['Du zählst bis dreißig. Dann bis sechzig. Es wird leiser. Als du um die Ecke guckst, spielen sie „Streit“. Mit verteilten Rollen.', 'Hinter der Tür wird verhandelt. Ergebnis: {gross} bekommt alles, {klein} bekommt das Gefühl, gewonnen zu haben. Beide strahlen.'],
  schlecht: ['Sie klären es. Mit einem Bauklotz. Das nächste Mal klärst wieder du.', 'Stille. Zu viel Stille. Dann ein Schrei in Stereo. Sie waren noch nicht so weit.'] };
export const trennen = { text: 'Trennen. Zwei Räume, zwei Kinder', zusatz: 'Klappt immer. Aber niemand lernt etwas, und die nächsten Stunden spielt jedes für sich',
  satz: 'Ein Kind ins Kinderzimmer, eines aufs Sofa. Waffenstillstand. Beide erzählen ihrem Kuscheltier, wer schuld ist.' };
export const wirkung = { gut: { ruhe: 5, zeit: 8 }, schlecht: { ruhe: -9, naehe: -14, zeit: 15 }, selbstGut: { ruhe: 9 }, selbstSchlecht: { ruhe: -10, naehe: -18, zeit: 8 }, trennen: { ruhe: 1, naehe: -12, zeit: 5 } };

// ---- Aushecken: Sie halten zusammen. Gegen dich. unordnung: kommt in die Wohnung
export const komplotte = [
  { id: 'brei', p: [2, 3], titel: 'Die Fütterung', text: '{gross} hat {klein} gefüttert. Mit Schokolade, zwei Nudeln und etwas aus dem Blumentopf. {klein} findet: bestes Restaurant der Stadt. Beide grinsen. Braun.', unordnung: 12 },
  { id: 'pizza', p: [5, 5], titel: 'Lieferung', text: 'Es klingelt. Elf Pizzen auf deinen Namen. „{klein} hat die Nummer gewusst“, sagt {gross}. „{gross} kann lesen“, sagt {klein}. Sie sind sehr stolz aufeinander.', unordnung: 8 },
  { id: 'friseur', p: [3, 5], titel: 'Frisch geschnitten', text: '{gross} hat {klein} die Haare geschnitten. Nur vorne. Und nur links. {klein} trägt es mit Würde und hält dir die Schere hin. Du bist dran.', unordnung: 10 },
  { id: 'mehl', p: [3, 5], titel: 'Es war sehr ruhig', text: '{gross} und {klein} stehen in der Küche. Es hat geschneit. In der Küche. „Wir haben gebacken.“ Den Teig trägt {klein}.', unordnung: 30 },
  { id: 'creme', p: [2, 4], titel: 'Die Schönheitspraxis', text: '{gross} hat {klein} eingecremt. Mit allem. Die ganze Tube, auch die für den Po, auch die für die Schuhe. {klein} glänzt und rutscht dir aus der Hand.', unordnung: 18 },
  { id: 'wand', p: [3, 4], titel: 'Das Familienporträt', text: 'Auf der Wohnzimmerwand sind jetzt alle drauf: {gross}, {klein}, du. Lebensgroß. In wasserfest. Sie halten sich an den Händen und warten auf Applaus.', unordnung: 22 },
  { id: 'kekse', p: [4, 5], titel: 'Räuberleiter', text: '{klein} steht auf {gross}, {gross} steht auf einem Topf, und die Keksdose steht nicht mehr oben. Technisch beeindruckend. „Möchtest du auch einen?“', unordnung: 12 },
  { id: 'koffer', p: [4, 5], titel: 'Abreise', text: 'Im Flur stehen zwei Kinder mit einem Koffer. Darin: ein Pullover, elf Löffel und die Fernbedienung. „Wir ziehen zu Oma. Du darfst mitkommen.“', unordnung: 15 },
  { id: 'bad', p: [3, 5], titel: 'Die Unterwasserwelt', text: 'Sie wollten der Ente ein Meer bauen. Das Bad ist jetzt das Meer. Die Ente ist zufrieden. Der Nachbar unter euch klingelt.', unordnung: 28 },
];
export const komplottWege = [
  ['Mitmachen. Es ist sowieso zu spät', 'entspanntheit', 4, 'Zu dritt geht es schneller kaputt und schneller wieder heil. Sie werden es noch ihren Enkeln erzählen.', 'Du wolltest mitmachen. Du bist ausgerutscht. Sie holen dir ein Pflaster, mit Dinosauriern.'],
  ['Einzeln befragen', 'haltung', 6, '{klein} gesteht nach vier Sekunden und belastet auch den Hasen. Aufgeräumt wird gemeinsam.', '„Kein Kommentar“, sagt {gross}. „Kommtar“, sagt {klein}. Sie haben das geübt.'],
  ['Streng gucken. Nicht lachen. NICHT lachen', 'nerven', 5, 'Du hältst durch. Vier Sekunden. Es reicht: Sie holen von allein den Lappen.', 'Du hast gelacht. Sie haben es gesehen. Das wird jetzt jede Woche so gemacht.'],
];
export const komplottWirkung = { icon: 'besen', gut: { ruhe: 6, naehe: 10, zeit: 15 }, schlecht: { ruhe: -8, zeit: 25 } };

// ---- Was du für die Geschwister tun kannst: am Spielteppich und auf dem Spielplatz. Alles hat seinen Preis
export const zeit = { titel: 'Geschwisterzeit', text: 'Gerecht ist nicht, wenn alle dasselbe bekommen. Gerecht ist, wenn alle gleich laut meckern.', minuten: { anregen: 10, zusammen: 30, allein: 25, aufgabe: 10, regeln: 15, quatsch: 20 }, sperre: { anregen: 70, zusammen: 200, allein: 90, quatsch: 240 },
  anregen: { name: 'Zusammen spielen lassen', zusatz: '10 Minuten in Gang bringen, dann hast du frei. Vielleicht. Stärkt Harmonie und Unfug', klappt: [0.5, 0.06], text: ['Du legst eine Decke über zwei Stühle und gehst langsam rückwärts.', 'Du sagst, sie dürfen auf KEINEN Fall zusammen spielen. Es dauert vier Sekunden.'], jung: ['Du legst {klein} auf die Decke und {gross} daneben. Dann gehst du rückwärts aus dem Bild, wie beim Fotografen.'], nein: ['Sie haben dich durchschaut. Jetzt spielen sie mit dir. An dir.', '{gross} will nicht. {klein} will schon, aber nur das, was {gross} in der Hand hat.'] },
  zusammen: { name: 'Etwas machen, das nur zusammen geht', zusatz: '30 Minuten. Stärkt die Harmonie, kostet dich Ruhe, falls es schiefgeht', jung: [
    ['{gross} darf {klein} halten, mit vier Kissen', 'nerven', 3, '{gross} sitzt da wie eine Statue. {klein} schläft ein. Auf {gross}. Keiner von euch wird das vergessen.', '{gross} hält {klein} elf Sekunden. „Es ist nass.“ Übergabe.'],
    ['Zu dritt ein Lied erfinden', 'erzaehlen', 3, 'Die Strophe ist von {gross}, das Gebrüll von {klein}, der Rhythmus von der Spülmaschine. Ein Hit.', 'Strophe vier wird {klein} zu viel. {gross} singt trotzdem zu Ende, alle neun.'],
    ['{klein} gemeinsam baden', 'improvisation', 4, '{gross} gießt, {klein} strampelt, du bist nass. In dieser Familie heißt das Erfolg.', '{gross} sitzt auch in der Wanne. Mit Schuhen.'] ], wege: [
    ['Eine Kugelbahn durch die ganze Wohnung', 'basteln', 4, '{gross} hält, {klein} lässt los. Die Kugel rollt durch drei Zimmer und in den Mülleimer. Jubel in zwei Tonlagen.', 'Die Kugel ist weg. Alle suchen. Auch das ist etwas, das man zusammen machen kann.'],
    ['Ein Theaterstück, Titel: „Der Bär“', 'erzaehlen', 4, '{klein} ist der Bär. {gross} ist auch der Bär. Die Handlung ist dünn, das Zusammenspiel groß.', 'Beide wollen der Bär sein. Im zweiten Akt kommt es zum Zerwürfnis.'],
    ['Zusammen Pfannkuchen machen', 'kochen', 4, '{gross} rührt, {klein} probiert den Teig, den Löffel und den Ärmel. Es gibt Pfannkuchen in Form von Pfannkuchen.', 'Der Teig klebt an der Decke. {klein} zeigt hin. {gross} ist sehr stolz.'] ],
    gut: { ruhe: 3, naehe: 18, luft: 20 }, schlecht: { ruhe: -6, naehe: 6, luft: 10 }, xp: [6, 2] },
  allein: { name: 'Zeit nur mit {kind}', zusatz: '25 Minuten. Tut sehr gut, aber die anderen merken es', naehe: 50, andere: -14, texte: ['Eine halbe Stunde, ein Kind. {kind} erzählt dir Dinge, die sonst im Lärm untergehen. Es geht um einen Käfer.', '{kind} hat dich ganz für sich und weiß erst gar nicht, wohin damit. Dann auf den Schoß.', 'Ihr macht nichts Besonderes. Genau das war es.'], jung: ['{kind} liegt auf deinem Bauch und atmet. Irgendwo ruft jemand deinen Namen. Gleich.'] },
  aufgabe: { name: 'Verantwortung für {gross}', zusatz: '{gross} hilft heute öfter. Stärkt Harmonie und Selbermachen, kostet {gross} Nähe', naehe: -12, xp: 2, texte: ['{gross} ist jetzt „Chef vom Schnuller“. Der Titel wird sehr ernst genommen. Es gibt einen Ausweis.', '{gross} zeigt {klein}, wie man Schuhe anzieht. Falsch, aber mit viel Geduld.'] },
  quatsch: { name: 'Selbst Quatsch anzetteln', zusatz: '20 Minuten. Stärkt Unfug, tut dir gut, verwüstet das Wohnzimmer', xp: 5, unordnung: 16, effekt: { ruhe: 9, luft: 14, naehe: 8 }, jung: ['Du setzt dir eine Windel auf den Kopf. Sauber. {gross} auch. {klein} hat noch nie so gelacht.'], texte: ['Kissenschlacht. Du hast angefangen. Du wirst es bis zum Schluss abstreiten.', 'Ihr rutscht auf Backblechen die Treppe zum Garten runter. Es gibt dort zwei Stufen. Es ist großartig.', 'Socken-Curling im Flur. {klein} ist der Stein.'] },
  regeln: { name: 'Klare Regeln aufstellen', zusatz: 'Heute viel weniger Blödsinn. Kostet alle etwas Nähe, und zusammen spielen sie kürzer', naehe: -10, kuerzer: 0.7, texte: ['Regel 1: Nichts anzünden. Regel 2: Auch nicht „nur gucken“. Sie nicken. Zu schnell.', 'Die Regeln hängen am Kühlschrank, in Kinderhöhe. Ab morgen wird darüber neu verhandelt.'] } };
export const geholfen = ['{gross} reicht dir die Tücher an. Alle. Aber an.', '{gross} singt für {klein}. Es wirkt sofort. Du merkst dir das Lied.', '{gross} hält {klein} die Hand. „Ich war auch mal klein.“ Das war vorgestern.', '{gross} holt eine Windel. Und noch eine. Und den Hasen. Der Hase hilft auch.'];
// Blödsinn nebenher. {laut} = das Kind, das stört, {kind} = das, um das du dich gerade kümmerst
export const bloedsinn = ['{laut} sitzt auf deinem Rücken. „Hü!“', '{laut} hilft. Mit beiden Händen und einem Löffel.', '{laut} macht dabei das Licht an. Und aus. Und an.', '{laut} räumt hinter dir die Schublade aus. Leise. Das ist das Schlimme.', '{laut} macht Grimassen, und {kind} macht mit.', '{laut} zählt laut mit. Falsch.'];
export const bloedsinnBaby = ['{laut} hängt in der Trage und zieht an deinem Ohr. Eine Hand fehlt.', '{laut} meckert im Hintergrund, in genau der Tonlage, bei der du nicht denken kannst.'];

// ---- Alarm: eines schreit, und es steckt an
export const alarm = {
  nacht: { icon: 'mond', titel: '{laut} ist aufgewacht', start: ['Es ist dunkel, es war still, es war schön. {laut} ruft. Nebenan liegt {leise}. Noch schläft {leise}. Beeil dich.', '„{w:Mama|Papa}?“ Sehr leise. Beim dritten Mal wird {laut} nicht mehr leise sein, und dann ist auch {leise} wach.'], an: ['{laut} hat {leise} geweckt. Jetzt sind sie zu zweit und haben Fragen.', '{leise} sitzt auch im Bett. „Warum ist {laut} wach? Ist schon morgen?“', 'Zwei Kinder, eine Wand. Die Wand ist dünn. {leise} ist wach, danke an {laut}.'],
    knopf: '{kind} beruhigen', gut: ['Du summst. {kind} seufzt. Nebenan dreht sich {leise} nur einmal um. Rückwärts raus, auf Socken.', 'Hand auf den Rücken, atmen, warten, warten, warten. {kind} schläft.'], schlecht: ['{kind} war fast weg. Dann hat deine Kniescheibe etwas gesagt.', '{kind} möchte jetzt über Dinosaurier reden.'], schnell: 'Gerade noch rechtzeitig. Niemand sonst ist aufgewacht.' },
  wut: { icon: 'alarm', titel: 'Wutanfall: {laut}', start: ['Die Banane ist durchgebrochen. {laut} liegt auf dem Boden und ist sehr, sehr laut. {leise} hält sich die Ohren zu. Noch.', '{laut} wollte es ALLEINE machen. Was, weiß niemand mehr. Der Lärm füllt den Raum, und {leise} sieht schon ganz schmal aus.', 'Falsche Hose. Richtige Hose, falscher Tag. {laut} explodiert. {leise} guckt, als wäre das ansteckend. Ist es.'], an: ['{leise} ist jetzt auch wütend. Weil {laut} so laut ist. Und sagt das. Laut.', '„{laut} SOLL AUFHÖREN!“, brüllt {leise}. Jetzt sind es zwei, und der Nachbar macht drei.', '{leise} weint mit. Aus Solidarität, aus Prinzip oder weil {laut} auf dem Hasen liegt.'],
    knopf: '{kind} beruhigen', vorbei: 'Der Sturm hat sich von allein gelegt. Alle liegen auf dem Teppich, auch du. Niemand weiß mehr, worum es ging.', schnell: 'Runtergekommen, bevor es übergesprungen ist. Feuerwehrleute nicken dir zu.',
    // Ein Kind allein: niemand da, den es anstecken könnte
    startAllein: ['Die Banane ist durchgebrochen. {laut} liegt auf dem Boden und ist sehr, sehr laut. Man kann sie nicht reparieren. Du hast es versucht.', '{laut} wollte es ALLEINE machen. Was, weiß niemand mehr. Der Lärm füllt den Raum und einen Teil der Nachbarschaft.', 'Falsche Hose. Richtige Hose, falscher Tag. {laut} explodiert. Die Hose auch.', 'Du hast den Fahrstuhlknopf gedrückt. DU. Es gibt hier keinen Fahrstuhl. Es war in einem Traum. {laut} vergibt nicht.'], schnellAllein: 'Ihr sitzt da und atmet. Draußen fährt ein Bus vorbei. „Bus“, sagt {kind}.',
    wege: [
      // punkte: [geschafft, nicht geschafft], kxp: was das Kind dabei lernt, wenn es klappt
      { text: 'Leiser werden als {kind}', spiel: { art: 'leiser' }, skill: 'deeskalation', punkte: [3, 1], kxp: { geduld: 1 }, gut: 'Du wurdest leiser und leiser, und {kind} musste leiser werden, um dich zu hören. Ein alter Trick. Heute sogar einer, der klappt.', schlecht: 'Du wolltest flüstern. Es wurde ein Brüllen mit viel Luft. {kind} fühlt sich verstanden und legt nach.' },
      { text: 'Runter auf den Boden, atmen, wiegen', spiel: { art: 'takt', schwer: 1 }, skill: 'beruhigen', gut: '{kind} atmet erst gegen dich, dann mit dir. Der Rest ist Schniefen.', schlecht: 'Zu früh. {kind} ist noch mitten im zweiten Akt.' },
      { text: '{leise} aus der Schusslinie bringen', probe: ['ablenken', 4], rettet: true, gut: '{leise} bekommt Kopfhörer und einen Keks und sieht zu wie im Kino. Du hast mehr Zeit gewonnen.', schlecht: '{leise} will nicht weg. {leise} will GUCKEN.' },
      { text: '{leise} soll mal mit {kind} reden', probe: ['bande:harmonie', 4], ab: 3, gut: '{leise} setzt sich daneben und sagt gar nichts. Nach einer Weile sagt {kind}: „Meine Banane.“ „Ja“, sagt {leise}. Erledigt.', schlecht: '{leise} sagt: „Ist doch nur eine Banane.“ Ein Fehler, den man nur einmal macht.' } ] } };
export const kichern = ['Aus dem Dunkeln kommt ein Kichern. Dann zwei. Dann fällt etwas um. Niemand schläft.', '„Pssst!“, flüstert {gross} so laut, dass der Nachbar leiser wird. Neuer Versuch.', 'Sie haben auf dich gewartet, unter EINER Decke, mit Taschenlampe. Du bringst es kaum übers Herz. Aber die Uhr.'];
export const wiedersehen = ['{klein} sieht {gross} und wackelt vor Freude mit allem, was es hat. Nach fünf Stunden Trennung. Dramatisch.', '{gross} begrüßt zuerst {klein}. Dann lange nichts. Dann dich.', '{gross} hat {klein} etwas mitgebracht: einen Stein. Den schönsten.'];

// ---- Meilensteine der Jüngeren: Quest (daten/quests/geschwister.js), sobald das Kind so weit ist
export const meilensteine = [
  { stufe: 3, quest: 'g_brei', ab: '08:15' }, { stufe: 4, quest: 'g_krabbeln', ab: '09:30' }, { stufe: 5, quest: 'g_kita', ab: '07:00', vorrang: true }, { stufe: 7, quest: 'g_nein', ab: '16:30' },
  { stufe: 8, quest: 'g_toepfchen', ab: '16:00' }, { stufe: 9, quest: 'g_zimmer', ab: '16:45' }, { stufe: 10, quest: 'g_warum', ab: '16:30' }, { stufe: 13, quest: 'g_schultuete', ab: '06:30', vorrang: true }, { stufe: 13, quest: 'g_schule', ab: '09:00', vorrang: true },
];
// Tage nach der Einschulung des ersten Kindes
export const spaeter = { titel: 'Und weiter geht’s', motto: ['Ein Ranzen im Flur, eine Windel im Bad. Alles wie immer, nur lauter.', 'Ein Kind kann jetzt lesen. Ab sofort wird dir vorgelesen, was auf der Keksdose steht.', 'Die Großen werden größer. Die Kleinen wollen das auch, und zwar heute.'],
  schule: { titel: 'Noch eine Schultüte', motto: 'Beim zweiten Mal weint man nicht mehr. Haha.' } };

// ---- Familienorden: Auszeichnungen rund um Geschwister. Wann es sie gibt, steht in js/geschwister.js (pruefe)
export const orden = [
  { id: 'lachen', icon: 'reden', titel: 'Das beste Publikum der Welt', text: '{klein} hat zum ersten Mal über {gross} gelacht. Laut. Über dich hat es in all den Wochen nur höflich gelächelt.' },
  { id: 'miteinander', icon: 'haus', titel: 'Sie spielen. Richtig.', text: 'Nicht nebeneinander, sondern miteinander. Du hast an der Tür gestanden und vergessen, dass du frei hattest.' },
  { id: 'eingeschworen', icon: 'schloss', titel: 'Zutrit ferboten', text: '{gross} und {klein} haben einen Club. Du darfst nicht hinein. Du hast dich noch nie so gern ausschließen lassen.' },
  { id: 'feuerwehr', icon: 'ruhe', titel: 'Brandschutz', text: 'Fünfmal ein Kind beruhigt, bevor es das nächste angesteckt hat. Die Feuerwehr fragt, ob du Zeit hättest.' },
  { id: 'domino', icon: 'monster', titel: 'Domino', text: 'Alle Kinder gleichzeitig außer sich, und du hast jedes einzelne wieder eingefangen. Danach hast du im Bad ein Handtuch angeschrien. Leise.' },
  { id: 'grosses', icon: 'stern', titel: '{g:Stolze große Schwester|Stolzer großer Bruder}', text: '{gross} stellt {klein} allen vor. Der Nachbarin, dem Briefkasten, dem Hund vom Kiosk. „Das ist meins.“ Du lässt es so stehen.' },
  { id: 'frieden', icon: 'ruhe', titel: 'Eine halbe Stunde Frieden', text: 'Sie haben zusammen gespielt, und am Ende hat niemand geweint. Forschende möchten vorbeikommen.' },
  { id: 'nobel', icon: 'paar', titel: 'Friedensnobelpreis, Kategorie Kinderzimmer', text: 'Fünf Streits geschlichtet. In der Begründung steht etwas von einem blauen Becher.' },
  { id: 'selbst', icon: 'kloetze', titel: 'Das regeln die untereinander', text: 'Sie haben sich allein vertragen. Du hast nichts getan. Nichts zu tun war das Schwerste, was du je getan hast.' },
  { id: 'komplizen', icon: 'besen', titel: 'Komplizen', text: 'Ihr erster gemeinsamer Streich. Du warst wütend, ungefähr bis zur Tür. Dann hast du {partner} angerufen und gelacht, bis dir die Tränen kamen.' },
  { id: 'helfer', icon: 'windel', titel: 'Boxencrew', text: '{gross} hat fünfmal bei {klein} geholfen. Reifenwechsel, äh, Windelwechsel in Rekordzeit.' },
  { id: 'abgabe', icon: 'kita', titel: 'Doppelte Abgabe', text: 'Zwei Kinder an einem Morgen pünktlich abgegeben, mit vier Schuhen. Auf dem Rückweg war es so still, dass du dich umgedreht hast.' },
  { id: 'front', icon: 'skill', titel: 'Zwei Fronten', text: 'Ein Kind in der Kita, eines auf dem Wickeltisch. Du hast beides im Kopf und sonst nichts. Nicht einmal deinen Namen.' },
  { id: 'nacht', icon: 'mond', titel: 'Alle schlafen', text: 'Alle Kinder vor halb neun im Bett. ALLE. Du hast im Flur gestanden und leise die Faust geballt.' },
  { id: 'gerecht', icon: 'herz', titel: 'Genug für alle', text: 'Ein Abend, an dem jedes Kind satt an Nähe eingeschlafen ist. Liebe wird nicht geteilt. Nur deine Arme.' },
  { id: 'drei', icon: 'schnuller', titel: 'In Unterzahl', text: 'Drei Kinder, zwei Hände. Ihr seid in der Unterzahl. Niemand hat es so gewollt, und niemand möchte es anders.' },
  { id: 'dicht', icon: 'schloss', titel: 'Unzertrennlich', text: 'Harmonie auf Level 7. Nachts findest du sie in EINEM Bett. Du trägst niemanden zurück.' },
  { id: 'duo', icon: 'alarm', titel: 'Duo infernale', text: '„Die hecken was aus“ auf Level 7. Es gibt Kinder, es gibt Banden, und es gibt {gross} und {klein}.' },
  { id: 'schule2', icon: 'schule', titel: 'Wiederholungstäter', text: 'Noch ein Kind in die Schule gebracht. Du hast wieder geweint, aber diesmal hattest du Taschentücher dabei. Für die anderen Eltern.' },
];
export const ordenLeer = 'Noch leer. Familienorden gibt es, sobald aus einem Kind Geschwister werden.';

// ---- Es wird nie besser, nur anders. So verschiebt sich die Mühe mit dem Alter der beiden Jüngsten, je Phase:
// last: Faktor auf die Bedürfnisse aller Kinder (am Anfang voll, später tragen sie sich gegenseitig) | partner: Faktor auf die Kraft, die {partner} ein Kind kostet
// front: Chance pro Tag auf eine neue Baustelle. Was bei der Pflege leichter wird, kommt dort wieder dazu
export const wandel = [
  { last: 1, partner: 0.6, front: 0.15, leichter: '{partner} ist die ersten Monate oft zu Hause und hält länger durch.', schwerer: 'Zwei Kinder, die dich ganz brauchen. Gleichzeitig. Auch nachts.' },
  { last: 0.95, partner: 0.8, front: 0.25, leichter: 'Das Große bringt das Kleine zum Lachen. Das sind manchmal zehn freie Minuten.', schwerer: 'Das Kleine ist mobil und will genau das, was das Große gerade hat.' },
  { last: 0.84, partner: 1, front: 0.45, leichter: 'Sie spielen im selben Raum und brauchen dich dabei weniger.', schwerer: 'Streit, Wutanfälle, und beides ist ansteckend.' },
  { last: 0.7, partner: 1, front: 0.65, leichter: 'Sie beschäftigen sich lange zusammen. Länger, als es ein Kind allein je täte.', schwerer: 'Jeden Tag will jemand etwas anderes, und beide gleichzeitig.' },
  { last: 0.55, partner: 1, front: 0.85, leichter: 'Im Alltag ist es jetzt leichter als mit einem Kind. Sie haben ja sich.', schwerer: 'Sie haben ja sich. Sie verhandeln im Team, und sie sind besser als du.' },
];
export const wandelSatz = 'Es wird nie besser, nur anders.';
// Die neuen Baustellen: Sie kommen erst, wenn die Pflege leichter wird. Einmal am Tag höchstens. wege wie bei den Streichen
export const fronten = [
  { id: 'eifer', p: [1, 2], titel: 'Auch ein Baby', text: '{gross} möchte ab heute wieder eine Windel. Und getragen werden. Und „{klein} heißen“. Alles auf einmal, und zwar jetzt.', wege: [['Mitspielen: „Oh, ein sehr großes Baby!“', 'improvisation', 4, '{gross} brabbelt elf Minuten. Dann kann das Baby plötzlich wieder Fahrrad fahren.', 'Das Baby wiegt 17 Kilo. Dein Rücken sagt dazu etwas.'], ['Erzählen, was nur Große dürfen', 'erzaehlen', 4, '„Kekse MIT Nüssen“, sagst du. {gross} kündigt das Babysein fristlos.', '{gross} hört zu und fragt dann, ob Babys auch Kekse dürfen. Zermahlen.']] },
  { id: 'schub', p: [1, 2], titel: 'Zwei Schübe', text: '{klein} wächst. {gross} auch. Beide melden das zur selben Stunde, mit derselben Lautstärke, aus verschiedenen Zimmern.', wege: [['Ein Kind links, ein Kind rechts, gehen', 'einhand', 4, 'Runde um den Küchentisch, 40 Mal. Beide schlafen. Du bist jetzt ein Karussell.', 'Runde 12. Der Küchentisch gewinnt.'], ['Nerven behalten und eins nach dem anderen', 'nerven', 5, 'Erst {klein}, dann {gross}, dann du, kurz, im Bad. Alle leben.', 'Eins nach dem anderen, ja. Nur die Reihenfolge war falsch.']] },
  { id: 'krabbelt', p: [2, 3], titel: 'Territorium', text: '{gross} hat mit Klebeband eine Grenze durchs Wohnzimmer gezogen. {klein} isst die Grenze.', wege: [['Ein hohes Regalbrett zum Ausland erklären', 'basteln', 5, '{gross} hat jetzt ein Land in 1,40 Metern Höhe. {klein} winkt von unten. Diplomatische Beziehungen: stabil.', 'Das Regalbrett hängt schief. Das Ausland ist abgestürzt.'], ['Grenzverkehr verhandeln', 'verhandeln', 5, 'Einreise nur mit Reiswaffel. {klein} hat immer eine dabei. Es ist ein offenes Land.', '{klein} versteht kein Wort und reist ein. Mit Anlauf.']] },
  { id: 'takt', p: [2, 4], titel: 'Versetzte Schlafzeiten', text: 'Wenn {klein} schläft, will {gross} trommeln. Wenn {gross} ruhen soll, ist {klein} wach. Dazwischen liegen vier Minuten. Das war deine Pause.', wege: [['Flüstermission ausrufen', 'ablenken', 5, '{gross} schleicht als Agent durch die Wohnung. Codewort: „Psst“. Es wird sehr laut geflüstert, aber es hält.', 'Der Agent hat eine Trillerpfeife. Seit wann?'], ['Den Tag neu planen', 'logistik', 5, 'Du verschiebst ein Mittagessen und gewinnst 35 Minuten. Konzerne zahlen für so etwas Geld.', 'Der Plan ist gut. Die Kinder haben ihn nicht gelesen.']] },
  { id: 'taxi', p: [3, 5], titel: 'Taxi', text: '15:00 Uhr Turnen für {gross}. 15:10 Uhr Geburtstag für {klein}. Entgegengesetzte Richtungen. Beide haben schon Schuhe an. Verschiedene.', wege: [['Fahrplan aus dem Kopf', 'logistik', 6, 'Abgabe im Rollen, Übergabe an der Ampel, Geschenk im Fußraum. Pünktlich. Beide. Das glaubt dir niemand.', 'Du stehst mit {klein} beim Turnen. Der Geburtstag findet ohne euch statt, aber mit eurem Geschenk.'], ['Eine andere Familie bezirzen', 'charme', 6, '„Klar nehmen wir {gross} mit.“ Du liebst diese Menschen. Du kennst ihre Namen nicht.', '„Gern! Dann nimmst du nächste Woche unsere drei.“ Du hast genickt.']] },
  { id: 'gerecht', p: [3, 5], titel: 'Das ist UNGERECHT', text: '{gross} darf länger aufbleiben. {klein} hat eine Liste mit Gegenargumenten, mündlich, und fängt vorne an.', wege: [['Jedem etwas Eigenes geben', 'ausreden', 6, '{gross} bekommt zehn Minuten mehr, {klein} darf morgen das Ei aufschlagen. Beide glauben, sie hätten dich besiegt.', 'Jetzt will {gross} auch ein Ei. Um 20:40 Uhr.'], ['„Gerecht ist nicht gleich.“ Und dabei bleiben', 'haltung', 6, 'Du erklärst es ruhig. Niemand ist zufrieden, aber alle nicken. So fühlt sich Regieren an.', '„Gerecht ist nicht gleich“, wiederholt {klein} am nächsten Tag. In der Kita. Als Drohung.']] },
  { id: 'hunger', p: [3, 5], titel: 'Zwei Essen, kein Essen', text: '{gross} isst nichts Rotes. {klein} isst NUR Rotes. Es gibt Nudeln mit Tomatensoße.', wege: [['Soße auf eine Seite, Nudeln auf die andere', 'kochen', 6, 'Mauer aus Parmesan. Beide essen. Du isst, was übrig bleibt: die Mauer.', 'Die Soße ist gewandert. Ein Tropfen. Der Teller ist jetzt für beide verloren.'], ['Restaurant spielen, mit Karte und Schürze', 'improvisation', 6, '{klein} bestellt „das Rote“, {gross} „das Nackte“. Trinkgeld: ein Knopf.', 'Zwei Beschwerden und eine sehr schlechte Bewertung.']] },
  { id: 'koalition', p: [4, 5], titel: 'Die Koalition', text: 'Sie stehen vor dir. Geschlossen. {gross} spricht, {klein} nickt an den richtigen Stellen. Gefordert werden: ein Hund, Nachtisch vor dem Essen und „ein Mitspracherecht“.', wege: [['In getrennten Gesprächen Keile treiben', 'verhandeln', 7, '{klein} lässt sich den Hund gegen einen Aufkleber abkaufen. Die Koalition zerbricht an der Nachtischfrage.', 'Sie haben vorher abgesprochen, was sie sagen, wenn du das versuchst.'], ['Ein Gesetz daraus machen', 'buerokratie', 6, 'Du bittest um einen schriftlichen Antrag in dreifacher Ausführung. Sie malen zwei Stunden. Herrlich.', 'Der Antrag kommt. Er ist gut. Jetzt musst du antworten.']] },
  { id: 'ausspielen', p: [4, 5], titel: '„{w:Papa|Mama} hat Ja gesagt!“', text: '{gross} fragt {partner}, während {klein} dich fragt. Dieselbe Frage. Ihr habt verschiedene Antworten gegeben. Sie vergleichen gerade.', wege: [['Mit {partner} einen Blick tauschen', 'beziehung', 5, 'Eine Augenbraue genügt. „Nein“, sagt ihr. Gleichzeitig. Die Kinder weichen einen Schritt zurück.', '{partner} deutet die Augenbraue als Ja. Es gibt jetzt ein Trampolin.'], ['Einfach „Erst aufräumen“ sagen', 'haltung', 6, 'Der älteste Satz der Welt. Er wirkt immer noch.', 'Sie haben aufgeräumt. Wirklich. Nun schuldest du ihnen etwas.']] },
  { id: 'fragen', p: [4, 5], titel: 'Stereo', text: 'Links: „Warum ist Wasser nass?“ Rechts: „Wer ist stärker, ein Hai oder Oma?“ Sie warten nicht auf Antworten. Sie überprüfen nur, ob du noch da bist.', wege: [['Beide Fragen mit einer Antwort lösen', 'erzaehlen', 6, '„Oma. Weil sie nass werden darf und trotzdem gewinnt.“ Kurze, ehrfürchtige Stille.', '„Das stimmt nicht“, sagt {klein}. Hinter dir steht ein Haibuch.'], ['Beide laut denken lassen und nur „Hm“ sagen', 'multitasking', 6, 'Du sagst siebzehnmal „Hm“, an den richtigen Stellen. Sie finden: gutes Gespräch.', 'Ein „Hm“ war falsch. Du hast einem Kaninchen zugestimmt.']] },
  { id: 'beweis', p: [5, 5], titel: 'Der Plan', text: 'Unterm Bett liegt eine Zeichnung: euer Haus, zwei Strichmännchen, eine Uhrzeit und ein Pfeil zum Süßigkeitenschrank. {gross} sagt, das sei Kunst. {klein} sagt, es sei „erst morgen“.', wege: [['Den Schrank heimlich umräumen', 'logistik', 7, 'Sie finden um 15 Uhr einen Schrank voller Linsen. Man hört nur ein Wort: „Sauber.“', 'Sie finden dich. Mit den Süßigkeiten. Im Flur. Um 15 Uhr.'], ['Sich dem Plan anschließen', 'entspanntheit', 6, 'Du stehst Schmiere, vor dir selbst. Alle bekommen zwei Gummibärchen und ein gemeinsames Geheimnis.', 'Du warst das schwächste Glied. Sie sagen es dir offen.']] },
];
export const frontWirkung = { icon: 'ausruf', gut: { ruhe: 5, zeit: 15, naehe: 10 }, schlecht: { ruhe: -13, zeit: 25, naehe: -6, ich: -4 } };
export const elternmonate = { bis: 3.5, titel: 'Zwei Erwachsene im Haus', text: '{partner} hat Elternmonate genommen und ist tagsüber da. Das geht vorbei. Genieß es, sprich {partner} an und teilt euch auf.' };
