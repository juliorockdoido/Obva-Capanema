/* ============================================================
   BOLETIM DO VAREJO Nº 1 | revista interativa
   - Os números vêm do dados.js (via resultados.js): nada é digitado aqui.
   - A virada de folha é CSS 3D; o som é sintetizado no navegador
     (Web Audio), então não há arquivo de áudio.
   - Setas do teclado, clique nas bordas, arrastar e sumário funcionam.
   ============================================================ */
(function () {
  'use strict';
  var R = window.OBVA_R;
  var book = document.getElementById('rv-book');
  if (!R || !book) return;
  var CFG = typeof CONFIG !== 'undefined' ? CONFIG : {};

  var ids = R.ids, total = R.total, cons = R.cons, nome = R.nome, pct = R.pct, somaK = R.somaK, lista = R.lista, achar = R.achar;
  var COR = { ok: '#1FA971', bad: '#E5383B', mid: '#FF8A3D', warn: '#F5B700', verde: '#1F4E3D' };
  var TITULO = 'Boletim do Varejo nº 1';
  var stage = document.getElementById('rv-stage');

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function svg(tag, attrs) { var e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function p1(item, base) { return item ? pct(item[1], base) : 0; }
  function minusc(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  /* ---------- números do boletim (todos calculados do dados.js) ---------- */
  var segs = ids.map(function (i) { return { id: i, nome: nome(i), n: cons(i).n }; }).sort(function (a, b) { return b.n - a.n; });
  var nomes = ids.map(nome);
  var fis = lista('compra', function (c) { return c.g.compra.some(function (x) { return /lojas físicas/i.test(x[0]); }); });
  var fisI = achar(fis.itens, /lojas físicas/i), webI = achar(fis.itens, /eletr/i);
  var dec = lista('decisao'), decP = achar(dec.itens, /^preço/i);
  var pre = lista('precos'), sub = somaK('subiram');
  var cre = somaK('credito'), imp = lista('impacto');
  var pag = lista('pagto'), can = lista('canais');
  var fx = lista('faixa'), rd = lista('renda'), og = lista('origem');
  var credSeg = ids.filter(function (i) { return cons(i).k && cons(i).k.credito; }).map(function (i) { var k = cons(i).k.credito; return { nome: nome(i), p: pct(k[0], k[1]) }; }).sort(function (a, b) { return b.p - a.p; });

  /* ---------- peças de página ---------- */
  var PAGES = [];
  function pagina(titulo, cls, build, sec) { PAGES.push({ titulo: titulo, cls: cls || '', build: build, sec: sec }); }
  function kicker(t) { return el('div', 'rv-k', t); }
  function titulo(t) { return el('h2', 'rv-t', t); }
  function barras(itens) {
    var box = el('div', 'rv-bars');
    itens.forEach(function (b) {
      var r = el('div', 'rv-b' + (b.forte ? ' forte' : ''));
      r.appendChild(el('span', 'rv-bl', b.rot)); r.appendChild(el('b', 'rv-bv', b.txt));
      var tr = el('div', 'rv-bt'), f = el('i'); f.style.setProperty('--w', Math.max(b.frac * 100, 2.5) + '%'); f.style.setProperty('--c', b.cor || COR.warn);
      tr.appendChild(f); r.appendChild(tr); box.appendChild(r);
    });
    return box;
  }
  function anel(p, cor, centro, sub) {
    var s = svg('svg', { viewBox: '0 0 120 120', 'class': 'rv-ring', role: 'img', 'aria-label': p + '%' });
    s.style.setProperty('--c', cor); s.style.setProperty('--p', p);
    s.appendChild(svg('circle', { 'class': 'bg', cx: 60, cy: 60, r: 48 }));
    s.appendChild(svg('circle', { 'class': 'fg', cx: 60, cy: 60, r: 48, pathLength: 100, transform: 'rotate(-90 60 60)' }));
    var a = svg('text', { 'class': 'rn', x: 60, y: 63 }); a.textContent = centro; s.appendChild(a);
    var b = svg('text', { 'class': 'rs', x: 60, y: 80 }); b.textContent = sub; s.appendChild(b);
    return s;
  }
  function empilhada(itens) {
    var w = el('div'), st = el('div', 'rv-stack'), lg = el('div', 'rv-leg');
    itens.forEach(function (it) {
      var i = el('i'); i.style.setProperty('--f', it.v); i.style.setProperty('--c', it.cor); i.title = it.rot + ': ' + it.txt; st.appendChild(i);
      var l = el('span'); var m = el('i'); m.style.setProperty('--c', it.cor); l.appendChild(m); l.appendChild(document.createTextNode(it.rot + ' ' + it.txt)); lg.appendChild(l);
    });
    w.appendChild(st); w.appendChild(lg); return w;
  }
  function destaque(num, frase) { var f = document.createDocumentFragment(); f.appendChild(el('div', 'rv-big', num)); f.appendChild(el('p', 'rv-lead', frase)); return f; }
  function cap(t) { return el('p', 'rv-cap', t); }
  function ap(parent) { for (var i = 1; i < arguments.length; i++) if (arguments[i]) parent.appendChild(arguments[i]); return parent; }
  function baseCap(b, parcial, extra) { return 'Base: ' + b + ' consumidores' + (parcial ? ', nos segmentos que fizeram essa pergunta' : '') + '.' + (extra ? ' ' + extra : ''); }
  function itensTop(l, n, destacarPrimeiro, cor) {
    return l.itens.slice(0, n).map(function (x, i) { return { rot: x[0], frac: x[1] / l.b, txt: pct(x[1], l.b) + '%', forte: destacarPrimeiro && i === 0, cor: destacarPrimeiro && i === 0 ? COR.ok : (cor || COR.warn) }; });
  }

  /* 1. capa */
  pagina('Capa', 'capa', function (c) {
    ap(c, kicker('OBVA-Capanema'));
    c.appendChild(el('h1', 'rv-capa-t', 'Boletim do Varejo'));
    var n = el('span', 'rv-capa-n', 'nº 1'); c.appendChild(n);
    c.appendChild(el('p', 'rv-capa-s', 'Primeiros resultados da pesquisa com consumidores do comércio de Capanema, no Pará.'));
    var g = el('div', 'rv-capa-g'); g.setAttribute('aria-hidden', 'true');
    var vals = credSeg.length ? credSeg.map(function (x) { return x.p; }) : [60, 45];
    var mx = Math.max.apply(null, vals);
    vals.forEach(function (v) { var i = el('i'); i.style.setProperty('--h', (v / mx * 100) + '%'); g.appendChild(i); });
    c.appendChild(g);
    c.appendChild(el('p', 'rv-capa-r', 'Observatório do Comércio Varejista · UFRA Capanema · Dezembro de 2026'));
  });

  /* 2. apresentação */
  pagina('Sobre este boletim', '', function (c) {
    ap(c, kicker('Apresentação'), titulo('O que é este boletim'));
    c.appendChild(el('p', 'rv-p', 'O OBVA-Capanema é um projeto de pesquisa e extensão da UFRA, campus Capanema. É orientado pelo Prof. Dr. Jaime Viana de Sousa e reúne 15 discentes de Ciências Contábeis e Administração.'));
    c.appendChild(el('p', 'rv-p', 'A pesquisa ouve consumidores e lojistas do varejo local. Nesta primeira rodada, respondem aqui os consumidores de ' + ids.length + ' segmentos: ' + nomes.map(minusc).join(', ').replace(/, ([^,]*)$/, ' e $1') + '.'));
    c.appendChild(el('p', 'rv-p', 'Os números vêm direto das respostas. Onde faltou gente para responder, o boletim avisa, em vez de preencher o espaço.'));
    var b = el('div', 'rv-box'); b.appendChild(el('b', null, 'Como ler. ')); b.appendChild(document.createTextNode('Cada porcentagem é o número de pessoas que marcou uma opção dividido pelo número de pessoas que respondeu àquela pergunta. Quando a pessoa podia marcar mais de uma opção, a soma passa de 100%.')); c.appendChild(b);
    c.appendChild(el('div', 'rv-sp'));
    c.appendChild(cap('Contato: ' + (CFG.email || 'obva.capanema@gmail.com')));
  }, 'Apresentação');

  /* 3. sumário (preenchido depois que a lista de páginas existe) */
  pagina('Sumário', '', function (c) {
    ap(c, kicker('Neste número'), titulo('Sumário'));
    var ul = el('ul', 'rv-toc');
    PAGES.forEach(function (pg, i) {
      if (!pg.sec) return;
      var li = el('li'), b = el('button'); b.type = 'button';
      b.appendChild(el('span', 'n', String(ul.children.length + 1).padStart(2, '0'))); b.appendChild(el('span', null, pg.sec)); b.appendChild(el('span', 'p', 'p. ' + (i + 1)));
      b.setAttribute('aria-label', pg.sec + ', página ' + (i + 1));
      b.addEventListener('click', function () { irPagina(i); });
      li.appendChild(b); ul.appendChild(li);
    });
    c.appendChild(ul);
  });

  /* 4. quem respondeu */
  pagina('Quem respondeu', '', function (c) {
    ap(c, kicker('Quem respondeu'), titulo('Consumidores de Capanema'));
    c.appendChild(destaque(String(total), 'pessoas responderam, em ' + ids.length + ' segmentos'));
    c.appendChild(barras(segs.map(function (s) { return { rot: s.nome, frac: s.n / segs[0].n, txt: String(s.n), cor: COR.warn }; })));
    var st = el('div', 'rv-stats');
    [[p1(achar(fx.itens, /^18 a 24/), fx.b), 'têm de 18 a 24 anos'], [p1(achar(rd.itens, /^até 1 sm/i), rd.b), 'vivem em famílias com renda de até 1 salário mínimo'], [p1(achar(og.itens, /urbana/i), og.b), 'moram na área urbana de Capanema']].forEach(function (x) {
      var d = el('div', 'rv-st'); d.appendChild(el('b', null, x[0] + '%')); d.appendChild(el('span', null, x[1])); st.appendChild(d);
    });
    c.appendChild(st);
    c.appendChild(el('div', 'rv-sp')); c.appendChild(cap('Base: ' + total + ' consumidores. Faixa etária, renda e procedência calculadas sobre quem respondeu cada pergunta.'));
  }, 'Quem respondeu');

  /* 5. onde compram */
  pagina('Onde compram', '', function (c) {
    ap(c, kicker('Onde compram'), titulo('Compram nas lojas da cidade'));
    var w = el('div', 'rv-ring-w');
    w.appendChild(anel(p1(fisI, fis.b), COR.ok, String(fisI ? fisI[1] : 0), 'de ' + fis.b));
    var d = el('div'); d.appendChild(el('div', 'rv-big', p1(fisI, fis.b) + '%')); d.lastChild.style.fontSize = '3.6em'; d.lastChild.style.marginTop = '0';
    d.appendChild(el('p', 'rv-lead', 'compram em lojas físicas de Capanema')); w.appendChild(d); c.appendChild(w);
    if (webI) { var s = el('div', 'rv-st1'); s.appendChild(el('b', null, p1(webI, fis.b) + '%')); s.appendChild(el('span', null, 'também compram pelo comércio eletrônico')); c.appendChild(s); }
    ids.forEach(function (i) {
      var g = cons(i).g.compra; if (!g || g.some(function (x) { return /lojas físicas/i.test(x[0]); })) return;
      var top = g.slice(0, 3).map(function (x) { return minusc(x[0]) + ' (' + pct(x[1], cons(i).n) + '%)'; }).join(', ').replace(/, ([^,]*)$/, ' e $1');
      c.appendChild(el('p', 'rv-p', 'Em ' + minusc(nome(i)) + ', os lugares são outros: ' + top + '.'));
    });
    c.appendChild(el('div', 'rv-sp')); c.appendChild(cap(baseCap(fis.b, fis.qtos < ids.length, 'Cada pessoa podia marcar mais de um lugar.')));
  }, 'Onde compram');

  /* 6. o que pesa na escolha */
  pagina('O que pesa na escolha', '', function (c) {
    ap(c, kicker('Escolha da loja'), titulo('O preço lidera a escolha'));
    c.appendChild(destaque(p1(decP, dec.b) + '%', 'citam o preço como fator na escolha da loja'));
    c.appendChild(barras(itensTop(dec, 5, true)));
    if (dec.itens[1]) c.appendChild(el('p', 'rv-p', dec.itens[1][0] + ' vem em seguida, com ' + pct(dec.itens[1][1], dec.b) + '%.'));
    c.appendChild(el('div', 'rv-sp')); c.appendChild(cap(baseCap(dec.b, dec.qtos < ids.length, 'Cada pessoa podia marcar mais de um fator.')));
  }, 'O que pesa na escolha');

  /* 7. preços */
  pagina('Preços', '', function (c) {
    ap(c, kicker('Preços'), titulo('A alta de preços foi sentida'));
    c.appendChild(destaque(sub ? pct(sub.v, sub.b) + '%' : '–', 'sentiram os preços subirem nos últimos 6 meses'));
    c.appendChild(barras(pre.itens.map(function (x) {
      var cor = /moderada/i.test(x[0]) ? COR.warn : /acentuada/i.test(x[0]) ? COR.bad : /estabilidade/i.test(x[0]) ? COR.ok : COR.mid;
      return { rot: x[0], frac: x[1] / pre.b, txt: pct(x[1], pre.b) + '%', cor: cor };
    })));
    c.appendChild(el('div', 'rv-sp')); c.appendChild(cap('Base: ' + (sub ? sub.b : pre.b) + ' consumidores. Alguns segmentos não detalharam se a alta foi moderada ou acentuada.'));
  }, 'Preços');

  /* 8. crédito */
  pagina('Parcelamento e crédito', '', function (c) {
    ap(c, kicker('Crédito'), titulo('Parcelamento e crédito pesam'));
    c.appendChild(destaque(cre ? pct(cre.v, cre.b) + '%' : '–', 'já adiaram ou desistiram de comprar por falta de parcelamento ou crédito'));
    function rotImp(r) { if (/nunca/i.test(r)) return r; var resto = r.replace(/^Adiou ou desistiu\s*/i, '').replace(/^\(.*\)$/, '(vezes não detalhadas)'); return 'Adiou ' + resto; }
    function corImp(r) { return /nunca/i.test(r) ? COR.ok : /v[aá]rias/i.test(r) ? COR.bad : /ao menos/i.test(r) ? COR.mid : COR.warn; }
    var ord = imp.itens.slice().sort(function (a, b) { return (/nunca/i.test(b[0]) ? 1 : 0) - (/nunca/i.test(a[0]) ? 1 : 0); });
    c.appendChild(empilhada(ord.map(function (x) { return { rot: rotImp(x[0]), v: x[1], txt: pct(x[1], imp.b) + '%', cor: corImp(x[0]) }; })));
    c.appendChild(el('p', 'rv-sub', 'Por segmento'));
    var linhas = credSeg.map(function (x) { return { rot: x.nome, frac: x.p / 100, txt: x.p + '%', cor: COR.warn }; });
    if (cre) linhas.push({ rot: 'Todos os segmentos', frac: pct(cre.v, cre.b) / 100, txt: pct(cre.v, cre.b) + '%', cor: COR.bad, forte: true });
    c.appendChild(barras(linhas));
    c.appendChild(el('div', 'rv-sp')); c.appendChild(cap('Base: ' + (cre ? cre.b : imp.b) + ' consumidores.'));
  }, 'Parcelamento e crédito');

  /* 9. pagamento */
  pagina('Formas de pagamento', '', function (c) {
    ap(c, kicker('Pagamento'), titulo('Como as pessoas pagam'));
    var top = pag.itens[0];
    c.appendChild(destaque(top ? pct(top[1], pag.b) + '%' : '–', top ? 'usam ' + top[0] + ', a forma de pagamento mais citada' : ''));
    c.appendChild(barras(itensTop(pag, 5, true)));
    if (pag.itens[2]) c.appendChild(el('p', 'rv-p', pag.itens[1][0] + ' (' + pct(pag.itens[1][1], pag.b) + '%) e ' + minusc(pag.itens[2][0]) + ' (' + pct(pag.itens[2][1], pag.b) + '%) vêm logo atrás.'));
    c.appendChild(el('div', 'rv-sp')); c.appendChild(cap(baseCap(pag.b, pag.qtos < ids.length, 'Cada pessoa podia marcar mais de uma forma.')));
  }, 'Formas de pagamento');

  /* 10. ofertas */
  pagina('Onde descobrem ofertas', '', function (c) {
    ap(c, kicker('Ofertas'), titulo('Onde as ofertas são descobertas'));
    var top = can.itens[0];
    c.appendChild(destaque(top ? pct(top[1], can.b) + '%' : '–', top ? 'citam ' + top[0] + ' como o canal em que mais descobrem ofertas' : ''));
    c.appendChild(barras(itensTop(can, 6, true)));
    if (can.itens[1]) c.appendChild(el('p', 'rv-p', can.itens[1][0] + ' aparece em segundo, com ' + pct(can.itens[1][1], can.b) + '%.'));
    c.appendChild(el('div', 'rv-sp')); c.appendChild(cap(baseCap(can.b, can.qtos < ids.length, 'Cada pessoa podia marcar mais de um canal.')));
  }, 'Onde descobrem ofertas');

  /* 11. retrato por segmento */
  pagina('Cada segmento, um retrato', '', function (c) {
    ap(c, kicker('Por segmento'), titulo('Cada segmento, um retrato'));
    var g = el('div', 'rv-segs');
    ids.forEach(function (i) {
      var d = cons(i), card = el('div', 'rv-seg');
      card.appendChild(el('h3', null, nome(i))); card.appendChild(el('small', null, d.n + ' consumidores'));
      var linhas = [];
      if (d.k && d.k.credito) linhas.push({ rot: 'Adiaram por crédito', frac: d.k.credito[0] / d.k.credito[1], txt: pct(d.k.credito[0], d.k.credito[1]) + '%', cor: COR.bad });
      if (d.k && d.k.subiram) linhas.push({ rot: 'Preços subiram', frac: d.k.subiram[0] / d.k.subiram[1], txt: pct(d.k.subiram[0], d.k.subiram[1]) + '%', cor: COR.mid });
      if (d.k && d.k.preco) linhas.push({ rot: 'Preço pesa', frac: d.k.preco[0] / d.k.preco[1], txt: pct(d.k.preco[0], d.k.preco[1]) + '%', cor: COR.warn });
      card.appendChild(barras(linhas)); g.appendChild(card);
    });
    c.appendChild(g);
    c.appendChild(el('div', 'rv-sp')); c.appendChild(cap('Cada barra é a porcentagem dentro do próprio segmento. Nem toda pergunta foi feita em todos os segmentos.'));
  }, 'Cada segmento, um retrato');

  /* 12. o que os números sugerem */
  pagina('O que os números sugerem', '', function (c) {
    ap(c, kicker('Leitura'), titulo('O que os números sugerem'));
    var ul = el('ul', 'rv-ideas');
    function ideia(n, t) { var li = el('li'); li.appendChild(el('b', null, n)); li.appendChild(el('span', null, t)); ul.appendChild(li); }
    if (decP) ideia(p1(decP, dec.b) + '%', 'citam o preço ao escolher a loja. Deixar preço e condições de pagamento claros pode facilitar a decisão de compra.');
    if (cre) ideia(pct(cre.v, cre.b) + '%', 'já adiaram ou desistiram por falta de parcelamento ou crédito' + (credSeg[0] ? ' (em ' + minusc(credSeg[0].nome) + ', ' + credSeg[0].p + '%)' : '') + '. Oferecer mais prazo é uma hipótese a testar.');
    if (can.itens[0]) ideia(pct(can.itens[0][1], can.b) + '%', 'descobrem ofertas por ' + can.itens[0][0] + '' + (can.itens[1] ? ', e a ' + minusc(can.itens[1][0]) + ' vem logo depois (' + pct(can.itens[1][1], can.b) + '%).' : '.'));
    if (fisI) ideia(p1(fisI, fis.b) + '%', 'compram em lojas físicas de Capanema; o comércio eletrônico aparece em ' + p1(webI, fis.b) + '%.');
    c.appendChild(ul);
    c.appendChild(el('div', 'rv-sp')); c.appendChild(cap('Pistas, não conclusões: a amostra é por conveniência e os números são indicativos.'));
  }, 'O que os números sugerem');

  /* 13. lojistas e limites */
  pagina('Lojistas e limites da pesquisa', '', function (c) {
    ap(c, kicker('Lojistas e limites'), titulo('Ainda não ouvimos lojistas o bastante'));
    c.appendChild(el('p', 'rv-p', 'Nesta rodada, poucos lojistas responderam. Por isso o boletim não traz resultados dessa parte: preferimos avisar a mostrar números frágeis.'));
    var a = el('a', 'rv-btn', 'Sou lojista e quero responder →'); a.href = 'index.html#participe'; c.appendChild(a);
    c.appendChild(el('p', 'rv-sub', 'Limites desta pesquisa'));
    var ul = el('ul', 'rv-lim');
    ['A amostra é por conveniência: os números são indicativos e não representam toda a população de Capanema.', 'Algumas perguntas não foram feitas em todos os segmentos, então as bases mudam de uma página para outra. Cada página informa a sua.', 'Os segmentos têm tamanhos diferentes; os maiores pesam mais nos números do conjunto.'].forEach(function (t) { ul.appendChild(el('li', null, t)); });
    var li = el('li'); li.appendChild(document.createTextNode('Como cuidamos dos dados está na ')); var l = el('a', 'rv-link', 'política de privacidade'); l.href = 'privacidade.html'; li.appendChild(l); li.appendChild(document.createTextNode('.')); ul.appendChild(li);
    c.appendChild(ul);
  }, 'Lojistas e limites');

  /* 14. contracapa */
  pagina('Contracapa', 'fim', function (c) {
    ap(c, kicker('OBVA-Capanema'));
    c.appendChild(el('h2', 'rv-capa-t', 'A pesquisa continua'));
    c.appendChild(el('p', 'rv-capa-s', 'Quer responder, fazer parte ou receber o próximo número? Fale com a equipe.'));
    var mail = CFG.email || 'obva.capanema@gmail.com';
    var p = el('p', 'rv-capa-s'); var a = el('a', null, mail); a.href = 'mailto:' + mail; p.appendChild(a); c.appendChild(p);
    var host = /^https?:$/.test(location.protocol) ? location.host : '';
    c.appendChild(el('div', 'rv-sel', host ? host + '  ·  ' + TITULO : TITULO));
    c.appendChild(el('p', 'rv-capa-r', 'Projeto de pesquisa e extensão · UFRA Capanema · Dezembro de 2026'));
  });

  var N = PAGES.length;
  var L = N / 2;

  /* ---------- montagem das folhas ---------- */
  var mq = window.matchMedia('(max-width: 820px)');
  var single = mq.matches, s = 0, leaves = [], faces = [], timers = [];
  function reduzido() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  function montarPagina(i) {
    var pg = PAGES[i], root = el('div', 'rv-page ' + pg.cls), inn = el('div', 'rv-in');
    root.setAttribute('data-p', i + 1);
    pg.build(inn); root.appendChild(inn);
    if (!pg.cls) {
      var fo = el('div', 'rv-fo'); fo.setAttribute('aria-hidden', 'true');
      var left = (i + 1) % 2 === 0, num = el('b', null, String(i + 1)), tt = el('span', null, TITULO);
      if (left) { fo.appendChild(num); fo.appendChild(tt); } else { fo.appendChild(tt); fo.appendChild(num); }
      root.appendChild(fo);
    }
    root.setAttribute('aria-label', 'Página ' + (i + 1) + ': ' + pg.titulo);
    return root;
  }
  function face(i, cls) { var f = el('div', 'rv-face ' + cls); f.appendChild(montarPagina(i)); faces[i] = f; return f; }
  function construir() {
    book.textContent = ''; leaves = []; faces = [];
    book.classList.toggle('single', single);
    var n = single ? N : L;
    for (var k = 0; k < n; k++) {
      var lf = el('div', 'rv-leaf');
      lf.appendChild(face(single ? k : 2 * k, 'front'));
      if (!single) lf.appendChild(face(2 * k + 1, 'verso'));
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
  function atualizar(novasVisiveis) {
    leaves.forEach(function (lf, i) { lf.classList.toggle('flip', i < s); });
    book.style.transform = single ? '' : (s === 0 ? 'translateX(-25%)' : s === L ? 'translateX(25%)' : '');
    stage.setAttribute('data-pos', single ? 'meio' : s === 0 ? 'capa' : s === L ? 'fim' : 'meio');
    var v = visiveis();
    faces.forEach(function (f, i) {
      var on = v.indexOf(i) > -1;
      if (on) f.removeAttribute('inert'); else f.setAttribute('inert', '');
      var pg = f.firstChild;
      if (on) { if (novasVisiveis) setTimeout(function () { if (visiveis().indexOf(i) > -1) pg.classList.add('on'); }, reduzido() ? 0 : 420); else pg.classList.add('on'); }
      else pg.classList.remove('on');
    });
    var t = posTexto();
    document.getElementById('rv-pos').textContent = t;
    document.getElementById('rv-prog').style.width = (s / maxS() * 100) + '%';
    document.getElementById('rv-ant').disabled = s === 0;
    document.getElementById('rv-prox').disabled = s === maxS();
    document.getElementById('rv-live').textContent = t + ': ' + v.map(function (i) { return PAGES[i].titulo; }).join(' e ');
    try { history.replaceState(null, '', '#p' + (v[0] + 1)); } catch (e) {}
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
    /* o deslizar da folha: ruído filtrado que sobe e desce */
    var src = c.createBufferSource(); src.buffer = ruido; src.playbackRate.value = .9 + Math.random() * .2;
    var f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = .8;
    f.frequency.setValueAtTime(grave ? 450 : 650, t); f.frequency.exponentialRampToValueAtTime(grave ? 2200 : 3600, t + .24); f.frequency.exponentialRampToValueAtTime(1300, t + .55);
    var g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5 * v, t + .07); g.gain.exponentialRampToValueAtTime(.16 * v, t + .3); g.gain.exponentialRampToValueAtTime(.0001, t + .64);
    src.connect(f); f.connect(g); g.connect(c.destination); src.start(t); src.stop(t + .7);
    /* a folha assenta: um toque curto e surdo */
    var t2 = t + .46, s2 = c.createBufferSource(); s2.buffer = ruido;
    var f2 = c.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = grave ? 420 : 600;
    var g2 = c.createGain(); g2.gain.setValueAtTime(.0001, t2); g2.gain.exponentialRampToValueAtTime(.42 * v, t2 + .012); g2.gain.exponentialRampToValueAtTime(.0001, t2 + .16);
    s2.connect(f2); f2.connect(g2); g2.connect(c.destination); s2.start(t2); s2.stop(t2 + .2);
    if (grave) { var o = c.createOscillator(), go = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(120, t2); o.frequency.exponentialRampToValueAtTime(60, t2 + .18);
      go.gain.setValueAtTime(.0001, t2); go.gain.exponentialRampToValueAtTime(.3 * v, t2 + .015); go.gain.exponentialRampToValueAtTime(.0001, t2 + .22); o.connect(go); go.connect(c.destination); o.start(t2); o.stop(t2 + .25); }
  }

  /* ---------- movimento ---------- */
  function mover(novo, semSom) {
    novo = Math.max(0, Math.min(maxS(), novo)); if (novo === s) return;
    var antes = s, dir = novo > antes ? 1 : -1, rapido = reduzido(); s = novo;
    var ordem = []; for (var i = Math.min(antes, s); i < Math.max(antes, s); i++) ordem.push(i); if (dir < 0) ordem.reverse();
    var passo = ordem.length > 6 ? 45 : 85;
    ordem.forEach(function (i, idx) {
      var lf = leaves[i], atraso = rapido ? 0 : idx * passo;
      clearTimeout(timers[i]);
      lf.style.transitionDelay = atraso + 'ms'; lf.style.zIndex = N + 10 + (dir > 0 ? i : N - i); lf.classList.add('vira');
      timers[i] = setTimeout(function () { lf.classList.remove('vira'); lf.style.transitionDelay = ''; lf.style.zIndex = zFinal(i); }, (rapido ? 0 : 1000) + atraso + 80);
      if (!semSom && idx < 4) somFolha(atraso / 1000, idx === 0 ? 1 : .7, (antes === 0 || s === 0 || antes === maxS() || s === maxS()) && idx === 0);
    });
    atualizar(true);
  }
  function paraS(pagina) { return single ? pagina : Math.ceil(pagina / 2); }
  function irPagina(pagina) { mover(paraS(Math.max(0, Math.min(N - 1, pagina)))); }

  /* ---------- construção inicial ---------- */
  var inicial = (location.hash.match(/^#p(\d+)$/) || [])[1];
  construir();
  if (inicial) s = paraS(Math.max(0, Math.min(N - 1, parseInt(inicial, 10) - 1)));
  book.classList.add('sem-anim'); leaves.forEach(function (lf, i) { lf.style.zIndex = zFinal(i); }); atualizar(false);
  requestAnimationFrame(function () { requestAnimationFrame(function () { book.classList.remove('sem-anim'); }); });

  mq.addEventListener('change', function () {
    var v = visiveis()[0]; single = mq.matches; s = paraS(v);
    book.classList.add('sem-anim'); construir(); leaves.forEach(function (lf, i) { lf.style.zIndex = zFinal(i); }); atualizar(false);
    requestAnimationFrame(function () { requestAnimationFrame(function () { book.classList.remove('sem-anim'); }); });
  });

  /* ---------- controles ---------- */
  document.getElementById('rv-ant').addEventListener('click', function () { mover(s - 1); });
  document.getElementById('rv-prox').addEventListener('click', function () { mover(s + 1); });
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target; if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); mover(s + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); mover(s - 1); }
    else if (e.key === 'Home') { e.preventDefault(); mover(0); }
    else if (e.key === 'End') { e.preventDefault(); mover(maxS()); }
  });

  var ini = null, arrastou = false;
  stage.addEventListener('pointerdown', function (e) { ini = { x: e.clientX, y: e.clientY }; arrastou = false; });
  stage.addEventListener('pointerup', function (e) {
    if (!ini) return; var dx = e.clientX - ini.x, dy = e.clientY - ini.y; ini = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { arrastou = true; mover(s + (dx < 0 ? 1 : -1)); }
  });
  stage.addEventListener('pointercancel', function () { ini = null; });
  stage.addEventListener('click', function (e) {
    if (arrastou) { arrastou = false; return; }
    if (e.target.closest && e.target.closest('a,button')) return;
    var r = book.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right) return;
    var x = (e.clientX - r.left) / r.width;
    if (single) mover(x > .45 ? s + 1 : s - 1);
    else if (s === 0) mover(1);
    else if (s === L) mover(L - 1);
    else mover(x > .5 ? s + 1 : s - 1);
  });

  var bs = document.getElementById('rv-som');
  if (bs) bs.addEventListener('click', function () {
    somLigado = !somLigado; bs.setAttribute('aria-pressed', somLigado ? 'true' : 'false');
    bs.setAttribute('aria-label', somLigado ? 'Som das páginas ligado. Ativar para desligar' : 'Som das páginas desligado. Ativar para ligar');
    if (somLigado) somFolha(0, .8, false);
  });
  var bp = document.getElementById('print-btn'); if (bp) bp.addEventListener('click', function () { window.print(); });

  window.OBVA_revista = { mover: mover, irPagina: irPagina, paginas: PAGES, estado: function () { return { s: s, single: single, visiveis: visiveis() }; } };
})();
