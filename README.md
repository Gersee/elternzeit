# Elternzeit

Ein Browser-Rollenspiel über das Elternleben. Draufsicht wie in den Klassikern, von der Geburt bis zur Einschulung in 15 Tagen. Absurd anstrengend. Absolut wunderbar.

Läuft auf dem Smartphone (Touch) und am Computer (Pfeiltasten oder WASD, Leertaste für die Aktion). Kein Login, kein Build, keine Abhängigkeiten, alle Grafiken und Töne entstehen im Code.

## Starten

```sh
npm start        # http://localhost:8080, braucht nur Node 20 oder neuer
npm test         # prüft alle Inhalte und den Server
```

## Wie das Spiel funktioniert

- **Alltag:** Das Kind hat fünf Bedürfnisse, du auch. Beides gleichzeitig geht nicht. Das ist Absicht.
- **Herz:** Stress lässt das Herz sinken. Bevor es leer ist, kommt ein *Herzmoment*: Das Kind tut etwas, das alles aufwiegt, und das Herz ist wieder voll. Die Momente sammeln sich im Album, und das Album ist am Ende die eigentliche Bilanz.
- **Skills:** 15 für dich (die meisten entdeckst du erst unterwegs), je 4 für Kind und Partner. Jeder Aufstieg zeigt, was er bringt, und am Ende jedes Abschnitts siehst du deine Entwicklung. Das Kind hält dagegen: Liegestreik und Trotzphase machen Aufgaben wieder schwerer.
- **Bedürfnisse antippen:** Jede Anzeige oben und links lässt sich antippen. Die Uhr steht, solange die Erklärung offen ist.
- **Schauplätze:** 13 eigene Karten mit eigener Uhr: Supermarkt, Spielplatz, Garderobe, Puppentheater, Schnitzeljagd, Freundeabend, Krabbelgruppe, Abendbegleitung, Autofahrt, Zoo, Strand, Buffet, Heiligabend.
- **85 Quests** und 24 Herzmomente im Vorrat, pro Spiel siehst du nur einen Teil.
- **Jedes Spiel anders:** Elterntyp, zwei Eigenschaften des Kindes, Startlevel, Tagesquests, Schauplätze und der Weihnachtstag werden ausgelost. Hohe Partnerschaft über mehrere Abende kann Folgen haben. Eine davon wiegt 3480 Gramm.

## Inhalte anpassen

Alles, was erzählt oder ausbalanciert wird, liegt in `daten/`. Jede Datei erklärt oben ihr Format. Danach `npm test`: Der Test meldet falsche Verweise, Sackgassen und unerreichbare Szenen.

| Datei | Inhalt |
| --- | --- |
| `einstellungen.js` | Balance: Tempo, Verluste, Geld, zweites Kind |
| `kapitel.js` | Tage, Alter, feste Quests, Weihnachten und Geburtstag |
| `alltag.js`, `pausen.js` | Wickeln, Kochen, Trösten … (auch, was sie ab wann erschwert) und Zeit für dich |
| `quests/*.js` | Alle Sonderquests, Format in `quests/index.js` |
| `schauplaetze.js`, `kinder.js` | Karten, Ziele, Verlockungen, andere Kinder |
| `herz.js` | Herzmomente und kleine Freuden |
| `beduerfnisse.js` | Erklärungen beim Antippen der Bedürfnisse |
| `charaktere.js`, `familie.js`, `skills.js` | Elterntypen, Eigenschaften, Skills |
| `filme.js`, `sprueche.js`, `buecher.js`, `formulare.js`, `ausfluege.js` | Zwischensequenzen und Texte |

Wie stark ein Level in den Minispielen wirkt, steht an einer Stelle: `js/wirkung.js`.

## Veröffentlichen

- **GitHub Pages (aktuell live):** https://gersee.github.io/elternzeit/ wird bei jedem Push auf `main` automatisch aktualisiert. Eingestellt unter Settings → Pages: „Deploy from a branch“, `main`, `/ (root)`.
- **Als Dateien:** `index.html`, `js/`, `css/`, `daten/`, `fonts/`, `icon.svg`, `manifest.webmanifest` auf irgendeinen Webspace legen.
- **Mit Docker (Railway, Fly …):** Das `Dockerfile` startet `server.mjs` auf `$PORT` mit Sicherheitskopfzeilen. Healthcheck: `/gesund`.

Der Spielstand liegt nur im Browser des Geräts. Die Rechercheliste steht in [docs/RECHERCHE.md](docs/RECHERCHE.md), der Sicherheitscheck in [SECURITY.md](SECURITY.md).

Schriften: Pixelify Sans und Nunito Sans, SIL Open Font License (`fonts/`).
