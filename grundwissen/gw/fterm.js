/* Grundwissen-Trainer – Funktionsterm-Eingabe (Paket 17, 12/2026)
   Feldart 'fterm': Terme mit x, e^(…), ln(…), sin(…), cos(…), √(…), π und Brüchen.
   GW.leseF(text) → { ast } oder { fehler }; GW.fWert(ast, x) → Zahl; GW.fGleich(ast, soll) prüft gleichwertig an vielen Stellen
   (egal wie umgeformt); GW.fHTML(ast) für die Vorschau im Formelsatz.
   Code: MIT · mathe-gra (GRA) */
(function (G) {
  var GW = G.GW, M = '−', Fehler = GW.Fehler;
  var FN = ['sqrt', 'sin', 'cos', 'exp', 'ln'];

  /* ---------- Zerlegen ---------- */
  function tokens(str, vars) {
    var s = GW.norm(str).replace(/:/g, '/').replace(/,/g, '.').replace(/√/g, ' sqrt ').replace(/π/g, ' pi ').replace(/ℯ/g, 'e');
    var i = 0, t = [];
    while (i < s.length) {
      var c = s[i];
      if (c === ' ') { i++; continue; }
      if (/[0-9.]/.test(c)) {
        var j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++;
        var n = s.slice(i, j); if ((n.match(/\./g) || []).length > 1 || n[n.length - 1] === '.') throw new Fehler('Zahl „' + n.replace('.', ',') + '“ nicht lesbar', i);
        t.push({ t: 'n', v: n, p: i }); i = j; continue;
      }
      if (/[a-zA-Z]/.test(c)) {
        var rest = s.slice(i).toLowerCase(), f = null, len = 0;
        for (var k = 0; k < FN.length; k++) if (rest.indexOf(FN[k]) === 0) { f = FN[k]; len = f.length; break; }
        if (!f && rest.indexOf('wurzel') === 0) { f = 'sqrt'; len = 6; }
        if (!f && rest.indexOf('log') === 0) { f = 'ln'; len = 3; }
        if (f) { t.push({ t: 'f', v: f, p: i }); i += len; continue; }
        if (rest.indexOf('pi') === 0) { t.push({ t: 'pi', p: i }); i += 2; continue; }
        if (c === 'e' && vars.indexOf('e') < 0) { t.push({ t: 'e', p: i }); i++; continue; }
        if (vars.indexOf(c) >= 0) { t.push({ t: 'v', v: c, p: i }); i++; continue; }
        throw new Fehler('„' + c + '“ hier nicht vorgesehen (erlaubt: ' + vars.join(', ') + ', e, ln, sin, cos, √, π)', i);
      }
      if ('+-*/^()'.indexOf(c) >= 0) { t.push({ t: c, p: i }); i++; continue; }
      if (c === '=') throw new Fehler('Nur den Term eingeben, ohne „=“', i);
      throw new Fehler('Zeichen „' + c + '“ nicht erlaubt', i);
    }
    return t;
  }

  /* ---------- Baum ----------
     {k:'n',v,txt} {k:'v',v} {k:'e'} {k:'pi'} {k:'add',it:[{neg,e}]} {k:'mul',it:[{div,e,impl}]} {k:'pow',b,p} {k:'neg',e} {k:'par',e} {k:'fn',f,a} */
  GW.parseF = function (str, vars) {
    vars = vars || ['x'];
    var toks = tokens(str, vars), p = 0, s = String(str);
    function peek() { return toks[p]; }
    function eat(t) { if (toks[p] && toks[p].t === t) return toks[p++]; return null; }
    function startsFactor(t) { return t && (t.t === 'n' || t.t === 'v' || t.t === '(' || t.t === 'e' || t.t === 'pi' || t.t === 'f'); }
    function expr() {
      var it = [], neg = false;
      if (eat('-')) neg = true; else eat('+');
      it.push({ neg: neg, e: term() });
      while (peek() && (peek().t === '+' || peek().t === '-')) {
        var n = toks[p++].t === '-';
        if (peek() && (peek().t === '+' || peek().t === '-')) throw new Fehler('Zwei Rechenzeichen hintereinander', peek().p);
        it.push({ neg: n, e: term() });
      }
      return it.length === 1 && !it[0].neg ? it[0].e : { k: 'add', it: it };
    }
    function term() {
      var it = [{ div: false, e: factor() }];
      for (;;) {
        var t = peek();
        if (t && (t.t === '*' || t.t === '/')) {
          p++; if (peek() && (peek().t === '*' || peek().t === '/')) throw new Fehler('Zwei Rechenzeichen hintereinander', peek().p);
          it.push({ div: t.t === '/', e: factor() });
        } else if (startsFactor(t)) {
          var prev = it[it.length - 1].e;
          if (t.t === 'n' && (prev.k === 'n' || (prev.k === 'pow' && prev.b.k === 'n'))) throw new Fehler('Zwischen zwei Zahlen fehlt ein Rechenzeichen', t.p);
          it.push({ div: false, e: factor(), impl: true });
        } else break;
      }
      return it.length === 1 ? it[0].e : { k: 'mul', it: it };
    }
    function expo() {   // Exponent: e^x, e^-x², e^(2x − 1), 2^3^2 = 2^(3^2)
      if (!peek()) throw new Fehler('Nach ^ fehlt der Exponent', s.length);
      var neg = !!eat('-'), e = atom();
      if (eat('^')) e = { k: 'pow', b: e, p: expo() };
      return neg ? { k: 'neg', e: e } : e;
    }
    function factor() {
      var b = atom();
      if (eat('^')) return { k: 'pow', b: b, p: expo() };
      return b;
    }
    function argument() {   // sin x, sin 2x, ln(x + 1): ohne Klammer nur Zahlen, x, π (als Produkt)
      if (peek() && peek().t === '(') return atom();
      var it = [];
      while (peek() && (peek().t === 'n' || peek().t === 'v' || peek().t === 'pi')) {
        var a = atom(); if (eat('^')) a = { k: 'pow', b: a, p: expo() };
        it.push({ div: false, e: a, impl: it.length > 0 });
      }
      if (!it.length) throw new Fehler('Nach der Funktion fehlt das Argument in Klammern', peek() ? peek().p : s.length);
      return it.length === 1 ? it[0].e : { k: 'mul', it: it };
    }
    function atom() {
      var t = peek();
      if (!t) throw new Fehler('Term ist unvollständig', s.length);
      if (t.t === 'n') { p++; return { k: 'n', v: parseFloat(t.v), txt: t.v }; }
      if (t.t === 'v') { p++; return { k: 'v', v: t.v }; }
      if (t.t === 'e') { p++; return { k: 'e' }; }
      if (t.t === 'pi') { p++; return { k: 'pi' }; }
      if (t.t === 'f') {
        p++;
        var f = t.v === 'exp' ? 'exp' : t.v, a = argument();
        return f === 'exp' ? { k: 'pow', b: { k: 'e' }, p: a } : { k: 'fn', f: f, a: a };
      }
      if (t.t === '(') {
        p++; if (peek() && peek().t === ')') throw new Fehler('Leere Klammer', peek().p);
        var e = expr(); if (!eat(')')) throw new Fehler('Klammer wird nicht geschlossen', s.length);
        return { k: 'par', e: e };
      }
      if (t.t === '-') { p++; return { k: 'neg', e: factor() }; }
      if (t.t === ')') throw new Fehler('Klammer zu ohne Klammer auf', t.p);
      throw new Fehler('Rechenzeichen an falscher Stelle', t.p);
    }
    if (!toks.length) throw new Fehler('Noch nichts eingegeben', 0);
    var ast = expr();
    if (p < toks.length) throw new Fehler(toks[p].t === ')' ? 'Klammer zu ohne Klammer auf' : 'Eingabe nicht lesbar', toks[p].p);
    return ast;
  };
  /* Eingabe lesen: „f′(x) = …“, „y = …“ vorne wird ignoriert */
  GW.leseF = function (str, vars) {
    var t = GW.norm(str || '').replace(/^\s*(?:[fFgy]\s*['′’″]*\s*\(\s*[xt]\s*\)|y)\s*=\s*/, '');
    if (!t.trim()) return { leer: true, fehler: 'Noch nichts eingegeben' };
    try { return { ast: GW.parseF(t, vars) }; } catch (e) { if (e instanceof Fehler) return { fehler: e.msg }; throw e; }
  };

  /* ---------- Rechnen ---------- */
  GW.fWert = function (e, x, vars) {
    var v = function (a) { return GW.fWert(a, x, vars); };
    switch (e.k) {
      case 'n': return e.v;
      case 'v': return typeof x === 'object' ? x[e.v] : x;
      case 'e': return Math.E;
      case 'pi': return Math.PI;
      case 'par': return v(e.e);
      case 'neg': return -v(e.e);
      case 'add': return e.it.reduce(function (s, i) { return s + (i.neg ? -1 : 1) * v(i.e); }, 0);
      case 'mul': return e.it.reduce(function (s, i) { var w = v(i.e); return i.div ? s / w : s * w; }, 1);
      case 'pow': { var b = v(e.b), q = v(e.p); return b < 0 && Math.round(q) === q ? Math.pow(b, q) : Math.pow(b, q); }
      case 'fn': {
        var a = v(e.a);
        if (e.f === 'sin') return Math.sin(a);
        if (e.f === 'cos') return Math.cos(a);
        if (e.f === 'ln') return a > 0 ? Math.log(a) : NaN;
        if (e.f === 'sqrt') return a >= 0 ? Math.sqrt(a) : NaN;
      }
    }
    return NaN;
  };
  var STELLEN = [-2.71, -1.93, -1.37, -0.83, -0.41, -0.13, 0.17, 0.39, 0.77, 1.21, 1.63, 2.08, 2.57, 3.11, 3.62, 4.43];
  function gleichWert(a, b) { return Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b)); }
  /* ast gleichwertig zu soll (Funktion x → Zahl)? An allen Stellen, an denen soll endlich ist (mind. 6) */
  GW.fGleich = function (ast, soll, stellen) {
    var n = 0, xs = stellen || STELLEN;
    for (var i = 0; i < xs.length; i++) {
      var s = soll(xs[i]); if (!isFinite(s) || Math.abs(s) > 1e9) continue;
      var w = GW.fWert(ast, xs[i]); if (!isFinite(w) || !gleichWert(w, s)) return false;
      n++;
    }
    return n >= 6;
  };
  /* Funktion aus Eingabe-Text (für Musterlösung, Fallen) */
  GW.fFn = function (txt) { var a = GW.parseF(txt); return function (x) { return GW.fWert(a, x); }; };

  /* ---------- Formelsatz (Vorschau) ---------- */
  function ohnePar(e) { return e.k === 'par' ? e.e : e; }
  function einfach(e) { return e.k === 'n' || e.k === 'v' || e.k === 'pi' || e.k === 'e' || (e.k === 'mul' && e.it.every(function (i) { return !i.div && (i.e.k === 'n' || i.e.k === 'v' || i.e.k === 'pi'); })); }
  GW.fHTML = function (e) {
    var h = GW.fHTML;
    switch (e.k) {
      case 'n': return e.txt.replace('.', ',');
      case 'v': return '<i>' + e.v + '</i>';
      case 'e': return '<i>e</i>';
      case 'pi': return 'π';
      case 'par': return '(' + h(e.e) + ')';
      case 'neg': return M + h(e.e);
      case 'add': return e.it.map(function (x, i) { return (x.neg ? (i ? ' ' + M + ' ' : M) : (i ? ' + ' : '')) + h(x.e); }).join('');
      case 'pow': return h(e.b) + '<sup>' + h(ohnePar(e.p)) + '</sup>';
      case 'fn': {
        if (e.f === 'sqrt') return GW.wurzel(h(ohnePar(e.a)));
        return e.f + (e.a.k === 'par' ? h(e.a) : einfach(e.a) ? '\u202F' + h(e.a) : '(' + h(e.a) + ')');
      }
      case 'mul': {
        var teile = [];
        e.it.forEach(function (x, i) {
          var hh = h(x.div ? ohnePar(x.e) : x.e);
          if (i && !x.div && x.e.k === 'neg') hh = '(' + hh + ')';   // 2x · (−2e^(−2x)), nicht 2x · −2e^(−2x)
          if (x.div && teile.length) { var l = teile.pop(), le = e.it[i - 1].e; teile.push({ s: l.s, h: GW.frac(le.k === 'par' && !e.it[i - 1].div ? h(le.e) : l.h, hh) }); }
          else {
            var vor = i ? e.it[i - 1].e : null, luft = vor && (x.e.k === 'fn' || vor.k === 'fn' || (x.e.k === 'pow' && x.e.b.k === 'e' && vor.k !== 'n'));
            teile.push({ s: i ? (x.impl ? (luft ? '\u202F' : '') : '\u00A0· ') : '', h: hh });   // schmales geschütztes Leerzeichen: kein Umbruch vor e^…
          }
        });
        return teile.map(function (t) { return t.s + t.h; }).join('');
      }
    }
    return '';
  };
})(typeof window !== 'undefined' ? window : globalThis);
