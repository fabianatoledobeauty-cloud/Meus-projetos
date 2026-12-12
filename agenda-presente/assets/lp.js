(function () {
  const P = window.PRODUTO, A = window.ART, $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const brl = (v) => Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  $$('[data-preco]').forEach((e) => { e.textContent = brl(P.preco); });
  $$('[data-preco-de]').forEach((e) => { e.textContent = brl(P.precoDe); });
  $$('[data-economia]').forEach((e) => { e.textContent = brl(P.precoDe - P.preco); });
  $$('[data-meses]').forEach((e) => { e.textContent = `${P.mesesNoAr} meses`; });
  $$('[data-garantia]').forEach((e) => { e.textContent = P.garantiaDias; });
  $$('[data-ic]').forEach((e) => { e.innerHTML = A.icone(e.dataset.ic); });
  const checkout = P.checkoutUrl + (location.search && !P.checkoutUrl.includes('?') ? location.search : '');
  $$('[data-checkout]').forEach((a) => {
    a.href = checkout;
    a.addEventListener('click', () => { if (window.fbq) fbq('track', 'InitiateCheckout', { value: P.preco, currency: 'BRL' }); });
  });
  $$('[data-suporte]').forEach((a) => { a.href = `https://wa.me/${P.whatsappSuporte}?text=${encodeURIComponent('Oi! Tenho uma dúvida sobre a Agenda Presente.')}`; a.target = '_blank'; });

  // Pixel da Meta (opcional)
  if (P.pixelMeta) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', P.pixelMeta); fbq('track', 'PageView');
  }

  // Demonstração ao vivo
  let estilo = 'classico', nicho = 'cilios';
  const demo = $('#demo');
  const enviar = () => demo.contentWindow.postMessage({ tipo: 'demo', estilo, nicho }, location.origin);
  $('#chipsEstilo').innerHTML = Object.entries(window.ESTILOS).map(([k, e]) => `<button type="button" class="chip${k === estilo ? ' on' : ''}" data-estilo="${k}">${e.rotulo}</button>`).join('');
  $('#chipsNicho').innerHTML = Object.entries(window.NICHOS).map(([k, n]) => `<button type="button" class="chip${k === nicho ? ' on' : ''}" data-nicho="${k}">${A.icone(n.icone)}${n.rotulo}</button>`).join('');
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-estilo], [data-nicho]');
    if (!b || !b.closest('.controles')) return;
    if (b.dataset.estilo) { estilo = b.dataset.estilo; $$('#chipsEstilo .chip').forEach((c) => c.classList.toggle('on', c === b)); }
    if (b.dataset.nicho) { nicho = b.dataset.nicho; $$('#chipsNicho .chip').forEach((c) => c.classList.toggle('on', c === b)); }
    enviar();
  });

  // Galeria de estilos
  $('#galeria').innerHTML = Object.entries(window.ESTILOS).map(([k, e]) => `
    <figure class="est">
      <div class="est-cel"><div class="est-tela" data-src="/agenda.html?demo=1&estilo=${k}&nicho=sobrancelhas"></div></div>
      <figcaption><b>${e.rotulo}</b><span>${e.descricao}</span><button type="button" data-abrir="${k}">Ver no celular</button></figcaption>
    </figure>`).join('');
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.innerHTML = `<iframe src="${en.target.dataset.src}" tabindex="-1" title="" loading="lazy"></iframe>`;
    io.unobserve(en.target);
  }), { rootMargin: '300px' });
  $$('.est-tela').forEach((el) => io.observe(el));

  const modal = $('#modal');
  document.addEventListener('click', (e) => {
    const ab = e.target.closest('[data-abrir]');
    if (ab) { $('#modalFrame').src = `/agenda.html?demo=1&estilo=${ab.dataset.abrir}&nicho=${nicho}`; modal.hidden = false; document.body.style.overflow = 'hidden'; }
    if (e.target.closest('[data-fechar]')) { modal.hidden = true; document.body.style.overflow = ''; }
  });

  // Áreas
  $('#areas').innerHTML = Object.values(window.NICHOS).map((n) => `<span class="area">${A.icone(n.icone)}${n.rotulo}</span>`).join('');

  $('#verDeNovo').onclick = () => $('.hero-demo').scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Barra de compra fixa depois do topo
  const barra = $('#barraCta');
  const obs = new IntersectionObserver(([en]) => barra.classList.toggle('on', !en.isIntersecting && !document.querySelector('#oferta').matches(':hover')), { threshold: 0 });
  obs.observe($('.hero-texto .cta'));

  // Animação de entrada
  const rev = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visto'); rev.unobserve(en.target); } }), { threshold: .15 });
  $$('.sec h2, .card, .passos li, .est, .itens > div, .chat, .oferta, .recado-card').forEach((el) => { el.classList.add('revelar'); rev.observe(el); });
})();
