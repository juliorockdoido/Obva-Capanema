/* ============================================================
   CÁLCULOS COMPARTILHADOS | OBVA-Capanema
   Lê o dados.js e oferece as mesmas contas para os cartões da
   página inicial e para o boletim em formato de revista.
   Nada é digitado aqui: tudo vem das contagens do dados.js.
   ============================================================ */
(function () {
  'use strict';
  var D = typeof DADOS !== 'undefined' ? DADOS : null;
  if (!D) return;
  var SEG = D.segmentos, S = D.dados;

  function cons(id) { var s = S[id]; return s && s.consumidor && s.consumidor.n > 0 ? s.consumidor : null; }
  var ids = SEG.filter(function (s) { return cons(s.id); }).map(function (s) { return s.id; });
  var total = ids.reduce(function (a, i) { return a + cons(i).n; }, 0);
  function seg(id) { return SEG.filter(function (s) { return s.id === id; })[0]; }
  function nome(id) { return seg(id).curto; }
  function pct(v, b) { return b ? Math.round(v / b * 100) : 0; }

  /* soma um indicador k dos segmentos que o têm */
  function somaK(k) {
    var v = 0, b = 0;
    ids.forEach(function (i) { var c = cons(i); if (c.k && c.k[k]) { v += c.k[k][0]; b += c.k[k][1]; } });
    return b ? { v: v, b: b } : null;
  }
  /* junta um gráfico por rótulo; a base é a soma dos n dos segmentos que têm esse gráfico */
  function lista(chart, filtro) {
    var m = {}, ordem = [], b = 0, qtos = 0;
    ids.forEach(function (i) {
      var c = cons(i); if (!c.g || !c.g[chart] || (filtro && !filtro(c))) return;
      b += c.n; qtos++;
      c.g[chart].forEach(function (x) { if (!(x[0] in m)) { m[x[0]] = 0; ordem.push(x[0]); } m[x[0]] += x[1]; });
    });
    return { itens: ordem.map(function (r) { return [r, m[r]]; }).sort(function (p, q) { return q[1] - p[1]; }), b: b, qtos: qtos };
  }
  function achar(itens, re) { for (var i = 0; i < itens.length; i++) if (re.test(itens[i][0])) return itens[i]; return null; }
  function baseTxt(b, parcial) { return 'Base: ' + b + ' consumidores' + (parcial ? ', nos segmentos que fizeram essa pergunta' : ''); }

  window.OBVA_R = { D: D, ids: ids, total: total, cons: cons, seg: seg, nome: nome, pct: pct, somaK: somaK, lista: lista, achar: achar, baseTxt: baseTxt };
})();
