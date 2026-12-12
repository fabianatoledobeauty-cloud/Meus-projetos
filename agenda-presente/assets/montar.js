// Montador da Agenda Presente: perguntas em etapas + pré-visualização ao vivo.
(function () {
  const A = window.ART, G = window.AGENDA, $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = G.esc;
  const CHAVE = 'ap:rascunho', CHAVE_PUB = 'ap:publicado';
  const hoje = new Date();

  function estadoInicial() {
    const mes = hoje.getDate() > 22 ? (hoje.getMonth() + 1) % 12 : hoje.getMonth();
    const ano = hoje.getDate() > 22 && hoje.getMonth() === 11 ? hoje.getFullYear() + 1 : hoje.getFullYear();
    return {
      v: 1, estilo: 'classico', nome: '', profissao: '', nicho: '', mes, ano,
      whatsapp: '', instagram: '', endereco: '', horario: 'Segunda a sábado, das 9h às 19h',
      servicos: null, dias: {}, pagamento: { pix: true, cartao: true, dinheiro: true, pixChave: '', pixNome: '', sinal: 'R$ 50,00', obs: 'O restante é pago no dia do atendimento.' },
      regras: G.regrasPadrao(), presente: 'Quem agenda em dezembro ganha 10% de desconto no primeiro atendimento de janeiro.',
      ocultas: [], textos: {}, fotos: {}, logo: '',
    };
  }

  let S = carregar() || estadoInicial();
  let pub = JSON.parse(localStorage.getItem(CHAVE_PUB) || 'null');
  let etapa = 0;
  let frameOk = false;

  function carregar() { try { return JSON.parse(localStorage.getItem(CHAVE)); } catch { return null; } }
  let tSalvar;
  function salvar() {
    clearTimeout(tSalvar);
    tSalvar = setTimeout(() => {
      try { localStorage.setItem(CHAVE, JSON.stringify(S)); $('#salvo').textContent = 'Rascunho salvo ✓'; } catch { $('#salvo').textContent = 'Fotos grandes demais para o rascunho'; }
    }, 300);
    previa();
  }
  const toast = (m) => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2600); };

  // caminho "a.b.0.c"
  function pegar(caminho) { return caminho.split('.').reduce((o, k) => (o == null ? o : o[k]), S); }
  function por(caminho, valor) {
    const ks = caminho.split('.'); let o = S;
    ks.slice(0, -1).forEach((k, i) => { if (o[k] == null) o[k] = /^\d+$/.test(ks[i + 1]) ? [] : {}; o = o[k]; });
    o[ks.at(-1)] = valor;
  }

  // ---------- Pré-visualização ----------
  const frame = $('#frame');
  let tPrev, irPara = null;
  function dadosPrevia() {
    const d = JSON.parse(JSON.stringify(S));
    if (!d.nome) d.nome = 'Seu Nome';
    if (!d.servicos) d.servicos = window.NICHOS[d.nicho || 'outra'].servicos;
    return d;
  }
  function previa(alvo) {
    if (alvo) irPara = alvo;
    clearTimeout(tPrev);
    tPrev = setTimeout(() => {
      if (!frameOk) return;
      frame.contentWindow.postMessage({ tipo: 'dados', dados: dadosPrevia(), irPara }, location.origin);
      irPara = null;
    }, 140);
  }
  window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || !e.data) return;
    if (e.data.tipo === 'pronto') { frameOk = true; previa(); }
    if (e.data.tipo === 'edit') {
      const { k, v } = e.data;
      if (k.startsWith('@')) {
        const c = k.slice(1);
        if (c.startsWith('servicos.') && !S.servicos) S.servicos = JSON.parse(JSON.stringify(window.NICHOS[S.nicho || 'outra'].servicos));
        por(c, v);
        const inp = $(`[data-b="${c}"]`); if (inp && document.activeElement !== inp) inp.value = v;
      } else S.textos[k] = v;
      clearTimeout(tSalvar);
      tSalvar = setTimeout(() => { localStorage.setItem(CHAVE, JSON.stringify(S)); $('#salvo').textContent = 'Rascunho salvo ✓'; }, 400);
    }
  });

  // ---------- Etapas ----------
  const ETAPAS = [
    { rot: 'Estilo', sec: 'capa', html: etapaEstilo },
    { rot: 'Sobre você', sec: 'boas-vindas', html: etapaSobre },
    { rot: 'Contato', sec: 'informacoes', html: etapaContato },
    { rot: 'Dias', sec: 'datas', html: etapaDias },
    { rot: 'Serviços', sec: 'servicos', html: etapaServicos },
    { rot: 'Pagamento', sec: 'pagamento', html: etapaPagamento },
    { rot: 'Detalhes', sec: 'regras', html: etapaDetalhes },
    { rot: 'Publicar', sec: 'capa', html: etapaPublicar },
  ];

  function desenharEtapas() {
    $('#etapas').innerHTML = ETAPAS.map((e, i) => `<button type="button" class="etapa${i === etapa ? ' on' : ''}${i < etapa ? ' feita' : ''}" data-ir="${i}"><b>${i < etapa ? '✓' : i + 1}</b>${e.rot}</button>`).join('');
    const on = $('.etapa.on'); on && on.scrollIntoView({ inline: 'center', block: 'nearest' });
  }
  function ir(i) {
    etapa = Math.max(0, Math.min(ETAPAS.length - 1, i));
    desenharEtapas(); desenhar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    previa(ETAPAS[etapa].sec);
  }
  function desenhar() {
    const e = ETAPAS[etapa];
    const nav = etapa < ETAPAS.length - 1
      ? `<div class="navegar">${etapa > 0 ? '<button type="button" class="btn btn-sec" data-voltar>Voltar</button>' : ''}<button type="button" class="btn btn-prim" data-avancar>Continuar ${A.icone('seta')}</button></div>`
      : '';
    $('#painel').innerHTML = `<div class="passo">${e.html()}${nav}</div>`;
    e.depois && e.depois();
    if (etapa === 0) montarMiniaturas();
    if (etapa === ETAPAS.length - 1) depoisPublicar();
  }

  // 1. Estilo
  function etapaEstilo() {
    return `<h1>Escolha o estilo da sua agenda</h1>
      <p class="desc">Você pode trocar depois sem perder nada do que preencheu.</p>
      <div class="estilos">${Object.entries(window.ESTILOS).map(([k, e]) => `
        <button type="button" class="estilo${S.estilo === k ? ' on' : ''}" data-estilo="${k}">
          <div class="mini" data-mini="${k}"></div>
          <div class="rot"><b>${e.rotulo}</b><small>${e.descricao}</small></div>
        </button>`).join('')}</div>`;
  }
  function montarMiniaturas() {
    $$('[data-mini]').forEach((el) => {
      el.innerHTML = `<iframe src="/agenda.html?demo=1&estilo=${el.dataset.mini}&nicho=${S.nicho || 'cilios'}" loading="lazy" tabindex="-1" title=""></iframe>`;
    });
  }

  // 2. Sobre
  function etapaSobre() {
    const nichos = Object.entries(window.NICHOS).map(([k, n]) => `<button type="button" class="chip${S.nicho === k ? ' on' : ''}" data-nicho="${k}">${A.icone(n.icone)}${n.rotulo}</button>`).join('');
    return `<h1>Sobre você</h1>
      <p class="desc">É assim que a sua cliente vai ver o seu nome no site.</p>
      <div class="bloco">
        <label class="campo"><span>Seu nome ou do seu estúdio</span><input class="inp" data-b="nome" value="${esc(S.nome)}" placeholder="Ex.: Marina Duarte" maxlength="40"></label>
        <h3>Sua área</h3>
        <div class="chips">${nichos}</div>
        <p class="dica" style="margin-top:10px">Ao escolher, o site já vem com serviços de exemplo e os ícones da sua área. Você troca tudo depois.</p>
        <label class="campo"><span>Como você quer aparecer</span><input class="inp" data-b="profissao" value="${esc(S.profissao)}" placeholder="Ex.: Lash Designer" maxlength="40"></label>
      </div>
      <div class="bloco">
        <h3>Fotos <small>(opcional)</small></h3>
        <p class="dica">Sua logo aparece no topo. A foto de capa entra na capa do site. As fotos de trabalho viram uma galeria com moldura.</p>
        <div class="fotos">
          ${caixaFoto('logo', 'Logo')}${caixaFoto('fotos.capa', 'Foto de capa')}${caixaFoto('fotos.t1', 'Trabalho 1')}${caixaFoto('fotos.t2', 'Trabalho 2')}${caixaFoto('fotos.t3', 'Trabalho 3')}
        </div>
      </div>`;
  }
  function caixaFoto(caminho, rot) {
    const v = pegar(caminho);
    return `<div class="foto">${v ? `<img src="${esc(v)}" alt=""><button type="button" class="tirar" data-tirar="${caminho}" aria-label="Remover">✕</button>` : `${A.icone('camera')}<span>${rot}</span>`}
      <input type="file" accept="image/*" data-foto="${caminho}" aria-label="${rot}"></div>`;
  }

  // 3. Contato
  function etapaContato() {
    return `<h1>Contato e local</h1>
      <p class="desc">Os pedidos de horário chegam prontos neste WhatsApp.</p>
      <div class="bloco">
        <label class="campo"><span>WhatsApp com DDD</span><input class="inp" data-b="whatsapp" value="${esc(S.whatsapp)}" inputmode="tel" placeholder="(11) 99999-9999"></label>
        <label class="campo"><span>Instagram <small>(opcional)</small></span><input class="inp" data-b="instagram" value="${esc(S.instagram)}" placeholder="@seuperfil"></label>
        <label class="campo"><span>Endereço do atendimento <small>(opcional)</small></span><input class="inp" data-b="endereco" value="${esc(S.endereco)}" placeholder="Rua, número · bairro"></label>
        <label class="campo"><span>Dias e horários de atendimento</span><input class="inp" data-b="horario" value="${esc(S.horario)}" placeholder="Segunda a sábado, das 9h às 19h"></label>
      </div>`;
  }

  // 4. Dias
  const CICLO = ['livre', 'poucas', 'esgotado', 'fechado', 'especial'];
  const CURTO = { livre: 'livre', poucas: 'poucas', esgotado: 'esgot.', fechado: 'fech.', especial: 'espec.' };
  function etapaDias() {
    const opcoes = [];
    for (let i = 0; i < 4; i++) {
      const m = (hoje.getMonth() + i) % 12, a = hoje.getFullYear() + Math.floor((hoje.getMonth() + i) / 12);
      opcoes.push(`<option value="${m}-${a}" ${S.mes === m && S.ano === a ? 'selected' : ''}>${G.MESES[m]} de ${a}</option>`);
    }
    const prim = new Date(S.ano, S.mes, 1).getDay(), total = new Date(S.ano, S.mes + 1, 0).getDate();
    let grade = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((x) => `<span class="sem">${x}</span>`).join('');
    for (let i = 0; i < prim; i++) grade += '<span></span>';
    for (let n = 1; n <= total; n++) {
      const st = (S.dias[n] || {}).s || 'livre';
      grade += `<button type="button" class="s-${st}" data-dia="${n}">${n}<small>${CURTO[st]}</small></button>`;
    }
    const especiais = Object.entries(S.dias).filter(([, v]) => v.s === 'especial')
      .map(([n, v]) => `<div class="especial-linha"><b>Dia ${n}</b><input class="inp" data-b="dias.${n}.h" value="${esc(v.h || '')}" placeholder="Ex.: 8h às 14h"></div>`).join('');
    return `<h1>Seus dias de ${G.MESES[S.mes].toLowerCase()}</h1>
      <p class="desc">Toque num dia para trocar a situação: livre → poucas vagas → esgotado → sem atendimento → horário especial.</p>
      <div class="bloco">
        <label class="campo"><span>Mês da agenda</span><select class="inp" id="mesAno">${opcoes.join('')}</select></label>
        <div class="cal-ed">${grade}</div>
        <div class="legenda-ed"><span>Livre</span><span class="l-poucas">Poucas vagas</span><span class="l-esgotado">Esgotado</span><span class="l-fechado">Sem atendimento</span><span class="l-especial">Horário especial</span></div>
        <div class="acoes-rap">
          <button type="button" data-rapido="0">Fechar domingos</button>
          <button type="button" data-rapido="1">Fechar segundas</button>
          ${S.mes === 11 ? '<button type="button" data-rapido="natal">Véspera de Natal e Ano-Novo especiais</button>' : ''}
          <button type="button" data-rapido="limpar">Deixar tudo livre</button>
        </div>
      </div>
      ${especiais ? `<div class="bloco"><h3>Horários especiais</h3>${especiais}</div>` : ''}`;
  }

  // 5. Serviços
  function servicosAtuais() {
    if (!S.servicos) S.servicos = JSON.parse(JSON.stringify(window.NICHOS[S.nicho || 'outra'].servicos));
    return S.servicos;
  }
  function etapaServicos() {
    const lista = servicosAtuais();
    return `<h1>Serviços e valores</h1>
      <p class="desc">A cliente já chega sabendo quanto custa. Use o grupo para separar, por exemplo, “Extensão” e “Manutenção”.</p>
      ${lista.map((s, i) => `
        <div class="srv-ed">
          <div class="srv-ed-topo"><span class="num">${i + 1}</span>
            <input class="inp" data-b="servicos.${i}.nome" value="${esc(s.nome)}" placeholder="Nome do serviço">
            <button type="button" class="mini-btn" data-mover="${i}:-1" aria-label="Subir">${A.icone('cima')}</button>
            <button type="button" class="mini-btn" data-mover="${i}:1" aria-label="Descer">${A.icone('baixo')}</button>
            <button type="button" class="mini-btn perigo" data-apagar="${i}" aria-label="Apagar">${A.icone('lixo')}</button>
          </div>
          <div class="linha3">
            <input class="inp" data-b="servicos.${i}.preco" data-num value="${s.preco ?? ''}" inputmode="decimal" placeholder="Preço (R$)">
            <input class="inp" data-b="servicos.${i}.duracao" value="${esc(s.duracao || '')}" placeholder="Duração">
            <input class="inp" data-b="servicos.${i}.precoRotulo" value="${esc(s.precoRotulo || '')}" placeholder="a partir de" list="rotulos">
          </div>
          <input class="inp" data-b="servicos.${i}.grupo" value="${esc(s.grupo || '')}" placeholder="Grupo (opcional)" style="margin-bottom:8px">
          <textarea class="inp" data-b="servicos.${i}.detalhe" rows="2" placeholder="Descrição curta">${esc(s.detalhe || '')}</textarea>
        </div>`).join('')}
      <datalist id="rotulos"><option value="a partir de"><option value="por unha"><option value="gratuita"><option value="cada"><option value="adicional"></datalist>
      <button type="button" class="add" data-add-srv>${A.icone('mais')}Adicionar serviço</button>
      ${S.nicho ? `<p class="dica" style="margin-top:14px"><button type="button" class="link-dono" data-exemplos>Voltar para os serviços de exemplo de ${window.NICHOS[S.nicho].rotulo}</button></p>` : ''}`;
  }

  // 6. Pagamento
  function etapaPagamento() {
    const p = S.pagamento;
    return `<h1>Pagamento</h1>
      <p class="desc">A chave Pix aparece com um botão de copiar, para a cliente pagar o sinal em segundos.</p>
      <div class="bloco">
        <h3>Formas que você aceita</h3>
        <label class="toggle">Pix<input type="checkbox" data-b="pagamento.pix" ${p.pix ? 'checked' : ''}></label>
        <label class="toggle">Cartão<input type="checkbox" data-b="pagamento.cartao" ${p.cartao ? 'checked' : ''}></label>
        <label class="toggle">Dinheiro<input type="checkbox" data-b="pagamento.dinheiro" ${p.dinheiro ? 'checked' : ''}></label>
      </div>
      <div class="bloco">
        <label class="campo"><span>Chave Pix</span><input class="inp" data-b="pagamento.pixChave" value="${esc(p.pixChave)}" placeholder="CPF, celular, e-mail ou chave aleatória"></label>
        <label class="campo"><span>Nome que aparece no Pix <small>(ajuda a cliente a conferir)</small></span><input class="inp" data-b="pagamento.pixNome" value="${esc(p.pixNome)}"></label>
        <label class="campo"><span>Valor do sinal <small>(deixe vazio se não cobra)</small></span><input class="inp" data-b="pagamento.sinal" value="${esc(p.sinal)}" placeholder="R$ 50,00"></label>
        <label class="campo"><span>Observação</span><input class="inp" data-b="pagamento.obs" value="${esc(p.obs)}"></label>
      </div>`;
  }

  // 7. Detalhes
  const NOMES_SEC = { 'boas-vindas': 'Boas-vindas', informacoes: 'Informações importantes', guia: 'Guia de agendamento', regras: 'Regras de atendimento', datas: 'Datas e horários', servicos: 'Serviços e valores', pagamento: 'Formas de pagamento', obrigada: 'Agradecimento e presente' };
  function etapaDetalhes() {
    return `<h1>Regras, presente e seções</h1>
      <p class="desc">Escreva do seu jeito. Qualquer outro texto do site você muda tocando em cima dele na pré-visualização.</p>
      <div class="bloco">
        <h3>Regras de atendimento</h3>
        ${S.regras.map((r, i) => `
          <div class="srv-ed">
            <div class="srv-ed-topo"><span class="num">${i + 1}</span><input class="inp" data-b="regras.${i}.titulo" value="${esc(r.titulo)}">
              <button type="button" class="mini-btn perigo" data-apagar-regra="${i}" aria-label="Apagar">${A.icone('lixo')}</button></div>
            <textarea class="inp" data-b="regras.${i}.texto" rows="2">${esc(r.texto)}</textarea>
          </div>`).join('')}
        <button type="button" class="add" data-add-regra>${A.icone('mais')}Adicionar regra</button>
      </div>
      <div class="bloco">
        <h3>Um presente para a cliente</h3>
        <textarea class="inp" data-b="presente" rows="3">${esc(S.presente)}</textarea>
        <p class="dica" style="margin:8px 0 0">Ideia: um desconto para janeiro faz a cliente já sair com o próximo horário na cabeça.</p>
      </div>
      <div class="bloco">
        <h3>Mostrar no site</h3>
        ${Object.entries(NOMES_SEC).map(([k, r]) => `<label class="toggle">${r}<input type="checkbox" data-secao="${k}" ${S.ocultas.includes(k) ? '' : 'checked'}></label>`).join('')}
      </div>`;
  }

  // 8. Publicar
  function sugestaoSlug() {
    return (S.nome || 'minha-agenda').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'minha-agenda';
  }
  function etapaPublicar() {
    const faltas = [];
    if (!S.nome) faltas.push('seu nome');
    if (!S.whatsapp || S.whatsapp.replace(/\D/g, '').length < 10) faltas.push('o WhatsApp com DDD');
    if (pub && pub.slug) return telaSucesso();
    return `<h1>Publicar meu site</h1>
      <p class="desc">Escolha o endereço que você vai mandar para as clientes e colocar na bio.</p>
      ${faltas.length ? `<div class="alerta-ed">Antes de publicar, preencha ${faltas.join(' e ')}.</div>` : ''}
      <div class="bloco">
        <label class="campo"><span>Endereço do seu site</span>
          <div class="endereco"><span>${location.host}/agenda/</span><input id="slug" value="${esc(sugestaoSlug())}" maxlength="40" autocapitalize="off" autocomplete="off" spellcheck="false"></div></label>
        <label class="campo"><span>E-mail usado na compra</span><input class="inp" id="email" type="email" inputmode="email" autocomplete="email" placeholder="voce@email.com"></label>
        <div id="campoCodigo" hidden><label class="campo"><span>Código de acesso</span><input class="inp" id="codigo" autocomplete="off"></label></div>
        <button type="button" class="link-dono" id="mostrarCodigo">Tenho um código de acesso</button>
        <p class="msg-erro" id="erroPub" hidden></p>
      </div>
      <div class="navegar">
        <button type="button" class="btn btn-sec" data-voltar>Voltar</button>
        <button type="button" class="btn btn-prim" id="publicar" ${faltas.length ? 'disabled' : ''}>${A.icone('brilho')}Publicar agora</button>
      </div>`;
  }

  function linkSite() { return pub.url || `${location.origin}/agenda/${pub.slug}`; }
  function telaSucesso() {
    const url = linkSite();
    const modelos = mensagensProntas(url);
    return `<div class="sucesso">
      <div class="selo-ok">${A.selo({ emblema: 'coracao', w: 90 })}</div>
      <h1>Seu site está no ar!</h1>
      <p class="desc">Mande o link para as clientes, coloque na bio e deixe a agenda responder por você.</p>
      <div class="link-pub"><a href="${esc(url)}" target="_blank" rel="noopener">${esc(url.replace(/^https?:\/\//, ''))}</a><button type="button" class="btn btn-prim" style="flex:none;padding:10px 16px" data-copiar="${esc(url)}">${A.icone('copiar')}Copiar</button></div>
      <div class="grade-acoes">
        <a class="btn btn-sec" href="https://wa.me/?text=${encodeURIComponent(modelos[1].texto)}" target="_blank" rel="noopener">${A.icone('whatsapp')}Enviar</a>
        <a class="btn btn-sec" href="${esc(url)}" target="_blank" rel="noopener">${A.icone('olhoAberto')}Abrir site</a>
      </div>
      ${pub.semServidor ? `<div class="alerta-ed">Este link guarda os dados no próprio endereço, por isso é longo. Quando o armazenamento estiver ligado, publique de novo para ganhar o endereço curto e o contador de visitas.</div>` : `
      <div class="bloco" style="margin-top:14px"><div class="estat">${A.icone('grafico')}<b id="visitas">–</b> clientes abriram o seu site</div></div>`}
      <div class="qr"><canvas id="qr"></canvas><button type="button" class="btn btn-sec" id="baixarQR">${A.icone('qr')}Baixar QR code</button><small style="color:var(--muted)">Imprima e deixe no balcão do estúdio.</small></div>
      ${pub.token ? `<div class="alerta-ed"><b>Guarde o seu link de edição.</b> Com ele você muda o site de qualquer celular:<br><button type="button" class="link-dono" data-copiar="${esc(`${location.origin}/montar?editar=${pub.slug}&t=${pub.token}`)}">Copiar link de edição</button></div>` : ''}
      <h3 style="text-align:left;margin:22px 0 10px;font-family:var(--serif);font-size:24px;color:var(--wine)">Mensagens prontas para divulgar</h3>
      ${modelos.map((m) => `<div class="modelo"><h4>${m.titulo}<button type="button" data-copiar="${esc(m.texto)}">Copiar</button></h4><p>${esc(m.texto)}</p></div>`).join('')}
      <div class="navegar"><button type="button" class="btn btn-sec" data-ir="1">Continuar editando</button>${pub.token ? '<button type="button" class="btn btn-prim" id="atualizar">Salvar alterações no site</button>' : ''}</div>
    </div>`;
  }
  function mensagensProntas(url) {
    const mes = G.MESES[S.mes].toLowerCase();
    return [
      { titulo: 'Status e stories', texto: `Minha agenda de ${mes} está no ar ✨\nDias livres, serviços e valores num lugar só. Escolha o seu horário e me peça pelo WhatsApp:\n${url}` },
      { titulo: 'Lista de transmissão', texto: `Oi, linda! ${G.MESES[S.mes]} chegou e eu sei como a agenda aperta 💛\nPara facilitar, montei um site com os meus dias livres, serviços e valores. É só escolher e tocar em “Pedir meu horário”:\n${url}\n\nOs horários mais perto das festas costumam acabar primeiro.` },
      { titulo: 'Bio do Instagram', texto: `📅 Agenda de ${mes} aberta · peça seu horário ↓\n${url}` },
      { titulo: 'Resposta rápida do WhatsApp', texto: `Oi! Tudo o que você precisa está aqui: dias livres, valores e como reservar 👉 ${url}\nEscolha o seu e me mande pelo próprio site, que eu confirmo rapidinho.` },
    ];
  }

  function depoisPublicar() {
    const b = $('#publicar');
    if (b) {
      $('#mostrarCodigo').onclick = () => { $('#campoCodigo').hidden = false; $('#mostrarCodigo').hidden = true; };
      b.onclick = publicar;
    }
    if ($('#qr')) desenharQR(linkSite());
    if ($('#visitas')) fetch(`/api/visita?slug=${pub.slug}`).then((r) => r.json()).then((v) => { $('#visitas').textContent = v.total ?? 0; }).catch(() => {});
    const at = $('#atualizar'); if (at) at.onclick = atualizar;
    const bq = $('#baixarQR'); if (bq) bq.onclick = () => { const a = document.createElement('a'); a.download = `qrcode-${pub.slug || 'agenda'}.png`; a.href = $('#qr').toDataURL('image/png'); a.click(); };
  }

  function desenharQR(url) {
    const qr = qrcode(0, 'M'); qr.addData(url); qr.make();
    const n = qr.getModuleCount(), tam = 12, margem = 4, c = $('#qr');
    c.width = c.height = (n + margem * 2) * tam;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#2b1a1d';
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (qr.isDark(r, k)) ctx.fillRect((k + margem) * tam, (r + margem) * tam, tam, tam);
  }

  async function publicar() {
    const erro = $('#erroPub'); erro.hidden = true;
    const slug = $('#slug').value.trim().toLowerCase();
    const email = $('#email').value.trim(); const codigo = ($('#codigo') || {}).value || '';
    if (!/^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/.test(slug)) { erro.textContent = 'Use de 3 a 40 letras minúsculas, números e hífen, sem espaço.'; erro.hidden = false; return; }
    if (!email && !codigo) { erro.textContent = 'Informe o e-mail que você usou na compra.'; erro.hidden = false; return; }
    const b = $('#publicar'); b.disabled = true; b.textContent = 'Publicando…';
    try {
      const r = await fetch('/api/publicar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug, email, codigo, dados: dadosPrevia() }) });
      const j = await r.json().catch(() => ({}));
      if (r.status === 503 && j.erro === 'armazenamento') return publicarSemServidor();
      if (!r.ok) throw new Error(j.mensagem || 'Não foi possível publicar agora.');
      pub = { slug: j.slug, token: j.token, expiraEm: j.expiraEm };
      localStorage.setItem(CHAVE_PUB, JSON.stringify(pub));
      desenhar(); toast('Site publicado!');
    } catch (e) {
      erro.textContent = e.message; erro.hidden = false; b.disabled = false; b.innerHTML = `${A.icone('brilho')}Publicar agora`;
    }
  }

  async function publicarSemServidor() {
    const bytes = new TextEncoder().encode(JSON.stringify(dadosPrevia()));
    const comp = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
    let bin = ''; comp.forEach((x) => { bin += String.fromCharCode(x); });
    const hash = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    pub = { slug: '', url: `${location.origin}/agenda.html#d=${hash}`, semServidor: true };
    localStorage.setItem(CHAVE_PUB, JSON.stringify(pub));
    desenhar();
  }

  async function atualizar() {
    const b = $('#atualizar'); b.disabled = true; b.textContent = 'Salvando…';
    try {
      const r = await fetch('/api/publicar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: pub.slug, token: pub.token, dados: dadosPrevia() }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.mensagem || 'Não foi possível salvar.');
      toast('Site atualizado! Pode levar até 1 minuto para aparecer.');
    } catch (e) { toast(e.message); }
    b.disabled = false; b.textContent = 'Salvar alterações no site';
  }

  // ---------- Fotos ----------
  function reduzir(arquivo, max, png) {
    return new Promise((ok, falha) => {
      const img = new Image();
      img.onload = () => {
        const esc2 = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * esc2); c.height = Math.round(img.height * esc2);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        ok(c.toDataURL(png ? 'image/png' : 'image/jpeg', .85)); URL.revokeObjectURL(img.src);
      };
      img.onerror = falha; img.src = URL.createObjectURL(arquivo);
    });
  }
  async function enviarFoto(caminho, arquivo) {
    const logo = caminho === 'logo';
    toast('Enviando foto…');
    try {
      const dataUrl = await reduzir(arquivo, logo ? 600 : 1400, logo && arquivo.type === 'image/png');
      const r = await fetch('/api/upload', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ imagem: dataUrl }) });
      if (!r.ok) throw new Error(r.status === 503 ? 'As fotos ficam disponíveis quando o armazenamento estiver ligado.' : 'Não foi possível enviar a foto.');
      const { url } = await r.json();
      por(caminho, url); salvar(); desenhar(); toast('Foto adicionada ✓');
    } catch (e) { toast(e.message); }
  }

  // ---------- Eventos ----------
  document.addEventListener('input', (e) => {
    const el = e.target.closest('[data-b]');
    if (!el) return;
    let v = el.type === 'checkbox' ? el.checked : el.value;
    if ('num' in el.dataset) { v = v === '' ? 0 : Number(String(v).replace(/[^\d,.]/g, '').replace(/\.(?=\d{3}\b)/g, '').replace(',', '.')) || 0; }
    if (el.dataset.b.startsWith('servicos.')) servicosAtuais();
    por(el.dataset.b, v);
    salvar();
  });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.id === 'mesAno') { const [m, a] = t.value.split('-').map(Number); S.mes = m; S.ano = a; S.dias = {}; salvar(); desenhar(); }
    if (t.dataset.foto && t.files[0]) enviarFoto(t.dataset.foto, t.files[0]);
    if (t.dataset.secao) {
      const k = t.dataset.secao; S.ocultas = S.ocultas.filter((x) => x !== k); if (!t.checked) S.ocultas.push(k);
      salvar(); previa(k);
    }
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button, a');
    if (!b) return;
    const ds = b.dataset;
    if ('avancar' in ds) ir(etapa + 1);
    else if ('voltar' in ds) ir(etapa - 1);
    else if (ds.ir) ir(Number(ds.ir));
    else if (ds.estilo) { S.estilo = ds.estilo; $$('.estilo').forEach((x) => x.classList.toggle('on', x === b)); salvar(); previa('capa'); }
    else if (ds.nicho) {
      const mudou = S.nicho !== ds.nicho; S.nicho = ds.nicho;
      if (mudou) { S.profissao = window.NICHOS[ds.nicho].profissao; S.servicos = null; }
      salvar(); desenhar();
    } else if (ds.tirar) { por(ds.tirar, ''); salvar(); desenhar(); }
    else if (ds.dia) {
      const n = ds.dia, atual = (S.dias[n] || {}).s || 'livre', prox = CICLO[(CICLO.indexOf(atual) + 1) % CICLO.length];
      if (prox === 'livre') delete S.dias[n]; else S.dias[n] = Object.assign({}, S.dias[n], { s: prox });
      salvar(); desenhar(); previa('datas');
    } else if (ds.rapido) {
      const total = new Date(S.ano, S.mes + 1, 0).getDate();
      if (ds.rapido === 'limpar') S.dias = {};
      else if (ds.rapido === 'natal') { S.dias[24] = { s: 'especial', h: '8h às 14h' }; S.dias[31] = { s: 'especial', h: '8h às 13h' }; S.dias[25] = { s: 'fechado' }; }
      else for (let n = 1; n <= total; n++) if (new Date(S.ano, S.mes, n).getDay() === Number(ds.rapido)) S.dias[n] = { s: 'fechado' };
      salvar(); desenhar(); previa('datas');
    } else if (ds.mover) {
      const [i, d] = ds.mover.split(':').map(Number), l = servicosAtuais(), j = i + d;
      if (j >= 0 && j < l.length) { [l[i], l[j]] = [l[j], l[i]]; salvar(); desenhar(); }
    } else if (ds.apagar) { servicosAtuais().splice(Number(ds.apagar), 1); salvar(); desenhar(); }
    else if ('addSrv' in ds) {
      const l = servicosAtuais(); l.push({ grupo: (l.at(-1) || {}).grupo || '', nome: 'Novo serviço', preco: 0, duracao: '', detalhe: '' });
      salvar(); desenhar(); setTimeout(() => { const ins = $$('.srv-ed'); ins.at(-1).scrollIntoView({ behavior: 'smooth', block: 'center' }); ins.at(-1).querySelector('input').select(); }, 50);
    } else if ('exemplos' in ds) { S.servicos = null; salvar(); desenhar(); }
    else if ('addRegra' in ds) { S.regras.push({ titulo: 'Nova regra', texto: '' }); salvar(); desenhar(); }
    else if (ds.apagarRegra) { S.regras.splice(Number(ds.apagarRegra), 1); salvar(); desenhar(); }
    else if (ds.copiar) {
      const ok = () => toast('Copiado!');
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(ds.copiar).then(ok);
      else { const t = document.createElement('textarea'); t.value = ds.copiar; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); ok(); }
    }
  });
  $('#btnVer').onclick = () => { $('#previa').classList.add('aberta'); previa(ETAPAS[etapa].sec); };
  $('#fecharPrevia').onclick = () => $('#previa').classList.remove('aberta');

  // ---------- Início ----------
  (async function iniciar() {
    const q = new URLSearchParams(location.search);
    if (q.get('editar') && q.get('t')) {
      try {
        const r = await fetch(`/api/site?slug=${encodeURIComponent(q.get('editar'))}&t=${encodeURIComponent(q.get('t'))}`);
        const j = await r.json();
        if (j.podeEditar) {
          S = Object.assign(estadoInicial(), j.dados);
          pub = { slug: j.slug, token: q.get('t'), expiraEm: j.expiraEm };
          localStorage.setItem(CHAVE, JSON.stringify(S)); localStorage.setItem(CHAVE_PUB, JSON.stringify(pub));
          history.replaceState(null, '', '/montar');
          etapa = ETAPAS.length - 1;
          toast('Seu site foi carregado para edição');
        } else toast('Este link de edição não é válido.');
      } catch { toast('Não foi possível carregar o site.'); }
    }
    desenharEtapas(); desenhar(); previa();
  })();
})();
