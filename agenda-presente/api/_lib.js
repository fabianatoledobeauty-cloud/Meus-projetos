// Utilitários das rotas da API.
// Armazenamento: Vercel Blob em produção (variável BLOB_READ_WRITE_TOKEN).
// Sem o token, fora da Vercel, grava em ./.dados (para testar no computador).
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';

const LOCAL_DIR = path.join(process.cwd(), '.dados');
const temBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
export const armazenamentoDisponivel = () => temBlob() || !process.env.VERCEL;

export async function lerJSON(chave) {
  if (temBlob()) {
    const { head } = await import('@vercel/blob');
    try {
      const info = await head(chave);
      const r = await fetch(`${info.url}?v=${Date.now()}`, { cache: 'no-store' });
      if (!r.ok) return null;
      return await r.json();
    } catch (e) {
      if (e && (e.name === 'BlobNotFoundError' || /not.?found/i.test(String(e.message)))) return null;
      throw e;
    }
  }
  try {
    return JSON.parse(await fs.readFile(path.join(LOCAL_DIR, chave), 'utf8'));
  } catch {
    return null;
  }
}

export async function gravarJSON(chave, valor) {
  const corpo = JSON.stringify(valor);
  if (temBlob()) {
    const { put } = await import('@vercel/blob');
    await put(chave, corpo, {
      access: 'public', addRandomSuffix: false, allowOverwrite: true,
      contentType: 'application/json', cacheControlMaxAge: 60,
    });
    return;
  }
  const arq = path.join(LOCAL_DIR, chave);
  await fs.mkdir(path.dirname(arq), { recursive: true });
  await fs.writeFile(arq, corpo);
}

export async function apagar(chave) {
  if (temBlob()) {
    const { del } = await import('@vercel/blob');
    try { await del(chave); } catch {}
    return;
  }
  try { await fs.unlink(path.join(LOCAL_DIR, chave)); } catch {}
}

// Grava um arquivo (foto) e devolve a URL pública.
export async function gravarArquivo(chave, buffer, contentType) {
  if (temBlob()) {
    const { put } = await import('@vercel/blob');
    const r = await put(chave, buffer, { access: 'public', addRandomSuffix: true, contentType });
    return r.url;
  }
  const arq = path.join(LOCAL_DIR, 'arquivos', chave);
  await fs.mkdir(path.dirname(arq), { recursive: true });
  await fs.writeFile(arq, buffer);
  return `/_arquivos/${chave}`;
}

export const sha256 = (s) => createHash('sha256').update(String(s)).digest('hex');
export const novoToken = () => randomBytes(24).toString('base64url');
export function igual(a, b) {
  const x = Buffer.from(String(a)); const y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
}
export const normalizarEmail = (e) => String(e || '').trim().toLowerCase();
export const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/;

export async function lerCorpo(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  const partes = [];
  for await (const p of req) partes.push(p);
  const txt = Buffer.concat(partes).toString('utf8');
  if (!txt) return {};
  try { return JSON.parse(txt); } catch {
    return Object.fromEntries(new URLSearchParams(txt));
  }
}

export function responder(res, status, dados) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(dados));
}

export function query(req) {
  return Object.fromEntries(new URL(req.url, 'http://x').searchParams);
}

// Quem pode publicar: e-mail que comprou (registrado pelo webhook),
// ou o código mestre da dona do produto, ou tudo liberado (LIBERAR_SEM_COMPRA=1).
export async function verificarAcesso(email, codigo) {
  if (process.env.LIBERAR_SEM_COMPRA === '1') return { ok: true, tipo: 'liberado' };
  if (codigo && process.env.CODIGO_MESTRE && igual(codigo.trim(), process.env.CODIGO_MESTRE)) {
    return { ok: true, tipo: 'mestre' };
  }
  const em = normalizarEmail(email);
  if (!em) return { ok: false };
  const compra = await lerJSON(`compradores/${sha256(em)}.json`);
  if (compra && compra.ativo) return { ok: true, tipo: 'compra', compra };
  if (!temBlob() && !process.env.VERCEL && !process.env.CODIGO_MESTRE) {
    return { ok: true, tipo: 'teste-local' };
  }
  return { ok: false };
}
