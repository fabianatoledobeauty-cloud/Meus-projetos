import { lerCorpo, responder, verificarAcesso, normalizarEmail, sha256, lerJSON } from './_lib.js';

// POST { email, codigo } -> diz se esse e-mail pode publicar e quantos sites já tem.
export default async function handler(req, res) {
  if (req.method !== 'POST') return responder(res, 405, { erro: 'Use POST.' });
  const { email, codigo } = await lerCorpo(req);
  const acesso = await verificarAcesso(email, codigo);
  if (!acesso.ok) {
    return responder(res, 200, { ok: false, mensagem: 'Não encontramos uma compra com esse e-mail. Use o mesmo e-mail do pagamento. A liberação leva até 5 minutos.' });
  }
  const dono = await lerJSON(`donos/${sha256(normalizarEmail(email) || 'mestre')}.json`);
  responder(res, 200, { ok: true, tipo: acesso.tipo, sites: dono?.sites || [] });
}
