# Elternzeit

Ein Browser-Rollenspiel über das Elternleben. Draufsicht wie in den Klassikern, von der Geburt bis zur Einschulung in 15 Tagen. Absurd anstrengend. Absolut wunderbar.

Läuft auf dem Smartphone (Touch) und am Computer (Pfeiltasten, WASD oder Maus, Leertaste für die Aktion). Auf großen Bildschirmen stehen Vorräte und Fähigkeiten fest am rechten Rand. Kein Login, kein Build, keine Abhängigkeiten, alle Grafiken und Töne entstehen im Code.

## Starten

```sh
npm start        # http://localhost:8080, braucht nur Node 20 oder neuer
npm test         # prüft alle Inhalte und den Server
```

## Wie das Spiel funktioniert

- **Alltag:** Das Kind hat fünf Bedürfnisse, du auch. Beides gleichzeitig geht nicht. Das ist Absicht.
- **Herz:** Stress lässt das Herz sinken. Bevor es leer ist, kommt ein *Herzmoment*: Das Kind tut etwas, das alles aufwiegt, und das Herz ist wieder voll. Die Momente sammeln sich im Album, und das Album ist am Ende die eigentliche Bilanz. Auch jede geschaffte Tagesquest bekommt dort ihre gefeierte Seite.
- **Skills:** 32 für dich (die meisten entdeckst du erst unterwegs), 5 für jedes Kind, 4 für deinen Partner. Jeder Aufstieg wird gefeiert, mit Spruch und dem, was er bringt, und am Ende jedes Abschnitts siehst du deine Entwicklung. Das Kind hält dagegen: Liegestreik und Trotzphase machen Aufgaben wieder schwerer.
- **Stadtplan und Pause:** Rechts oben, oder Taste M und P. Die Pause hält auch Minispiele, Filme und Schauplätze an.
- **Tempo:** Langsam, Normal oder Schnell gilt für Uhr und Bewegung zugleich. Der Skill „Entspanntheit“ bremst nur die Uhr, ein wenig pro Level.
- **Bedürfnisse antippen:** Jede Anzeige oben und links lässt sich antippen. Die Uhr steht, solange die Erklärung offen ist.
- **Schauplätze:** 15 eigene Karten mit eigener Uhr: Supermarkt, Spielplatz, Garderobe, Puppentheater, Schnitzeljagd, Freundeabend, Krabbelgruppe, Abendbegleitung, Autofahrt, Zoo, Strand, Buffet, Heiligabend, Rodelhügel, Schwimmbad.
- **Besondere Tage:** Mal liegt Schnee, und ab 4 Jahren ist mit den passenden Fähigkeiten mal Schwimmbadtag.
- **Freunde:** Anrufen, Besuch einladen, kleine Treffen in der Stadt. Alles hat einen Haken, und fast jeder Haken hängt an einer Fähigkeit.
- **169 Quests** und 24 Herzmomente im Vorrat, pro Spiel siehst du nur einen Teil.
- **Absurde Situationen:** 48 der Quests sind Forderungen, die kein Mensch erfüllen kann („Mach die Sonne aus, die blendet!“). Pro Spiel kommen zufällig höchstens sechs. Jede hat absurde Wege, auf denen du es wirklich tust, und vernünftige, beides abhängig von deinen Fähigkeiten. Und jede hat später am Tag ein Nachspiel.
- **52 spontane Situationen** platzen zufällig in den Alltag: Wutausbrüche, Forderungen, Fragen in voller Bahn.
- **Tagesquests:** Alle drei bis fünf Tage kündigt sich morgens ein großes kleines Vorhaben an („Heute wird geduscht“), passend zu deinen Fähigkeiten, in Etappen und mit dicker Belohnung.
- **Elternkräfte:** Eisenmagen, Einhändigkeit, Elternradar, Sekundenschlaf, Fangreflex. Sie werden im Alltag entdeckt und stehen im Menü in einem eigenen Abschnitt.
- **Kaffee oder Tee:** Wird beim Charakter gewählt und verändert die Küche. Tee muss fünf Minuten ziehen. Meistens werden es mehr.
- **Arbeit:** Mit 3, 4 und 5 Jahren entscheidest du, ob du arbeitest. Homeoffice oder Büro entscheidet das Los, 12 Zwischenfälle inklusive.
- **Ihr zwei:** Zwölf Gesten, mit jedem Level in „Zu zweit bleiben“ kommt etwas dazu. Dafür überrascht dich dein Partner mit 17 eigenen Ideen, vom Abendessen bis zum Ausflug mit Kind. Manchmal klingelt dabei das Telefon.
- **33 Minispiele:** Vom Wiegen im Takt bis zum Aufräumen auf Zeit. Jeder der 15 Schauplätze hat ein eigenes, das es nur dort gibt: Burg gegen Meer am Strand, Monsterkontrolle bei der Abendbegleitung, Der Turm am Hotelbuffet. Alle stehen in `docs/SPIELINHALTE.md`.
- **Alltagskniffe:** 18 zusätzliche Aktionen, die erst ab einem bestimmten Level auftauchen. Auch Kaffee und Tee werden mit Übung besser.
- **Nachwuchs:** Bis zu drei Kinder. Auslöser ist lange hohe Partnerschaft oder ein einzelner Moment nach langer Dürre. Das Kind kommt neun Monate nach der Ankündigung.
- **Geschwister:** Jedes Kind hat eigene Bedürfnisse, Meilensteine und Aufenthaltsorte. Dazu kommen ab zwei Kindern die gemeinsamen Familienwerte Harmonie, Unfug und Raumdeckung.
- **Jedes Spiel anders:** Elterntyp, zwei Eigenschaften des Kindes, Startlevel, Quests, Tagesquests, Schauplätze und der Weihnachtstag werden ausgelost.

