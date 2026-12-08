/* ============================================================
   LEITOR DO BOLETIM | OBVA-Capanema
   Mostra as páginas do boletim oficial (boletim/pagina-N.webp)
   dentro da página inicial, sem abrir outra página.
   - Virada de página em 3D (CSS) e som de papel sintetizado
     no navegador (Web Audio): não há arquivo de áudio.
   - Desktop: duas páginas abertas. Celular: uma página por vez.
   - Setas do teclado, toque nas bordas, arrastar, lupa para ampliar
     e versão em texto para leitura e acessibilidade.
   ============================================================ */
(function () {
  'use strict';
  var book = document.getElementById('rv-book');
  if (!book) return;
  var stage = document.getElementById('rv-stage');
  var raiz = document.getElementById('revista');
  var TITULO = 'Panorama do Comércio Varejista de Capanema – PA';

  /* ---------- as páginas do boletim (imagem, descrição curta e texto) ---------- */
  var PAGINAS = [
    { t: 'Capa', alt: 'Capa do boletim informativo, edição geral: Panorama do Comércio Varejista de Capanema – PA.',
      txt: ['Panorama do Comércio Varejista de Capanema – PA', 'Resultados gerais das pesquisas com consumidores e comerciantes de Capanema – Pará.', 'Inteligência de dados para o desenvolvimento econômico local.', 'Boletim informativo | Edição geral. OBVA-Capanema, Observatório do Comércio Varejista de Capanema. UFRA, Campus Capanema.'] },
    { t: 'O retrato geral da pesquisa', alt: 'Página 2: o retrato geral da pesquisa, com quatro levantamentos do varejo local.',
      txt: ['Quatro levantamentos do varejo local.', 'Dados para compreender hábitos de consumo e desafios do comércio em Capanema.', 'Conhecimento que fortalece o comércio da nossa cidade.', 'OBVA-Capanema: informação que aproxima universidade e sociedade.'] },
    { t: 'Panorama geral', alt: 'Página 3: panorama geral, com 186 respostas de consumidores, 10 participações de comerciantes e quatro segmentos.',
      txt: ['Principais dados das pesquisas com consumidores e comerciantes de Capanema – Pará.', '• 186 respostas de consumidores', '• 10 participações de comerciantes', '• Quatro segmentos investigados', '• Município de referência: Capanema – PA', 'As respostas não correspondem necessariamente a pessoas únicas e as amostras variam por segmento.', 'Capanema – PA: comércio que move pessoas e desenvolve o nosso município.'] },
    { t: 'O que os consumidores revelam', alt: 'Página 4: o que os consumidores revelam, com a percepção de aumento de preços e o adiamento ou desistência por limitações de crédito, por segmento.',
      txt: ['Preço e capacidade de pagamento influenciam decisões de compra.', 'Percepção de aumento de preços:', '• Gêneros de primeira necessidade: 75,41%', '• Vestuário: 78%', '• Construção, armarinho e utensílios: 70,6%', '• Farmácia e cosméticos: 70,83%', 'Adiamento ou desistência por limitações de crédito:', '• Gêneros de primeira necessidade: 40,98%', '• Vestuário: 70%', '• Construção, armarinho e utensílios: 60,8%', '• Farmácia e cosméticos: 45,83%', 'Percentuais vinculados à pesquisa de origem; perguntas e amostras variam entre segmentos.'] },
    { t: 'Resultados por segmento (1)', alt: 'Página 5: resultados por segmento. Gêneros de primeira necessidade e vestuário, calçados e confecções.',
      txt: ['Principais achados da pesquisa com consumidores e comerciantes de Capanema – Pará.', 'Gêneros de primeira necessidade: 61 consumidores e 8 estabelecimentos.', '• Supermercados: 93,44%', '• Preço decisivo: 90,16%', '• Alta de preços percebida: 75,41%', 'Vestuário, calçados e confecções: 50 consumidores e nenhum lojista respondente.', '• Preço decisivo: 92%', '• Uso habitual de parcelamento: 78%', '• Divulgação por Instagram e Facebook: 76%'] },
    { t: 'Resultados por segmento (2)', alt: 'Página 6: resultados por segmento. Construção, armarinho e utensílios, e farmácia e cosméticos.',
      txt: ['O que pensam os consumidores e os comerciantes de Capanema – Pará.', 'Construção, armarinho e utensílios: 51 consumidores e 1 comerciante.', '• Compras em lojas físicas: 88,2%', '• Adiamento ou desistência por falta de crédito: 60,8%', 'Farmácia e cosméticos: 24 consumidores e 1 estabelecimento.', '• Compras em lojas físicas de Capanema: 100%', '• Adiamento ou desistência por falta de crédito: 45,83%'] },
    { t: 'Desafios do comércio', alt: 'Página 7: desafios do comércio e oportunidades para o desenvolvimento local, segundo os comerciantes participantes.',
      txt: ['Custos, capital de giro, concorrência, crédito, divulgação e gestão.', 'Esses foram os principais desafios relatados pelos comerciantes participantes da pesquisa.', 'Oportunidades para o desenvolvimento local. Com base nas percepções dos comerciantes, foram apontadas as seguintes possibilidades de ação:', '• Gestão financeira', '• Estoque e compras', '• Marketing digital', '• Condições de pagamento', '• Atendimento', '• Atualização periódica de informações econômicas', 'A participação empresarial foi limitada. Os achados apresentados refletem a percepção dos comerciantes que responderam à pesquisa e não representam necessariamente todo o comércio de Capanema – Pará.'] },
    { t: 'Metodologia, limites e próximos passos', alt: 'Página 8, contracapa: metodologia, limites de interpretação e próximos passos.',
      txt: ['Metodologia: resultados obtidos por meio de pesquisas com consumidores e comerciantes de Capanema – Pará, realizadas pelo Observatório do Comércio Varejista de Capanema (OBVA-Capanema).', 'Limites de interpretação: as pesquisas descrevem os respondentes e não constituem um censo do comércio de Capanema. Seus resultados refletem a percepção de quem participou e devem ser interpretados dentro desse contexto.', 'Próximos passos: a continuidade das pesquisas do OBVA-Capanema é fundamental para ampliar o conhecimento sobre o comércio local e apoiar a tomada de decisões baseadas em dados.', 'Conhecer o comércio é o primeiro passo para fortalecê-lo.', 'OBVA-Capanema, Observatório do Comércio Varejista de Capanema. UFRA, Universidade Federal Rural da Amazônia, Campus Capanema.'] }
  ];
  var BASE = book.getAttribute('data-base') || 'boletim/pagina-';
  var N = PAGINAS.length, L = N / 2;
  PAGINAS.forEach(function (p, i) { p.src = BASE + (i + 1) + '.webp'; p.grande = BASE + (i + 1) + '-grande.webp'; });

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function svgIcon(d, extra) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', '18'); s.setAttribute('height', '18');
    s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '1.9'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true');
    d.forEach(function (x) { var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', x); s.appendChild(p); });
    return s;
  }
  function reduzido() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* ---------- montagem das folhas ---------- */
  var mq = window.matchMedia('(max-width: 820px)');
  var single = mq.matches, s = 0, leaves = [], faces = [], timers = [], tcur = [], tok = [], rafs = [];

  function face(i, cls) {
    var f = el('div', 'rv-face ' + cls), im = el('img');
    im.src = PAGINAS[i].src; im.alt = PAGINAS[i].alt; im.width = 1100; im.height = 1556; im.draggable = false; im.decoding = 'async';
    if (i > 1) im.loading = 'lazy';
    f.appendChild(im);
    var b = el('button', 'rv-lupa'); b.type = 'button'; b.setAttribute('aria-label', 'Ampliar a página ' + (i + 1));
    b.appendChild(svgIcon(['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', 'M21 21l-4.3-4.3', 'M8.5 11h5M11 8.5v5']));
    b.addEventListener('click', function (e) { e.stopPropagation(); abrirZoom(i, b); });
    f.appendChild(b);
    faces[i] = f; return f;
  }
  function construir() {
    book.textContent = ''; leaves = []; faces = []; tcur = []; tok = [];
    book.classList.toggle('single', single);
    var n = single ? N : L;
    for (var k = 0; k < n; k++) {
      var lf = el('div', 'rv-leaf');
      if (single) {
        /* celular: a página e, por cima, a aba dobrada (o verso do papel) */
        var cw = el('div', 'rv-curl'); cw.appendChild(face(k, 'front')); lf.appendChild(cw);
        var fw = el('div', 'rv-flapw'), fp = el('div', 'rv-flap'); fw.appendChild(fp); fw.style.display = 'none'; lf.appendChild(fw);
        lf._flapw = fw; lf._flap = fp; lf.style.zIndex = N - k; tcur[k] = 0; tok[k] = 0;
      } else {
        lf.appendChild(face(2 * k, 'front'));
        lf.appendChild(face(2 * k + 1, 'verso'));
      }
      leaves.push(lf); book.appendChild(lf);
    }
  }
  function maxS() { return single ? N - 1 : L; }
  function visiveis() { if (single) return [s]; if (s === 0) return [0]; if (s === L) return [N - 1]; return [2 * s - 1, 2 * s]; }
  function zFinal(i) { return i < s ? i + 1 : leaves.length - i; }
  function posTexto() {
    var v = visiveis();
    if (single) return 'Página ' + (s + 1) + ' de ' + N;
    if (s === 0) return 'Capa';
    if (s === L) return 'Contracapa';
    return 'Páginas ' + (v[0] + 1) + ' e ' + (v[1] + 1) + ' de ' + N;
  }
  function atualizar() {
    if (!single) {
      leaves.forEach(function (lf, i) { lf.classList.toggle('flip', i < s); });
      book.style.transform = s === 0 ? 'translateX(-25%)' : s === L ? 'translateX(25%)' : '';
    } else book.style.transform = '';
    stage.setAttribute('data-pos', single ? 'meio' : s === 0 ? 'capa' : s === L ? 'fim' : 'meio');
    var v = visiveis();
    faces.forEach(function (f, i) { if (v.indexOf(i) > -1) f.removeAttribute('inert'); else f.setAttribute('inert', ''); });
    var t = posTexto();
    document.getElementById('rv-pos').textContent = t;
    document.getElementById('rv-prog').style.width = (s / maxS() * 100) + '%';
    document.getElementById('rv-ant').disabled = s === 0;
    document.getElementById('rv-prox').disabled = s === maxS();
    document.getElementById('rv-live').textContent = t + ': ' + v.map(function (i) { return PAGINAS[i].t; }).join(' e ');
  }

  /* ---------- som: papel virando, sintetizado ---------- */
  var somLigado = true, ac = null, ruido = null;
  function audio() {
    if (!ac) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ac = new AC(); }
    if (ac.state === 'suspended') ac.resume();
    if (!ruido) { var n = Math.floor(ac.sampleRate * .8), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; ruido = b; }
    return ac;
  }
  function somFolha(atraso, forca, grave) {
    var c = audio(); if (!c || !somLigado) return;
    var t = c.currentTime + atraso, v = forca || 1;
    var src = c.createBufferSource(); src.buffer = ruido; src.playbackRate.value = .9 + Math.random() * .2;
    var f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = .8;
    f.frequency.setValueAtTime(grave ? 450 : 650, t); f.frequency.exponentialRampToValueAtTime(grave ? 2200 : 3600, t + .24); f.frequency.exponentialRampToValueAtTime(1300, t + .55);
    var g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5 * v, t + .07); g.gain.exponentialRampToValueAtTime(.16 * v, t + .3); g.gain.exponentialRampToValueAtTime(.0001, t + .64);
    src.connect(f); f.connect(g); g.connect(c.destination); src.start(t); src.stop(t + .7);
    var t2 = t + .46, s2 = c.createBufferSource(); s2.buffer = ruido;
    var f2 = c.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = grave ? 420 : 600;
    var g2 = c.createGain(); g2.gain.setValueAtTime(.0001, t2); g2.gain.exponentialRampToValueAtTime(.42 * v, t2 + .012); g2.gain.exponentialRampToValueAtTime(.0001, t2 + .16);
    s2.connect(f2); f2.connect(g2); g2.connect(c.destination); s2.start(t2); s2.stop(t2 + .2);
    if (grave) { var o = c.createOscillator(), go = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(120, t2); o.frequency.exponentialRampToValueAtTime(60, t2 + .18);
      go.gain.setValueAtTime(.0001, t2); go.gain.exponentialRampToValueAtTime(.3 * v, t2 + .015); go.gain.exponentialRampToValueAtTime(.0001, t2 + .22); o.connect(go); go.connect(c.destination); o.start(t2); o.stop(t2 + .25); }
  }

  /* ---------- movimento ---------- */
  function mover(novo) {
    novo = Math.max(0, Math.min(maxS(), novo)); if (novo === s) return;
    if (single) { moverCurl(novo); return; }
    var antes = s, dir = novo > antes ? 1 : -1, rapido = reduzido(); s = novo;
    var ordem = []; for (var i = Math.min(antes, s); i < Math.max(antes, s); i++) ordem.push(i); if (dir < 0) ordem.reverse();
    var passo = ordem.length > 6 ? 45 : 85;
    ordem.forEach(function (i, idx) {
      var lf = leaves[i], atraso = rapido ? 0 : idx * passo;
      clearTimeout(timers[i]);
      lf.style.transitionDelay = atraso + 'ms'; lf.style.zIndex = N + 10 + (dir > 0 ? i : N - i); lf.classList.add('vira');
      timers[i] = setTimeout(function () { lf.classList.remove('vira'); lf.style.transitionDelay = ''; lf.style.zIndex = zFinal(i); }, (rapido ? 0 : 1000) + atraso + 80);
      if (idx < 4) somFolha(atraso / 1000, idx === 0 ? 1 : .7, (antes === 0 || s === 0 || antes === maxS() || s === maxS()) && idx === 0);
    });
    atualizar();
  }

  /* ---------- celular: dobra de papel ----------
     Cada página tem um progresso t de 0 (plana) a 1 (virada). O canto inferior direito C é
     puxado até um ponto D; a dobra fica na mediatriz de C e D. A parte do lado de C é
     espelhada sobre a dobra (o verso do papel) e a parte do outro lado fica no lugar. */
  function caminho(t, W, H) { return { x: W * (1 - 2.1 * t), y: H * (1 - .26 * Math.sin(Math.PI * t)) }; }
  function cortar(poli, M, n, lado) {
    var out = [], k = poli.length;
    function d(p) { return lado * ((p[0] - M.x) * n.x + (p[1] - M.y) * n.y); }
    for (var i = 0; i < k; i++) {
      var a = poli[i], b = poli[(i + 1) % k], da = d(a), db = d(b);
      if (da >= 0) out.push(a);
      if ((da >= 0) !== (db >= 0)) { var u = da / (da - db); out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
    }
    return out;
  }
  function pol(p) { return 'polygon(' + p.map(function (q) { return q[0].toFixed(1) + 'px ' + q[1].toFixed(1) + 'px'; }).join(',') + ')'; }
  function desenharCurl(i, t) {
    var lf = leaves[i], face = faces[i], W = lf.offsetWidth, H = lf.offsetHeight, fw = lf._flapw, fp = lf._flap;
    tcur[i] = t;
    if (t <= .003) { lf.style.visibility = ''; face.style.clipPath = ''; face.style.visibility = ''; fw.style.display = 'none'; return; }
    if (t >= .997 || !W) { lf.style.visibility = 'hidden'; fw.style.display = 'none'; return; }
    lf.style.visibility = '';
    var D = caminho(t, W, H), dx = W - D.x, dy = H - D.y, dist = Math.sqrt(dx * dx + dy * dy), n = { x: dx / dist, y: dy / dist }, M = { x: (W + D.x) / 2, y: (H + D.y) / 2 };
    var rect = [[0, 0], [W, 0], [W, H], [0, H]], resto = cortar(rect, M, n, -1), aba = cortar(rect, M, n, 1);
    if (resto.length >= 3) { face.style.visibility = ''; face.style.clipPath = pol(resto); } else face.style.visibility = 'hidden';
    if (aba.length < 3) { fw.style.display = 'none'; return; }
    fw.style.display = '';
    var mn = M.x * n.x + M.y * n.y;
    fp.style.clipPath = pol(aba);
    fp.style.transform = 'matrix(' + [1 - 2 * n.x * n.x, -2 * n.x * n.y, -2 * n.x * n.y, 1 - 2 * n.y * n.y, 2 * mn * n.x, 2 * mn * n.y].map(function (v) { return v.toFixed(5); }).join(',') + ')';
    /* sombreado do verso: escuro junto à dobra, com um brilho logo depois, como papel encurvado */
    var th = Math.atan2(n.x, -n.y), len = W * Math.abs(n.x) + H * Math.abs(n.y), s0 = (M.x - W / 2) * n.x + (M.y - H / 2) * n.y + len / 2;
    fp.style.background = 'linear-gradient(' + (th * 180 / Math.PI).toFixed(2) + 'deg,rgba(0,0,0,.36) ' + s0.toFixed(1) + 'px,rgba(0,0,0,.06) ' + (s0 + 14).toFixed(1) + 'px,rgba(255,255,255,.34) ' + (s0 + 34).toFixed(1) + 'px,rgba(255,255,255,0) ' + (s0 + 90).toFixed(1) + 'px),#EEEADB';
  }
  function suave(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
  function animarCurl(i, para, dur, fim) {
    var lf = leaves[i], de = tcur[i], ini = null, tk = ++tok[i];
    cancelAnimationFrame(rafs[i]);
    if (reduzido() || de === para) { desenharCurl(i, para); lf.classList.remove('anim'); if (fim) fim(); return; }
    lf.classList.add('anim');
    function f(ts) {
      if (tok[i] !== tk) return;
      if (ini === null) ini = ts;
      var p = Math.min((ts - ini) / dur, 1);
      desenharCurl(i, de + (para - de) * suave(p));
      if (p < 1) rafs[i] = requestAnimationFrame(f); else { lf.classList.remove('anim'); desenharCurl(i, para); if (fim) fim(); }
    }
    rafs[i] = requestAnimationFrame(f);
  }
  function sincronizar() { leaves.forEach(function (lf, i) { tok[i]++; cancelAnimationFrame(rafs[i]); lf.classList.remove('anim'); desenharCurl(i, i < s ? 1 : 0); }); }
  function moverCurl(novo) {
    var antes = s; s = novo;
    if (Math.abs(novo - antes) === 1) {
      if (novo > antes) { somFolha(0, 1, antes === 0 || s === maxS()); animarCurl(antes, 1, 820); }
      else { somFolha(0, .9, false); animarCurl(novo, 0, 780); }
    } else sincronizar();
    atualizar();
  }
  function paraS(pagina) { return single ? pagina : Math.ceil(pagina / 2); }

  construir();
  book.classList.add('sem-anim'); if (!single) leaves.forEach(function (lf, i) { lf.style.zIndex = zFinal(i); }); atualizar(); if (single) sincronizar();
  requestAnimationFrame(function () { requestAnimationFrame(function () { book.classList.remove('sem-anim'); }); });

  mq.addEventListener('change', function () {
    var v = visiveis()[0]; single = mq.matches; s = paraS(v);
    book.classList.add('sem-anim'); construir(); if (!single) leaves.forEach(function (lf, i) { lf.style.zIndex = zFinal(i); }); atualizar(); if (single) sincronizar();
    requestAnimationFrame(function () { requestAnimationFrame(function () { book.classList.remove('sem-anim'); }); });
    if (zoom && !zoom.hidden) zoom.classList.toggle('big', mq.matches);
  });

  /* ---------- controles ---------- */
  document.getElementById('rv-ant').addEventListener('click', function () { mover(s - 1); });
  document.getElementById('rv-prox').addEventListener('click', function () { mover(s + 1); });
  /* o teclado só age quando o foco está no leitor, para não atrapalhar o resto da página */
  raiz.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target; if (t && /^(INPUT|TEXTAREA|SELECT|SUMMARY)$/.test(t.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); mover(s + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); mover(s - 1); }
    else if (e.key === 'Home') { e.preventDefault(); mover(0); }
    else if (e.key === 'End') { e.preventDefault(); mover(maxS()); }
  });

  var ini = null, arrastou = false, dg = null;
  stage.addEventListener('pointerdown', function (e) {
    ini = { x: e.clientX, y: e.clientY }; arrastou = false;
    dg = single ? { x0: e.clientX, y0: e.clientY, ativo: false, i: 0, dir: 0, W: book.offsetWidth || 1, h: [] } : null;
  });
  stage.addEventListener('pointermove', function (e) {
    if (!dg) return;
    var dx = e.clientX - dg.x0, dy = e.clientY - dg.y0;
    if (!dg.ativo) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      if (dx < 0 && s < maxS()) { dg.dir = 1; dg.i = s; } else if (dx > 0 && s > 0) { dg.dir = -1; dg.i = s - 1; } else return;
      dg.ativo = true; arrastou = true; tok[dg.i]++; cancelAnimationFrame(rafs[dg.i]); leaves[dg.i].classList.add('anim');
      try { stage.setPointerCapture(e.pointerId); } catch (x) {}
    }
    var k = Math.max(0, Math.min(1, (dg.dir > 0 ? -dx : dx) / (dg.W * .85)));
    desenharCurl(dg.i, dg.dir > 0 ? k : 1 - k);
    dg.h.push([e.timeStamp, e.clientX]); if (dg.h.length > 6) dg.h.shift();
  });
  function soltar(cancelado) {
    var d = dg; dg = null; if (!d || !d.ativo) return false;
    var t = tcur[d.i], h = d.h, v = h.length > 1 ? (h[h.length - 1][1] - h[0][1]) / Math.max(1, h[h.length - 1][0] - h[0][0]) : 0;
    if (cancelado) v = 0;
    if (d.dir > 0) {
      if (t > .3 || v < -.5) { s++; somFolha(0, 1, s === maxS()); animarCurl(d.i, 1, 150 + (1 - t) * 650); atualizar(); }
      else animarCurl(d.i, 0, 150 + t * 500);
    } else {
      if (t < .7 || v > .5) { s--; somFolha(0, .9, false); animarCurl(d.i, 0, 150 + t * 650); atualizar(); }
      else animarCurl(d.i, 1, 150 + (1 - t) * 500);
    }
    arrastou = true; return true;
  }
  stage.addEventListener('pointerup', function (e) {
    if (soltar(false)) { ini = null; return; }
    if (!ini) return; var dx = e.clientX - ini.x, dy = e.clientY - ini.y; ini = null;
    if (!single && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { arrastou = true; mover(s + (dx < 0 ? 1 : -1)); }
  });
  stage.addEventListener('pointercancel', function () { soltar(true); ini = null; });
  stage.addEventListener('click', function (e) {
    if (arrastou) { arrastou = false; return; }
    if (e.target.closest && e.target.closest('a,button')) return;
    var r = book.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right) return;
    var x = (e.clientX - r.left) / r.width;
    if (single) mover(x > .4 ? s + 1 : s - 1);
    else if (s === 0) mover(1);
    else if (s === L) mover(L - 1);
    else mover(x > .5 ? s + 1 : s - 1);
  });

  var bs = document.getElementById('rv-som');
  bs.addEventListener('click', function () {
    somLigado = !somLigado; bs.setAttribute('aria-pressed', somLigado ? 'true' : 'false');
    bs.setAttribute('aria-label', somLigado ? 'Som das páginas ligado. Ativar para desligar' : 'Som das páginas desligado. Ativar para ligar');
    if (somLigado) somFolha(0, .8, false);
  });
  document.getElementById('rv-ampliar').addEventListener('click', function (e) { abrirZoom(visiveis()[0], e.currentTarget); });

  /* ---------- página ampliada ---------- */
  var zoom = null, zImg, zT, zAnt, zProx, zBig, zPag = 0, zOrigem = null;
  function criarZoom() {
    zoom = el('div', 'rv-zoom'); zoom.hidden = true; zoom.setAttribute('role', 'dialog'); zoom.setAttribute('aria-modal', 'true'); zoom.setAttribute('aria-label', 'Página ampliada');
    var bar = el('div', 'rv-zoom-bar');
    var fechar = el('button', null, 'Fechar'); fechar.type = 'button'; fechar.setAttribute('aria-label', 'Fechar a página ampliada');
    zT = el('span', 't');
    zAnt = el('button', null, '←'); zAnt.type = 'button'; zAnt.setAttribute('aria-label', 'Página anterior');
    zProx = el('button', null, '→'); zProx.type = 'button'; zProx.setAttribute('aria-label', 'Próxima página');
    zBig = el('button', null, 'Menor'); zBig.type = 'button';
    bar.appendChild(fechar); bar.appendChild(zT); bar.appendChild(zBig); bar.appendChild(zAnt); bar.appendChild(zProx);
    var sc = el('div', 'rv-zoom-sc'); zImg = el('img'); sc.appendChild(zImg);
    zoom.appendChild(bar); zoom.appendChild(sc); document.body.appendChild(zoom);
    fechar.addEventListener('click', fecharZoom);
    zAnt.addEventListener('click', function () { mostrarZoom(zPag - 1); });
    zProx.addEventListener('click', function () { mostrarZoom(zPag + 1); });
    zBig.addEventListener('click', function () { zoom.classList.toggle('big'); rotuloBig(); });
    zoom.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); fecharZoom(); }
      else if (e.key === 'ArrowRight') mostrarZoom(zPag + 1);
      else if (e.key === 'ArrowLeft') mostrarZoom(zPag - 1);
      else if (e.key === 'Tab') { /* mantém o foco dentro da janela */
        var bt = [fechar, zBig, zAnt, zProx].filter(function (b) { return !b.disabled; }), a = document.activeElement, i = bt.indexOf(a);
        if (e.shiftKey && i <= 0) { e.preventDefault(); bt[bt.length - 1].focus(); } else if (!e.shiftKey && i === bt.length - 1) { e.preventDefault(); bt[0].focus(); }
      }
    });
    zoom._fechar = fechar;
  }
  function rotuloBig() { zBig.textContent = zoom.classList.contains('big') ? 'Menor' : 'Maior'; zBig.setAttribute('aria-label', zoom.classList.contains('big') ? 'Reduzir a página' : 'Ampliar mais a página'); }
  function mostrarZoom(i) {
    i = Math.max(0, Math.min(N - 1, i)); zPag = i;
    zImg.src = PAGINAS[i].src; zImg.alt = PAGINAS[i].alt;
    /* troca pela versão em alta resolução assim que ela carrega */
    var hi = new Image(); hi.onload = function () { if (zPag === i && !zoom.hidden) zImg.src = hi.src; }; hi.src = PAGINAS[i].grande;
    zT.textContent = 'Página ' + (i + 1) + ' de ' + N; zAnt.disabled = i === 0; zProx.disabled = i === N - 1;
    var sc = zoom.querySelector('.rv-zoom-sc'); sc.scrollTop = 0; sc.scrollLeft = 0;
  }
  function abrirZoom(i, origem) {
    if (!zoom) criarZoom();
    zOrigem = origem || null; zoom.classList.toggle('big', mq.matches); rotuloBig();
    mostrarZoom(i); zoom.hidden = false; document.documentElement.style.overflow = 'hidden'; zoom._fechar.focus();
  }
  function fecharZoom() {
    zoom.hidden = true; document.documentElement.style.overflow = '';
    mover(paraS(zPag));   /* o livro acompanha a página que a pessoa estava lendo */
    if (zOrigem && document.body.contains(zOrigem)) zOrigem.focus(); else stage.focus();
  }

  /* ---------- versão em texto ---------- */
  var cx = document.getElementById('rv-txt-in');
  if (cx) PAGINAS.forEach(function (p, i) {
    var sec = el('section'); sec.appendChild(el('h3', null, 'Página ' + (i + 1) + ': ' + p.t));
    var ul = null;
    p.txt.forEach(function (l) {
      if (l.indexOf('• ') === 0) { if (!ul) { ul = el('ul'); sec.appendChild(ul); } ul.appendChild(el('li', null, l.slice(2))); }
      else { ul = null; sec.appendChild(el('p', null, l)); }
    });
    cx.appendChild(sec);
  });

  window.OBVA_revista = { mover: mover, abrirZoom: abrirZoom, curl: function (i, t) { desenharCurl(i, t); }, estado: function () { return { s: s, single: single, visiveis: visiveis() }; }, paginas: PAGINAS };
})();
