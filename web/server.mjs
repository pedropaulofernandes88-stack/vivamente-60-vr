import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('.', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml' };

export function createApp() {
  return http.createServer(async (req, res) => {
    const headers = {
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Cache-Control': 'no-store',
      'X-Frame-Options': 'DENY',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"
    };
    const send = (status, body, type = 'text/plain; charset=utf-8') => {
      res.writeHead(status, { ...headers, 'Content-Type': type });
      res.end(req.method === 'HEAD' ? undefined : body);
    };
    // Local-only server; reject foreign Host values, including DNS rebinding.
    if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || '')) return send(403, 'Host não permitido.');
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.setHeader('Allow', 'GET, HEAD');
      return send(405, 'Método não permitido.');
    }
    let pathname;
    try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
    catch { return send(400, 'Caminho inválido.'); }
    if (pathname === '/api/health') return send(200, JSON.stringify({ status: 'ok', app: 'vivamente-60', version: '0.2.0', storage: 'browser-only' }), 'application/json; charset=utf-8');
    let assetRoot = root;
    let name = pathname === '/' ? 'index.html' : pathname.slice(1);
    const moduleRoute = pathname.match(/^\/modules\/(danger-detect|scene-voice|shared)\/(?:([a-zA-Z0-9_-]+\.(?:html|css|js|svg)))?$/);
    if (moduleRoute) {
      assetRoot = path.resolve(root, '..', 'modules', moduleRoute[1]);
      name = moduleRoute[2] || 'index.html';
    }
    // Only frontend files at the root are served. No repository, tests or server sources.
    if (!/^[a-zA-Z0-9_-]+\.(html|css|js|svg)$/.test(name)) return send(404, 'Não encontrado.');
    try {
      const body = await readFile(path.join(assetRoot, name));
      return send(200, body, types[path.extname(name)]);
    } catch (error) {
      if (error.code === 'ENOENT') return send(404, 'Não encontrado.');
      return send(500, 'Não foi possível carregar este recurso.');
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 4173);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT deve ser uma porta entre 1 e 65535.');
  const server = createApp();
  server.on('error', error => { console.error(`Falha ao iniciar: ${error.code || error.message}`); process.exitCode = 1; });
  server.listen(port, '127.0.0.1', () => console.log(`VivaMente 60+: http://127.0.0.1:${port}`));
  for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close());
}