## Inhalte anpassen

Alles, was erzählt oder ausbalanciert wird, liegt in `daten/`. Jede Datei erklärt oben ihr Format. Danach `npm test`: Der Test meldet falsche Verweise, Sackgassen und unerreichbare Szenen.

| Datei | Inhalt |
| --- | --- |
| `einstellungen.js` | Balance: Tempo, Verluste, Geld, Nachwuchs, Obergrenze für absurde Situationen |
| `kapitel.js` | Tage, Alter, feste Quests, Weihnachten und Geburtstag |
| `alltag.js`, `pausen.js` | Wickeln, Kochen, Trösten … (auch, was sie ab wann erschwert) und Zeit für dich |
| `quests/*.js` | Alle Quests, Format in `quests/index.js`, absurde Situationen in `quests/unmoeglich.js` und `quests/absurdes.js`, Elternkräfte in `quests/elternkraft.js` |
| `nachspiele.js` | Das Nachspiel zu jeder absurden Situation, je nach Ausgang |
| `situationen.js` | Spontane Situationen im Alltag |
| `arbeit.js`, `nachwuchs.js` | Arbeitsfrage und Zwischenfälle, Ankündigung und Geburt |
| `tagesquests.js` | Große kleine Vorhaben: Ankündigung, Etappen, Albumseite, Belohnung |
| `getraenke.js` | Kaffee oder Tee: Ziehzeiten, Ablenkungen, Texte |
| `beziehung.js` | Deine Gesten, Überraschungen vom Partner, Anrufe, dazu alle Chancen |
| `kniffe.js` | Aktionen, die ein Skill ab einem Level freischaltet |
| `aufstiege.js` | Sprüche zu jedem Level jeder Fähigkeit |
| `besonders.js` | Schneetag und Schwimmbadtag: wann sie kommen und was es dann zu tun gibt |
| `freunde.js` | Treffen, Anrufe, Besuch, Hängenbleiben am Handy, Aufräumen |
| `schauplaetze.js`, `kinder.js` | Karten, Ziele, Verlockungen, andere Kinder |
| `geschwister.js`, `familienwerte.js` | Zusammenspiel der Kinder, Streit, Komplotte, Orden; Werte, Rituale, Mottos |
| `quatsch.js` | „Nicht lachen!“: wann das Kind Quatsch macht, Auftritte, Folgen (Minispiel in `js/chaosspiele.js`) |
| `geschichten.js` | „Und dann?“: Orte, Helden, Dinge und Rückfragen der Gutenachtgeschichte |
| `querbett.js` | „Quer im Bett“: wann es kommt, Schlafposen, Kuscheltiere, Texte (Minispiel in `js/querbett.js`, Regeln in `js/bettplan.js`) |
| `herz.js` | Herzmomente und kleine Freuden |
| `beduerfnisse.js` | Erklärungen beim Antippen der Bedürfnisse |
| `charaktere.js`, `familie.js`, `skills.js` | Elterntypen, Eigenschaften, Skills |
| `installieren.js` | Komforthinweise: wo der Spielstand liegt, Anleitung zur App je Gerät und Browser (Erkennung in `js/geraet.js`) |
| `filme.js`, `sprueche.js`, `buecher.js`, `formulare.js`, `ausfluege.js` | Zwischensequenzen und Texte |

