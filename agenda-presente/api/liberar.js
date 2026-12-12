import { lerCorpo, responder, igual, normalizarEmail, sha256, lerJSON, gravarJSON } from './_lib.js';

// Liberação manual (para vendas fora da plataforma, como Pix direto).
// POST { senha: CODIGO_MESTRE, email, acao: "liberar" | "bloquear" }
export default async function handler(req, res) {
  if (req.method !== 'POST') return responder(res, 405, { erro: 'Use POST.' });
  const { senha, email, acao = 'liberar' } = await lerCorpo(req);
  if (!process.env.CODIGO_MESTRE || !igual(senha || '', process.env.CODIGO_MESTRE)) {
    return responder(res, 401, { erro: 'Senha incorreta.' });
  }
  const em = normalizarEmail(email);
  if (!em.includes('@')) return responder(res, 400, { erro: 'E-mail inválido.' });
  const chave = `compradores/${sha256(em)}.json`;
  const atual = (await lerJSON(chave)) || { quantidade: 0 };
  if (acao === 'bloquear') atual.ativo = false;
  else { atual.ativo = true; atual.quantidade = Math.max(1, atual.quantidade || 0); atual.manual = true; }
  await gravarJSON(chave, atual);
  responder(res, 200, { ok: true, email: em, ativo: atual.ativo });
}
