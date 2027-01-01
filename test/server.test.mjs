import test from 'node:test';
import assert from 'node:assert/strict';
import { request } from 'node:http';
import { server } from '../server.mjs';
const hol = (path, method = 'GET') => new Promise((r, x) => { const q = request({ port: server.address().port, path, method }, (a) => { let t = ''; a.on('data', (d) => { t += d; }); a.on('end', () => r({ code: a.statusCode, kopf: a.headers, text: t })); }); q.on('error', x); q.end(); });
test('Dateiserver: nur Spieldateien, sichere Kopfzeilen', async () => {
  await new Promise((r) => server.listen(0, r));
  try {
    const s = await hol('/'); assert.equal(s.code, 200); assert.match(s.text, /Elternzeit/); assert.match(s.kopf['content-security-policy'], /script-src 'self'/); assert.equal(s.kopf['x-content-type-options'], 'nosniff');
    const meta = s.text.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)?.[1]; assert.equal(meta + "; frame-ancestors 'none'", s.kopf['content-security-policy'], 'CSP in index.html und Server müssen gleich sein');
    assert.equal((await hol('/js/main.js')).code, 200); assert.equal((await hol('/icons/app-180.png')).kopf['content-type'], 'image/png'); assert.equal((await hol('/daten/quests/feste.js')).code, 200);
    for (const p of ['/package.json', '/server.mjs', '/.git/config', '/../server.mjs', '/js/../server.mjs', '/js/%2e%2e/server.mjs', '/js/..%2fserver.mjs', '/%2fetc/passwd', '/js/']) assert.equal((await hol(p)).code, 404, p);
    assert.equal((await hol('/%zz')).code, 400); assert.equal((await hol('/', 'POST')).code, 405);
  } finally { server.close(); }
});
