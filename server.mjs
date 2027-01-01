// Kleiner Dateiserver ohne Abhängigkeiten. Liefert nur die unten freigegebenen Pfade aus.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const WURZEL = fileURLToPath(new URL('.', import.meta.url));
const ERLAUBT = /^(index\.html|icon\.svg|manifest\.webmanifest|(?:js|css|daten|daten\/quests|fonts|icons)\/[\w.-]+)$/;
const TYP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8' };
const KOPF = {
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; manifest-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY', 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Resource-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()', 'Strict-Transport-Security': 'max-age=31536000',
};
export const server = createServer(async (req, res) => {
  const ende = (code, text = '') => { res.writeHead(code, { ...KOPF, 'Content-Type': 'text/plain; charset=utf-8' }); res.end(req.method === 'HEAD' ? undefined : text); };
  if (req.method !== 'GET' && req.method !== 'HEAD') return ende(405, 'Nicht erlaubt');
  let pfad; try { pfad = decodeURIComponent(new URL(req.url, 'http://x').pathname).slice(1) || 'index.html'; } catch { return ende(400, 'Ungültig'); }
  if (pfad === 'gesund') return ende(200, 'ok');
  const datei = normalize(join(WURZEL, pfad));
  if (!ERLAUBT.test(pfad) || pfad.includes('..') || !datei.startsWith(WURZEL.endsWith(sep) ? WURZEL : WURZEL + sep)) return ende(404, 'Nicht gefunden');
  try {
    const inhalt = await readFile(datei);
    res.writeHead(200, { ...KOPF, 'Content-Type': TYP[extname(datei)] || 'application/octet-stream', 'Content-Length': inhalt.length, 'Cache-Control': pfad.startsWith('fonts/') ? 'public, max-age=31536000, immutable' : 'no-cache' });
    res.end(req.method === 'HEAD' ? undefined : inhalt);
  } catch { ende(404, 'Nicht gefunden'); }
});
server.headersTimeout = 10_000; server.requestTimeout = 15_000;
if (process.argv[1] === fileURLToPath(import.meta.url)) { const port = Number(process.env.PORT) || 8080; server.listen(port, () => console.log(`Elternzeit läuft auf http://localhost:${port}`)); }
