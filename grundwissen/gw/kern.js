/* Grundwissen-Trainer – Kern: Zufall mit Startwert, exakte Brüche, Termparser, Formelsatz, Klassen-Code.
   Code: MIT-Lizenz · mathe-gra (GRA). Keine Bibliotheken, keine Verbindung nach außen. */
(function (G) {
  'use strict';
  var GW = G.GW = G.GW || {};
  GW.typen = GW.typen || {};

  /* ---------- Zufall (deterministisch aus Startwert, für den Klassen-Code) ---------- */
  function sfc32(a, b, c, d) {
    return function () {
      a >>>= 0; b >>>= 0; c >>>= 0; d >>>= 0;
      var t = (a + b) | 0; a = b ^ (b >>> 9); b = (c + (c << 3)) | 0;
      c = (c << 21) | (c >>> 11); d = (d + 1) | 0; t = (t + d) | 0; c = (c + t) | 0;
      return (t >>> 0) / 4294967296;
    };
  }
  function mix(h) { h = Math.imul(h ^ (h >>> 16), 0x85ebca6b); h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35); return (h ^ (h >>> 16)) >>> 0; }
  GW.rng = function (seed) {
    var s = mix((seed >>> 0) + 0x9e3779b9), f = sfc32(s, mix(s + 1), mix(s + 2), mix(s + 3));
    for (var i = 0; i < 12; i++) f();
    var r = {
      next: f,
      int: function (a, b) { return a + Math.floor(f() * (b - a + 1)); },        // a..b inklusive
      pick: function (arr) { return arr[Math.floor(f() * arr.length)]; },
      chance: function (p) { return f() < p; },
      sign: function () { return f() < 0.5 ? -1 : 1; },
      intNZ: function (a, b) { var v; do { v = r.int(a, b); } while (v === 0); return v; },
      shuffle: function (arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(f() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    };
    return r;
  };
  GW.mix = mix;
  /* echter Zufall für neue Startwerte: crypto.getRandomValues */
  GW.zufallsStart = function (bits) {
    var u = new Uint32Array(1);
    try { (G.crypto || {}).getRandomValues(u); } catch (e) { u[0] = Math.floor(Math.random() * 4294967296); }
    if (!u[0]) u[0] = Math.floor(Math.random() * 4294967296);
    return bits >= 32 ? u[0] >>> 0 : u[0] & ((1 << bits) - 1);
  };

  /* ---------- exakte Brüche ---------- */
  function ggt(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function kgv(a, b) { return Math.abs(a / ggt(a, b) * b); }
  GW.ggt = ggt; GW.kgv = kgv;
  function Q(n, d) {
    if (d === undefined) d = 1;
    if (!isFinite(n) || !isFinite(d) || d === 0 || Math.round(n) !== n || Math.round(d) !== d) throw new Error('Q: ungültig ' + n + '/' + d);
    if (d < 0) { n = -n; d = -d; }
    var g = ggt(n, d) || 1; this.n = n / g; this.d = d / g; if (this.n === 0) this.n = 0;
  }
  Q.prototype.add = function (o) { return new Q(this.n * o.d + o.n * this.d, this.d * o.d); };
  Q.prototype.sub = function (o) { return new Q(this.n * o.d - o.n * this.d, this.d * o.d); };
  Q.prototype.mul = function (o) { return new Q(this.n * o.n, this.d * o.d); };
  Q.prototype.div = function (o) { if (o.n === 0) throw new Error('Division durch 0'); return new Q(this.n * o.d, this.d * o.n); };
  Q.prototype.neg = function () { return new Q(-this.n, this.d); };
  Q.prototype.eq = function (o) { return this.n === o.n && this.d === o.d; };
  Q.prototype.isInt = function () { return this.d === 1; };
  Q.prototype.isZero = function () { return this.n === 0; };
  Q.prototype.abs = function () { return new Q(Math.abs(this.n), this.d); };
  Q.prototype.inv = function () { return new Q(this.d, this.n); };
  Q.prototype.cmp = function (o) { return this.n * o.d - o.n * this.d; };
  Q.prototype.val = function () { return this.n / this.d; };
  Q.prototype.pow = function (k) { var r = new Q(1); for (var i = 0; i < k; i++) r = r.mul(this); return r; };
  Q.prototype.toString = function () { return this.d === 1 ? String(this.n) : this.n + '/' + this.d; };
  GW.Q = function (n, d) { return new Q(n, d); };
  GW.istQ = function (x) { return x instanceof Q; };
  GW.dezQ = function (s) { // "12,5" → 25/2 (exakt)
    var m = /^([+-]?)(\d*)(?:[.,](\d+))?$/.exec(s); if (!m || (m[2] === '' && !m[3])) return null;
    var nk = m[3] || '', z = parseInt((m[2] || '0') + nk, 10), d = Math.pow(10, nk.length);
    if (nk.length > 8) return null; return new Q(m[1] === '-' ? -z : z, d);
  };

  /* ---------- Formelsatz (HTML, eigene CSS-Klassen, keine fremden Schriften) ---------- */
  var MINUS = '−';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  GW.esc = esc;
  GW.frac = function (z, n) { return '<span class="fr"><span>' + z + '</span><span>' + n + '</span></span>'; };
  /* Integral mit Grenzen (HTML), Paket 21: u unten, o oben, f = Integrand (HTML), v = Integrationsvariable */
  GW.integral = function (u, o, f, v) { return '<span class="nw"><span class="ig">∫<span class="igg"><span>' + o + '</span><span>' + u + '</span></span></span>' + f + '\u202Fd<i>' + (v || 'x') + '</i></span>'; };
  GW.stammGrenzen = function (F, u, o) { return '<span class="nw">[' + F + ']<span class="igg"><span>' + o + '</span><span>' + u + '</span></span></span>'; };
  GW.zahl = function (x) { // Zahl/Q → Text mit Dezimalkomma, Minuszeichen
    if (x instanceof Q) x = x.val();
    var s = (Math.round(x * 1e8) / 1e8).toString();
    if (/e/.test(s)) s = x.toFixed(6);
    s = s.replace('.', ',').replace('-', MINUS);
    var m = /^(−?)(\d+)(,\d+)?$/.exec(s);
    if (m && m[2].length > 4) s = m[1] + m[2].replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + (m[3] || '');
    return s;
  };
  GW.q = function (q, opt) { // Q → HTML (gestapelter Bruch)
    opt = opt || {};
    if (!(q instanceof Q)) q = new Q(q);
    if (q.d === 1) return (q.n < 0 ? MINUS : '') + Math.abs(q.n);
    return (q.n < 0 ? MINUS : '') + GW.frac(Math.abs(q.n), q.d);
  };
  GW.qText = function (q) { return q.d === 1 ? String(q.n).replace('-', MINUS) : String(q.n).replace('-', MINUS) + '/' + q.d; };
  /* Koeffizient vor einer Variablen: 1 → "", −1 → "−", ½ → Bruch */
  GW.koef = function (q, erstes) {
    if (!(q instanceof Q)) q = new Q(q);
    var s = q.n < 0 ? MINUS : (erstes ? '' : '+'), a = q.abs();
    if (a.n === 1 && a.d === 1) return s;
    return s + GW.q(a);
  };
  /* Polynom-Darstellung: terme = [[Q oder Zahl, 'x²'-HTML], …] in gegebener Reihenfolge */
  GW.summe = function (terme) {
    var out = '', erst = true;
    terme.forEach(function (t) {
      var c = t[0] instanceof Q ? t[0] : new Q(t[0]), v = t[1] || '';
      if (c.isZero()) return;
      var a = c.abs(), vz = c.n < 0 ? MINUS : '+';
      var body = v ? ((a.n === 1 && a.d === 1) ? v : GW.q(a) + v) : GW.q(a);
      out += erst ? (c.n < 0 ? MINUS : '') + body : ' ' + vz + ' ' + body;
      erst = false;
    });
    return out || '0';
  };
  GW.var = function (name, exp) { return '<i>' + name + '</i>' + (exp && exp !== 1 ? '<sup>' + exp + '</sup>' : ''); };
  GW.klammer = function (s) { return '(' + s + ')'; };
  GW.zk = function (q) { // Zahl in Rechnung: negative in Klammern
    if (!(q instanceof Q)) q = new Q(q);
    return q.n < 0 ? '(' + GW.q(q) + ')' : GW.q(q);
  };

  /* ---------- Eingabe normalisieren ---------- */
  GW.norm = function (s) {
    return String(s == null ? '' : s)
      .replace(/[−‒–—‐]/g, '-')
      .replace(/[·⋅∙×‧*]/g, '*')
      .replace(/÷/g, ':')
      .replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/⁄/g, '/')
      .replace(/ | /g, ' ')
      .trim();
  };

  /* Zahl (ganz, Dezimal, Bruch, gemischt) → {q, art} oder null */
  GW.leseZahl = function (s) {
    s = GW.norm(s).replace(/\s*%$/, '').replace(/\s+/g, ' ').trim();
    if (!s) return null;
    var m;
    if ((m = /^([+-]?)\s*(\d+)\s+(\d+)\s*\/\s*(\d+)$/.exec(s))) { // gemischte Zahl 1 7/12
      var g = +m[2], z = +m[3], n = +m[4]; if (!n) return null;
      var q = new Q(g * n + z, n); if (m[1] === '-') q = q.neg();
      return { q: q, art: 'gemischt', g: g, z: z, n: n };
    }
    if ((m = /^([+-]?)\s*\(?\s*([+-]?)\s*(\d+)\s*\)?\s*\/\s*\(?\s*([+-]?)\s*(\d+)\s*\)?$/.exec(s))) {
      if (!+m[5]) return { fehler: 'null' };
      var neg = ((m[1] === '-') + (m[2] === '-') + (m[4] === '-')) % 2;
      return { q: new Q(neg ? -m[3] : +m[3], +m[5]), art: 'bruch', z: +m[3], n: +m[5] };
    }
    if ((m = /^[+-]?\d+$/.exec(s.replace(/\s/g, '')))) return { q: new Q(parseInt(s.replace(/\s/g, ''), 10)), art: 'ganz' };
    var d = GW.dezQ(s.replace(/\s/g, '').replace(/^\+/, ''));
    if (d) return { q: d, art: 'dez' };
    return null;
  };

  /* ---------- Termparser ---------- */
  // AST: {k:'n',q,txt} {k:'v',v} {k:'add',it:[{neg,e}]} {k:'mul',it:[{div,e}]} {k:'pow',b,p} {k:'neg',e} {k:'par',e}
  function Fehler(msg, pos) { this.msg = msg; this.pos = pos; }
  GW.parse = function (str, vars) {
    vars = vars || ['x'];
    var s = GW.norm(str).replace(/:/g, '/').replace(/,/g, '.'), i = 0, toks = [];
    while (i < s.length) {
      var c = s[i];
      if (c === ' ') { i++; continue; }
      if (/[0-9.]/.test(c)) { var j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; var t = s.slice(i, j); if ((t.match(/\./g) || []).length > 1 || t[t.length - 1] === '.') throw new Fehler('Zahl „' + t.replace('.', ',') + '“ nicht lesbar', i); toks.push({ t: 'n', v: t, p: i }); i = j; continue; }
      if (/[a-zA-Z]/.test(c)) {
        if (vars.indexOf(c) < 0) throw new Fehler(vars.length === 1 ? 'Nur die Variable ' + vars[0] + ' verwenden' : 'Nur die Variablen ' + vars.join(', ') + ' verwenden', i);
        toks.push({ t: 'v', v: c, p: i }); i++; continue;
      }
      if ('+-*/^()'.indexOf(c) >= 0) { toks.push({ t: c, p: i }); i++; continue; }
      if (c === '=') throw new Fehler('Nur den Term eingeben, ohne „=“', i);
      throw new Fehler('Zeichen „' + c + '“ nicht erlaubt', i);
    }
    var p = 0;
    function peek() { return toks[p]; }
    function eat(t) { if (toks[p] && toks[p].t === t) return toks[p++]; return null; }
    function expr() {
      var it = [], neg = false;
      if (eat('-')) neg = true; else eat('+');
      it.push({ neg: neg, e: term() });
      while (peek() && (peek().t === '+' || peek().t === '-')) { var n = toks[p++].t === '-'; if (peek() && (peek().t === '+' || peek().t === '-')) throw new Fehler('Zwei Rechenzeichen hintereinander', peek().p); it.push({ neg: n, e: term() }); }
      return it.length === 1 && !it[0].neg ? it[0].e : { k: 'add', it: it };
    }
    function startsFactor(t) { return t && (t.t === 'n' || t.t === 'v' || t.t === '('); }
    function term() {
      var it = [{ div: false, e: factor() }];
      for (;;) {
        var t = peek();
        if (t && (t.t === '*' || t.t === '/')) { p++; if (peek() && (peek().t === '*' || peek().t === '/')) throw new Fehler('Zwei Rechenzeichen hintereinander', peek().p); it.push({ div: t.t === '/', e: factor() }); }
        else if (startsFactor(t)) {
          var prev = it[it.length - 1].e;
          if (t.t === 'n' && (prev.k === 'n' || (prev.k === 'pow' && prev.b.k === 'n'))) throw new Fehler('Zwischen zwei Zahlen fehlt ein Rechenzeichen', t.p);
          it.push({ div: false, e: factor(), impl: true });
        } else break;
      }
      return it.length === 1 ? it[0].e : { k: 'mul', it: it };
    }
    function factor() {
      var b = atom();
      if (eat('^')) {
        var neg = !!eat('-'), t = eat('n');
        if (!t || !/^\d+$/.test(t.v)) throw new Fehler('Nach ^ eine ganze Zahl als Exponent', (t || peek() || { p: s.length }).p);
        var e = parseInt(t.v, 10) * (neg ? -1 : 1);
        if (e < 0 || e > 9) throw new Fehler('Exponent ' + e + ' hier nicht vorgesehen', t.p);
        return { k: 'pow', b: b, p: e };
      }
      return b;
    }
    function atom() {
      var t = peek();
      if (!t) throw new Fehler('Term ist unvollständig', s.length);
      if (t.t === 'n') { p++; return { k: 'n', q: GW.dezQ(t.v), txt: t.v }; }
      if (t.t === 'v') { p++; return { k: 'v', v: t.v }; }
      if (t.t === '(') { p++; if (peek() && peek().t === ')') throw new Fehler('Leere Klammer', peek().p); var e = expr(); if (!eat(')')) throw new Fehler('Klammer wird nicht geschlossen', s.length); return { k: 'par', e: e }; }
      if (t.t === '-') { p++; return { k: 'neg', e: factor() }; }
      if (t.t === ')') throw new Fehler('Klammer zu ohne Klammer auf', t.p);
      throw new Fehler('Rechenzeichen an falscher Stelle', t.p);
    }
    if (!toks.length) throw new Fehler('Noch nichts eingegeben', 0);
    var ast = expr();
    if (p < toks.length) throw new Fehler(toks[p].t === ')' ? 'Klammer zu ohne Klammer auf' : 'Eingabe nicht lesbar', toks[p].p);
    return ast;
  };
  GW.Fehler = Fehler;
  GW.versuchParse = function (str, vars) { try { return { ast: GW.parse(str, vars) }; } catch (e) { if (e instanceof Fehler) return { fehler: e.msg }; throw e; } };

  /* ---------- Polynome (exakt) ---------- */
  // Darstellung: { schlüssel: Q }, Schlüssel = sortierte Variablen mit Exponent, z. B. "a1b2", "" = Konstante
  function key(m) { return Object.keys(m).sort().filter(function (v) { return m[v]; }).map(function (v) { return v + m[v]; }).join(''); }
  function unkey(k) { var m = {}, r = /([a-z])(\d+)/g, x; while ((x = r.exec(k))) m[x[1]] = +x[2]; return m; }
  var P = {
    konst: function (q) { var o = {}; if (!q.isZero()) o[''] = q; return o; },
    var: function (v) { var o = {}; o[v + '1'] = new Q(1); return o; },
    add: function (a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) { o[k] = o[k] ? o[k].add(b[k]) : b[k]; if (o[k].isZero()) delete o[k]; } return o; },
    neg: function (a) { var o = {}; for (var k in a) o[k] = a[k].neg(); return o; },
    mul: function (a, b) {
      var o = {};
      for (var k1 in a) for (var k2 in b) {
        var m1 = unkey(k1), m2 = unkey(k2); for (var v in m2) m1[v] = (m1[v] || 0) + m2[v];
        var k = key(m1), c = a[k1].mul(b[k2]); o[k] = o[k] ? o[k].add(c) : c; if (o[k].isZero()) delete o[k];
      }
      return o;
    },
    eq: function (a, b) { var d = P.add(a, P.neg(b)); return Object.keys(d).length === 0; },
    istKonst: function (a) { var ks = Object.keys(a); return ks.length === 0 || (ks.length === 1 && ks[0] === ''); },
    konstWert: function (a) { return a[''] || new Q(0); },
    grad: function (a, v) { var g = -1; for (var k in a) { var m = unkey(k); g = Math.max(g, m[v] || 0); } return g; },
    koef: function (a, k) { return a[k] || new Q(0); },
    vars: function (a) { var s = {}; for (var k in a) for (var v in unkey(k)) s[v] = 1; return Object.keys(s).sort(); }
  };
  GW.P = P; GW.key = key; GW.unkey = unkey;
  function NichtPoly() {}
  GW.toPoly = function (ast) {
    switch (ast.k) {
      case 'n': return P.konst(ast.q);
      case 'v': return P.var(ast.v);
      case 'par': return GW.toPoly(ast.e);
      case 'neg': return P.neg(GW.toPoly(ast.e));
      case 'add': return ast.it.reduce(function (acc, x) { var p = GW.toPoly(x.e); return P.add(acc, x.neg ? P.neg(p) : p); }, {});
      case 'mul': return ast.it.reduce(function (acc, x) {
        var p = GW.toPoly(x.e);
        if (x.div) { if (!P.istKonst(p)) throw new NichtPoly(); var c = P.konstWert(p); if (c.isZero()) throw new NichtPoly(); return P.mul(acc, P.konst(new Q(1).div(c))); }
        return P.mul(acc, p);
      }, P.konst(new Q(1)));
      case 'pow': { var b = GW.toPoly(ast.b), r = P.konst(new Q(1)); for (var i = 0; i < ast.p; i++) r = P.mul(r, b); return r; }
    }
    throw new Error('AST?');
  };
  GW.polyOder = function (ast) { try { return GW.toPoly(ast); } catch (e) { if (e instanceof NichtPoly) return null; throw e; } };
  /* Einsetzen (exakt) – zusätzliche Kontrolle in den Tests */
  GW.wert = function (ast, env) {
    switch (ast.k) {
      case 'n': return ast.q;
      case 'v': return env[ast.v];
      case 'par': return GW.wert(ast.e, env);
      case 'neg': return GW.wert(ast.e, env).neg();
      case 'add': return ast.it.reduce(function (a, x) { var w = GW.wert(x.e, env); return x.neg ? a.sub(w) : a.add(w); }, new Q(0));
      case 'mul': return ast.it.reduce(function (a, x) { var w = GW.wert(x.e, env); return x.div ? a.div(w) : a.mul(w); }, new Q(1));
      case 'pow': return GW.wert(ast.b, env).pow(ast.p);
    }
  };

  /* ---------- Formprüfungen ---------- */
  function ohnePar(e) { while (e.k === 'par') e = e.e; return e; }
  GW.ohnePar = ohnePar;
  // enthält der Term noch eine Summe in Klammern, die multipliziert/potenziert/negiert wird?
  GW.hatKlammerSumme = function (ast) {
    var gef = false;
    (function lauf(e, inProd) {
      if (gef) return;
      if (e.k === 'par') { var i = ohnePar(e); if (i.k === 'add' && inProd) { gef = true; return; } lauf(i, inProd); return; }
      if (e.k === 'add') { if (inProd) { gef = true; return; } e.it.forEach(function (x) { lauf(x.e, false); }); return; }
      if (e.k === 'mul') { e.it.forEach(function (x) { lauf(x.e, true); }); return; }
      if (e.k === 'pow') { lauf(e.b, true); return; }
      if (e.k === 'neg') { lauf(e.e, true); }
    })(ast, false);
    return gef;
  };
  // Summanden der obersten Ebene (Klammern ohne Faktor werden aufgelöst: (x+1)+2)
  GW.summanden = function (ast) {
    var out = [];
    (function lauf(e, neg) {
      e = ohnePar(e);
      if (e.k === 'add') e.it.forEach(function (x) { lauf(x.e, neg !== x.neg); });
      else out.push({ neg: neg, e: e });
    })(ast, false);
    return out;
  };
  // ausmultipliziert und zusammengefasst? → null (ok) oder Grund
  GW.formAusmultipliziert = function (ast) {
    if (GW.hatKlammerSumme(ast)) return 'klammer';
    var seen = {}, sm = GW.summanden(ast);
    for (var i = 0; i < sm.length; i++) {
      var p = GW.polyOder(sm[i].e); if (!p) return 'klammer';
      var ks = Object.keys(p);
      if (ks.length > 1) return 'klammer';
      if (ks.length === 0) continue;   // „+ 0“ stört nicht
      if (seen[ks[0]]) return 'zusammen';
      seen[ks[0]] = 1;
    }
    return null;
  };
  // Produktform: Liste der Faktoren der obersten Ebene (mit Potenzen ausgerollt), Vorzeichen gesammelt
  GW.faktoren = function (ast) {
    var neg = false, f = [];
    (function lauf(e) {
      e = ohnePar(e);
      if (e.k === 'neg') { neg = !neg; lauf(e.e); return; }
      if (e.k === 'add' && e.it.length === 1 && e.it[0].neg) { neg = !neg; lauf(e.it[0].e); return; }
      if (e.k === 'mul') { e.it.forEach(function (x) { if (x.div) f.push({ div: true, e: x.e }); else lauf(x.e); }); return; }
      if (e.k === 'pow' && ohnePar(e.b).k === 'add') { for (var i = 0; i < e.p; i++) f.push({ e: ohnePar(e.b) }); return; }
      f.push({ e: e });
    })(ast);
    return { neg: neg, f: f };
  };

  /* Polynom → HTML (Reihenfolge: Variablen alphabetisch, absteigender Grad) */
  GW.polyHTML = function (p, reihe) {
    var ks = Object.keys(p);
    reihe = reihe || ks.sort(function (a, b) {
      var ma = unkey(a), mb = unkey(b), ga = 0, gb = 0, v;
      for (v in ma) ga += ma[v]; for (v in mb) gb += mb[v];
      if (ga !== gb) return gb - ga;
      return a < b ? -1 : a > b ? 1 : 0;
    });
    return GW.summe(reihe.filter(function (k) { return p[k]; }).map(function (k) {
      var m = unkey(k), v = Object.keys(m).sort().map(function (x) { return GW.var(x, m[x]); }).join('');
      return [p[k], v];
    }));
  };
  GW.inhalt = function (p) { // ggT der Zähler (bei ganzzahligen Koeffizienten)
    var g = 0; for (var k in p) { if (p[k].d !== 1) return null; g = ggt(g, p[k].n); } return g;
  };

  /* AST → HTML für die Formelanzeige beim Tippen */
  GW.astHTML = function (e) {
    switch (e.k) {
      case 'n': return e.txt.replace('.', ',');
      case 'v': return '<i>' + e.v + '</i>';
      case 'par': return '(' + GW.astHTML(e.e) + ')';
      case 'neg': return MINUS + GW.astHTML(e.e);
      case 'add': return e.it.map(function (x, i) { return (i ? (x.neg ? ' ' + MINUS + ' ' : ' + ') : (x.neg ? MINUS : '')) + GW.astHTML(x.e); }).join('');
      case 'pow': return GW.astHTML(e.b) + '<sup>' + e.p + '</sup>';
      case 'mul': {
        var acc = '';
        e.it.forEach(function (x, i) {
          var h = GW.astHTML(x.e);
          if (x.div) acc = GW.frac(acc, h);
          else if (i === 0) acc = h;
          else acc += (x.impl ? '' : ' · ') + h;
        });
        return acc;
      }
    }
    return '';
  };

  /* ---------- Wurzelzahlen (Jgst. 9, seit Paket 8): exakt als Summe Bruch · √r, r quadratfrei ---------- */
  // Darstellung { '1': Q, '2': Q, '3': Q, … } (Schlüssel = Radikand, '1' = rationaler Teil); Nullen werden entfernt.
  function sqf(n) {   // n = k² · s mit s quadratfrei → [k, s]
    if (n === 0) return [0, 1];
    var k = 1, s = 1, m = n;
    for (var p = 2; p * p <= m; p++) { var e = 0; while (m % p === 0) { m /= p; e++; } k *= Math.pow(p, e >> 1); if (e & 1) s *= p; }
    return [k, s * m];
  }
  GW.sqf = sqf;
  /* Seit Paket 14 (Jgst. 10): Faktor π^pi für die ganze Zahl (Bogenmaß 2π/3, Volumen 36π); Summen nur bei gleicher π-Potenz */
  function Wz(t, pi) { this.t = {}; for (var r in (t || {})) if (!t[r].isZero()) this.t[r] = t[r]; this.pi = Object.keys(this.t).length ? (pi || 0) : 0; }
  function wAdd(a, b, neg) {
    if (b.isZero()) return a; if (a.isZero()) return neg ? b.neg() : b;
    if (a.pi !== b.pi) throw new Fehler('Zahlen mit π und ohne π lassen sich nicht zu einer Zahl zusammenfassen', 0);
    var o = {}, r; for (r in a.t) o[r] = a.t[r]; for (r in b.t) { var c = neg ? b.t[r].neg() : b.t[r]; o[r] = o[r] ? o[r].add(c) : c; } return new Wz(o, a.pi);
  }
  Wz.prototype.add = function (o) { return wAdd(this, o); };
  Wz.prototype.sub = function (o) { return wAdd(this, o, true); };
  Wz.prototype.neg = function () { var o = {}; for (var r in this.t) o[r] = this.t[r].neg(); return new Wz(o, this.pi); };
  Wz.prototype.mul = function (b) {
    var o = {};
    for (var r1 in this.t) for (var r2 in b.t) {
      var ks = sqf(+r1 * +r2), c = this.t[r1].mul(b.t[r2]).mul(new Q(ks[0]));
      o[ks[1]] = o[ks[1]] ? o[ks[1]].add(c) : c;
    }
    return new Wz(o, this.pi + b.pi);
  };
  Wz.prototype.terme = function () { return Object.keys(this.t).map(Number).sort(function (a, b) { return a - b; }); };
  Wz.prototype.isZero = function () { return !this.terme().length; };
  Wz.prototype.istQ = function () { var r = this.terme(); return !r.length || (r.length === 1 && r[0] === 1 && !this.pi); };
  Wz.prototype.q = function () { return this.t[1] || new Q(0); };
  Wz.prototype.eq = function (o) { if (this.pi !== o.pi) return this.isZero() && o.isZero(); return this.sub(o).isZero(); };
  Wz.prototype.val = function () { var s = 0; for (var r in this.t) s += this.t[r].val() * Math.sqrt(+r); return s * Math.pow(Math.PI, this.pi); };
  Wz.prototype.inv = function () {   // 1/(c√r) oder 1/(a + b√r) – sonst nicht vorgesehen
    var rs = this.terme();
    if (!rs.length) throw new Fehler('Division durch 0', 0);
    if (rs.length === 1) { var r = rs[0], c = this.t[r]; var o = {}; o[r] = new Q(1).div(c.mul(new Q(r))); return new Wz(o, -this.pi); }
    if (rs.length === 2 && rs[0] === 1) {
      var a = this.t[1], b = this.t[rs[1]], n = a.mul(a).sub(b.mul(b).mul(new Q(rs[1])));   // (a + b√r)(a − b√r) = a² − b²r
      var o2 = {}; o2[1] = a.div(n); o2[rs[1]] = b.neg().div(n); return new Wz(o2, -this.pi);
    }
    throw new Fehler('Durch diesen Wurzelterm kann hier nicht geteilt werden', 0);
  };
  Wz.prototype.div = function (o) { return this.mul(o.inv()); };
  Wz.prototype.pow = function (k) { var r = GW.W(1); for (var i = 0; i < k; i++) r = r.mul(this); return r; };
  GW.W = function (x) { var o = {}; o[1] = x instanceof Q ? x : new Q(x); return new Wz(o); };   // rationale Zahl
  GW.Wpi = function (x, k) { var o = {}; o[1] = x instanceof Q ? x : new Q(x); return new Wz(o, k === undefined ? 1 : k); };   // x · π (Paket 14)
  GW.Wsqrt = function (q, c) {   // c · √q (q ≥ 0 rational, c optional)
    q = q instanceof Q ? q : new Q(q); if (q.n < 0) throw new Error('Wsqrt negativ');
    var ks = sqf(q.n * q.d), o = {}; o[ks[1]] = new Q(ks[0], q.d).mul(c === undefined ? new Q(1) : (c instanceof Q ? c : new Q(c)));
    return new Wz(o);
  };
  GW.istW = function (x) { return x instanceof Wz; };
  GW.wurzel = function (inner) { return '<span class="wu">√<span class="wr">' + inner + '</span></span>'; };
  function koefH(c, r, erstes) {   // ein Summand c·√r als HTML (ohne führendes +)
    var neg = c.n < 0, a = c.abs(), w = r === 1 ? '' : GW.wurzel(String(r)), z;
    if (r === 1) z = a.d === 1 ? String(a.n) : GW.frac(a.n, a.d);
    else z = a.d === 1 ? (a.n === 1 ? w : a.n + w) : GW.frac(a.n === 1 ? w : a.n + w, a.d);
    return (neg ? (erstes ? MINUS : ' ' + MINUS + ' ') : (erstes ? '' : ' + ')) + z;
  }
  function wOrd(w) { var rs = w.terme(); if (rs.length > 1 && rs[0] === 1 && w.t[1].n < 0) rs.push(rs.shift()); return rs; }   // „√11 − 2“ statt „−2 + √11“
  function piH(k) { return k === 1 ? 'π' : 'π<sup>' + k + '</sup>'; }
  GW.wH = function (w) {
    var rs = wOrd(w); if (!rs.length) return '0';
    if (w.pi > 0 && rs.length === 1) {   // „π/3“, „2π/3“, „−5π/6“, „√3π“
      var c = w.t[rs[0]], a = c.abs(), r0 = rs[0], kern = (a.n === 1 ? '' : a.n) + (r0 === 1 ? '' : GW.wurzel(String(r0))) + piH(w.pi);
      return (c.n < 0 ? MINUS : '') + (a.d === 1 ? kern : GW.frac(kern, a.d));
    }
    var h = rs.map(function (r, i) { return koefH(w.t[r], r, i === 0); }).join('');
    return w.pi ? (rs.length > 1 ? '(' + h + ')' : h) + (w.pi > 0 ? piH(w.pi) : ' · ' + piH(w.pi)) : h;
  };
  GW.wText = function (w) {   // Text für Musterlösungen, z. B. „6√2“, „(3+√5)/2“, „2√3/3“
    var rs = wOrd(w); if (!rs.length) return '0';
    var D = rs.reduce(function (d, r) { return kgv(d, w.t[r].d); }, 1);
    var s = rs.map(function (r, i) {
      var c = w.t[r].mul(new Q(D)).n, a = Math.abs(c), t = r === 1 ? String(a) : (a === 1 ? '' : a) + '√' + r;
      return (c < 0 ? '-' : (i ? '+' : '')) + t;
    }).join('');
    if (w.pi === 1 && rs.length === 1) { var k = s.replace(/^-/, ''); return (s[0] === '-' ? '-' : '') + (k === '1' ? '' : k) + 'π' + (D === 1 ? '' : '/' + D); }
    var t = D === 1 ? s : (rs.length > 1 ? '(' + s + ')' : s) + '/' + D;
    return w.pi ? '(' + t + ')·π^' + w.pi : t;
  };
  /* Parser für Zahlen mit Wurzeln: 2√3, √(16/25), (3+√5)/2, 3√8 + √18, (2√3)², 6/√3, „sqrt“ und „wurzel“ wie √.
     → { w: Wurzelzahl, ast, dez: Eingabe ist eine reine Dezimalzahl mit k Nachkommastellen, wert: genauer Wert bei mehr als 8 Stellen } oder { fehler } */
  GW.leseWurzel = function (str) {
    var s = GW.norm(str).replace(/:/g, '/').replace(/sqrt|wurzel/gi, '√').replace(/pi/gi, 'π').replace(/,/g, '.'), i = 0, toks = [];
    if (!s) return { leer: true, fehler: 'Noch nichts eingegeben' };
    /* volle Taschenrechner-Anzeige (mehr als 8 Nachkommastellen): Wert auf 8 Stellen, Rundung wird mit dem genauen Wert geprüft */
    var lang = /^(\d*)\.(\d{9,})$/.exec(s.replace(/\s/g, ''));
    if (lang) { var fv = parseFloat(lang[0]), q8 = GW.dezQ(fv.toFixed(8)); return { w: GW.W(q8), ast: { k: 'n', q: q8, txt: lang[0] }, dez: lang[2].length, wert: fv }; }
    try {
      while (i < s.length) {
        var c = s[i];
        if (c === ' ') { i++; continue; }
        if (/[0-9.]/.test(c)) { var j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; var t = s.slice(i, j); if ((t.match(/\./g) || []).length > 1 || t[t.length - 1] === '.') throw new Fehler('Zahl „' + t.replace('.', ',') + '“ nicht lesbar', i); toks.push({ t: 'n', v: t, p: i }); i = j; continue; }
        if ('+-*/^()√π'.indexOf(c) >= 0) { toks.push({ t: c, p: i }); i++; continue; }
        if (c === '=') throw new Fehler('Nur das Ergebnis eingeben, ohne „=“', i);
        if (/[a-zA-Z]/.test(c)) throw new Fehler('Hier nur Zahlen und √ verwenden', i);
        throw new Fehler('Zeichen „' + c + '“ nicht erlaubt', i);
      }
      var p = 0;
      var peek = function () { return toks[p]; }, eat = function (t) { if (toks[p] && toks[p].t === t) return toks[p++]; return null; };
      var expr = function () {
        var it = [], neg = false;
        if (eat('-')) neg = true; else eat('+');
        it.push({ neg: neg, e: term() });
        while (peek() && (peek().t === '+' || peek().t === '-')) { var n = toks[p++].t === '-'; if (peek() && (peek().t === '+' || peek().t === '-')) throw new Fehler('Zwei Rechenzeichen hintereinander', peek().p); it.push({ neg: n, e: term() }); }
        return it.length === 1 && !it[0].neg ? it[0].e : { k: 'add', it: it };
      };
      var term = function () {
        var it = [{ div: false, e: unary() }];
        for (;;) {
          var t = peek();
          if (t && (t.t === '*' || t.t === '/')) { p++; if (peek() && (peek().t === '*' || peek().t === '/')) throw new Fehler('Zwei Rechenzeichen hintereinander', peek().p); it.push({ div: t.t === '/', e: unary() }); }
          else if (t && (t.t === '√' || t.t === '(' || t.t === 'n' || t.t === 'π')) {
            if (t.t === 'n') throw new Fehler('Zwischen zwei Zahlen fehlt ein Rechenzeichen', t.p);
            it.push({ div: false, e: unary(), impl: true });
          } else break;
        }
        return it.length === 1 ? it[0].e : { k: 'mul', it: it };
      };
      var unary = function () { if (eat('-')) return { k: 'neg', e: unary() }; return power(); };
      var power = function () {
        var b = atom();
        if (eat('^')) { var t = eat('n'); if (!t || !/^\d$/.test(t.v)) throw new Fehler('Nach ^ eine kleine ganze Zahl als Exponent', (t || peek() || { p: s.length }).p); return { k: 'pow', b: b, p: +t.v }; }
        return b;
      };
      var atom = function () {
        var t = peek();
        if (!t) throw new Fehler('Eingabe ist unvollständig', s.length);
        if (t.t === 'n') { p++; return { k: 'n', q: GW.dezQ(t.v), txt: t.v }; }
        if (t.t === 'π') { p++; return { k: 'pi' }; }
        if (t.t === '√') { p++; if (!peek()) throw new Fehler('Nach √ fehlt die Zahl', s.length); return { k: 'w', e: atom() }; }
        if (t.t === '(') { p++; if (peek() && peek().t === ')') throw new Fehler('Leere Klammer', peek().p); var e = expr(); if (!eat(')')) throw new Fehler('Klammer wird nicht geschlossen', s.length); return { k: 'par', e: e }; }
        if (t.t === ')') throw new Fehler('Klammer zu ohne Klammer auf', t.p);
        throw new Fehler('Rechenzeichen an falscher Stelle', t.p);
      };
      var ast = expr();
      if (p < toks.length) throw new Fehler(toks[p].t === ')' ? 'Klammer zu ohne Klammer auf' : 'Eingabe nicht lesbar', toks[p].p);
      var w = wWert(ast), dm = /^\d+\.(\d+)$/.exec(s.replace(/\s/g, ''));
      return { w: w, ast: ast, dez: dm ? dm[1].length : 0 };
    } catch (e) { if (e instanceof Fehler) return { fehler: e.msg }; throw e; }
  };
  function wWert(a) {
    switch (a.k) {
      case 'n': return GW.W(a.q);
      case 'pi': return GW.Wpi(1);
      case 'par': return wWert(a.e);
      case 'neg': return wWert(a.e).neg();
      case 'add': return a.it.reduce(function (acc, x) { var v = wWert(x.e); return x.neg ? acc.sub(v) : acc.add(v); }, GW.W(0));
      case 'mul': return a.it.reduce(function (acc, x) { var v = wWert(x.e); if (x.div && v.isZero()) throw new Fehler('Division durch 0', 0); return x.div ? acc.div(v) : acc.mul(v); }, GW.W(1));
      case 'pow': return wWert(a.b).pow(a.p);
      case 'w': {
        var v = wWert(a.e);
        if (!v.istQ()) throw new Fehler(v.pi ? 'Eine Wurzel aus π ist hier nicht vorgesehen' : 'Eine Wurzel aus einem Wurzelterm ist hier nicht vorgesehen', 0);
        if (v.q().n < 0) throw new Fehler('Aus einer negativen Zahl gibt es keine Quadratwurzel', 0);
        return GW.Wsqrt(v.q());
      }
    }
    throw new Error('wWert ' + a.k);
  }
  /* Ist die Eingabe „vollständig vereinfacht“? Jede Wurzel aus einer quadratfreien natürlichen Zahl ≥ 2, keine Wurzel im
     Nenner, höchstens eine Wurzel je Summand, kein Radikand doppelt, keine Potenz einer Wurzel. → '' oder Grund */
  GW.wurzelForm = function (ast) {
    var rad = {}, grund = '';
    function monom(e, imNenner) {
      if (grund) return;
      if (e.k === 'par') return monom(e.e, imNenner);
      if (e.k === 'neg') return monom(e.e, imNenner);
      if (e.k === 'n' || e.k === 'pi') return;
      if (e.k === 'pow') { if (enthaeltW(e.b)) grund = 'potenz'; return; }
      if (e.k === 'w') {
        if (imNenner) { grund = 'nenner'; return; }
        var ie = e.e; while (ie.k === 'par') ie = ie.e;
        var v = wWert(ie); if (!v.istQ() || !v.q().isInt() || ie.k !== 'n' || /\./.test(ie.txt)) { grund = 'radikand'; return; }
        var n = v.q().n; if (n < 2 || sqf(n)[0] !== 1) { grund = 'radikand'; return; }
        if (rad[n]) { grund = 'doppelt'; return; } rad[n] = 1; return;
      }
      if (e.k === 'mul') {
        var nw = 0; e.it.forEach(function (x) { if (!x.div) nw += anzW(x.e); }); if (nw > 1) { grund = 'produkt'; return; }
        e.it.forEach(function (x) { if (x.div && enthaeltW(x.e)) grund = grund || 'nenner'; monom(x.e, imNenner || x.div); }); return;
      }
      if (e.k === 'add') { e.it.forEach(function (x) { monom(x.e, imNenner); }); return; }
    }
    function enthaeltW(e) { return anzW(e) > 0; }
    function anzW(e) { if (e.k === 'w') return 1; if (e.k === 'n' || e.k === 'pi') return 0; if (e.k === 'par' || e.k === 'neg') return anzW(e.e); if (e.k === 'pow') return anzW(e.b); return e.it.reduce(function (s, x) { return s + anzW(x.e); }, 0); }
    monom(ast, false);
    if (!grund) { var nr = 0; (function zaehle(e) { if (e.k === 'par' || e.k === 'neg') return zaehle(e.e); if (e.k === 'add') return e.it.forEach(function (x) { zaehle(x.e); }); if (!anzW(e)) nr++; })(ast); if (nr > 1) grund = 'doppelt'; }
    return grund;
  };
  GW.wAstHTML = function (e) {   // Vorschau beim Tippen
    switch (e.k) {
      case 'n': return e.txt.replace('.', ',');
      case 'pi': return 'π';
      case 'par': return '(' + GW.wAstHTML(e.e) + ')';
      case 'neg': return MINUS + GW.wAstHTML(e.e);
      case 'w': return GW.wurzel(e.e.k === 'par' ? GW.wAstHTML(e.e.e) : GW.wAstHTML(e.e));
      case 'pow': return GW.wAstHTML(e.b) + '<sup>' + e.p + '</sup>';
      case 'add': return e.it.map(function (x, i) { return (x.neg ? (i ? ' ' + MINUS + ' ' : MINUS) : (i ? ' + ' : '')) + GW.wAstHTML(x.e); }).join('');
      case 'mul': {
        if (e.it.length === 2 && e.it[1].div && !e.it[0].div) return GW.frac(GW.wAstHTML(e.it[0].e.k === 'par' ? e.it[0].e.e : e.it[0].e), GW.wAstHTML(e.it[1].e.k === 'par' ? e.it[1].e.e : e.it[1].e));
        var kd = e.it.map(function (x) { return x.div; }).indexOf(true);   // „2π/3“: erst alle Faktoren, dann ein Nenner → Bruch
        if (kd > 0 && e.it.length === kd + 1) return GW.frac(e.it.slice(0, kd).map(function (x, i) { return (i ? (x.impl ? '' : ' · ') : '') + GW.wAstHTML(x.e); }).join(''), GW.wAstHTML(e.it[kd].e.k === 'par' ? e.it[kd].e.e : e.it[kd].e));
        var teile = [];   // sonst jeden Quotienten einzeln als Bruch: „4/3π“ → ⁴⁄₃ π
        e.it.forEach(function (x, i) {
          var h = GW.wAstHTML(x.div && x.e.k === 'par' ? x.e.e : x.e);
          if (x.div && teile.length) { var l = teile.pop(), le = e.it[i - 1].e; teile.push({ s: l.s, h: GW.frac(le.k === 'par' && !e.it[i - 1].div ? GW.wAstHTML(le.e) : l.h, h) }); }
          else teile.push({ s: i ? (x.impl ? '' : ' · ') : '', h: h });
        });
        return teile.map(function (t) { return t.s + t.h; }).join('');
      }
    }
    return '';
  };
  var FORM_TIPP = { nenner: 'Im Nenner steht noch eine Wurzel – den Nenner rational machen.', radikand: 'Unter einer Wurzel steckt noch eine Quadratzahl als Faktor (oder keine natürliche Zahl) – teilweise radizieren.',
    doppelt: 'Gleichartige Summanden noch zusammenfassen (gleiche Wurzel bzw. die Zahlen ohne Wurzel).', produkt: 'Wurzeln in einem Produkt noch zu einer Wurzel zusammenfassen und vereinfachen.', potenz: 'Die Potenz der Wurzel noch ausrechnen.' };
  GW.wurzelFormTipp = FORM_TIPP;
  /* Antwort mit Wurzeln prüfen. opt.einfach: vollständig vereinfacht verlangt; opt.dez: richtig gerundete Dezimalzahl zulassen (true = mind. 1, Zahl = mind. so viele Nachkommastellen) */
  GW.pruefWurzel = function (eingabe, soll, opt) {
    opt = opt || {};
    var r = GW.leseWurzel(eingabe);
    if (r.fehler) return { ungueltig: true, leer: !!r.leer, tipp: r.leer ? 'Noch nichts eingegeben.' : r.fehler + '.' };
    if (r.w.eq(soll)) {
      var g = opt.einfach ? GW.wurzelForm(r.ast) : '';
      if (g) return { ok: false, form: g, w: r.w, tipp: 'Richtiger Wert, aber noch nicht vollständig vereinfacht: ' + FORM_TIPP[g] };
      return { ok: true, w: r.w };
    }
    var minD = opt.dez === true ? 1 : opt.dez, rd = Math.pow(10, minD || 0);
    if (opt.dez && r.dez && r.dez < minD && !soll.istQ() && Math.abs(r.w.val() - Math.round(soll.val() * rd) / rd) < 1e-9) return { ok: true, w: r.w, gerundet: true };   // 7,30 als 7,3: Nullen am Ende dürfen fehlen
    if (opt.dez && r.dez && r.dez >= minD && !soll.istQ() && Math.abs((r.wert !== undefined ? r.wert : r.w.val()) - soll.val()) <= 0.5 * Math.pow(10, -r.dez) + 1e-9) return { ok: true, w: r.w, gerundet: true };
    return { ok: false, w: r.w, dez: r.dez };
  };

  /* ---------- Lösungsmengen mit mehreren Zahlen (Jgst. 9: quadratische und Potenzgleichungen) ----------
     Eingabe „3; −3“ oder „√5; −√5“ (Trennzeichen ;) → Liste exakter Wurzelzahlen. Sonderfälle LEER/ALLE kommen über die Knöpfe. */
  GW.leseMenge = function (str) {
    var teile = String(str || '').split(/[;|]/), werte = [], asts = [];
    if (!teile.join('').trim()) return { leer: true, fehler: 'Noch nichts eingegeben' };
    for (var i = 0; i < teile.length; i++) {
      if (!teile[i].trim()) return { fehler: 'Zwischen zwei Strichpunkten fehlt eine Zahl' };
      if (/=/.test(teile[i])) return { fehler: 'Nur die Lösungen eintragen, ohne „x =“' };
      var pm = /^\s*(±|\+\s*\/?\s*-|\+\s*\/?\s*−)/.exec(teile[i]), r = GW.leseWurzel(pm ? teile[i].slice(pm[0].length) : teile[i]);   // „±3“ = 3 und −3
      if (r.fehler) return { fehler: (teile.length > 1 ? (i + 1) + '. Zahl: ' : '') + r.fehler };
      werte.push(r.w); asts.push(pm ? { k: 'pm', e: r.ast } : r.ast);
      if (pm && !r.w.isZero()) werte.push(r.w.neg());
    }
    return { werte: werte, asts: asts };
  };
  function wListeH(l) { return l.map(function (w) { return GW.wH(w); }).join('; '); }
  GW.mengeH = function (l) { return '<i>L</i> = {' + (l.length ? ' ' + wListeH(l) + ' ' : ' ') + '}'; };
  function gleicheMenge(a, b) { return a.length === b.length && a.every(function (x) { return b.some(function (y) { return y.eq(x); }); }); }
  GW.gleicheMenge = gleicheMenge;
  /* soll: Liste von Wz (leer = keine Lösung); fallen: [[Liste von Wz, Tipp]] für typische falsche Mengen */
  GW.pruefMenge = function (eingabe, soll, fallen, tippStd) {
    var v = String(eingabe || '').trim();
    if (!v) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben: Lösungen mit ; getrennt eintragen oder „keine Lösung“ wählen.' };
    if (v === 'LEER') return soll.length ? { ok: false, tipp: 'Es gibt Lösungen. ' + (tippStd || 'Noch einmal genau umformen.') } : { ok: true };
    if (v === 'ALLE') return { ok: false, tipp: 'Nicht jede Zahl erfüllt die Gleichung – Probe mit x = 1.' };
    var r = GW.leseMenge(v);
    if (r.fehler) return { ungueltig: true, tipp: r.fehler + '. Mehrere Lösungen mit ; trennen, z. B. 3; ' + MINUS + '3.' };
    for (var i = 0; i < r.werte.length; i++) for (var j = 0; j < i; j++) if (r.werte[i].eq(r.werte[j])) return { ungueltig: true, tipp: 'Jede Lösung nur einmal eintragen.' };
    if (gleicheMenge(r.werte, soll)) return { ok: true };
    for (var k = 0; k < (fallen || []).length; k++) if (fallen[k][0] && gleicheMenge(r.werte, fallen[k][0])) return { ok: false, tipp: fallen[k][1] };
    var falsch = r.werte.filter(function (x) { return !soll.some(function (y) { return y.eq(x); }); });
    if (!soll.length) return { ok: false, tipp: 'Probe machen: Erfüllt ' + GW.wH(r.werte[0]) + ' die Gleichung wirklich? ' + (tippStd || '') };
    if (!falsch.length) return { ok: false, tipp: (r.werte.length === 1 ? 'Diese Lösung stimmt' : 'Diese Lösungen stimmen') + ', aber es fehlt noch ' + (soll.length - r.werte.length === 1 ? 'eine' : 'mehr') + '. ' + (tippStd || '') };
    return { ok: false, tipp: 'Probe: ' + GW.wH(falsch[0]) + ' ist keine Lösung. ' + (tippStd || '') };
  };

  /* ---------- Funktionsgraphen im Koordinatensystem (quadratische und Potenzfunktionen) ----------
     o = { fs: [function (x) → y], x0, x1, y0, y1 (ganzzahlig), S (px je Einheit), schritt (Beschriftung), pkt: [[x, y]], label }
     Kurven als <polyline class="gr" points="…"> in Pixeln; der Prüfer rechnet sie über die Achsen (class="ax") zurück.
     Paket 14 (Sinus): o.piTeil = n → ein Kästchen auf der x-Achse ist π/n, Beschriftung in Vielfachen von π (data-pi="n"),
     o.xSchritt = Beschriftung jedes wievielten Kästchens; fs bekommen den echten x-Wert, x0/x1/pkt zählen in Kästchen. */
  function piLab(i, n) {   // i · π/n als Text: „π/2“, „π“, „3π/2“, „−π“
    var g = GW.ggt(Math.abs(i), n), z = Math.abs(i) / g, d = n / g;
    return (i < 0 ? MINUS : '') + (z === 1 ? '' : z) + 'π' + (d === 1 ? '' : '/' + d);
  }
  GW.piLab = piLab;
  GW.svgKS = function (o) {
    var x0 = o.x0, x1 = o.x1, y0 = o.y0, y1 = o.y1, S = o.S || 22, st = o.schritt || 2, g = '', i, xu = o.piTeil ? Math.PI / o.piTeil : 1, xst = o.xSchritt || st;
    var B = (x1 - x0) * S, H = (y1 - y0) * S;
    function X(x) { return ((x - x0) * S).toFixed(1); } function Y(y) { return ((y1 - y) * S).toFixed(1); }
    for (i = x0; i <= x1; i++) g += '<line x1="' + X(i) + '" y1="0" x2="' + X(i) + '" y2="' + H + '" class="gl"/>';
    for (i = y0; i <= y1; i++) g += '<line x1="0" y1="' + Y(i) + '" x2="' + B + '" y2="' + Y(i) + '" class="gl"/>';
    var ox = X(0), oy = Y(0);
    (o.fl || []).forEach(function (a) {   // Paket 21: gefärbtes Flächenstück zwischen Graph und x-Achse
      var p = [X(a.a) + ',' + oy]; for (var k = 0; k <= 40; k++) { var x = a.a + (a.b - a.a) * k / 40; p.push(X(x) + ',' + Y(Math.max(y0, Math.min(y1, a.f(x))))); } p.push(X(a.b) + ',' + oy);
      g += '<polygon points="' + p.join(' ') + '" class="fli"/>';
    });
    g += '<line x1="0" y1="' + oy + '" x2="' + B + '" y2="' + oy + '" class="ax"/><line x1="' + ox + '" y1="0" x2="' + ox + '" y2="' + H + '" class="ax"/>';
    g += '<path d="M' + (B - 8) + ' ' + (oy - 5) + 'L' + B + ' ' + oy + 'L' + (B - 8) + ' ' + (+oy + 5) + 'M' + (ox - 5) + ' 8L' + ox + ' 0L' + (+ox + 5) + ' 8" class="ax" fill="none"/>';
    g += '<text x="' + (B - 10) + '" y="' + (+oy + 18) + '" class="lb">x</text><text x="' + (+ox + 8) + '" y="14" class="lb">y</text>';
    for (i = x0 + 1; i < x1; i++) if (i && i % xst === 0 && (!o.piTeil || i <= x1 - 2)) g += '<text x="' + X(i) + '" y="' + (+oy + 16) + '" class="nb" text-anchor="middle">' + (o.piTeil ? piLab(i, o.piTeil) : (i < 0 ? MINUS : '') + Math.abs(i)) + '</text>';
    for (i = y0 + 1; i < y1; i++) if (i && i % st === 0) g += '<text x="' + (ox - 5) + '" y="' + (+Y(i) + 4) + '" class="nb" text-anchor="end">' + (i < 0 ? MINUS : '') + Math.abs(i) + '</text>';
    (o.fs || []).forEach(function (f) {
      var seg = [], n = Math.round((x1 - x0) * (o.fein || 20));   // o.fein: Stützstellen je Einheit (Polstellen: 80, sonst enden steile Äste zu früh)
      var flush = function () { if (seg.length > 1) g += '<polyline points="' + seg.join(' ') + '" class="gr" fill="none"/>'; seg = []; };
      for (var k = 0; k <= n; k++) {
        var x = x0 + k * (x1 - x0) / n, y = f(x * xu);
        if (y >= y0 - 0.5 && y <= y1 + 0.5) seg.push(X(x) + ',' + Y(Math.max(y0 - 0.5, Math.min(y1 + 0.5, y)))); else flush();
      }
      flush();
    });
    (o.fl || []).forEach(function (a) { if (a.t) g += '<text x="' + X(a.tx) + '" y="' + (+Y(a.ty) + 6) + '" class="flt" text-anchor="middle">' + a.t + '</text>'; });
    (o.ger || []).forEach(function (q) { g += '<line x1="' + X(q[0]) + '" y1="' + Y(q[1]) + '" x2="' + X(q[2]) + '" y2="' + Y(q[3]) + '" class="gr"/>'; });   // Paket 31: Strecken/Achsen [x1, y1, x2, y2]
    (o.txt || []).forEach(function (q) { g += '<text x="' + (+X(q[0]) + (q[3] || 0)) + '" y="' + (+Y(q[1]) + (q[4] || 0)) + '" class="pn" text-anchor="middle">' + q[2] + '</text>'; });   // Namen [x, y, Text, dx, dy]
    (o.pkt || []).forEach(function (q) { g += '<circle cx="' + X(q[0]) + '" cy="' + Y(q[1]) + '" r="5" class="pt"/>'; });
    return '<svg class="ks"' + (o.piTeil ? ' data-pi="' + o.piTeil + '"' : '') + (o.fl ? ' data-fl="1"' : '') + (o.rechts ? ' data-o="1"' : '') + ' viewBox="0 0 ' + B + ' ' + H + '" role="img" aria-label="' + (o.label || 'Graph im Koordinatensystem') + '">' + g + '</svg>';
  };

  /* ---------- Klassen-Code ---------- */
  // Version 1 (Kern, Build .28): Version 01 (2 Bit) · Rundenlänge 10? (1 Bit) · Startwert (15 Bit) · Bitmaske der Aufgabentypen (nach fester Nummer nr)
  // Version 2 (Ausbau 2):      Version 10 (2 Bit) · Anzahl − 1 (5 Bit, 1–32) · gestaffelt I→II→III (1 Bit) · Startwert (15 Bit) · Bitmaske
  // Version 3 (Jgst. 9, 12/2026): Version 11, sonst wie 2, dazu kleinste nr − 1 (7 Bit); die Bitmaske beginnt bei dieser nr (kürzer bei hohen nr)
  // Version 4 (Jgst. 8 Kreis/Zylinder mit nr 177+, 12/2026): Version 00, sonst wie 2, dann Anzahl der Blöcke − 1 (5 Bit) und je Block
  //   Art (1 Bit: 0 = Bereich, 1 = Maske), erste nr − 1 und Länge − 1 (je 9 Bit), bei Maske danach je nr ein Bit. Der Kodierer wählt die
  //   kürzeste Einteilung (z. B. Jgst. 5–8 = Bereich 1–81 und Bereich 177–180); Lücken zwischen Blöcken kosten nichts.
  // Version 5 (Wunsch Luca 19.12.2026 „Gehen auch kürzere Codes?“): Rahmen wie Version 4 mit Anzahl-Feld 31 (sonst ungültig, MAXN 30) als
  //   Kennung, dann Anzahl − 1 (5 Bit), gestaffelt (1), Startwert (15); Auswahl nach Lehrplan: erste Jgst. − 5 und Spanne (je 4 Bit), je Jgst.
  //   1 Bit „ganze Jgst.“ oder 0 + je Lernbereich 1 Bit (Reihenfolge wie GW.katalog), dann 1 Bit Filter (+ AFB I/II/III 3 Bit + K1–K6 6 Bit).
  //   Gemeint sind alle gebauten Typen dieser Lernbereiche zum Stand des Trainers – für die laufende Stunde gedacht (kommen später Typen
  //   dazu, liefert ein alter Code andere Aufgaben). Typisch 9–10 Zeichen; nur bei einzeln an-/abgewählten Typen gelten Version 2–4.
  // Version 6 (Wunsch Luca 22.12.2026, freie Mischungen): Rahmen wie Version 4 mit Anzahl-Feld 32 (sonst ungültig) als Kennung, dann
  //   Anzahl − 1 (5 Bit), gestaffelt (1), Startwert (15); 1 Bit „so viele Typen wie Aufgaben“ (sonst 0 + Typenzahl − 1, 5 Bit); kleinste nr − 1
  //   (9 Bit); Rest = Rang der übrigen nr (kombinatorisches Zahlensystem). Nur für Runden mit höchstens so vielen Typen wie Aufgaben:
  //   GW.code.kurz zieht die Typen vorher aus der Auswahl. Hängt nur an den festen nr, nicht am Stand des Katalogs.
  // Base32 ohne verwechselbare Zeichen (kein 0/O, 1/I), plus Prüfzeichen gegen Tippfehler. Alte Codes (Version 1) bleiben lesbar
  // und ergeben dieselben Aufgaben wie vorher (ungestaffelt, 5 oder 10 Aufgaben).
  var ALPH = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  /* Gewicht der Prüfziffer je Stelle: bis Stelle 13 wie bisher (i + 3, alte Codes bleiben gültig); ab Stelle 14 ungerade
     (2i + 1), sonst bliebe dort jeder zweite Tippfehler unbemerkt (Gewicht 16). Codes ab 14 Zeichen gibt es erst seit nr 39+. */
  function gew(i) { return i < 13 ? i + 3 : 2 * i + 1; }
  function binom(m, k) { if (m < k) return BigInt(0); var x = BigInt(1); for (var i = 1; i <= k; i++) x = x * BigInt(m - k + i) / BigInt(i); return x; }   // exakt, Safari ab 14
  GW.code = {
    ALPH: ALPH,
    enc: function (o) {
      var bits, i;
      if (o.v === undefined) {   // automatisch: Version 3, wenn kürzer (nur Typen mit hohen Nummern, z. B. Jgst. 9), sonst Version 2
        var c2 = GW.code.enc(Object.assign({}, o, { v: 2 })), c3 = GW.code.enc(Object.assign({}, o, { v: 3 })), c = c3.length < c2.length ? c3 : c2;
        var c4 = GW.code.bloecke(o.nrs).length <= 32 ? GW.code.enc(Object.assign({}, o, { v: 4 })) : null;
        if (c4 && c4.length < c.length) c = c4;
        var c5 = GW.code.lehrplan(o.nrs) ? GW.code.enc(Object.assign({}, o, { v: 5 })) : null;
        if (c5 && c5.length < c.length) c = c5;
        var c6 = o.nrs.length && o.nrs.length <= o.n ? GW.code.enc(Object.assign({}, o, { v: 6 })) : null;
        return c6 && c6.length < c.length ? c6 : c;
      }
      var min = Math.min.apply(null, o.nrs.concat([1]).filter(function (x) { return x > 0; })), start = 1;
      function zahl(x, k) { for (var j = k - 1; j >= 0; j--) bits.push((x >> j) & 1); }
      if (o.v === 1) bits = [0, 1, o.n === 10 ? 1 : 0];
      else if (o.v === 5 || o.v === 6) { bits = [0, 0, 1, 1, 1, 1, o.v - 5]; zahl(o.n - 1, 5); bits.push(o.st === false ? 0 : 1); }
      else { bits = o.v === 4 ? [0, 0] : o.v === 3 ? [1, 1] : [1, 0]; for (i = 4; i >= 0; i--) bits.push(((o.n - 1) >> i) & 1); bits.push(o.st === false ? 0 : 1); }
      for (i = 14; i >= 0; i--) bits.push((o.seed >> i) & 1);
      if (o.v === 5) {
        var L = GW.code.lehrplan(o.nrs), K = GW.katalog;
        zahl(L.von - 5, 4); zahl(L.bis - L.von, 4);
        K.forEach(function (j) {
          if (j.jg < L.von || j.jg > L.bis) return;
          var m = j.lbs.map(function (l) { return L.lbs.indexOf(j.jg + '|' + l.lb) >= 0 || !l.typen.some(function (t) { return GW.typen[t]; }) ? 1 : 0; });   // leere Lernbereiche zählen als gewählt (tragen nichts bei)
          if (m.every(function (x) { return x; })) bits.push(1); else { bits.push(0); bits.push.apply(bits, m); }
        });
        if (L.afb) { bits.push(1); ['I', 'II', 'III'].forEach(function (a) { bits.push(L.afb.indexOf(a) >= 0 ? 1 : 0); }); ['K1', 'K2', 'K3', 'K4', 'K5', 'K6'].forEach(function (k) { bits.push(L.k.indexOf(k) >= 0 ? 1 : 0); }); }
        else bits.push(0);
      }
      if (o.v === 6) {
        var a6 = o.nrs.slice().sort(function (x, y) { return x - y; }), k6 = a6.length;
        if (k6 === o.n) bits.push(1); else { bits.push(0); zahl(k6 - 1, 5); }
        zahl(a6[0] - 1, 9);
        var rang = BigInt(0), rb;
        for (i = 1; i < k6; i++) rang += binom(a6[i] - a6[0] - 1, i);
        rb = rang > BigInt(0) ? rang.toString(2) : '';
        while ((bits.length + rb.length) % 5) rb = '0' + rb;   // vorne auffüllen: der Rest ist eine Zahl
        for (i = 0; i < rb.length; i++) bits.push(+rb[i]);
      }
      if (o.v === 3) { start = Math.min.apply(null, o.nrs); if (start > 128) start = 128; for (i = 6; i >= 0; i--) bits.push(((start - 1) >> i) & 1); }
      if (o.v === 4) { var bl = GW.code.bloecke(o.nrs); zahl(bl.length - 1, 5); bl.forEach(function (b) { bits.push(b.m ? 1 : 0); zahl(b.a - 1, 9); zahl(b.e - b.a, 9); if (b.m) for (var x = b.a; x <= b.e; x++) bits.push(o.nrs.indexOf(x) >= 0 ? 1 : 0); }); }
      else if (o.v < 5) { var max = Math.max.apply(null, o.nrs.concat([0])); for (i = start; i <= max; i++) bits.push(o.nrs.indexOf(i) >= 0 ? 1 : 0); }
      while (bits.length % 5) bits.push(0);
      var s = '', sum = 7;
      for (i = 0; i < bits.length; i += 5) { var v = bits[i] * 16 + bits[i + 1] * 8 + bits[i + 2] * 4 + bits[i + 3] * 2 + bits[i + 4]; s += ALPH[v]; sum = (sum * 31 + v * gew(i / 5)) % 32; }
      s += ALPH[sum];
      return s.replace(/(.{4})(?=.)/g, '$1-');
    },
    /* Kürzester Code für eine neue Runde aus einer beliebigen Auswahl (Wunsch Luca 22.12.2026) → { code, n, st, seed, nrs }. Die Runde
       immer aus dem Ergebnis erzeugen (nrs, seed), nicht aus der Auswahl. Drei Wege, der kürzeste gewinnt:
       1. Auswahl direkt (ganze Lernbereiche: Version 5), 2. ganze Lernbereiche/Jgst. um die Auswahl herum und dazu ein Startwert, der nur
       gewählte Typen zieht (nur wenn mindestens 20 solche Runden zu erwarten sind, sonst käme immer dieselbe), 3. Typen vorab ziehen: Version 6. */
    kurz: function (o) {
      var nrs = o.nrs.slice().sort(function (a, b) { return a - b; }), n = o.n, st = o.st, seed = GW.zufallsStart(15), best = null, drin = {};
      nrs.forEach(function (x) { drin[x] = 1; });
      function nimm(s, liste) { var c = GW.code.enc({ n: n, st: st, seed: s, nrs: liste }); if (!best || c.length < best.code.length) best = { code: c, n: n, st: st, seed: s, nrs: liste }; }
      nimm(seed, nrs);
      if (nrs.length < n || !GW.katalog) return best;   // jeder Typ kommt vor: nichts wegzulassen
      var lbs = [], jgs = [], afb = [], p;
      GW.katalog.forEach(function (j) { j.lbs.forEach(function (l) {
        if (l.typen.some(function (t) { return GW.typen[t] && drin[GW.typen[t].nr]; })) { lbs.push(l); jgs.push(j.jg); }
      }); });
      for (p in GW.typen) if (drin[GW.typen[p].nr] && afb.indexOf(GW.typen[p].afb) < 0) afb.push(GW.typen[p].afb);
      function stufen(passt) { var x = []; GW.katalog.forEach(function (j) { if (passt(j.jg)) x = x.concat(j.lbs); }); return x; }
      [GW.code.ausLehrplan(lbs, null, null), GW.code.ausLehrplan(lbs, afb, null),
        GW.code.ausLehrplan(stufen(function (g) { return jgs.indexOf(g) >= 0; }), null, null),
        GW.code.ausLehrplan(stufen(function (g) { return g >= Math.min.apply(null, jgs) && g <= Math.max.apply(null, jgs); }), null, null)
      ].forEach(function (ober) {
        var N = ober.length, treffer = 32768, i, s, z;
        for (i = 0; i < n; i++) treffer *= (nrs.length - i) / (N - i);
        if (N <= nrs.length || treffer < 20) return;
        if (GW.code.enc({ n: n, st: st, seed: 0, nrs: ober }).length >= best.code.length) return;
        for (i = 0; i < 32768; i++) {   // im Mittel höchstens rund 1600 Versuche
          s = (seed + i) % 32768; z = GW.rng(s).shuffle(ober);   // wie GW.runde: erste n der gemischten, nach nr sortierten Typen
          if (z.slice(0, n).every(function (x) { return drin[x]; })) { nimm(s, ober); return; }
        }
      });
      nimm(seed, GW.rng(GW.zufallsStart(32)).shuffle(nrs).slice(0, n).sort(function (a, b) { return a - b; }));
      return best;
    },
    bereiche: function (nrs) {   // sortierte zusammenhängende Bereiche [erste, letzte]
      var a = nrs.slice().sort(function (x, y) { return x - y; }), br = [];
      a.forEach(function (x) { var l = br[br.length - 1]; if (l && x === l[1] + 1) l[1] = x; else if (!l || x > l[1]) br.push([x, x]); });
      return br;
    },
    ausLehrplan: function (lbs, afb, ks) {   // gebaute Typen der Lernbereiche, gefiltert wie in der Lehrkraft-Ansicht → sortierte nr
      var out = [];
      lbs.forEach(function (l) { l.typen.forEach(function (t) { var T = GW.typen[t]; if (!T) return;
        if (afb && afb.indexOf(T.afb) < 0) return;
        if (ks && ks.length && !T.k.some(function (k) { return ks.indexOf(k) >= 0; })) return;
        out.push(T.nr); }); });
      return out.sort(function (a, b) { return a - b; });
    },
    lehrplan: function (nrs) {   // passt die Auswahl genau auf ganze Lernbereiche (+ Filter)? → { von, bis, lbs: ['jg|lb'], afb, k } oder null
      if (!GW.katalog || !nrs.length) return null;
      var soll = nrs.slice().sort(function (a, b) { return a - b; }).join(','), lbO = [], keys = [], von = 99, bis = 0;
      GW.katalog.forEach(function (j) { j.lbs.forEach(function (l) {
        if (l.typen.some(function (t) { return GW.typen[t] && nrs.indexOf(GW.typen[t].nr) >= 0; })) { lbO.push(l); keys.push(j.jg + '|' + l.lb); von = Math.min(von, j.jg); bis = Math.max(bis, j.jg); }
      }); });
      if (!lbO.length || bis - von > 15) return null;
      if (GW.code.ausLehrplan(lbO, null, null).join(',') === soll) return { von: von, bis: bis, lbs: keys, afb: null, k: [] };
      var A3 = [['I'], ['II'], ['III'], ['I', 'II'], ['I', 'III'], ['II', 'III'], ['I', 'II', 'III']], KS = ['K1', 'K2', 'K3', 'K4', 'K5', 'K6'];
      for (var a = 0; a < A3.length; a++) for (var m = 0; m < 64; m++) {
        var ks = KS.filter(function (k, i) { return m & (1 << i); });
        if (GW.code.ausLehrplan(lbO, A3[a], ks).join(',') === soll) return { von: von, bis: bis, lbs: keys, afb: A3[a], k: ks };
      }
      return null;
    },
    bloecke: function (nrs) {   // kürzeste Einteilung in Bereiche/Masken (dynamische Programmierung über die sortierten nr)
      var a = GW.code.bereiche(nrs), k = a.length, best = [0], wahl = [], i, j;
      for (i = 1; i <= k; i++) {   // best[i]: Bits für die ersten i Bereiche
        best[i] = Infinity;
        for (j = 0; j < i; j++) {
          var c = best[j] + 19 + (i - j === 1 ? 0 : a[i - 1][1] - a[j][0] + 1);
          if (c < best[i]) { best[i] = c; wahl[i] = j; }
        }
      }
      var bl = []; for (i = k; i > 0; i = wahl[i]) { j = wahl[i]; bl.unshift({ a: a[j][0], e: a[i - 1][1], m: i - j > 1 }); }
      return bl;
    },
    dec: function (str) {
      var s = String(str || '').toUpperCase().replace(/[^0-9A-Z]/g, '');   // 0, 1, I, O kommen nicht vor → ungültig
      if (s.length < 5) return null;
      var body = s.slice(0, -1), sum = 7, bits = [], i;
      for (i = 0; i < body.length; i++) { var v = ALPH.indexOf(body[i]); if (v < 0) return null; sum = (sum * 31 + v * gew(i)) % 32; for (var b = 4; b >= 0; b--) bits.push((v >> b) & 1); }
      if (ALPH[sum] !== s[s.length - 1]) return null;
      var v, n, st, seed = 0, p;
      if (bits[0] === 0 && bits[1] === 1) { v = 1; n = bits[2] ? 10 : 5; st = false; p = 3; }
      else if (bits[0] === 0 && bits[1] === 0 && bits.slice(2, 7).join('') === '11110') {   // Version 5
        if (!GW.katalog || bits.length < 7 + 6 + 15 + 8) return null;
        p = 7; v = 5; n = 0; for (i = p; i < p + 5; i++) n = n * 2 + bits[i]; n++; st = !!bits[p + 5]; p += 6; if (n > GW.MAXN) return null;
        for (i = p; i < p + 15; i++) seed = seed * 2 + bits[i]; p += 15;
        function lies5(k) { var x = 0; for (var j = 0; j < k; j++) { if (p >= bits.length) return -1; x = x * 2 + bits[p++]; } return x; }
        var von = lies5(4) + 5, bis = von + lies5(4), lbs = [], afb = null, ks = [];
        if (von < 5 || bis < von) return null;
        var kat = GW.katalog.filter(function (j) { return j.jg >= von && j.jg <= bis; });
        if (kat.length !== bis - von + 1) return null;
        for (var a5 = 0; a5 < kat.length; a5++) {
          var ganz = lies5(1); if (ganz < 0) return null;
          for (var b5 = 0; b5 < kat[a5].lbs.length; b5++) { var x5 = ganz ? 1 : lies5(1); if (x5 < 0) return null; if (x5) lbs.push(kat[a5].lbs[b5]); }
        }
        var fl = lies5(1); if (fl < 0) return null;
        if (fl) { afb = []; ['I', 'II', 'III'].forEach(function (x) { if (lies5(1) === 1) afb.push(x); }); ['K1', 'K2', 'K3', 'K4', 'K5', 'K6'].forEach(function (x) { if (lies5(1) === 1) ks.push(x); }); if (p > bits.length || !afb.length) return null; }
        for (i = p; i < bits.length; i++) if (bits[i]) return null;
        var nrs5 = GW.code.ausLehrplan(lbs, afb, ks);
        return nrs5.length ? { v: 5, n: n, st: st, seed: seed, nrs: nrs5 } : null;
      }
      else if (bits[0] === 0 && bits[1] === 0 && bits.slice(2, 7).join('') === '11111') {   // Version 6
        if (bits.length < 7 + 6 + 15 + 10) return null;
        p = 7;
        var lies6 = function (k) { var x = 0; for (var j = 0; j < k; j++) x = x * 2 + (bits[p++] || 0); return x; };
        n = lies6(5) + 1; st = !!lies6(1); seed = lies6(15); if (n > GW.MAXN) return null;
        var k6 = lies6(1) ? n : lies6(5) + 1, erste = lies6(9) + 1, rest = BigInt(0), nrs6 = [];
        if (k6 > n || p > bits.length) return null;
        for (; p < bits.length; p++) rest = rest * BigInt(2) + BigInt(bits[p]);
        for (i = k6 - 1; i >= 1; i--) {   // größte Zahl m mit binom(m, i) ≤ Rest
          var m6 = i - 1; while (m6 < 512 && binom(m6 + 1, i) <= rest) m6++;
          rest -= binom(m6, i); nrs6.unshift(erste + 1 + m6);
        }
        if (rest !== BigInt(0) || (nrs6.length && nrs6[nrs6.length - 1] > 512)) return null;
        return { v: 6, n: n, st: st, seed: seed, nrs: [erste].concat(nrs6) };
      }
      else if (bits[0] === 1 || (bits[0] === 0 && bits[1] === 0)) { v = bits[0] ? (bits[1] ? 3 : 2) : 4; n = 0; for (i = 2; i < 7; i++) n = n * 2 + bits[i]; n++; st = !!bits[7]; p = 8; if (n > GW.MAXN) return null; }
      else return null;
      for (i = p; i < p + 15; i++) seed = seed * 2 + bits[i];
      var nrs = [], start = 1; p += 15;
      if (v === 3) { if (bits.length < p + 7) return null; start = 0; for (i = p; i < p + 7; i++) start = start * 2 + bits[i]; start++; p += 7; }
      function lies(k) { var x = 0; for (var j = 0; j < k; j++) x = x * 2 + bits[p + j]; p += k; return x; }
      if (v === 4) {
        if (bits.length < p + 5) return null;
        var anz = lies(5) + 1;
        for (var b4 = 0; b4 < anz; b4++) {
          if (bits.length < p + 19) return null;
          var m4 = bits[p++], a4 = lies(9) + 1, l4 = lies(9);
          if (m4 && bits.length < p + l4 + 1) return null;
          for (var x4 = a4; x4 <= a4 + l4; x4++) if ((m4 ? bits[p + x4 - a4] : 1) && nrs.indexOf(x4) < 0) nrs.push(x4);
          if (m4) p += l4 + 1;
        }
        for (i = p; i < bits.length; i++) if (bits[i]) return null;   // Füllbits müssen 0 sein
        nrs.sort(function (a, b) { return a - b; });
      } else for (i = p; i < bits.length; i++) if (bits[i]) nrs.push(i - p + start);
      if ((v === 3 || v === 4) && !nrs.length) return null;
      return { v: v, n: n, st: st, seed: seed, nrs: nrs };
    }
  };
  GW.MAXN = 30;
  GW.AFB = { I: 1, II: 2, III: 3 };
  GW.AFB_NAME = { I: 'Reproduzieren', II: 'Zusammenhänge herstellen', III: 'Verallgemeinern und Reflektieren' };
  GW.K_NAME = { K1: 'Mathematisch argumentieren', K2: 'Probleme mathematisch lösen', K3: 'Mathematisch modellieren', K4: 'Mathematische Darstellungen verwenden', K5: 'Mit symbolischen, formalen und technischen Elementen umgehen', K6: 'Kommunizieren' };

  /* ---------- Aufgabentypen registrieren ---------- */
  // Pflicht je Typ (Ausbau 2): op (Operator), afb ('I'|'II'|'III'), k (Kompetenzen K1–K6), fehler (typische Fehler, für die Lehrkraft)
  GW.typ = function (def) {
    if (GW.typen[def.id]) throw new Error('Typ doppelt: ' + def.id);
    for (var k in GW.typen) if (GW.typen[k].nr === def.nr) throw new Error('Nummer doppelt: ' + def.nr);
    if (!def.op || !GW.AFB[def.afb] || !def.k || !def.k.length || !def.fehler || !def.fehler.length) throw new Error('Typ ' + def.id + ': op/afb/k/fehler fehlen');
    GW.typen[def.id] = def;
  };
  GW.nachNr = function (nr) { for (var k in GW.typen) if (GW.typen[k].nr === nr) return GW.typen[k]; return null; };

  /* Runde erzeugen: dieselben Aufgaben für denselben Startwert und dieselbe Auswahl (Klassen-Code).
     gestaffelt: erst alle Aufgaben mit AFB I, dann II, dann III (innerhalb gemischt). Ungestaffelt = Verhalten von Version 1. */
  GW.runde = function (ids, n, seed, gestaffelt) {
    ids = ids.slice().sort(function (a, b) { return GW.typen[a].nr - GW.typen[b].nr; });
    var r = GW.rng(seed), folge = [];
    while (folge.length < n) {
      var block = r.shuffle(ids);
      if (folge.length && block.length > 1 && block[0] === folge[folge.length - 1]) block.push(block.shift());
      folge = folge.concat(block);
    }
    folge = folge.slice(0, n);
    if (gestaffelt) {
      var stufe = function (id) { return GW.AFB[GW.typen[id].afb]; };
      folge = folge.map(function (id, i) { return [id, i]; }).sort(function (a, b) { return stufe(a[0]) - stufe(b[0]) || a[1] - b[1]; }).map(function (x) { return x[0]; });
      for (var j = 1; j < folge.length - 1; j++) if (folge[j] === folge[j - 1]) {   // gleiche Typen nicht direkt hintereinander (innerhalb der Stufe tauschen)
        for (var m = j + 1; m < folge.length && stufe(folge[m]) === stufe(folge[j]); m++) if (folge[m] !== folge[j]) { var t = folge[j]; folge[j] = folge[m]; folge[m] = t; break; }
      }
    }
    var sigs = {}, out = [];
    folge.forEach(function (id, i) {
      var a, v = 0;
      do { a = GW.typen[id].gen(GW.rng(mix(seed * 131 + i * 7919 + v * 104729 + GW.typen[id].nr))); v++; } while (sigs[a.sig] && v < 20);
      sigs[a.sig] = 1; a.typ = id; out.push(a);
    });
    return out;
  };

  /* Hilfen für Typ-Dateien: Standard-Prüfung von Zahl-/Bruchfeldern */
  GW.pruefZahl = function (eingabe, soll, opt) {
    opt = opt || {};
    var z = GW.leseZahl(eingabe);
    if (!z) return { leer: !GW.norm(eingabe), ungueltig: true, tipp: GW.norm(eingabe) ? 'Eingabe nicht lesbar – nur eine Zahl eingeben' + (opt.bruch ? ' (z. B. 7/12)' : ' (z. B. 12,5)') + '.' : 'Noch nichts eingegeben.' };
    if (z.fehler === 'null') return { ungueltig: true, tipp: 'Im Nenner darf keine 0 stehen.' };
    var ok = z.q.eq(soll);
    if (ok && opt.bruch) {
      if (z.art === 'dez' && !soll.isInt()) return { ok: false, form: true, z: z, tipp: 'Richtiger Wert – aber bitte als Bruch angeben, nicht als Dezimalzahl.' };
      if ((z.art === 'bruch' || z.art === 'gemischt') && GW.ggt(z.z, z.n) !== 1) return { ok: false, form: true, z: z, tipp: 'Richtiger Wert, aber noch nicht vollständig gekürzt: ' + z.z + ' und ' + z.n + ' haben noch einen gemeinsamen Teiler.' };
    }
    return { ok: ok, z: z };
  };

  /* ---------- Neue Formate (Ausbau 2): Auswahl, Gleichung ---------- */
  // Auswahlfeld: { id, art: 'wahl', vor, opt: [{ w: Wert, h: HTML }], klein: true = kurze Knöpfe nebeneinander, beamer: false = am Beamer nicht auflisten }
  GW.wahl = function (id, vor, opt, x) { var f = { id: id, art: 'wahl', vor: vor, opt: opt }; for (var k in (x || {})) f[k] = x[k]; return f; };
  GW.buchst = function (i) { return 'ABCDEFGH'[i]; };
  /* mehrere Auswahlfelder prüfen: soll = { id: Wert }; tipps(falscheIds, w) → Tipp-Text */
  GW.pruefWahl = function (w, felder, soll, tipps) {
    var leer = felder.filter(function (f) { return f.art === 'wahl' && !w[f.id]; });
    if (leer.length) return { ungueltig: true, leer: leer.length === felder.length, tipp: 'Noch nicht alles ausgewählt' + (leer[0].vor ? ': ' + leer[0].vor.replace(/<[^>]+>/g, '') : '') + '.' };
    var falsch = Object.keys(soll).filter(function (id) { return String(w[id]) !== String(soll[id]); });
    if (!falsch.length) return { ok: true };
    return { ok: false, falsch: falsch, tipp: tipps ? tipps(falsch, w) : '' };
  };
  /* Gleichung „Term = Term“ lesen → { L, R (Polynome), astL, astR } oder { ungueltig, tipp } */
  GW.leseGleichung = function (s, vars) {
    vars = vars || ['x'];
    var t = GW.norm(s);
    if (!t) return { ungueltig: true, leer: true, tipp: 'Noch nichts eingegeben.' };
    var teile = t.split('=');
    if (teile.length !== 2) return { ungueltig: true, tipp: teile.length < 2 ? 'Eine Gleichung braucht ein „=“: links ein Term, rechts ein Term.' : 'Nur ein „=“ verwenden.' };
    var l = GW.versuchParse(teile[0], vars), r = GW.versuchParse(teile[1], vars);
    if (l.fehler) return { ungueltig: true, tipp: 'Links vom „=“: ' + l.fehler + '.' };
    if (r.fehler) return { ungueltig: true, tipp: 'Rechts vom „=“: ' + r.fehler + '.' };
    var L = GW.polyOder(l.ast), R = GW.polyOder(r.ast);
    if (!L || !R) return { ungueltig: true, tipp: 'Nicht durch einen Term mit ' + vars.join(', ') + ' teilen.' };
    return { L: L, R: R, astL: l.ast, astR: r.ast };
  };
  GW.schritte = function (zeilen) { return '<ol class="schritte">' + zeilen.map(function (z) { return '<li><span class="sz">' + z + '</span></li>'; }).join('') + '</ol>'; };

  /* Fehler finden (K1/K6): fertige Lösung mit genau einem Fehler; Schritt und Fehlerart wählen.
     o = { term, schritte (HTML, mit Fehler), k (Schritt mit Fehler, ab 1), art, arten [{w,h}], richtig (HTML-Zeilen), sig, daten } */
  GW.fehlerAufgabe = function (o) {
    var nr = o.schritte.map(function (_, i) { return { w: String(i + 1), h: String(i + 1) }; });
    var felder = [GW.wahl('s', 'Fehler in Schritt', nr, { klein: true, beamer: false }), GW.wahl('a', 'Art des Fehlers', o.arten)];
    var artH = o.arten.filter(function (x) { return x.w === o.art; })[0].h, soll = { s: String(o.k), a: o.art };
    return {
      frage: 'In dieser Lösung steckt genau ein Fehler. In welchem Schritt – und welcher Fehler ist es?', term: o.term, bild: GW.schritte(o.schritte), felder: felder,
      tipp: 'Jeden Schritt einzeln mit der Zeile davor vergleichen: Ist er richtig gerechnet?',
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, soll, function (f, w) {
          if (f.indexOf('s') >= 0) return +w.s < o.k ? 'Schritt ' + w.s + ' ist noch richtig. Weiter unten nachrechnen.' : 'Der Fehler passiert schon früher. Von oben Schritt für Schritt nachrechnen.';
          return 'Der Schritt stimmt – aber die Art des Fehlers nicht. Schritt ' + o.k + ' genau mit der Zeile davor vergleichen.';
        });
      },
      loesung: 'Fehler in Schritt ' + o.k + ': ' + artH, weg: ['So wäre es richtig:'].concat(o.richtig),
      muster: soll, sig: o.sig, daten: o.daten
    };
  };

  /* Entscheiden und begründen (K1): Aussage wahr/falsch + passende Begründung.
     o = { aussage (HTML), wahr (bool), R (Begründung, die die richtige Entscheidung trägt), G (spricht für das Gegenteil),
           S (gleiche Entscheidung, Begründung trägt aber nicht), warumS, weg, sig, daten } */
  GW.entscheidAufgabe = function (r, o) {
    var ord = r.shuffle(['R', 'G', 'S']), opt = ord.map(function (k, i) { return { w: GW.buchst(i), h: o[k], k: k }; });
    var richtig = GW.buchst(ord.indexOf('R')), sBuchst = GW.buchst(ord.indexOf('S'));
    var felder = [GW.wahl('wf', 'Die Aussage ist', [{ w: 'wahr', h: 'wahr' }, { w: 'falsch', h: 'falsch' }], { klein: true, beamer: false }), GW.wahl('b', 'Begründung', opt)];
    var soll = { wf: o.wahr ? 'wahr' : 'falsch', b: richtig };
    return {
      frage: o.sie ? 'Wahr oder falsch? Entscheiden Sie und wählen Sie die passende Begründung.' : 'Wahr oder falsch? Entscheiden und die passende Begründung wählen.', term: o.aussage, satz: true, felder: felder,
      tipp: 'An einem Zahlenbeispiel nachprüfen. Die Begründung muss die Entscheidung wirklich tragen.',
      pruefe: function (w) {
        return GW.pruefWahl(w, felder, soll, function (f, w) {
          if (f.indexOf('wf') >= 0) return o.tippWf || 'Die Entscheidung stimmt noch nicht. Mit einem Zahlenbeispiel nachrechnen.';
          if (w.b === sBuchst) return 'Die Entscheidung stimmt – aber diese Begründung trägt nicht: ' + o.warumS;
          return 'Die Entscheidung stimmt – aber diese Begründung spricht für das Gegenteil.';
        });
      },
      loesung: 'Die Aussage ist ' + soll.wf + '. ' + o.R, weg: o.weg || ['„' + o.S + '“ trägt nicht: ' + o.warumS], muster: soll, sig: o.sig, daten: o.daten
    };
  };

  /* Zuordnen (K3/K4): links nummerierte Einträge, rechts Karten A, B, … (auch eine zu viel möglich).
     o = { frage, links [HTML], rechts [{ h: HTML, zu: Index links oder −1 }], tipp, weg, sig, daten, bildKarten: true = Karten sind Bilder } */
  GW.zuordAufgabe = function (r, o) {
    var rechts = r.shuffle(o.rechts), opt = rechts.map(function (_, i) { return { w: GW.buchst(i), h: GW.buchst(i) }; }), soll = {};
    var felder = o.links.map(function (l, i) {
      var j = rechts.map(function (x) { return x.zu; }).indexOf(i); soll['z' + (i + 1)] = GW.buchst(j);
      return GW.wahl('z' + (i + 1), '(' + (i + 1) + ') gehört zu', opt, { klein: true, beamer: false });
    });
    var bild = '<div class="zuord' + (o.lang ? ' lang' : '') + '"><ol class="zl">' + o.links.map(function (l, i) { return '<li><b>(' + (i + 1) + ')</b> ' + l + '</li>'; }).join('') + '</ol>' +
      '<div class="zr' + (o.bildKarten ? ' bk' : '') + '">' + rechts.map(function (x, i) { return '<div class="zk"><b>' + GW.buchst(i) + '</b>' + (o.bildKarten ? x.h : '<span class="zt">' + x.h + '</span>') + '</div>'; }).join('') + '</div></div>';   // Text in einer Hülle, sonst zerreißt display:flex den Term (x³ → x 3)
    return {
      frage: o.frage, term: '', bild: bild, felder: felder, tipp: o.tipp,
      pruefe: function (w) {
        var r = GW.pruefWahl(w, felder, soll, function (f) { return (f.length === 1 ? 'Eine Zuordnung stimmt noch nicht: (' + f[0].slice(1) + ').' : f.length + ' Zuordnungen stimmen noch nicht.') + ' ' + o.tipp; });
        return r;
      },
      loesung: o.links.map(function (_, i) { return '(' + (i + 1) + ') → ' + soll['z' + (i + 1)]; }).join(' · '),
      weg: o.weg, muster: soll, sig: o.sig, daten: o.daten
    };
  };

  /* lineare Gleichung in x: Art der Lösungsmenge */
  GW.linLoesung = function (L, R) {
    var d = P.add(L, P.neg(R)), a = P.koef(d, 'x1'), b = P.koef(d, '').neg();
    if (Object.keys(d).some(function (k) { return k !== 'x1' && k !== ''; })) return null;
    if (a.isZero()) return { art: b.isZero() ? 'alle' : 'leer' };
    return { art: 'eine', s: b.div(a) };
  };
})(typeof window !== 'undefined' ? window : globalThis);
