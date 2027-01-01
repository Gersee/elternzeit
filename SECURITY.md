# Sicherheitscheck

Geprüft gegen OWASP Top 10 (2021) und die passenden Punkte aus ASVS Level 1. Das Spiel ist statisch: keine Konten, keine Datenbank, keine Eingaben an einen Server, keine externen Anfragen.

| Risiko | Stand |
| --- | --- |
| A01 Zugriffskontrolle | Keine geschützten Daten. Der Server liefert nur eine feste Liste von Pfaden aus, Ausbruch mit `..` und kodierten Varianten ist getestet. |
| A02 Kryptografie | Keine personenbezogenen Daten übertragen. HSTS gesetzt, HTTPS stellt die Plattform. |
| A03 Injection / XSS | Texte landen nur über `textContent` im Dokument, kein `innerHTML`, kein `eval`. Namen werden gefiltert und gekürzt. CSP erlaubt nur eigene Skripte. |
| A04 Unsicheres Design | Kein Server-Zustand, damit nichts, was sich dort manipulieren ließe. |
| A05 Fehlkonfiguration | CSP, `nosniff`, `frame-ancestors 'none'`, Referrer- und Permissions-Policy gesetzt. Fehlermeldungen verraten keine Pfade. Der Container läuft ohne root. |
| A06 Veraltete Komponenten | Keine npm-Abhängigkeiten. Das Basis-Image `node:22-alpine` regelmäßig neu bauen. |
| A07 Anmeldung | Nicht vorhanden. |
| A08 Datenintegrität | Der Spielstand aus `localStorage` (auch Nachwuchs, Arbeit, Tee und Tagesquest) wird beim Laden Feld für Feld geprüft, Unbekanntes fällt weg. Stände anderer Versionen und unlesbare Stände werden vor dem Überschreiben unverändert gesichert. Kein fremdes CDN. |
| A09 Protokollierung | Nichts Sicherheitsrelevantes zu protokollieren. Zugriffe protokolliert die Plattform. |
| A10 SSRF | Der Server stellt keine Anfragen. |

## Restrisiken

- Wer den eigenen Spielstand im Browser ändert, kann schummeln. Betroffen ist nur das eigene Gerät.
- CSP erlaubt Inline-Stile (`style-src 'unsafe-inline'`), Skripte nicht.
- Keine Begrenzung der Anfragen pro Nutzer im Dateiserver. Das muss bei Bedarf die Plattform übernehmen.
- Auf GitHub Pages läuft `server.mjs` nicht. CSP und Referrer-Policy stehen deshalb zusätzlich in `index.html` und gelten überall. Kopfzeilen wie `frame-ancestors`, `nosniff` und Permissions-Policy lassen sich dort nicht setzen, das Spiel kann also in fremde Seiten eingebettet werden. Ohne Login und Serverdaten ist das Risiko klein.
- Andere Projekte unter derselben Adresse `gersee.github.io` teilen sich den Browser-Speicher und könnten den Spielstand lesen. Dort keine vertraulichen Daten speichern.
