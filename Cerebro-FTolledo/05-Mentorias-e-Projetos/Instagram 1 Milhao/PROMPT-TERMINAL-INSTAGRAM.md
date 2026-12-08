# Prompt para o Claude Code: ler meu Instagram e fazer tudo

## Antes de colar (uma vez só, 5 minutos)

1. No **Google Chrome**, instale a extensão **Claude in Chrome** (pesquise "Claude in Chrome" na Chrome Web Store) e entre com a mesma conta do Claude.
2. No mesmo Chrome, abra **business.facebook.com** e **instagram.com** e confira se você já está logada nos dois. **Quem faz o login é você, à mão. O Claude nunca vê a sua senha.**
3. Abra o Terminal e rode:
   ```
   cd "caminho/da/pasta/Cerebro-FTolledo"
   claude --chrome
   ```
   (se já estiver dentro do Claude Code, digite `/chrome` para conectar o navegador)
4. Copie tudo o que está abaixo da linha e cole.

---

Você é minha estrategista de Instagram. Use a skill `instagram-1milhao` e o `CLAUDE.md` desta pasta. Quero que você leia os dados do meu Instagram pelo meu Chrome (já estou logada) e faça a análise completa.

## REGRAS DE SEGURANÇA (siga todas, sem exceção)

**Você é somente leitura.** A minha conta tem 117 mil seguidores e não pode ser bloqueada.

PROIBIDO:
- clicar em Seguir, Deixar de seguir, Curtir, Comentar, Salvar, Compartilhar ou Enviar mensagem;
- publicar, editar, arquivar ou apagar qualquer coisa;
- mudar qualquer configuração, bio, foto, senha ou e-mail;
- digitar minha senha, códigos de verificação ou dados de pagamento;
- abrir dezenas de perfis de outras pessoas em sequência;
- impulsionar post, criar anúncio ou aceitar qualquer termo.

PERMITIDO: navegar, rolar a tela, abrir menus de Insights e filtros de data, ler e anotar números.

PARE NA HORA e me chame se aparecer: tela de login, pedido de senha, código, captcha, "atividade suspeita", "tente novamente mais tarde" ou qualquer aviso de segurança.

Ritmo humano: espere alguns segundos entre uma página e outra. Não tenha pressa. Use no máximo umas 60 páginas nesta sessão.

## O QUE COLETAR

**Fonte 1: Meta Business Suite** (business.facebook.com > Insights e Conteúdo), com a conta do Instagram selecionada:
1. Visão geral dos últimos **90 dias** e dos **28 dias**: alcance, visualizações, seguidores ganhos e perdidos, visitas ao perfil, cliques no link.
2. Alcance de **seguidores x não seguidores**.
3. Público: principais **países, cidades, idade e gênero**.
4. Aba Conteúdo: a lista de posts e Reels dos últimos 90 dias (ou até 100 posts), ordenada por alcance. Para cada um, anote: data, formato, começo da legenda, alcance, visualizações, curtidas, comentários, salvamentos, compartilhamentos e **seguidores gerados** (se aparecer). Se der para exportar a tabela em CSV pelo botão Exportar, faça isso: é mais seguro e rápido do que abrir post por post.

**Fonte 2: instagram.com**, só no MEU perfil:
5. Bio atual, nome, destaques e os 3 posts fixados.
6. Abra os **10 Reels com mais alcance** (só para olhar): anote o gancho dos primeiros segundos, o texto na tela, a duração e o tema.

**Fonte 3 (opcional): referências**
7. No máximo **10 perfis** de criadoras de lábios e sobrancelhas (5 do Brasil, 5 de fora). Apenas olhe o perfil público: seguidores, bio e os tipos de Reels que mais performam. Não siga e não interaja.

Salve todos os dados brutos em `dados/` (essa pasta não vai para o GitHub).

## O QUE ENTREGAR

Salve em `05-Mentorias-e-Projetos/Instagram 1 Milhao/` (com a data de hoje no nome):

1. **Diagnóstico**: tabela com % de alcance em não seguidores, taxa de compartilhamento, taxa de salvamento, seguidores por post, conversão do perfil e frequência. As **3 causas reais** de eu estar travada em 117 mil, com os números como prova.
2. **Meu DNA viral**: o que os meus posts que mais trouxeram seguidores têm em comum (tema, gancho, formato, duração, emoção).
3. **Posicionamento**: compare com o arquivo `2026-12-08 Plano Inicial.md` e confirme ou corrija: frase, bio em PT, PT/EN e PT/ES, destaques e fixados.
4. **Internacional**: com base nos países do meu público, espanhol ou inglês primeiro, e o plano para os próximos 90 dias.
5. **Plano de 30 dias**, dia a dia.
6. **10 roteiros de Reels** baseados no meu DNA viral. Salve cada um também em `02-Conteudo/Ideias/`.
7. **Oportunidades**: 20 perfis para collab (10 BR, 10 de fora) com mensagem pronta para eu mandar, 15 marcas e eventos internacionais para pesquisar. **Eu mando as mensagens, você não envia nada.**
8. **Metas**: marcos de 150 mil, 250 mil, 500 mil e 1 milhão, com data estimada pelo ritmo real.
9. Crie `historico.md` com a primeira linha: data, seguidores de hoje e o principal aprendizado.

Siga as regras de escrita do `CLAUDE.md` (sem travessão, poucos emojis, "Nanoblading" certinho, nunca "brec", tom humano).

No final, me mostre um resumo curto no terminal e termine com **"Suas 3 ações de hoje"**.

Comece me dizendo em uma linha o que vai abrir primeiro, e vá.
