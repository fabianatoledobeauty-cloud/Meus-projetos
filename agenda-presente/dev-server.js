// Servidor para testar no computador: `npm run dev` e abra http://localhost:3000
// Imita a Vercel: arquivos estáticos, /agenda/:slug e as rotas de /api.
import http from 'node:http';
import { promises as fs } from 'node:fs';
import path from 'node:path';

const raiz = process.cwd();
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  let p = decodeURIComponent(url.pathname);
  try {
    if (p.startsWith('/api/')) {
      const nome = p.slice(5).replace(/[^a-z-]/g, '');
      const mod = await import(path.join(raiz, 'api', `${nome}.js`) + `?t=${Date.now()}`);
      return await mod.default(req, res);
    }
    if (p.startsWith('/_arquivos/')) p = '/.dados/arquivos/' + p.slice(11);
    else if (/^\/agenda\/[^/]+$/.test(p)) p = '/agenda.html';
    else if (p === '/') p = '/index.html';
    else if (!path.extname(p)) p += '.html';
    const arq = path.join(raiz, path.normalize(p));
    if (!arq.startsWith(raiz)) throw new Error('fora');
    const dados = await fs.readFile(arq);
    res.writeHead(200, { 'Content-Type': tipos[path.extname(arq)] || 'application/octet-stream' });
    res.end(dados);
  } catch (e) {
    if (!res.headersSent) { res.writeHead(e.code === 'ENOENT' ? 404 : 500); }
    res.end(e.code === 'ENOENT' ? 'Não encontrado' : String(e.stack || e));
  }
}).listen(process.env.PORT || 3000, () => console.log(`Agenda Presente em http://localhost:${process.env.PORT || 3000}`));
