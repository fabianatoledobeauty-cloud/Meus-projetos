import {
  lerCorpo, responder, verificarAcesso, normalizarEmail, sha256, novoToken, igual,
  lerJSON, gravarJSON, SLUG_RE, armazenamentoDisponivel,
} from './_lib.js';

const DIAS_NO_AR = Number(process.env.DIAS_NO_AR || 90);
const SITES_POR_COMPRA = Number(process.env.SITES_POR_COMPRA || 1);
const RESERVADOS = new Set(['admin', 'api', 'montar', 'agenda', 'demo', 'teste', 'www', 'assets', 'suporte']);

// POST { slug, dados, email, codigo, token? }
// Sem token: cria um site novo (precisa de compra). Com token: atualiza o site.
export default async function handler(req, res) {
  if (req.method !== 'POST') return responder(res, 405, { erro: 'Use POST.' });
  if (!armazenamentoDisponivel()) {
    return responder(res, 503, { erro: 'armazenamento', mensagem: 'O armazenamento ainda não foi configurado (Vercel Blob).' });
  }
  const { slug: slugBruto, dados, email, codigo, token } = await lerCorpo(req);
  const slug = String(slugBruto || '').trim().toLowerCase();
  if (!SLUG_RE.test(slug) || RESERVADOS.has(slug)) {
    return responder(res, 400, { erro: 'slug', mensagem: 'Endereço inválido. Use de 3 a 40 letras minúsculas, números e hífen.' });
  }
  if (!dados || typeof dados !== 'object') return responder(res, 400, { erro: 'dados', mensagem: 'Faltam os dados do site.' });
  const tamanho = JSON.stringify(dados).length;
  if (tamanho > 400_000) return responder(res, 413, { erro: 'tamanho', mensagem: 'O site ficou grande demais. Use fotos menores.' });

  const chave = `sites/${slug}.json`;
  const existente = await lerJSON(chave);
  const agora = new Date();

  // Atualização de um site que já é dela
  if (token) {
    if (!existente || !igual(sha256(token), existente.tokenHash)) {
      return responder(res, 403, { erro: 'token', mensagem: 'Este link de edição não vale para esse endereço.' });
    }
    existente.dados = limpar(dados);
    existente.atualizadoEm = agora.toISOString();
    await gravarJSON(chave, existente);
    return responder(res, 200, { ok: true, slug, token, expiraEm: existente.expiraEm, atualizado: true });
  }

  // Site novo
  if (existente) return responder(res, 409, { erro: 'ocupado', mensagem: 'Esse endereço já está em uso. Tente outro.' });
  const acesso = await verificarAcesso(email, codigo);
  if (!acesso.ok) {
    return responder(res, 402, { erro: 'compra', mensagem: 'Não encontramos uma compra com esse e-mail. Use o mesmo e-mail do pagamento.' });
  }
  const emailN = normalizarEmail(email) || 'mestre';
  const donoChave = `donos/${sha256(emailN)}.json`;
  const dono = (await lerJSON(donoChave)) || { sites: [] };
  if (acesso.tipo === 'compra') {
    const limite = SITES_POR_COMPRA * Math.max(1, Number(acesso.compra.quantidade || 1));
    if (dono.sites.length >= limite) {
      return responder(res, 403, { erro: 'limite', mensagem: `Sua compra dá direito a ${limite} site(s), e você já publicou. Para editar, use o link de edição que recebeu.` });
    }
  }
  const novo = novoToken();
  const site = {
    slug,
    dados: limpar(dados),
    tokenHash: sha256(novo),
    emailHash: sha256(emailN),
    criadoEm: agora.toISOString(),
    atualizadoEm: agora.toISOString(),
    expiraEm: new Date(agora.getTime() + DIAS_NO_AR * 864e5).toISOString(),
  };
  await gravarJSON(chave, site);
  dono.sites.push({ slug, criadoEm: site.criadoEm });
  await gravarJSON(donoChave, dono);
  responder(res, 200, { ok: true, slug, token: novo, expiraEm: site.expiraEm });
}

// Mantém só campos de dados (nada de HTML ou chaves estranhas no topo).
function limpar(d) {
  const permitidos = ['v', 'estilo', 'nome', 'profissao', 'nicho', 'mes', 'ano', 'whatsapp', 'instagram',
    'endereco', 'horario', 'servicos', 'dias', 'pagamento', 'regras', 'presente', 'ocultas', 'textos', 'fotos', 'logo', 'selo'];
  const out = {};
  for (const k of permitidos) if (k in d) out[k] = d[k];
  return out;
}
