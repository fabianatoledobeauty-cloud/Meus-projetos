// Renderizador do site da profissional. Usado no site publicado, na
// demonstração da página de vendas e na pré-visualização do montador.
(function () {
  const A = window.ART;
  const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  const SEMANA = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const STATUS = {
    livre: 'Livre', poucas: 'Poucas vagas', esgotado: 'Esgotado', fechado: 'Sem atendimento', especial: 'Horário especial',
  };
  const SECOES = [
    ['boas-vindas', 'Boas-vindas', 'coracao'], ['informacoes', 'Informações', 'alerta'], ['guia', 'Como agendar', 'lista'],
    ['regras', 'Regras de atendimento', 'check'], ['datas', 'Datas e horários', 'calendario'], ['servicos', 'Serviços e valores', 'brilho'],
    ['trabalhos', 'Meu trabalho', 'camera'], ['pagamento', 'Formas de pagamento', 'cartao'], ['obrigada', 'Um presente para você', 'presente'],
  ];

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const brl = (v) => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const digitos = (s) => String(s || '').replace(/\D/g, '');

  function regrasPadrao() {
    return [
      { titulo: 'Agendamento', texto: 'Atendimento somente com horário marcado. Garanta o seu com antecedência: dezembro lota rápido.' },
      { titulo: 'Pontualidade', texto: 'Tolerância de 15 minutos. Depois disso, o atendimento pode ser reduzido ou remarcado.' },
      { titulo: 'Remarcação', texto: 'Imprevistos acontecem. Avise com pelo menos 48 horas para remarcar sem perder o sinal.' },
      { titulo: 'Acompanhantes', texto: 'Para o seu conforto e o meu foco no seu resultado, venha sem acompanhantes.' },
      { titulo: 'Sinal', texto: 'O horário só fica reservado após o pagamento do sinal.' },
      { titulo: 'Cuidados', texto: 'Siga as orientações que eu passar antes e depois do procedimento. Elas fazem parte do resultado.' },
    ];
  }

  function normalizar(d) {
    const hoje = new Date();
    const nicho = window.NICHOS[d.nicho] ? d.nicho : 'outra';
    return {
      estilo: window.ESTILOS[d.estilo] ? d.estilo : 'classico',
      nome: d.nome || 'Seu Nome',
      profissao: d.profissao ?? window.NICHOS[nicho].profissao,
      nicho,
      mes: Number.isInteger(d.mes) ? d.mes : 11,
      ano: d.ano || hoje.getFullYear(),
      whatsapp: d.whatsapp || '',
      instagram: d.instagram || '',
      endereco: d.endereco || '',
      horario: d.horario || '09:00 às 19:00',
      servicos: Array.isArray(d.servicos) ? d.servicos : window.NICHOS[nicho].servicos,
      dias: d.dias || {},
      pagamento: Object.assign({ pix: true, cartao: true, dinheiro: true, pixChave: '', pixNome: '', sinal: 'R$ 50,00', obs: 'O restante é pago no dia do atendimento.' }, d.pagamento || {}),
      regras: Array.isArray(d.regras) ? d.regras : regrasPadrao(),
      presente: d.presente ?? 'Quem agenda em dezembro ganha 10% de desconto no primeiro atendimento de janeiro.',
      ocultas: d.ocultas || [],
      textos: d.textos || {},
      fotos: d.fotos || {},
      logo: d.logo || '',
      selo: d.selo || '',
    };
  }

  // ---------- Montagem do HTML ----------
  function montar(d, modo) {
    const edit = modo === 'editar';
    const T = (k, padrao, tag = 'span', cls = '') => {
      const v = d.textos[k] ?? padrao;
      return `<${tag} class="${cls}" data-k="${k}"${edit ? ' contenteditable="plaintext-only" spellcheck="false"' : ''}>${esc(v)}</${tag}>`;
    };
    const C = (caminho, valor, tag = 'span', cls = '') =>
      `<${tag} class="${cls}" data-k="@${caminho}"${edit ? ' contenteditable="plaintext-only" spellcheck="false"' : ''}>${esc(valor)}</${tag}>`;
    const mesNome = MESES[d.mes];
    const natal = d.mes === 11;
    const iconeArea = window.NICHOS[d.nicho].icone;
    const visivel = (s) => !d.ocultas.includes(s);
    const inicial = (d.nome.trim()[0] || 'A').toUpperCase();
    const ornamento = natal ? A.arvore({ w: 30 }) : A.icone('brilho', 'orn-ic');
    const assinatura = `<div class="assin">${d.logo ? `<img src="${esc(d.logo)}" alt="">` : `${C('nome', d.nome, 'b')}${C('profissao', d.profissao, 'small')}`}</div>`;
    const cfgCapa = (window.PRODUTO && window.PRODUTO.capas && window.PRODUTO.capas[d.estilo]) || '';
    const fotoCapa = d.fotos.capa || cfgCapa;

    const titulo = (k, l1, l2, opts = {}) => `
      <header class="tit ${opts.cls || ''}">
        ${opts.kicker ? T(k + '.kicker', opts.kicker, 'p', 'kicker') : ''}
        <h2>${T(k + '.t1', l1, 'span', 'l1')}${T(k + '.t2', l2, 'span', 'l2')}</h2>
        ${opts.sub ? T(k + '.sub', opts.sub, 'p', 'sub') : ''}
      </header>`;

    // CAPA (cada estilo tem a sua composição)
    let capa = '';
    const capaTexto = `
      <div class="capa-texto">
        <div class="capa-orn">${ornamento}</div>
        ${T('capa.t1', 'Agenda', 'p', 'capa-t1')}
        ${T('capa.t2', mesNome, 'p', 'capa-t2')}
        ${A.divisor('capa-div')}
        ${T('capa.tags', 'Beleza · Cuidado · Exclusividade', 'p', 'capa-tags')}
      </div>`;
    if (d.estilo === 'classico') {
      capa = `
        <div class="capa-fundo foto-veludo">${fotoCapa ? `<img class="capa-foto" src="${esc(fotoCapa)}" alt="">` : ''}<img class="capa-luzes" src="${FOTO}luzes.webp" alt=""></div>
        ${natal ? `<img class="abeto a1" src="${FOTO}abeto.webp" alt=""><img class="abeto a2" src="${FOTO}abeto.webp" alt="">` : ''}
        <div class="envelope">
          <div class="env-carta"><div class="env-miolo">${capaTexto}</div></div>
          <div class="env-aba esq"><i></i></div><div class="env-aba dir"><i></i></div><div class="env-aba baixo"><i></i></div>
          <div class="env-fita"></div>
          <div class="env-selo">${seloFoto(d, 112)}</div>
        </div>`;
    } else if (d.estilo === 'romantico') {
      capa = `
        <div class="capa-fundo cetim">${fotoCapa ? `<img class="capa-foto" src="${esc(fotoCapa)}" alt="">` : ''}${A.luzes({ n: 18, seed: 9, cor: '#ffe3e8' })}</div>
        <div class="rom-perolas">${A.perolas({ n: 15, w: 340 })}</div>
        <div class="rom-doily">${A.doily({ w: 340 })}<div class="rom-miolo">${capaTexto}</div></div>
        <div class="rom-laco">${A.laco({ cor: '#c27a86', claro: '#efc3c9', escuro: '#8e4552', w: 230 })}</div>`;
    } else if (d.estilo === 'minimalista') {
      capa = `
        <div class="capa-fundo papel">${fotoCapa ? `<img class="capa-foto" src="${esc(fotoCapa)}" alt="">` : ''}</div>
        <div class="min-moldura">
          <div class="min-ramo">${A.raminho({ w: 96 })}</div>
          ${T('capa.t1', 'Agenda', 'p', 'capa-t1')}
          ${T('capa.t2', mesNome, 'p', 'capa-t2')}
          <div class="min-linha"></div>
          ${C('nome', d.nome, 'p', 'min-nome')}
          ${C('profissao', d.profissao, 'p', 'min-prof')}
          ${T('capa.tags', 'Beleza · Cuidado · Exclusividade', 'p', 'capa-tags')}
          <p class="min-ano">${d.ano}</p>
        </div>`;
    } else {
      capa = `
        <div class="capa-fundo preto">${A.luzes({ n: 14, seed: 2 })}</div>
        <div class="fa-arco">${fotoCapa ? `<img src="${esc(fotoCapa)}" alt="">` : `<div class="fa-arte">${A.laco({ cor: '#9b7a3e', claro: '#f3dc9c', escuro: '#5a421b', w: 210 })}</div>`}</div>
        <div class="fa-vert">${esc(d.nome)} · ${esc(d.profissao)}</div>
        <div class="fa-texto">
          ${T('capa.t1', 'Agenda', 'p', 'capa-t1')}
          ${T('capa.t2', mesNome, 'p', 'capa-t2 foil')}
          ${T('capa.tags', 'Beleza · Cuidado · Exclusividade', 'p', 'capa-tags')}
        </div>
        <div class="fa-ano foil">${d.ano}</div>`;
    }

    // Índice da boas-vindas
    const atalhos = [['datas', 'Datas disponíveis', 'calendario'], ['servicos', 'Serviços', iconeArea], ['pagamento', 'Pagamento', 'cartao'], ['informacoes', 'Local', 'local']]
      .filter(([s]) => visivel(s))
      .map(([s, r, ic]) => `<a href="#${s}" class="atalho">${A.icone(ic)}<span>${r}</span></a>`).join('');

    // Calendário
    const primeiro = new Date(d.ano, d.mes, 1).getDay();
    const total = new Date(d.ano, d.mes + 1, 0).getDate();
    const hoje = new Date();
    const mesAtual = hoje.getFullYear() === d.ano && hoje.getMonth() === d.mes;
    let celulas = '';
    for (let i = 0; i < primeiro; i++) celulas += '<span class="dia vazio"></span>';
    for (let n = 1; n <= total; n++) {
      const info = d.dias[n] || {};
      const st = info.s || 'livre';
      const passado = modo === 'publico' && mesAtual && n < hoje.getDate();
      const reservavel = !passado && ['livre', 'poucas', 'especial'].includes(st);
      celulas += `<button type="button" class="dia st-${st}${passado ? ' passado' : ''}" data-dia="${n}" ${reservavel ? '' : 'data-bloq="1"'} title="${STATUS[st]}${info.h ? ' · ' + esc(info.h) : ''}">
        <b>${n}</b>${st === 'especial' && info.h ? `<i>${esc(info.h)}</i>` : ''}</button>`;
    }
    const especiais = Object.entries(d.dias).filter(([, v]) => v.s === 'especial')
      .map(([n, v]) => `<li>${A.icone('brilho')}<span><b>${n} de ${mesNome.toLowerCase()}</b> · ${esc(v.h || 'horário especial')}</span></li>`).join('');

    // Serviços agrupados
    const grupos = [];
    d.servicos.forEach((s, i) => {
      const g = s.grupo || 'Serviços';
      let gr = grupos.find((x) => x.nome === g);
      if (!gr) grupos.push(gr = { nome: g, itens: [] });
      gr.itens.push([s, i]);
    });
    const servicosHTML = grupos.map((g) => `
      <div class="grupo">
        ${grupos.length > 1 ? `<h3 class="grupo-nome"><span>${esc(g.nome)}</span></h3>` : ''}
        ${g.itens.map(([s, i]) => `
          <article class="srv">
            <div class="srv-ic">${A.icone(iconeArea)}</div>
            <div class="srv-corpo">
              <div class="srv-linha">${C(`servicos.${i}.nome`, s.nome, 'h4')}<span class="srv-pontos"></span>
                <span class="srv-preco">${s.precoRotulo ? `<small>${esc(s.precoRotulo)}</small> ` : ''}${Number(s.preco) > 0 ? brl(s.preco) : (s.precoRotulo ? '' : 'Consulte')}</span></div>
              ${s.detalhe ? C(`servicos.${i}.detalhe`, s.detalhe, 'p', 'srv-det') : ''}
              ${s.duracao ? `<p class="srv-dur">${A.icone('relogio')}${esc(s.duracao)}</p>` : ''}
            </div>
          </article>`).join('')}
      </div>`).join('');

    const pg = d.pagamento;
    const metodos = [
      pg.pix && ['pix', 'Pix', 'pag.pix', 'À vista, rápido e seguro.'],
      pg.cartao && ['cartao', 'Cartão de crédito', 'pag.cartao', 'Débito ou crédito. Consulte o parcelamento.'],
      pg.dinheiro && ['dinheiro', 'Dinheiro', 'pag.dinheiro', 'Pagamento à vista no atendimento.'],
    ].filter(Boolean);

    const fotosTrab = ['t1', 't2', 't3'].map((k) => d.fotos[k]).filter(Boolean);
    const passos = [
      ['Escolha o serviço', 'Veja os serviços e valores e escolha o que combina com você.'],
      ['Veja a data', 'Confira no calendário os dias livres e com poucas vagas.'],
      ['Peça pelo WhatsApp', 'Toque em “Pedir meu horário”. A mensagem já vai pronta.'],
      ['Aguarde a confirmação', 'Eu confirmo o seu horário pelo WhatsApp e envio o Pix do sinal.'],
    ];

    const sec = (idSec, html, cls = '') => visivel(idSec) ? `<section id="${idSec}" class="sec ${cls}" data-secao="${idSec}">${html}</section>` : '';

    return `
      <div class="ag tema-${d.estilo}${natal ? ' natal' : ''}${edit ? ' editando' : ''}">
        <div class="topo">
          <div class="topo-marca">${d.logo ? `<img src="${esc(d.logo)}" alt="">` : `<b>${esc(d.nome)}</b><small>${esc(d.profissao)}</small>`}</div>
          <span class="topo-orn">✦</span>
          <span class="topo-mes">${mesNome}</span>
        </div>
        <section id="capa" class="capa">${capa}</section>

        ${sec('boas-vindas', `
          <div class="cartao renda">
            ${d.estilo === 'classico' ? `<div class="cartao-selo">${seloFoto(d, 92)}</div>` : (natal && d.estilo !== 'minimalista' ? `<div class="cartao-laco">${lacoTema(d.estilo, 150)}</div>` : '')}
            ${assinatura}
            ${titulo('bv', 'Boas', 'vindas', { cls: 'tit-grande' })}
            ${T('bv.sub', 'Que alegria ter você aqui!', 'p', 'frase')}
            ${T('bv.texto', `Preparei esta agenda com todo carinho para você encontrar, num só lugar, tudo sobre os meus atendimentos de ${mesNome.toLowerCase()}: dias livres, serviços, valores e como reservar.`, 'p', 'texto')}
            <nav class="atalhos">${atalhos}</nav>
            <div class="cartao-orn">${ornamento}</div>
          </div>`)}

        ${sec('informacoes', `
          <div class="cartao">
            ${titulo('info', 'Informações', 'importantes', { kicker: `Agenda de ${mesNome}` })}
            ${A.divisor()}
            <ul class="lista-ic">
              <li>${A.icone('calendario')}<div>${T('info.i1t', 'Agendamento', 'h4')}${T('info.i1', 'Reserve com antecedência para garantir o seu horário.', 'p')}</div></li>
              <li>${A.icone('relogio')}<div>${T('info.i2t', 'Horários', 'h4')}<p>${esc(d.horario)}</p></div></li>
              <li>${A.icone('cartao')}<div>${T('info.i3t', 'Reserva', 'h4')}<p>${pg.sinal ? `Reserva mediante sinal de ${esc(pg.sinal)}.` : 'Reserva confirmada pelo WhatsApp.'}</p></div></li>
              ${d.endereco ? `<li>${A.icone('local')}<div>${T('info.i4t', 'Local de atendimento', 'h4')}<p>${esc(d.endereco)}</p></div></li>` : ''}
              <li>${A.icone('alerta')}<div>${T('info.i5t', 'Cancelamentos', 'h4')}${T('info.i5', 'O sinal não é devolvido em caso de desistência sem aviso.', 'p')}</div></li>
            </ul>
          </div>`)}

        ${sec('guia', `
          <div class="cartao">
            ${titulo('guia', 'Guia de', 'agendamento', { sub: 'Veja como é simples reservar o seu horário.' })}
            <ol class="passos">
              ${passos.map(([t, x], i) => `<li><span class="num">0${i + 1}</span><div>${T(`guia.p${i}t`, t, 'h4')}${T(`guia.p${i}`, x, 'p')}</div></li>`).join('')}
            </ol>
            <button type="button" class="btn-ag" data-acao="pedir">${A.icone('whatsapp')}Agendar agora</button>
          </div>`)}

        ${sec('regras', `
          <div class="cartao">
            ${titulo('regras', 'Regras de', 'atendimento', { sub: 'Para a sua experiência ser perfeita do começo ao fim:' })}
            <ul class="regras">
              ${d.regras.map((r, i) => `<li><span class="regra-num">${String(i + 1).padStart(2, '0')}</span><div>${C(`regras.${i}.titulo`, r.titulo, 'h4')}${C(`regras.${i}.texto`, r.texto, 'p')}</div></li>`).join('')}
            </ul>
          </div>`)}

        ${sec('datas', `
          <div class="cartao">
            ${titulo('datas', 'Datas e', 'horários', { sub: 'Confira a disponibilidade e garanta o seu horário.' })}
            <div class="cal">
              <div class="cal-topo"><b>${mesNome}</b> ${d.ano}</div>
              <div class="cal-sem">${['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((x) => `<span>${x}</span>`).join('')}</div>
              <div class="cal-grade">${celulas}</div>
              <div class="legenda">
                ${['livre', 'poucas', 'esgotado', 'especial', 'fechado'].map((s) => `<span class="lg st-${s}"><i></i>${STATUS[s]}</span>`).join('')}
              </div>
            </div>
            ${especiais ? `<ul class="especiais">${especiais}</ul>` : ''}
            <div class="info-dupla">
              <div>${A.icone('relogio')}<h4>Horários</h4><p>${esc(d.horario)}</p></div>
              <div>${A.icone('local')}<h4>Atendimento</h4><p>${esc(d.endereco || 'Somente com hora marcada')}</p></div>
            </div>
            <button type="button" class="btn-ag" data-acao="pedir">${A.icone('calendario')}Pedir meu horário</button>
          </div>`)}

        ${sec('servicos', `
          <div class="cartao">
            ${titulo('srv', 'Serviços', 'e valores', { sub: 'Escolha o cuidado ideal para você.' })}
            ${servicosHTML || '<p class="texto">Em breve.</p>'}
          </div>`)}

        ${fotosTrab.length ? sec('trabalhos', `
          <div class="cartao">
            ${titulo('trab', 'Meu', 'trabalho', { sub: 'Alguns resultados que eu amei fazer.' })}
            <div class="galeria n${fotosTrab.length}">${fotosTrab.map((f) => `<figure class="moldura"><img src="${esc(f)}" alt="" loading="lazy"></figure>`).join('')}</div>
          </div>`) : ''}

        ${sec('pagamento', `
          <div class="cartao">
            ${titulo('pag', 'Formas de', 'pagamento', { sub: 'Escolha a opção mais prática para você.' })}
            <div class="metodos">${metodos.map(([ic, nome, k, txt]) => `<div class="metodo">${A.icone(ic)}<h4>${nome}</h4>${T(k, txt, 'p')}</div>`).join('')}</div>
            <div class="aviso">${A.icone('alerta')}<div><h4>Importante</h4><p>${pg.sinal ? `Sinal de ${esc(pg.sinal)} para reservar. ` : ''}${esc(pg.obs || '')}</p></div></div>
            ${pg.pix && pg.pixChave ? `
              <div class="pix">
                <p class="pix-rot">Chave Pix${pg.pixNome ? ` · ${esc(pg.pixNome)}` : ''}</p>
                <p class="pix-chave">${esc(pg.pixChave)}</p>
                <button type="button" class="btn-ag" data-acao="pix" data-chave="${esc(pg.pixChave)}">${A.icone('copiar')}<span>Copiar a chave Pix</span></button>
              </div>` : ''}
          </div>`)}

        ${sec('obrigada', `
          <div class="cartao renda final">
            ${titulo('fim', 'Obrigada', 'por confiar no meu trabalho', { cls: 'tit-grande' })}
            <div class="presente">
              ${A.icone('presente')}
              ${T('fim.pt', 'Um presente para você', 'h4')}
              ${C('presente', d.presente, 'p')}
            </div>
            ${T('fim.ate', 'Até o nosso próximo encontro!', 'p', 'frase')}
            ${assinatura}
            <div class="final-selo">${d.estilo === 'classico' ? seloFoto(d, 96) : A.selo({ emblema: natal ? 'arvore' : 'letra', letra: inicial, w: 76, ouro: d.estilo !== 'romantico' })}</div>
          </div>`)}

        <footer class="rodape">
          ${d.instagram ? `<a href="https://instagram.com/${esc(d.instagram.replace(/^@/, ''))}" target="_blank" rel="noopener">${A.icone('instagram')}@${esc(d.instagram.replace(/^@/, ''))}</a>` : ''}
          <p>Site criado com <a href="/" target="_blank">${esc((window.PRODUTO || {}).nome || 'Agenda Presente')}</a> · <a href="/" target="_blank">quero um assim</a></p>
        </footer>

        <div class="barra">
          <button type="button" class="b-indice" data-acao="indice">${A.icone('lista')}Índice</button>
          <button type="button" class="b-pedir" data-acao="pedir">Pedir meu horário</button>
        </div>
        <div class="toast" role="status"></div>
      </div>`;
  }

  const FOTO = '/assets/foto/';
  function seloFoto(d, w, cor = 'ouro') {
    if (d.selo === 'tf') return `<img class="selo-foto" src="${FOTO}selo-${cor}.webp" width="${w}" height="${w}" alt="">`;
    const ini = (d.nome.trim()[0] || 'A').toUpperCase();
    return `<span class="selo-foto selo-ini selo-${cor}" style="width:${w}px;height:${w}px"><img src="${FOTO}selo-${cor}-liso.webp" alt=""><b style="font-size:${Math.round(w * 0.42)}px">${esc(ini)}</b></span>`;
  }

  function lacoTema(estilo, w) {
    if (estilo === 'romantico') return A.laco({ cor: '#c27a86', claro: '#efc3c9', escuro: '#8e4552', w });
    if (estilo === 'fashion') return A.laco({ cor: '#9b7a3e', claro: '#f3dc9c', escuro: '#5a421b', w });
    return A.laco({ w });
  }

  // ---------- Folhas (índice e pedido) ----------
  function folhaIndice(d) {
    const itens = SECOES.filter(([s]) => !d.ocultas.includes(s) && (s !== 'trabalhos' || ['t1', 't2', 't3'].some((k) => d.fotos[k])))
      .map(([s, r, ic]) => `<a href="#${s}" data-fechar>${A.icone(ic)}<span>${r}</span>${A.icone('seta', 'seta')}</a>`).join('');
    return `<div class="folha-fundo" data-fechar></div><div class="folha"><div class="folha-pega"></div>
      <div class="folha-cab"><h3>Índice</h3><button type="button" data-fechar aria-label="Fechar">${A.icone('fechar')}</button></div>
      <nav class="indice">${itens}</nav></div>`;
  }

  function folhaPedido(d, diaInicial, modo) {
    const hoje = new Date();
    const mesAtual = hoje.getFullYear() === d.ano && hoje.getMonth() === d.mes;
    const total = new Date(d.ano, d.mes + 1, 0).getDate();
    let dias = '';
    for (let n = 1; n <= total; n++) {
      const st = (d.dias[n] || {}).s || 'livre';
      if (!['livre', 'poucas', 'especial'].includes(st)) continue;
      if (modo === 'publico' && mesAtual && n < hoje.getDate()) continue;
      const sem = SEMANA[new Date(d.ano, d.mes, n).getDay()].slice(0, 3);
      dias += `<button type="button" class="chip dia-chip${n === diaInicial ? ' on' : ''}${st === 'poucas' ? ' poucas' : ''}" data-dia="${n}"><small>${sem}</small><b>${n}</b>${st === 'poucas' ? '<i>poucas</i>' : st === 'especial' ? '<i>especial</i>' : ''}</button>`;
    }
    const srvs = d.servicos.map((s, i) => `<label class="srv-op"><input type="checkbox" value="${i}"><span class="caixa">${A.icone('check')}</span><span class="nome">${esc(s.nome)}</span><span class="preco">${Number(s.preco) > 0 ? (s.precoRotulo ? esc(s.precoRotulo) + ' ' : '') + brl(s.preco) : esc(s.precoRotulo || '')}</span></label>`).join('');
    return `<div class="folha-fundo" data-fechar></div><div class="folha alta"><div class="folha-pega"></div>
      <div class="folha-cab"><h3>Pedir meu horário</h3><button type="button" data-fechar aria-label="Fechar">${A.icone('fechar')}</button></div>
      <div class="pedido">
        <p class="passo-rot"><span>1</span>Qual dia?</p>
        <div class="dias-rol">${dias || '<p class="vazio-msg">Todos os dias deste mês estão reservados. Chame no WhatsApp para entrar na lista de espera.</p>'}</div>
        <p class="passo-rot"><span>2</span>Quais serviços?</p>
        <div class="srv-ops">${srvs}</div>
        <p class="passo-rot"><span>3</span>Qual período?</p>
        <div class="periodos">
          <button type="button" class="chip per" data-per="manhã">${A.icone('sol')}Manhã</button>
          <button type="button" class="chip per" data-per="tarde">${A.icone('nuvem')}Tarde</button>
          <button type="button" class="chip per" data-per="noite">${A.icone('lua')}Noite</button>
        </div>
        <p class="passo-rot"><span>4</span>Seu nome</p>
        <input class="campo" type="text" placeholder="Como você se chama?" autocomplete="given-name">
        <div class="resumo"></div>
        <button type="button" class="btn-ag btn-wpp" data-acao="enviar">${A.icone('whatsapp')}Enviar pelo WhatsApp</button>
        <p class="nota">A mensagem abre pronta no WhatsApp de ${esc(d.nome)}. O horário só fica garantido depois da confirmação.</p>
      </div></div>`;
  }

  // ---------- Comportamento ----------
  function render(raiz, dadosBrutos, opts = {}) {
    const modo = opts.modo || 'publico';
    const d = normalizar(dadosBrutos || {});
    const scroll = raiz.scrollTop;
    raiz.innerHTML = montar(d, modo);
    raiz.scrollTop = scroll;
    const ag = raiz.querySelector('.ag');
    const toast = (msg) => {
      const t = ag.querySelector('.toast'); t.textContent = msg; t.classList.add('on');
      clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2400);
    };

    const abrir = (html, aoAbrir) => {
      fechar();
      const camada = document.createElement('div');
      camada.className = 'camada';
      camada.innerHTML = html;
      ag.appendChild(camada);
      requestAnimationFrame(() => camada.classList.add('on'));
      camada.addEventListener('click', (e) => {
        const alvo = e.target.closest('[data-fechar]');
        if (!alvo) return;
        const href = alvo.getAttribute('href');
        fechar();
        if (href) { e.preventDefault(); irPara(href.slice(1)); }
      });
      aoAbrir && aoAbrir(camada);
    };
    function fechar() { ag.querySelectorAll('.camada').forEach((c) => c.remove()); }
    function irPara(idSec) {
      const el = ag.querySelector('#' + CSS.escape(idSec));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    const pedir = (diaInicial) => abrir(folhaPedido(d, diaInicial, modo), (c) => {
      const estado = { dia: diaInicial || null, per: null };
      const resumo = c.querySelector('.resumo');
      const atualizar = () => {
        const sel = [...c.querySelectorAll('.srv-op input:checked')].map((i) => d.servicos[i.value]);
        const soma = sel.reduce((t, s) => t + (Number(s.preco) || 0), 0);
        resumo.innerHTML = sel.length ? `<span>${sel.length} serviço${sel.length > 1 ? 's' : ''}</span><b>${brl(soma)}</b>` : '';
      };
      c.querySelectorAll('.dia-chip').forEach((b) => b.addEventListener('click', () => {
        c.querySelectorAll('.dia-chip').forEach((x) => x.classList.remove('on')); b.classList.add('on'); estado.dia = Number(b.dataset.dia);
      }));
      c.querySelectorAll('.per').forEach((b) => b.addEventListener('click', () => {
        c.querySelectorAll('.per').forEach((x) => x.classList.remove('on')); b.classList.add('on'); estado.per = b.dataset.per;
      }));
      c.querySelectorAll('.srv-op input').forEach((i) => i.addEventListener('change', atualizar));
      const on = c.querySelector('.dia-chip.on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
      c.querySelector('[data-acao="enviar"]').addEventListener('click', () => {
        const nome = c.querySelector('.campo').value.trim();
        const sel = [...c.querySelectorAll('.srv-op input:checked')].map((i) => d.servicos[i.value]);
        if (!estado.dia) return toast('Escolha o dia');
        if (!sel.length) return toast('Escolha pelo menos um serviço');
        if (!estado.per) return toast('Escolha o período');
        if (!nome) return toast('Escreva o seu nome');
        const data = new Date(d.ano, d.mes, estado.dia);
        const soma = sel.reduce((t, s) => t + (Number(s.preco) || 0), 0);
        const msg = [
          `Oi, ${d.nome.trim()}! Vi a sua agenda de ${MESES[d.mes].toLowerCase()} e quero pedir um horário ✨`,
          '',
          `*Nome:* ${nome}`,
          `*Dia:* ${String(estado.dia).padStart(2, '0')}/${String(d.mes + 1).padStart(2, '0')} (${SEMANA[data.getDay()].toLowerCase()})`,
          `*Período:* ${estado.per}`,
          `*Serviço${sel.length > 1 ? 's' : ''}:* ${sel.map((s) => s.nome + (Number(s.preco) > 0 ? ` (${brl(s.preco)})` : '')).join(', ')}`,
          soma > 0 ? `*Total estimado:* ${brl(soma)}` : '',
          '',
          'Fico aguardando a confirmação 💛',
        ].filter((l, i, arr) => l !== '' || arr[i - 1] !== '').join('\n');
        let tel = digitos(d.whatsapp);
        if (tel && !tel.startsWith('55')) tel = '55' + tel;
        if (modo === 'editar' || modo === 'demo') {
          toast('Na versão publicada, isto abre o WhatsApp com a mensagem pronta');
          if (opts.aoPedir) opts.aoPedir(msg);
          return;
        }
        window.open(`https://wa.me/${tel}?text=${encodeURIComponent(msg)}`, '_blank');
      });
    });

    ag.addEventListener('click', (e) => {
      const b = e.target.closest('[data-acao], .dia, .atalho');
      if (!b) return;
      if (modo === 'editar' && e.target.closest('[contenteditable]')) return;
      if (b.classList.contains('atalho')) { e.preventDefault(); return irPara(b.getAttribute('href').slice(1)); }
      if (b.classList.contains('dia')) {
        if (b.dataset.bloq) return toast(b.title);
        return pedir(Number(b.dataset.dia));
      }
      const acao = b.dataset.acao;
      if (acao === 'pedir') pedir();
      if (acao === 'indice') abrir(folhaIndice(d));
      if (acao === 'pix') {
        const chave = b.dataset.chave;
        const ok = () => { toast('Chave Pix copiada!'); b.querySelector('span').textContent = 'Chave copiada ✓'; };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(chave).then(ok, () => copiarVelho(chave) && ok());
        else if (copiarVelho(chave)) ok();
      }
    });

    if (modo === 'editar') {
      ag.addEventListener('input', (e) => {
        const el = e.target.closest('[data-k]');
        if (el && opts.aoEditar) opts.aoEditar(el.dataset.k, el.textContent);
      });
      ag.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.closest('[data-k]') && !e.target.closest('.texto, .srv-det, p')) e.preventDefault();
      });
    }
    return d;
  }

  function copiarVelho(txt) {
    const t = document.createElement('textarea');
    t.value = txt; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch {}
    t.remove(); return ok;
  }

  // ---------- Dados de demonstração ----------
  function demo(estilo = 'classico', nicho = 'cilios', mes) {
    const n = window.NICHOS[nicho] || window.NICHOS.cilios;
    const hoje = new Date();
    const m = Number.isInteger(mes) ? mes : 11;
    const ano = hoje.getMonth() === 11 && m === 0 ? hoje.getFullYear() + 1 : hoje.getFullYear();
    const dias = {};
    const total = new Date(ano, m + 1, 0).getDate();
    for (let i = 1; i <= total; i++) {
      const sem = new Date(ano, m, i).getDay();
      if (sem === 0) dias[i] = { s: 'fechado' };
      else if (i % 5 === 0 || i % 7 === 3) dias[i] = { s: 'poucas' };
    }
    if (m === 11) {
      Object.assign(dias, { 19: { s: 'esgotado' }, 20: { s: 'esgotado' }, 22: { s: 'esgotado' }, 23: { s: 'esgotado' },
        24: { s: 'especial', h: '8h às 14h' }, 25: { s: 'fechado' }, 31: { s: 'especial', h: '8h às 13h' } });
    }
    const nomes = { cilios: 'Marina Duarte', sobrancelhas: 'Helena Prado', labios: 'Lívia Moraes', unhas: 'Studio Bela Mão', cabelos: 'Carla Antunes', maquiagem: 'Júlia Reis', depilacao: 'Camila Rocha', estetica: 'Ana Lúcia Vieira', outra: 'Sofia Martins' };
    return {
      estilo, nicho, mes: m, ano, nome: nomes[nicho] || 'Marina Duarte', profissao: n.profissao,
      whatsapp: '11999999999', instagram: '', endereco: 'Rua das Flores, 120 · Centro', horario: 'Segunda a sábado, das 9h às 19h',
      servicos: n.servicos, dias, selo: 'tf',
      pagamento: { pix: true, cartao: true, dinheiro: true, pixChave: 'agenda@exemplo.com.br', pixNome: nomes[nicho] || 'Marina Duarte', sinal: 'R$ 50,00', obs: 'O restante é pago no dia do atendimento.' },
    };
  }

  window.AGENDA = { render, normalizar, demo, MESES, SEMANA, STATUS, regrasPadrao, esc, brl };
})();
