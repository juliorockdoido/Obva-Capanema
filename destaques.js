/* ============================================================
   RESULTADOS-CHAVE NA PÁGINA INICIAL | OBVA-Capanema
   Lê o dados.js (nada é digitado aqui): os números mudam sozinhos
   quando o dados.js é atualizado. Cada cartão pode ser baixado
   como imagem PNG (1080 x 1350) para divulgar nas redes.
   ============================================================ */
(function () {
  'use strict';
  var R = window.OBVA_R;
  var raiz = document.getElementById('destaques');
  if (!R || !raiz) return;

  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ids = R.ids, total = R.total, cons = R.cons, nome = R.nome, pct = R.pct, somaK = R.somaK, lista = R.lista, achar = R.achar, baseTxt = R.baseTxt;
  if (!ids.length) { raiz.hidden = true; return; }

  /* ---------- quais resultados aparecem, e em que ordem ----------
     Para trocar uma imagem, mude os nomes abaixo. Disponíveis: quem-respondeu, lojas-fisicas, preco-pesa,
     falta-de-credito, precos-subiram, forma-de-pagamento, canais-oferta. */
  var MOSTRAR = ['quem-respondeu', 'preco-pesa', 'falta-de-credito', 'canais-oferta'];

  /* ---------- os resultados (cada um vira um cartão e uma imagem) ---------- */
  var specs = [];

  var fis = lista('compra', function (c) { return c.g.compra.some(function (x) { return /lojas físicas/i.test(x[0]); }); });
  var fisItem = achar(fis.itens, /lojas físicas/i);
  if (fisItem) specs.push({
    id: 'lojas-fisicas', tipo: 'anel', cor: 'ok', num: pct(fisItem[1], fis.b) + '%', frase: 'compram em lojas físicas de Capanema',
    v: fisItem[1], b: fis.b, base: baseTxt(fis.b, fis.qtos < ids.length)
  });

  var dec = lista('decisao'), decPreco = achar(dec.itens, /^preço/i);
  if (decPreco) specs.push({
    id: 'preco-pesa', tipo: 'barras', corForte: 'ok', num: pct(decPreco[1], dec.b) + '%', frase: 'citam o preço como fator na escolha da loja',
    titulo: 'O que pesa na escolha da loja',
    barras: dec.itens.slice(0, 4).map(function (x, i) { return { rot: x[0], frac: x[1] / dec.b, txt: pct(x[1], dec.b) + '%', forte: x === decPreco }; }),
    base: baseTxt(dec.b, dec.qtos < ids.length) + '. Cada pessoa podia marcar mais de um fator'
  });

  var cre = somaK('credito');
  if (cre) {
    var porSeg = ids.filter(function (i) { return cons(i).k && cons(i).k.credito; }).map(function (i) { var k = cons(i).k.credito; return { rot: nome(i), p: pct(k[0], k[1]) }; })
      .sort(function (a, b) { return b.p - a.p; });
    var linhas = porSeg.map(function (x) { return { rot: x.rot, frac: x.p / 100, txt: x.p + '%' }; });
    linhas.push({ rot: 'Todos os segmentos', frac: pct(cre.v, cre.b) / 100, txt: pct(cre.v, cre.b) + '%', forte: true });
    specs.push({
      id: 'falta-de-credito', tipo: 'barras', corForte: 'bad', num: pct(cre.v, cre.b) + '%', frase: 'já adiaram ou desistiram de comprar por falta de parcelamento ou crédito',
      titulo: 'Por segmento', barras: linhas, base: baseTxt(cre.b, false)
    });
  }

  var sub = somaK('subiram');
  if (sub) specs.push({
    id: 'precos-subiram', tipo: 'anel', cor: 'bad', num: pct(sub.v, sub.b) + '%', frase: 'sentiram os preços subirem nos últimos 6 meses',
    v: sub.v, b: sub.b, base: baseTxt(sub.b, false)
  });

  var pag = lista('pagto');
  if (pag.itens.length) specs.push({
    id: 'forma-de-pagamento', tipo: 'barras', corForte: 'ok', num: pct(pag.itens[0][1], pag.b) + '%', frase: 'usam ' + pag.itens[0][0] + ', a forma de pagamento mais citada',
    titulo: 'Formas de pagamento mais usadas',
    barras: pag.itens.slice(0, 5).map(function (x, i) { return { rot: x[0], frac: x[1] / pag.b, txt: pct(x[1], pag.b) + '%', forte: i === 0 }; }),
    base: baseTxt(pag.b, false) + '. Cada pessoa podia marcar mais de uma forma'
  });

  var can = lista('canais');
  if (can.itens.length) specs.push({
    id: 'canais-oferta', tipo: 'barras', corForte: 'ok', num: pct(can.itens[0][1], can.b) + '%',
    frase: 'citam ' + can.itens[0][0] + ' como o canal em que mais descobrem ofertas',
    titulo: 'Onde descobrem ofertas',
    barras: can.itens.slice(0, 5).map(function (x, i) { return { rot: x[0], frac: x[1] / can.b, txt: pct(x[1], can.b) + '%', forte: i === 0 }; }),
    base: baseTxt(can.b, can.qtos < ids.length) + '. Cada pessoa podia marcar mais de um canal'
  });

  var quem = ids.map(function (i) { return { rot: nome(i), n: cons(i).n }; }).sort(function (a, b) { return b.n - a.n; });
  specs.push({
    id: 'quem-respondeu', tipo: 'barras', corForte: 'ok', num: String(total), frase: 'consumidores responderam, em ' + ids.length + (ids.length === 1 ? ' segmento' : ' segmentos') + ' do varejo',
    titulo: 'Respostas por segmento',
    barras: quem.map(function (x) { return { rot: x.rot, frac: x.n / quem[0].n, txt: String(x.n) }; }),
    base: 'Consumidores de Capanema que responderam ao questionário'
  });

  specs = MOSTRAR.map(function (id) { return specs.filter(function (sp) { return sp.id === id; })[0]; }).filter(Boolean);
  if (specs.length === 4) raiz.classList.add('dz-4');

  /* ---------- cartões na página ---------- */
  var SVGNS = 'http://www.w3.org/2000/svg';
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function svg(tag, attrs) { var e = document.createElementNS(SVGNS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }

  function anel(sp) {
    var p = parseInt(sp.num, 10), C = 2 * Math.PI * 48;
    var s = svg('svg', { viewBox: '0 0 120 120', 'class': 'dz-ring ' + sp.cor, role: 'img', 'aria-label': sp.num + ': ' + sp.v + ' de ' + sp.b + ' consumidores' });
    s.appendChild(svg('circle', { 'class': 'bg', cx: 60, cy: 60, r: 48 }));
    var fg = svg('circle', { 'class': 'fg', cx: 60, cy: 60, r: 48, transform: 'rotate(-90 60 60)', 'stroke-dasharray': (calm ? C * p / 100 : 0) + ' ' + C });
    s.appendChild(fg);
    var t1 = svg('text', { 'class': 'big', x: 60, y: 62, 'text-anchor': 'middle' }); t1.textContent = sp.v; s.appendChild(t1);
    var t2 = svg('text', { 'class': 'sm', x: 60, y: 80, 'text-anchor': 'middle' }); t2.textContent = 'de ' + sp.b; s.appendChild(t2);
    if (!calm) requestAnimationFrame(function () { requestAnimationFrame(function () { fg.setAttribute('stroke-dasharray', (C * p / 100) + ' ' + C); }); });
    return s;
  }
  function barras(sp) {
    var box = el('div', 'dz-bars');
    sp.barras.forEach(function (b) {
      var r = el('div', 'dz-b' + (b.forte ? ' forte ' + sp.corForte : ''));
      r.appendChild(el('span', 'dz-bl', b.rot)); r.appendChild(el('b', 'dz-bv', b.txt));
      var tr = el('div', 'dz-bt'), f = el('i'); tr.appendChild(f); r.appendChild(tr); box.appendChild(r);
      var w = Math.max(b.frac * 100, 3);
      if (calm) f.style.width = w + '%'; else requestAnimationFrame(function () { requestAnimationFrame(function () { f.style.width = w + '%'; }); });
    });
    return box;
  }
  function cartao(sp) {
    var c = el('article', 'card dz-card reveal');
    var top = el('div', 'dz-top'); top.appendChild(el('span', 'dz-n', sp.num)); top.appendChild(el('p', 'dz-f', sp.frase)); c.appendChild(top);
    var vis = el('div', 'dz-vis');
    if (sp.titulo) vis.appendChild(el('p', 'dz-t', sp.titulo));
    vis.appendChild(sp.tipo === 'anel' ? anel(sp) : barras(sp)); c.appendChild(vis);
    c.appendChild(el('p', 'dz-base', sp.base));
    var bt = el('button', 'btn btn-ghost btn-sm dz-dl', 'Baixar imagem'); bt.type = 'button';
    bt.setAttribute('aria-label', 'Baixar imagem: ' + sp.num + ' ' + sp.frase);
    bt.addEventListener('click', function () {
      bt.disabled = true; bt.textContent = 'Gerando…';
      exportar(sp).then(function () { bt.textContent = 'Imagem baixada'; }, function () { bt.textContent = 'Não foi possível gerar'; })
        .then(function () { setTimeout(function () { bt.disabled = false; bt.textContent = 'Baixar imagem'; }, 2200); });
    });
    c.appendChild(bt);
    return c;
  }
  specs.forEach(function (sp) { raiz.appendChild(cartao(sp)); });

  var nota = document.getElementById('destaques-base');
  if (nota) nota.textContent = 'Base: ' + total + ' consumidores (' + quem.map(function (x) { return x.n + ' em ' + x.rot.toLowerCase(); }).join('; ') + '). Amostra por conveniência: os números são indicativos e não representam toda a população de Capanema.';
  var lead = document.getElementById('destaques-lead');
  if (lead) lead.textContent = 'Os resultados mais claros da primeira rodada com consumidores, somando os ' + ids.length + (ids.length === 1 ? ' segmento' : ' segmentos') + ' já pesquisados. A pesquisa continua e os valores se atualizam conforme mais pessoas respondem. Cada cartão pode ser baixado como imagem.';

  /* ---------- imagem PNG (1080 x 1350, formato vertical das redes) ---------- */
  var COR = { ok: '#1FA971', bad: '#E5383B', warn: '#F5B700' };
  function quebra(x, texto, larg) {
    var pal = texto.split(' '), linhas = [], at = '';
    pal.forEach(function (p) { var t = at ? at + ' ' + p : p; if (x.measureText(t).width > larg && at) { linhas.push(at); at = p; } else at = t; });
    if (at) linhas.push(at); return linhas;
  }
  function rr(x, px, py, w, h, r) { x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath(); }
  function desenhar(x, sp, W, H) {
    var M = 80, G = '#1F4E3D', INK = '#17221C', MUTED = '#4F5C55', LINE = '#DDD8C9', TRACK = '#E6E2D6';
    x.fillStyle = '#F6F3EC'; x.fillRect(0, 0, W, H);
    x.textBaseline = 'alphabetic'; x.textAlign = 'left';
    /* faixa de marca */
    x.fillStyle = COR.warn; x.beginPath(); x.arc(M + 9, 108, 9, 0, 7); x.fill();
    x.fillStyle = G; x.font = '600 26px Inter, sans-serif'; if ('letterSpacing' in x) x.letterSpacing = '3px';
    x.fillText('OBVA-CAPANEMA  ·  PESQUISA COM CONSUMIDORES', M + 32, 117); if ('letterSpacing' in x) x.letterSpacing = '0px';
    /* número e frase */
    x.fillStyle = G; x.font = '700 250px "Space Grotesk", Inter, sans-serif'; x.fillText(sp.num, M - 6, 380);
    x.fillStyle = INK; x.font = '600 56px Inter, sans-serif';
    var y = 470; quebra(x, sp.frase, W - 2 * M).slice(0, 3).forEach(function (l) { x.fillText(l, M, y); y += 68; });
    x.font = '600 27px Inter, sans-serif'; var bl = quebra(x, sp.base, W - 2 * M).slice(0, 3), sep = 1215 - (bl.length - 1) * 34;
    var topo = Math.max(y + 36, 700), fim = sep - 45;
    if (sp.titulo) { x.fillStyle = MUTED; x.font = '600 28px Inter, sans-serif'; if ('letterSpacing' in x) x.letterSpacing = '2px'; x.fillText(sp.titulo.toUpperCase(), M, topo + 18); if ('letterSpacing' in x) x.letterSpacing = '0px'; topo += 52; }
    if (sp.tipo === 'anel') {
      var cx = M + 230, cy = (topo + fim) / 2 + 10, R = 190, p = parseInt(sp.num, 10) / 100;
      x.lineWidth = 62; x.lineCap = 'butt'; x.strokeStyle = TRACK; x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.stroke();
      x.strokeStyle = COR[sp.cor]; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p); x.stroke();
      x.textAlign = 'left'; x.fillStyle = INK; x.font = '700 150px "Space Grotesk", Inter, sans-serif'; x.fillText(String(sp.v), cx + R + 90, cy + 20);
      x.fillStyle = MUTED; x.font = '400 44px Inter, sans-serif'; x.fillText('de ' + sp.b + ' consumidores', cx + R + 90, cy + 84);
    } else {
      var n = sp.barras.length, rh = Math.min(96, (fim - topo) / n), lab = rh >= 80 ? 34 : 30, th = rh >= 80 ? 26 : 20, yy = topo;
      sp.barras.forEach(function (b) {
        x.textAlign = 'left'; x.fillStyle = INK; x.font = (b.forte ? '700 ' : '500 ') + lab + 'px Inter, sans-serif'; x.fillText(b.rot, M, yy + lab);
        x.textAlign = 'right'; x.font = '700 ' + (lab + 2) + 'px Inter, sans-serif'; x.fillText(b.txt, W - M, yy + lab);
        var ty = yy + lab + 14, tw = W - 2 * M;
        x.fillStyle = TRACK; rr(x, M, ty, tw, th, th / 2); x.fill();
        x.fillStyle = b.forte ? COR[sp.corForte] : COR.warn; rr(x, M, ty, Math.max(tw * b.frac, th), th, th / 2); x.fill();
        yy += rh;
      });
    }
    /* rodapé */
    x.textAlign = 'left'; x.strokeStyle = LINE; x.lineWidth = 2; x.beginPath(); x.moveTo(M, sep); x.lineTo(W - M, sep); x.stroke();
    x.fillStyle = INK; x.font = '600 27px Inter, sans-serif';
    var by = sep + 47; bl.forEach(function (l) { x.fillText(l, M, by); by += 34; });
    x.fillStyle = MUTED; x.font = '400 24px Inter, sans-serif'; x.fillText('Amostra por conveniência: resultados indicativos, 2026.', M, 1318);
    var site = /^https?:$/.test(location.protocol) ? location.host : 'UFRA Capanema';
    x.textAlign = 'right'; x.fillStyle = G; x.font = '600 24px Inter, sans-serif'; x.fillText(site, W - M, 1318);
  }
  function exportar(sp) {
    var W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var fontes = ['700 100px "Space Grotesk"', '400 30px Inter', '500 30px Inter', '600 30px Inter', '700 30px Inter'];
    var pronto = (document.fonts && document.fonts.load) ? Promise.all(fontes.map(function (f) { return document.fonts.load(f); })).catch(function () {}) : Promise.resolve();
    return pronto.then(function () {
      desenhar(cv.getContext('2d'), sp, W, H);
      return new Promise(function (ok, erro) {
        cv.toBlob(function (blob) {
          if (!blob) return erro(new Error('sem imagem'));
          var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'obva-capanema-' + sp.id + '.png';
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); ok();
        }, 'image/png');
      });
    });
  }
  /* para testes e para quem quiser gerar o arquivo por conta própria */
  window.OBVA_destaques = { specs: specs, exportar: exportar, desenhar: desenhar };
})();
