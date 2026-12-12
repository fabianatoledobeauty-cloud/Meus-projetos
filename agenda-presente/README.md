# Agenda Presente — F.Tolledo Beauty & Academy

Produto: a profissional monta pelo celular um site elegante com a agenda do mês,
serviços com valores, regras, Pix e pedido pronto no WhatsApp.

- `index.html` — página de vendas
- `montar.html` — montador (8 passos) que a compradora usa
- `agenda.html` — o site da cliente (`/agenda/nome-dela`)
- `api/` — funções do Vercel (publicar, editar, upload, visitas, compra)

## Testar no computador
```
npm install
npm run dev        # http://localhost:3000
```
Sem configuração nenhuma, o modo local já libera a publicação para teste.

## Colocar no ar (Vercel)
1. Importe este repositório no Vercel com **Root Directory = `agenda-presente`**.
2. Em *Storage*, crie um **Blob store** e conecte ao projeto (isso cria `BLOB_READ_WRITE_TOKEN`).
3. Em *Settings → Environment Variables*, crie:
   - `WEBHOOK_TOKEN` — uma senha longa qualquer (protege o webhook da compra)
   - `CODIGO_MESTRE` — seu código para liberar alguém manualmente
   - `DIAS_NO_AR` — `90` (padrão)
   - `SITES_POR_COMPRA` — `1` (padrão)
   - opcional `LIBERAR_SEM_COMPRA=1` só para testes
4. Em `assets/config.js` preencha: `checkoutUrl` (link da Kiwify/Hotmart),
   `whatsappSuporte` (com DDI, ex. 5511999999999) e `pixelMeta` se tiver.
5. Na plataforma de pagamento, cadastre o webhook de compra aprovada:
   `https://SEU-DOMINIO/api/compra?token=SEU_WEBHOOK_TOKEN`
   A compradora entra no montador com o mesmo e-mail da compra.

## Imagens
As fotos de `assets/foto/` são de domínio público / CC0 (veja `assets/foto/CREDITOS.txt`),
tratadas para marsala, dourado e off-white. A logo e o monograma TF em `assets/marca/`
são da marca F.Tolledo.
