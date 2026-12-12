import { responder, query, lerJSON, sha256, igual } from './_lib.js';

// GET ?slug=  -> dados públicos do site. Com &t=<token> confere se o link de edição vale.
export default async function handler(req, res) {
  const { slug, t } = query(req);
  if (!slug) return responder(res, 400, { erro: 'Falta o endereço.' });
  const site = await lerJSON(`sites/${String(slug).toLowerCase()}.json`);
  if (!site) return responder(res, 404, { erro: 'nao-encontrado' });
  const visitas = await lerJSON(`visitas/${site.slug}.json`);
  const resposta = {
    slug: site.slug,
    dados: site.dados,
    expiraEm: site.expiraEm,
    expirado: Date.now() > Date.parse(site.expiraEm),
    visitas: visitas?.total || 0,
  };
  if (t) resposta.podeEditar = igual(sha256(t), site.tokenHash);
  responder(res, 200, resposta);
}
