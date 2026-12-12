// Artes vetoriais da Agenda Presente: ícones, laço de cetim, selo de cera,
// ramos de pinheiro, pérolas, luzes e brilhos. Tudo desenhado em SVG.
(function () {
  let uid = 0;
  const id = (p) => `${p}${++uid}`;

  // ---------- Ícones de linha (24x24) ----------
  const P = {
    calendario: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="8.5" cy="14.5" r=".9" fill="currentColor"/><circle cx="12" cy="14.5" r=".9" fill="currentColor"/><circle cx="15.5" cy="14.5" r=".9" fill="currentColor"/>',
    relogio: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    cartao: '<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
    local: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    brilho: '<path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7z"/><path d="M19 15.5c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5z"/>',
    olho: '<path d="M2.5 13.5S6 8.5 12 8.5s9.5 5 9.5 5-3.5 4.5-9.5 4.5-9.5-4.5-9.5-4.5z"/><circle cx="12" cy="13.3" r="2.6"/><path d="M5.5 10.2 4.2 8.3M8.4 8.9 7.6 6.7M12 8.5V6.1M15.6 8.9l.8-2.2M18.5 10.2l1.3-1.9"/>',
    sobrancelha: '<path d="M3 11.5c3.5-4 10-5 18-1.6"/><path d="M4 11.2c3-2.2 9-3 15.5-.6"/><path d="M6 17s2.5-2.2 6-2.2 6 2.2 6 2.2-2.5 2-6 2-6-2-6-2z"/>',
    labios: '<path d="M2.5 12.2c2.2-2.6 4.3-4.4 6.4-4.4 1.3 0 2 .9 3.1.9s1.8-.9 3.1-.9c2.1 0 4.2 1.8 6.4 4.4-2.6 3.4-5.8 5.3-9.5 5.3s-6.9-1.9-9.5-5.3z"/><path d="M2.5 12.2c3.2.9 6.3 1.3 9.5 1.3s6.3-.4 9.5-1.3"/>',
    unha: '<path d="M7.5 21.5V9.8a4.5 4.5 0 0 1 9 0v11.7"/><path d="M9.6 10a2.4 2.4 0 0 1 4.8 0v3.6H9.6z"/>',
    tesoura: '<circle cx="6.5" cy="17.5" r="2.7"/><circle cx="17.5" cy="17.5" r="2.7"/><path d="M8.4 15.6 19 3.5M15.6 15.6 5 3.5"/>',
    pincel: '<path d="M14.5 3.5l6 6-8.3 8.3-6-6z"/><path d="M6.2 11.8 4 14c-1.6 1.6-1.4 4.6-.4 6.4 1.8 1 4.8 1.2 6.4-.4l2.2-2.2"/>',
    folha: '<path d="M5 19c0-8.5 5.5-14 15-14 0 9.5-5.5 15-14 15"/><path d="M5 19 13 11"/>',
    gota: '<path d="M12 3.2s6.5 7 6.5 11.3a6.5 6.5 0 0 1-13 0C5.5 10.2 12 3.2 12 3.2z"/><path d="M9.2 14.6a2.9 2.9 0 0 0 2.8 2.9"/>',
    presente: '<rect x="3.5" y="9" width="17" height="11.5" rx="1.5"/><path d="M2.5 9h19v-2.5h-19zM12 6.5v14"/><path d="M12 6.5C10.5 3.2 6.8 3 6.8 5.2c0 1.6 2.6 1.3 5.2 1.3zM12 6.5c1.5-3.3 5.2-3.5 5.2-1.3 0 1.6-2.6 1.3-5.2 1.3z"/>',
    whatsapp: '<path d="M4 20l1.2-3.9A8.5 8.5 0 1 1 8 19z"/><path d="M9.2 8.6c.3-.6.9-.6 1.2 0l.7 1.5c.1.3 0 .6-.2.8l-.5.5c.6 1.3 1.7 2.4 3 3l.5-.5c.2-.2.5-.3.8-.2l1.5.7c.6.3.6.9 0 1.2-1.4 1-3.2.6-5.1-1.3s-2.6-3.9-1.9-5.7z" fill="currentColor" stroke="none"/>',
    pix: '<path d="M12 2.8 21.2 12 12 21.2 2.8 12z"/><path d="M7.4 7.4c1.3 0 2.2.4 3 1.2L12 10.2l1.6-1.6c.8-.8 1.7-1.2 3-1.2M7.4 16.6c1.3 0 2.2-.4 3-1.2l1.6-1.6 1.6 1.6c.8.8 1.7 1.2 3 1.2"/>',
    dinheiro: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v5M18 9.5v5"/>',
    check: '<path d="M4.5 12.5l4.5 4.5 10.5-10.5"/>',
    usuario: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c1.2-3.8 4-5.6 7.5-5.6s6.3 1.8 7.5 5.6"/>',
    alerta: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5.5M12 16.3v.2"/>',
    coracao: '<path d="M12 20s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/>',
    estrela: '<path d="M12 3.3l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L12 16.6l-5.3 2.9 1.2-5.9-4.5-4.1 6-.7z"/>',
    copiar: '<rect x="8" y="8" width="12.5" height="12.5" rx="2"/><path d="M16 8V5.5A2 2 0 0 0 14 3.5H5.5a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2H8"/>',
    lista: '<path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12"/><circle cx="4.3" cy="6.5" r="1" fill="currentColor"/><circle cx="4.3" cy="12" r="1" fill="currentColor"/><circle cx="4.3" cy="17.5" r="1" fill="currentColor"/>',
    fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
    mais: '<path d="M12 5v14M5 12h14"/>',
    lixo: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
    cima: '<path d="M6 14.5l6-6 6 6"/>',
    baixo: '<path d="M6 9.5l6 6 6-6"/>',
    seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    camera: '<path d="M3.5 8.5h3.2l1.8-2.5h7l1.8 2.5h3.2v11h-17z"/><circle cx="12" cy="13.5" r="3.5"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor"/>',
    lua: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    nuvem: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.6A3.8 3.8 0 0 1 17.5 18.5z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3.2-3.2a4 4 0 0 0-5.7-5.7L11.8 6.5"/><path d="M14 10a4 4 0 0 0-5.7 0l-3.2 3.2a4 4 0 0 0 5.7 5.7l1.4-1.4"/>',
    olhoAberto: '<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    olhoFechado: '<path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-2.6 3.3M6.5 7.6C4 9.3 2.5 12 2.5 12s3.5 6 9.5 6c1.6 0 3-.4 4.2-1"/>',
    editar: '<path d="M4 20h4L19.5 8.5a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    qr: '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM18 14h2.5M14 18v2.5"/>',
    grafico: '<path d="M4 20V10M10 20V4M16 20v-7M21.5 20h-19"/>',
  };
  function icone(nome, cls = '') {
    return `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[nome] || P.brilho}</svg>`;
  }

  // ---------- Laço de cetim ----------
  function laco({ cor = '#6e1424', claro = '#a8313f', escuro = '#3d0811', w = 220, cls = '' } = {}) {
    const g = id('lg'), g2 = id('lg'), sh = id('ls');
    return `<svg class="laco ${cls}" width="${w}" viewBox="0 0 240 150" aria-hidden="true">
      <defs>
        <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${claro}"/><stop offset=".45" stop-color="${cor}"/><stop offset=".7" stop-color="${escuro}"/><stop offset="1" stop-color="${cor}"/>
        </linearGradient>
        <linearGradient id="${g2}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${cor}"/><stop offset=".5" stop-color="${claro}"/><stop offset="1" stop-color="${escuro}"/>
        </linearGradient>
        <filter id="${sh}" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity=".35"/></filter>
      </defs>
      <g filter="url(#${sh})">
        <path d="M112 72 L84 140 L98 132 L106 146 L124 76Z" fill="url(#${g2})"/>
        <path d="M128 72 L156 140 L142 132 L134 146 L116 76Z" fill="url(#${g2})"/>
        <path d="M120 66 C96 30 38 10 26 38 C16 62 52 88 118 78Z" fill="url(#${g})"/>
        <path d="M120 66 C144 30 202 10 214 38 C224 62 188 88 122 78Z" fill="url(#${g})"/>
        <path d="M118 70 C92 46 54 34 42 46 C60 40 92 52 116 74Z" fill="${escuro}" opacity=".45"/>
        <path d="M122 70 C148 46 186 34 198 46 C180 40 148 52 124 74Z" fill="${escuro}" opacity=".45"/>
        <path d="M36 34 C52 22 82 30 102 50" stroke="#fff" stroke-opacity=".28" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M204 34 C188 22 158 30 138 50" stroke="#fff" stroke-opacity=".22" stroke-width="3" fill="none" stroke-linecap="round"/>
        <ellipse cx="120" cy="72" rx="15" ry="13" fill="url(#${g2})"/>
        <path d="M110 66 C116 62 124 62 130 66" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none"/>
      </g>
    </svg>`;
  }

  // ---------- Selo de cera ----------
  function selo({ emblema = 'arvore', letra = '', w = 92, ouro = true, cls = '' } = {}) {
    const g = id('sg'), sh = id('ss'), cores = ouro
      ? ['#fff0c4', '#e2c07a', '#b18a45', '#7a5826']
      : ['#e8a0a8', '#b8475a', '#7d1d2e', '#4c0d18'];
    const pts = [];
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const r = 46 + 2.2 * Math.sin(a * 5 + 0.4) + 1.4 * Math.sin(a * 11 + 1.3) + 0.9 * Math.sin(a * 17);
      pts.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`);
    }
    const tinta = ouro ? '#6d4c1f' : '#3b0912';
    let centro = '';
    if (emblema === 'letra' && letra) {
      centro = `<text x="50" y="62" text-anchor="middle" font-family="'Pinyon Script','Cormorant Garamond',serif" font-size="38" fill="${tinta}" opacity=".85">${letra}</text>
                <text x="50.6" y="61.2" text-anchor="middle" font-family="'Pinyon Script','Cormorant Garamond',serif" font-size="38" fill="#fff" opacity=".25">${letra}</text>`;
    } else if (emblema === 'estrela') {
      centro = `<path d="M50 28c1.4 10 6 14.6 16 16-10 1.4-14.6 6-16 16-1.4-10-6-14.6-16-16 10-1.4 14.6-6 16-16z" fill="none" stroke="${tinta}" stroke-width="1.8" opacity=".8"/>`;
    } else if (emblema === 'coracao') {
      centro = `<path d="M50 68s-16-9.6-16-21a8.6 8.6 0 0 1 16-4.6 8.6 8.6 0 0 1 16 4.6C66 58.4 50 68 50 68z" fill="none" stroke="${tinta}" stroke-width="1.8" opacity=".8"/>`;
    } else {
      centro = `<g fill="none" stroke="${tinta}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity=".85">
        <path d="M50 30l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3z" fill="${tinta}" stroke="none"/>
        <path d="M50 39c-3 5-6.5 7.5-9 9 4.5-.5 8-1.2 11-3-3.5 5.5-8.5 9-13.5 11.5 6-.4 11.5-1.6 16-4.5-3.8 5.2-9.5 8.4-16 10.5 9 .5 17-1 23-4.5M50 66v5"/>
      </g>`;
    }
    return `<svg class="selo ${cls}" width="${w}" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="${g}" cx="38%" cy="32%" r="75%">
          <stop offset="0" stop-color="${cores[0]}"/><stop offset=".35" stop-color="${cores[1]}"/><stop offset=".75" stop-color="${cores[2]}"/><stop offset="1" stop-color="${cores[3]}"/>
        </radialGradient>
        <filter id="${sh}" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="2.6" flood-color="#000" flood-opacity=".45"/></filter>
      </defs>
      <polygon points="${pts.join(' ')}" fill="url(#${g})" filter="url(#${sh})"/>
      <circle cx="50" cy="50" r="33" fill="none" stroke="${tinta}" stroke-opacity=".45" stroke-width="2.4"/>
      <circle cx="50" cy="50" r="33" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1" transform="translate(-.8 -.8)"/>
      <circle cx="50" cy="50" r="29" fill="${tinta}" fill-opacity=".06"/>
      ${centro}
      <path d="M20 34c6-12 18-19 30-19" stroke="#fff" stroke-opacity=".45" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </svg>`;
  }

  // ---------- Ramo de pinheiro com frutinhas ----------
  function rnd(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
  function ramo({ w = 260, seed = 7, frutos = true, cls = '', rot = 0 } = {}) {
    const r = rnd(seed), g = id('rg');
    let agulhas = '';
    const galhos = [[20, 150, 240, 40], [70, 128, 150, 18], [120, 102, 230, 120], [160, 84, 205, 10]];
    galhos.forEach(([x1, y1, x2, y2], gi) => {
      const n = gi === 0 ? 46 : 26;
      for (let i = 0; i < n; i++) {
        const t = i / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const comp = (gi === 0 ? 22 : 16) * (1 - t * .45) * (.8 + r() * .4);
        for (const lado of [-1, 1]) {
          const a = ang + lado * (0.75 + r() * .35);
          const tom = r() > .5 ? `url(#${g})` : (r() > .5 ? '#1f3b2a' : '#2f5a3d');
          agulhas += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l${(Math.cos(a) * comp).toFixed(1)} ${(Math.sin(a) * comp).toFixed(1)}" stroke="${tom}" stroke-width="${(1.6 + r()).toFixed(1)}" stroke-linecap="round"/>`;
        }
      }
      agulhas = `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#4a2f1d" stroke-width="2.2"/>` + agulhas;
    });
    let bagas = '';
    if (frutos) {
      [[150, 92], [158, 100], [144, 101], [96, 120], [104, 126], [205, 56]].forEach(([x, y]) => {
        bagas += `<circle cx="${x}" cy="${y}" r="6" fill="#8e1726"/><circle cx="${x - 2}" cy="${y - 2}" r="2" fill="#fff" opacity=".45"/>`;
      });
    }
    return `<svg class="ramo ${cls}" width="${w}" viewBox="0 0 260 170" style="transform:rotate(${rot}deg)" aria-hidden="true">
      <defs><linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="#2c4f37"/><stop offset="1" stop-color="#5d8a63"/></linearGradient></defs>
      <g>${agulhas}${bagas}</g></svg>`;
  }

  // ---------- Ramo em traço fino (minimalista) ----------
  function raminho({ w = 120, cor = 'currentColor', cls = '' } = {}) {
    let folhas = '';
    for (let i = 0; i < 7; i++) {
      const y = 20 + i * 13, lado = i % 2 ? 1 : -1;
      folhas += `<path d="M60 ${y} q${lado * 16} -6 ${lado * 26} -16 q${-lado * 4} 14 ${-lado * 26} 16z"/>`;
    }
    return `<svg class="raminho ${cls}" width="${w}" viewBox="0 0 120 120" fill="none" stroke="${cor}" stroke-width="1" aria-hidden="true"><path d="M60 112V10"/>${folhas}</svg>`;
  }

  // ---------- Pérolas ----------
  function perolas({ n = 14, w = 300, cls = '' } = {}) {
    const g = id('pg'); let c = '';
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), x = 10 + t * 280, y = 12 + Math.sin(t * Math.PI) * 34;
      c += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="url(#${g})"/>`;
    }
    return `<svg class="perolas ${cls}" width="${w}" viewBox="0 0 300 60" aria-hidden="true"><defs><radialGradient id="${g}" cx="35%" cy="30%"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#f3e6de"/><stop offset="1" stop-color="#c9b2a6"/></radialGradient></defs>${c}</svg>`;
  }

  // ---------- Luzinhas (bokeh) ----------
  function luzes({ n = 22, seed = 3, cor = '#ffd98a' } = {}) {
    const r = rnd(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const tam = 3 + r() * 9;
      s += `<span style="left:${(r() * 100).toFixed(1)}%;top:${(r() * 100).toFixed(1)}%;width:${tam.toFixed(1)}px;height:${tam.toFixed(1)}px;opacity:${(.35 + r() * .6).toFixed(2)};animation-delay:${(r() * 4).toFixed(1)}s;background:radial-gradient(circle, #fff 0, ${cor} 35%, transparent 70%)"></span>`;
    }
    return `<div class="luzes" aria-hidden="true">${s}</div>`;
  }

  // Árvore em traço (ornamento de títulos)
  function arvore({ w = 34, cls = '' } = {}) {
    return `<svg class="arvore ${cls}" width="${w}" viewBox="0 0 40 52" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 2l1.1 2.4 2.6.3-1.9 1.8.5 2.6-2.3-1.3-2.3 1.3.5-2.6-1.9-1.8 2.6-.3z" fill="currentColor" stroke="none"/>
      <path d="M20 12c-2.6 4.4-5.6 6.6-8 8 4-.4 7-1 9.6-2.6-3 4.8-7.4 8-11.8 10 5.2-.4 10-1.4 14-4-3.4 4.6-8.4 7.4-14 9.2 7.8.4 14.8-.8 20-4M20 38.6v8"/>
    </svg>`;
  }

  // Divisor ✦ com linhas
  function divisor(cls = '') {
    return `<div class="divisor ${cls}" aria-hidden="true"><span></span><svg viewBox="0 0 24 24" width="14"><path d="M12 2c.7 5.3 3.7 8.3 9 9-5.3.7-8.3 3.7-9 9-.7-5.3-3.7-8.3-9-9 5.3-.7 8.3-3.7 9-9z" fill="currentColor"/></svg><span></span></div>`;
  }

  // ---------- Renda redonda (doily) ----------
  function doily({ w = 330, cor = '#fffaf6', sombra = 'rgba(120,60,70,.25)', cls = '' } = {}) {
    const c = 160; let borda = '', furos = '', petalas = '';
    const N = 40;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      borda += `<circle cx="${(c + 146 * Math.cos(a)).toFixed(1)}" cy="${(c + 146 * Math.sin(a)).toFixed(1)}" r="12.5"/>`;
      furos += `<circle cx="${(c + 145 * Math.cos(a)).toFixed(1)}" cy="${(c + 145 * Math.sin(a)).toFixed(1)}" r="3.2"/>`;
    }
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      furos += `<circle cx="${(c + 128 * Math.cos(a)).toFixed(1)}" cy="${(c + 128 * Math.sin(a)).toFixed(1)}" r="2"/>`;
    }
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * 360;
      petalas += `<ellipse cx="${c}" cy="${c - 116}" rx="5" ry="9" transform="rotate(${a} ${c} ${c})"/>`;
    }
    const f = id('df');
    return `<svg class="doily ${cls}" width="${w}" viewBox="0 0 320 320" aria-hidden="true">
      <defs><filter id="${f}" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="${sombra}"/></filter></defs>
      <g filter="url(#${f})" fill="${cor}">${borda}<circle cx="${c}" cy="${c}" r="146"/></g>
      <g fill="#e9d3cf" opacity=".8">${furos}</g>
      <g fill="none" stroke="#e7cfcb" stroke-width="1">${petalas}<circle cx="${c}" cy="${c}" r="104"/><circle cx="${c}" cy="${c}" r="99" stroke-dasharray="2 4"/></g>
    </svg>`;
  }

  window.ART = { doily, icone, laco, selo, ramo, raminho, perolas, luzes, arvore, divisor, icones: Object.keys(P) };
})();
