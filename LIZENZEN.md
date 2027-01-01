# Lizenzen

**Das Spiel selbst** (Code, Texte, Grafiken, Töne) steht unter der [MIT-Lizenz](LICENSE), Copyright (c) 2026 Gersee. Davon ausgenommen sind die Schriften in `fonts/`, für sie gilt die Lizenz unten.

Im Spiel stecken zwei fremde Bestandteile, beides Schriften. Sie sind unverändert aus den Paketen von [Fontsource](https://fontsource.org) übernommen.

| Bestandteil | Rechte | Lizenz | Quelle |
| --- | --- | --- | --- |
| Pixelify Sans | Copyright 2021 The Pixelify Sans Project Authors | [SIL Open Font License 1.1](fonts/LIZENZ-Pixelify-Sans.txt) | [eifetx/Pixelify-Sans](https://github.com/eifetx/Pixelify-Sans) |
| Nunito Sans | Copyright 2016 The Nunito Sans Project Authors | [SIL Open Font License 1.1](fonts/LIZENZ-Nunito-Sans.txt) | [Fonthausen/NunitoSans](https://github.com/Fonthausen/NunitoSans) |

**Was die Lizenz verlangt:** Nutzung, Weitergabe und Einbetten sind erlaubt, privat wie kommerziell. Copyright-Hinweis und Lizenztext müssen mitgeliefert werden (Ordner `fonts/`, im Spiel über „Lizenzen“ auf dem Startbildschirm). Die Schriften dürfen nicht für sich allein verkauft werden.

**Keine JavaScript-Bibliotheken:** Das Spiel hat keine npm-Abhängigkeiten und lädt nichts von fremden Servern. Grafiken und Töne entstehen im eigenen Code.

**Docker (optional):** Das `Dockerfile` baut auf dem offiziellen Image `node:22-alpine` auf. Das Image liegt nicht im Repo. Wer ein gebautes Image weitergibt, muss die Lizenzen von Node.js und Alpine beachten.