Wie stark ein Level in den Minispielen wirkt, steht an einer Stelle: `js/wirkung.js`. Die Spiele selbst stehen in `js/minispiele.js`, `js/handspiele.js`, `js/chaosspiele.js` (zu Hause und unterwegs), `js/draussenspiele.js` (Strand, Schnee, Rodelhügel), `js/drinnenspiele.js` und `js/unterwegsspiele.js` (je ein Spiel pro Schauplatz). Die Tiere für das Zoo-Spiel stehen in `daten/zootiere.js`.

## Veröffentlichen

- **GitHub Pages (aktuell live):** https://gersee.github.io/elternzeit/ wird bei jedem Push auf `main` automatisch aktualisiert. Eingestellt unter Settings → Pages: „Deploy from a branch“, `main`, `/ (root)`.
- **Als Dateien:** `index.html`, `js/`, `css/`, `daten/`, `fonts/`, `icons/`, `icon.svg`, `manifest.webmanifest` auf irgendeinen Webspace legen.
- **Mit Docker (Railway, Fly …):** Das `Dockerfile` startet `server.mjs` auf `$PORT` mit Sicherheitskopfzeilen. Healthcheck: `/gesund`.

Der Spielstand liegt nur im Browser des Geräts. Der Knopf „Komforthinweise“ auf dem Startbildschirm erklärt passend zu Gerät und Browser, wie man das Spiel als App ablegt. In der App fehlt er. Auf iPhone, iPad und in Safari am Mac hat die App einen eigenen Spielstand, getrennt vom Browser. Bevor eine neue Version einen Spielstand zum ersten Mal überschreibt, hebt sie den alten auf (bis zu fünf, zurückholen in den Einstellungen auf dem Startbildschirm). Alle Minispiele, Quests und Skills mit dem, was hilft und was steigt, listet [docs/SPIELINHALTE.md](docs/SPIELINHALTE.md) auf (erzeugt mit `npm run uebersicht`, verrät alles). Die Rechercheliste steht in [docs/RECHERCHE.md](docs/RECHERCHE.md), der Sicherheitscheck in [SECURITY.md](SECURITY.md).

Updates: Das Spiel vergleicht beim Start, bei jeder Rückkehr und alle 30 Minuten `daten/version.js` auf dem Server mit der laufenden Version (`js/aktualisieren.js`). Auf dem Startbildschirm lädt es eine neue von allein, mitten im Spiel erscheint oben eine Leiste. Ohne neue Versionsnummer merkt niemand etwas von einer Veröffentlichung.

Was in welcher Version neu ist, steht in [VERSIONEN.md](VERSIONEN.md). Die aktuelle Nummer steht im Spiel auf dem Startbildschirm und in den Einstellungen.

Lizenz: [MIT](LICENSE). Ausgenommen sind die Schriften Pixelify Sans und Nunito Sans, SIL Open Font License 1.1. Alle Angaben stehen in [LIZENZEN.md](LIZENZEN.md) und im Spiel auf dem Startbildschirm unter „Lizenzen“ (gepflegt in `daten/lizenzen.js`).
