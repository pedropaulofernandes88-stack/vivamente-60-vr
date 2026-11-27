import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../web/server.mjs';

let server, base;
before(async () => {
  server = createApp();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise(resolve => server.close(resolve)));

test('health responde sem dados de participantes e com cabeçalhos de proteção', async () => {
  const res = await fetch(`${base}/api/health`);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).storage, 'browser-only');
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.match(res.headers.get('content-security-policy'), /frame-ancestors 'none'/);
});
test('não aceita gravação por POST', async () => {
  assert.equal((await fetch(`${base}/api/health`, { method: 'POST', body: '{}' })).status, 405);
});
test('não expõe repositório, scripts servidor nem traversal', async () => {
  for (const p of ['/.git/config', '/server.mjs', '/%2e%2e%2fREADME.md', '/%5c..%5cREADME.md', '/tests/game.test.mjs']) {
    assert.equal((await fetch(base + p)).status, 404, p);
  }
});
test('codificação inválida recebe 400', async () => {
  assert.equal((await fetch(`${base}/%ZZ`)).status, 400);
});
test('HEAD não retorna corpo', async () => {
  const res = await fetch(`${base}/api/health`, { method: 'HEAD' });
  assert.equal(res.status, 200);
  assert.equal(await res.text(), '');
});
test('módulos independentes são servidos sem abrir diretórios arbitrários', async () => {
  for (const p of ['/modules/danger-detect/', '/modules/scene-voice/', '/modules/shared/speech.js']) assert.equal((await fetch(base+p)).status,200,p);
  assert.equal((await fetch(base+'/modules/other/index.html')).status,404);
  assert.equal((await fetch(base+'/modules/danger-detect/%2e%2e%2fREADME.md')).status,404);
});
test('Host externo é rejeitado', async () => {
  const status = await new Promise((resolve, reject) => {
    const request = http.get(`${base}/api/health`, { headers: { Host: 'host-externo.test' } }, res => { res.resume(); resolve(res.statusCode); });
    request.on('error', reject);
  });
  assert.equal(status, 403);
});
