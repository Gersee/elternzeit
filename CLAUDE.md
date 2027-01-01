# Hinweise für die Arbeit an diesem Repo

- Jede Veröffentlichung bekommt eine neue Versionsnummer und einen Eintrag oben in `VERSIONEN.md`, der verständlich sagt, was neu ist.
- Die Nummer steht an drei Stellen, die gleich sein müssen: `daten/version.js`, `package.json`, `VERSIONEN.md`. `npm test` prüft das.
- **Spielstände dürfen nie zerstört werden.** Jede neue Version muss alle Spielstände früherer Versionen laden, ohne Fortschritt zu verlieren.
  - Neue Felder in `neu()` (`js/zustand.js`) brauchen einen sinnvollen Startwert. Felder, IDs (Quests, Skills, Tage, Herzmomente, Tagesquests) und die Speicherschlüssel `elternzeit-*` nicht umbenennen oder umdeuten. Geht es nicht anders: in `uebernimm()` umwandeln und einen Test dafür schreiben.
  - Reihenfolge im Zweifel: lokale Sicherung, Datenmigration, Test. Die Sicherung macht `speichern()` von allein, nicht umgehen.
  - `d.v` bleibt 1. Muss es doch steigen, `uebernimm()` weiterhin alle alten Werte annehmen lassen.
  - `test/spielstaende/` enthält je Version einen echten Stand. Vor jeder Veröffentlichung nach dem Hochzählen `node werkzeug/spielstand-ablegen.mjs` ausführen und die neue Datei mit einchecken. Vorhandene Dateien nie ändern oder löschen, auch nicht, damit ein Test grün wird.
- `main` ist live (GitHub Pages).
