import { responder, query, lerJSON, gravarJSON, SLUG_RE } from './_lib.js';

// POST ?slug=  -> soma uma visita. GET ?slug= -> total.
export default async function handler(req, res) {
  const slug = String(query(req).slug || '').toLowerCase();
  if (!SLUG_RE.test(slug)) return responder(res, 400, { erro: 'slug' });
  const chave = `visitas/${slug}.json`;
  const atual = (await lerJSON(chave)) || { total: 0, porDia: {} };
  if (req.method === 'POST') {
    if (!(await lerJSON(`sites/${slug}.json`))) return responder(res, 404, { erro: 'nao-encontrado' });
    const dia = new Date().toISOString().slice(0, 10);
    atual.total += 1;
    atual.porDia[dia] = (atual.porDia[dia] || 0) + 1;
    await gravarJSON(chave, atual);
  }
  responder(res, 200, { total: atual.total, porDia: atual.porDia });
}
