import { lerCorpo, responder, gravarArquivo, armazenamentoDisponivel, novoToken } from './_lib.js';

// POST { imagem: "data:image/jpeg;base64,..." } -> { url }
// O montador já reduz a foto no celular antes de enviar (até ~1400px).
export default async function handler(req, res) {
  if (req.method !== 'POST') return responder(res, 405, { erro: 'Use POST.' });
  if (!armazenamentoDisponivel()) return responder(res, 503, { erro: 'armazenamento' });
  const { imagem } = await lerCorpo(req);
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(imagem || ''));
  if (!m) return responder(res, 400, { erro: 'Envie uma imagem JPG, PNG ou WEBP.' });
  const buf = Buffer.from(m[2], 'base64');
  if (buf.length > 2_500_000) return responder(res, 413, { erro: 'Imagem grande demais.' });
  const ext = m[1].split('/')[1].replace('jpeg', 'jpg');
  const url = await gravarArquivo(`fotos/${novoToken().slice(0, 12)}.${ext}`, buf, m[1]);
  responder(res, 200, { url });
}
