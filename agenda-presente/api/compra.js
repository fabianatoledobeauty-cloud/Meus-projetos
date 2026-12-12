import { lerCorpo, responder, query, igual, normalizarEmail, sha256, lerJSON, gravarJSON } from './_lib.js';

// Webhook da plataforma de pagamento (Kiwify, Hotmart, Eduzz, Ticto, Perfect Pay...).
// Cadastre a URL:  https://SEU-DOMINIO/api/compra?token=SEU_WEBHOOK_TOKEN
// Compra aprovada -> libera o e-mail. Reembolso/chargeback -> bloqueia.
const APROVADO = /(paid|approved|aprovad|complete|pago|purchase_approved|order_approved|venda_realizada)/i;
const CANCELADO = /(refund|reembols|chargeback|cancel|estorn|dispute)/i;

export default async function handler(req, res) {
  if (req.method !== 'POST') return responder(res, 405, { erro: 'Use POST.' });
  const esperado = process.env.WEBHOOK_TOKEN;
  if (!esperado || !igual(query(req).token || '', esperado)) return responder(res, 401, { erro: 'token' });

  const b = await lerCorpo(req);
  const email = normalizarEmail(
    b?.Customer?.email || b?.customer?.email || b?.data?.buyer?.email || b?.buyer?.email ||
    b?.cliente?.email || b?.client_email || b?.email || b?.cus_email || ''
  );
  const status = String(
    b?.order_status || b?.webhook_event_type || b?.event || b?.status || b?.trans_status || b?.sale_status_enum_key || ''
  );
  if (!email) return responder(res, 200, { ok: false, motivo: 'sem e-mail no corpo' });

  const chave = `compradores/${sha256(email)}.json`;
  const atual = (await lerJSON(chave)) || { quantidade: 0 };
  if (CANCELADO.test(status)) {
    atual.ativo = false;
    atual.canceladoEm = new Date().toISOString();
  } else if (APROVADO.test(status) || !status) {
    atual.ativo = true;
    atual.quantidade = (atual.quantidade || 0) + 1;
    atual.aprovadoEm = new Date().toISOString();
  } else {
    return responder(res, 200, { ok: true, ignorado: status });
  }
  atual.ultimoStatus = status;
  await gravarJSON(chave, atual);
  responder(res, 200, { ok: true });
}
