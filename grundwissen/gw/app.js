/* Grundwissen-Trainer – Oberfläche: Auswahl, Üben (iPad / zu Hause), Beamer, Klassen-Code.
   Speichert nur lokal: Fortschritt je Aufgabentyp und letzte Auswahl (ohne Namen). Code: MIT · mathe-gra (GRA) */
(function () {
  'use strict';
  var GW = window.GW, $ = function (id) { return document.getElementById(id); }, M = '−';
  var GROB = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  var KAT = GW.katalog, TYP = GW.typen;

  /* ---------- Speicher (nur lokal) ---------- */
  var SP = {
    lies: function (k, d) { try { var v = localStorage.getItem('gw.v1.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    schreib: function (k, v) { try { localStorage.setItem('gw.v1.' + k, JSON.stringify(v)); } catch (e) {} },
    weg: function (k) { try { localStorage.removeItem('gw.v1.' + k); } catch (e) {} }
  };
  var FP = SP.lies('fortschritt', {});

  /* ---------- Auswahl ---------- */
  var A = { von: 5, bis: 8, sel: {}, n: 5 };
  function gebaut(jg) { var out = []; KAT.forEach(function (j) { if (jg == null || j.jg === jg) j.lbs.forEach(function (l) { l.typen.forEach(function (t) { if (TYP[t]) out.push(t); }); }); }); return out; }
  function imBereich() { var out = []; KAT.forEach(function (j) { if (j.jg >= A.von && j.jg <= A.bis) out = out.concat(gebaut(j.jg)); }); return out; }
  function gewaehlt() { return imBereich().filter(function (t) { return A.sel[t]; }); }
  function alleWaehlen(an) { imBereich().forEach(function (t) { A.sel[t] = an; }); }
  function kapitelVon(jg, lb) { var k = (GW.kapitel[jg] || {})[String(lb).split('.')[0]]; return k && k.length ? k : null; }

  function liesHash() {
    var h = location.hash.replace(/^#/, ''), o = {};
    h.split('&').forEach(function (p) { var i = p.indexOf('='); if (i > 0) o[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1)); });
    return o;
  }
  function schreibHash() {
    var t = gewaehlt(), alle = imBereich(), h = 'j=' + A.von + '-' + A.bis + (t.length === alle.length ? '' : '&t=' + t.join(',')) + (A.n === 10 ? '&n=10' : '');
    try { history.replaceState(null, '', '#' + h); } catch (e) {}
    SP.schreib('auswahl', { von: A.von, bis: A.bis, t: t, n: A.n });
  }
  function start() {
    var h = liesHash(), s = SP.lies('auswahl', null), m;
    if (h.j && (m = /^(\d{1,2})(?:-(\d{1,2}))?$/.exec(h.j))) {
      A.von = clamp(+m[1]); A.bis = clamp(m[2] ? +m[2] : +m[1]); if (A.von > A.bis) { var x = A.von; A.von = A.bis; A.bis = x; }
      if (h.t) h.t.split(',').forEach(function (t) { if (TYP[t]) A.sel[t] = true; }); else alleWaehlen(true);
      if (h.n === '10') A.n = 10;
    } else if (s) {
      A.von = clamp(s.von); A.bis = clamp(s.bis); (s.t || []).forEach(function (t) { if (TYP[t]) A.sel[t] = true; }); A.n = s.n === 10 ? 10 : 5;
    } else alleWaehlen(true);
    $('von').value = A.von; $('bis').value = A.bis;
    zeichneAuswahl();
    if (h.c) { var c = GW.code.dec(h.c); if (c) return codeRunde(c, h.c); codeDialog(h.c); }
  }
  function clamp(v) { v = parseInt(v, 10); return isNaN(v) ? 5 : Math.max(5, Math.min(13, v)); }

  function zeichneAuswahl() {
    $('vonOut').textContent = A.von; $('bisOut').textContent = A.bis;
    var html = '';
    KAT.forEach(function (j) {
      if (j.jg < A.von || j.jg > A.bis) return;
      var g = gebaut(j.jg), an = g.filter(function (t) { return A.sel[t]; }).length;
      html += '<details class="jg"' + (g.length ? ' open' : '') + '><summary><span class="jgt">Jgst. ' + j.jg + '</span>' +
        (g.length ? '<label class="ganz" onclick="event.stopPropagation()"><input type="checkbox" data-jg="' + j.jg + '"' + (an === g.length ? ' checked' : '') + (an && an < g.length ? ' data-teil="1"' : '') + '> ganze Jgst.</label><span class="zahl">' + an + ' von ' + g.length + '</span>'
          : '<span class="kommt">kommt</span>') + '</summary><ul class="lbs">';
      j.lbs.forEach(function (l) {
        var ts = l.typen.filter(function (t) { return TYP[t]; }), kap = kapitelVon(j.jg, l.lb), lan = ts.filter(function (t) { return A.sel[t]; }).length;
        var titel = '<span class="lbn">LB ' + l.lb + '</span> ' + GW.esc(l.titel) + (kap ? ' <span class="kap" title="Lambacher Schweizer">Kap. ' + kap.map(function (k) { return GW.esc(k[0]); }).join(', ') + '</span>' : '');
        if (!ts.length) { html += '<li class="lb grau"><span class="lbz">' + titel + '</span> <span class="kommt">kommt</span>' + planHTML(l) + '</li>'; return; }
        html += '<li class="lb"><label class="lbz"><input type="checkbox" data-lb="' + j.jg + '|' + l.lb + '"' + (lan === ts.length ? ' checked' : '') + (lan && lan < ts.length ? ' data-teil="1"' : '') + '>' + titel + '</label><ul class="typen">';
        ts.forEach(function (t) {
          var f = FP[t];
          html += '<li><label><input type="checkbox" data-typ="' + t + '"' + (A.sel[t] ? ' checked' : '') + '>' + GW.esc(TYP[t].titel) +
            (f && f.n ? ' <span class="fp" title="beim ersten Versuch richtig / bearbeitet">' + f.r1 + '/' + f.n + ' ✓</span>' : '') + '</label></li>';
        });
        html += '</ul>' + planHTML(l) + '</li>';
      });
      html += '</ul></details>';
    });
    $('baum').innerHTML = html;
    [].forEach.call(document.querySelectorAll('#baum [data-teil]'), function (c) { c.indeterminate = true; });
    var n = gewaehlt().length;
    $('anzahl').textContent = n ? n + (n === 1 ? ' Aufgabentyp' : ' Aufgabentypen') + ' gewählt' : 'Noch nichts gewählt';
    $('los').disabled = $('beamer').disabled = !n;
    [].forEach.call(document.querySelectorAll('#rundenl button'), function (b) { b.setAttribute('aria-pressed', +b.dataset.n === A.n ? 'true' : 'false'); });
    // „bis Kapitel …“ für die Jgst. „bis“
    var jb = KAT.filter(function (j) { return j.jg === A.bis; })[0], opt = '<option value="">bis … (Jgst. ' + A.bis + ')</option>';
    jb.lbs.forEach(function (l, i) {
      var kap = kapitelVon(A.bis, l.lb);
      opt += '<option value="' + i + '">' + (kap ? 'Kap. ' + GW.esc(kap[0][0]) + ' · ' : '') + 'LB ' + l.lb + ' ' + GW.esc(l.titel) + '</option>';
    });
    $('bisKap').innerHTML = opt;
    $('bisKapL').textContent = 'Alles ab Jgst. ' + A.von + ' bis einschließlich';
    schreibHash();
  }
  function planHTML(l) { return l.plan && l.plan.length ? '<ul class="plan">' + l.plan.map(function (p) { return '<li class="grau">' + GW.esc(p) + ' <span class="kommt">kommt</span></li>'; }).join('') + '</ul>' : ''; }

  $('baum').addEventListener('change', function (e) {
    var c = e.target, an = c.checked;
    if (c.dataset.typ) A.sel[c.dataset.typ] = an;
    if (c.dataset.jg) gebaut(+c.dataset.jg).forEach(function (t) { A.sel[t] = an; });
    if (c.dataset.lb) { var p = c.dataset.lb.split('|'); KAT.forEach(function (j) { if (j.jg === +p[0]) j.lbs.forEach(function (l) { if (l.lb === p[1]) l.typen.forEach(function (t) { if (TYP[t]) A.sel[t] = an; }); }); }); }
    var offen = [].map.call(document.querySelectorAll('#baum details'), function (d) { return d.open; });
    zeichneAuswahl();
    [].forEach.call(document.querySelectorAll('#baum details'), function (d, i) { if (offen[i] != null) d.open = offen[i]; });
  });
  function bereich(e) {
    var v = clamp($('von').value), b = clamp($('bis').value);
    if (v > b) { if (e && e.target.id === 'von') b = v; else v = b; }
    var alt = imBereich();
    A.von = v; A.bis = b; $('von').value = v; $('bis').value = b;
    imBereich().forEach(function (t) { if (alt.indexOf(t) < 0) A.sel[t] = true; });   // neu sichtbare Stufen: alles an
    zeichneAuswahl();
  }
  $('von').addEventListener('input', bereich); $('bis').addEventListener('input', bereich);
  $('alle').addEventListener('click', function () { alleWaehlen(true); zeichneAuswahl(); });
  $('keine').addEventListener('click', function () { A.sel = {}; zeichneAuswahl(); });
  $('bisKap').addEventListener('change', function () {
    var i = this.value; if (i === '') return;
    A.sel = {};
    KAT.forEach(function (j) {
      if (j.jg < A.von || j.jg > A.bis) return;
      j.lbs.forEach(function (l, k) { if (j.jg < A.bis || k <= +i) l.typen.forEach(function (t) { if (TYP[t]) A.sel[t] = true; }); });
    });
    var wert = i; zeichneAuswahl(); $('bisKap').value = wert;
  });
  $('rundenl').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; A.n = +b.dataset.n; zeichneAuswahl(); });
  $('linkKopieren').addEventListener('click', function () {
    var u = location.href, b = this;
    function ok() { b.textContent = 'Link kopiert ✓'; setTimeout(function () { b.textContent = 'Link zu dieser Auswahl kopieren'; }, 2000); }
    try { navigator.clipboard.writeText(u).then(ok, function () { $('linkText').hidden = false; $('linkText').value = u; $('linkText').select(); }); }
    catch (x) { $('linkText').hidden = false; $('linkText').value = u; }
  });
  $('reset').addEventListener('click', function () {
    var b = this;
    if (!b.dataset.sicher) { b.dataset.sicher = '1'; b.textContent = 'Wirklich zurücksetzen? Nochmal tippen'; setTimeout(function () { delete b.dataset.sicher; b.textContent = 'Fortschritt zurücksetzen'; }, 4000); return; }
    FP = {}; SP.weg('fortschritt'); delete b.dataset.sicher; b.textContent = 'Fortschritt gelöscht ✓'; zeichneAuswahl();
  });

  /* ---------- Bildschirme ---------- */
  function zeige(id) {
    ['sAuswahl', 'sAufgabe', 'sEnde', 'sBeamer'].forEach(function (s) { $(s).hidden = s !== id; });
    document.body.classList.toggle('bm', id === 'sBeamer');
    window.scrollTo(0, 0);
  }

  /* ---------- Runde (iPad / zu Hause / Klassen-Code) ---------- */
  var R = null;
  function neueRunde(ids, n, seed, code) {
    R = { auf: GW.runde(ids, n, seed), i: 0, erg: [], code: code || null, ids: ids, n: n };
    zeige('sAufgabe'); zeigeAufgabe();
  }
  $('los').addEventListener('click', function () { var ids = gewaehlt(); if (ids.length) neueRunde(ids, A.n, GW.zufallsStart(32)); });

  var akt = null, versuch = 0, fertig = false, aktFeld = null, mengeWahl = null;
  function zeigeAufgabe() {
    var a = R.auf[R.i], T = TYP[a.typ];
    akt = a; versuch = 0; fertig = false; mengeWahl = null;
    $('pos').textContent = 'Aufgabe ' + (R.i + 1) + ' von ' + R.auf.length;
    $('codeAnz').textContent = R.code ? 'Klassen-Code ' + R.code : '';
    $('punkte').innerHTML = R.auf.map(function (_, i) {
      var e = R.erg[i], s = e === 1 ? '✓' : e === 2 ? '✓' : e === 0 ? '✗' : (i + 1);
      return '<li class="' + (e === 1 ? 'r1' : e === 2 ? 'r2' : e === 0 ? 'f' : '') + (i === R.i ? ' akt' : '') + '" aria-label="Aufgabe ' + (i + 1) + (e === 1 ? ': richtig' : e === 2 ? ': im 2. Versuch richtig' : e === 0 ? ': falsch' : '') + '">' + s + '</li>';
    }).join('');
    $('thema').textContent = T.thema + ' · ' + T.titel + ' · Jgst. ' + T.jg;
    $('frage').innerHTML = a.frage;
    $('term').innerHTML = a.term || ''; $('term').hidden = !a.term;
    $('bild').innerHTML = a.bild || ''; $('bild').hidden = !a.bild;
    $('felder').innerHTML = a.felder.map(feldHTML).join('');
    $('rueck').innerHTML = ''; $('rueck').className = 'rueck'; $('weg').hidden = true; $('weg').innerHTML = '';
    $('pruefen').hidden = false; $('weiter').hidden = true; $('aufgeben').hidden = true; $('wegZeigen').hidden = true;
    $('vorschau').innerHTML = '';
    var erstes = document.querySelector('#felder input');
    if (erstes) { aktFeld = erstes; if (!GROB) erstes.focus(); }
    tastatur();
  }
  function feldHTML(f) {
    var im = GROB ? ' inputmode="none"' : (f.art === 'term' ? '' : ' inputmode="decimal"');
    var inp = '<input id="f_' + f.id + '" data-art="' + f.art + '" data-id="' + f.id + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"' + im + ' aria-label="' + (f.vor ? f.vor.replace(/<[^>]+>/g, '') : 'Antwort') + '">';
    if (f.art === 'menge') return '<div class="feld menge"><span class="vor">L = {</span>' + inp + '<span class="nach">}</span></div>' +
      '<div class="mengeKn" role="group" aria-label="Sonderfälle"><button type="button" data-m="LEER" aria-pressed="false">keine Lösung: L = { }</button><button type="button" data-m="ALLE" aria-pressed="false">alle Zahlen: L = ℚ</button></div>';
    return '<label class="feld' + (f.art === 'term' ? ' breit' : '') + '">' + (f.vor ? '<span class="vor">' + f.vor + '</span>' : '') + inp + (f.nach ? '<span class="nach">' + f.nach + '</span>' : '') + '</label>';
  }
  $('felder').addEventListener('focusin', function (e) { if (e.target.tagName === 'INPUT') { aktFeld = e.target; tastatur(); vorschau(); } });
  $('felder').addEventListener('input', function (e) {
    if (e.target.dataset.art === 'menge' && mengeWahl) { mengeWahl = null; mengeKn(); }
    e.target.classList.remove('falsch'); vorschau();
  });
  $('felder').addEventListener('click', function (e) {
    var b = e.target.closest('[data-m]'); if (!b || fertig) return;
    mengeWahl = mengeWahl === b.dataset.m ? null : b.dataset.m;
    if (mengeWahl) { var i = document.querySelector('#felder input[data-art="menge"]'); i.value = ''; }
    mengeKn(); vorschau();
  });
  function mengeKn() { [].forEach.call(document.querySelectorAll('[data-m]'), function (b) { b.setAttribute('aria-pressed', b.dataset.m === mengeWahl ? 'true' : 'false'); }); }
  $('felder').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); if (!fertig) pruefen(); else weiter(); }
  });
  function werte() {
    var w = {};
    akt.felder.forEach(function (f) { var v = $('f_' + f.id).value; w[f.id] = f.art === 'menge' && mengeWahl ? mengeWahl : v; });
    return w;
  }
  function vorschau() {
    if (!aktFeld || fertig) { $('vorschau').innerHTML = ''; return; }
    var art = aktFeld.dataset.art, v = aktFeld.value, h = '';
    if (art === 'term' && v.trim()) {
      var f = akt.felder.filter(function (x) { return x.id === aktFeld.dataset.id; })[0], r = GW.versuchParse(v, f.vars || ['x']);
      h = r.ast ? '<span class="vl">Eingabe:</span> ' + GW.astHTML(r.ast) : '<span class="vl">Eingabe:</span> <span class="vf">' + GW.esc(r.fehler) + '</span>';
    } else if (/\//.test(v)) {
      var z = GW.leseZahl(v);
      if (z && z.art === 'bruch') h = '<span class="vl">Eingabe:</span> ' + (z.q.n < 0 ? M : '') + GW.frac(z.z, z.n);
      else if (z && z.art === 'gemischt') h = '<span class="vl">Eingabe:</span> ' + (z.q.n < 0 ? M : '') + z.g + ' ' + GW.frac(z.z, z.n);
    }
    $('vorschau').innerHTML = h;
  }

  /* eigene Bildschirmtastatur (die iPad-Tastatur hat kein „−“, „²“ oder Bruchstrich in einer Ebene) */
  function tastatur() {
    if (!aktFeld || fertig) { $('tastatur').innerHTML = ''; $('tastatur').hidden = true; return; }
    var art = aktFeld.dataset.art, f = akt.felder.filter(function (x) { return x.id === aktFeld.dataset.id; })[0], rows;
    if (art === 'term') {
      var vs = f.vars || ['x'];
      rows = [['7', '8', '9', '+', M, '⌫'], ['4', '5', '6', '·', '/', '←'], ['1', '2', '3', '(', ')', '→'], ['0', ','].concat(vs).concat(['²', '^']).slice(0, 6)];
    } else rows = [['7', '8', '9', '/', '⌫'], ['4', '5', '6', M, '←'], ['1', '2', '3', ',', '→'], ['0'].concat(art === 'bruch' ? ['␣'] : [])];
    $('tastatur').hidden = false;
    $('tastatur').innerHTML = rows.map(function (r) {
      return '<div class="tr">' + r.map(function (k) {
        var lab = k === '␣' ? 'Leerzeichen' : k === '⌫' ? 'Löschen' : k === '←' ? 'Cursor links' : k === '→' ? 'Cursor rechts' : k;
        return '<button type="button" class="tk' + (/^[0-9]$/.test(k) ? ' z' : '') + (/^[a-z]$/.test(k) ? ' v' : '') + '" data-k="' + k + '" aria-label="' + lab + '">' + (/^[a-z]$/.test(k) ? '<i>' + k + '</i>' : k === '␣' ? '␣' : k) + '</button>';
      }).join('') + '</div>';
    }).join('');
  }
  $('tastatur').addEventListener('pointerdown', function (e) { if (e.target.closest('.tk')) e.preventDefault(); });   // Fokus bleibt im Feld
  $('tastatur').addEventListener('click', function (e) {
    var b = e.target.closest('.tk'); if (!b || !aktFeld || fertig) return;
    var k = b.dataset.k, el = aktFeld, s = el.selectionStart == null ? el.value.length : el.selectionStart, en = el.selectionEnd == null ? s : el.selectionEnd;
    if (k === '⌫') { if (s === en && s > 0) s--; el.setRangeText('', s, en, 'end'); }
    else if (k === '←') { s = Math.max(0, s - 1); el.setSelectionRange(s, s); }
    else if (k === '→') { s = Math.min(el.value.length, en + 1); el.setSelectionRange(s, s); }
    else { var t = k === '␣' ? ' ' : k === '·' ? '·' : k; el.setRangeText(t, s, en, 'end'); }
    if (el.dataset.art === 'menge' && mengeWahl) { mengeWahl = null; mengeKn(); }
    el.classList.remove('falsch');
    if (!GROB) el.focus();
    vorschau();
  });

  function pruefen() {
    if (fertig) return;
    var r;
    try { r = akt.pruefe(werte()); } catch (x) { r = { ungueltig: true, tipp: 'Eingabe nicht lesbar.' }; }
    var box = $('rueck');
    if (r.ungueltig) { box.className = 'rueck info'; box.innerHTML = '<b>ⓘ</b> ' + r.tipp; return; }
    versuch++;
    var felder = document.querySelectorAll('#felder input');
    if (r.ok) {
      [].forEach.call(felder, function (i) { i.classList.add('richtig'); });
      box.className = 'rueck ok'; box.innerHTML = '<b>✓ Richtig!</b>' + (versuch > 1 ? ' – im zweiten Versuch.' : '');
      abschluss(versuch === 1 ? 1 : 2);
      $('wegZeigen').hidden = false;
      return;
    }
    [].forEach.call(felder, function (i) { if (!r.falsch || r.falsch.indexOf(i.dataset.id) >= 0) i.classList.add('falsch'); });
    if (versuch === 1) {
      box.className = 'rueck tipp'; box.innerHTML = '<b>✗ Noch nicht.</b> <span class="tl">Tipp:</span> ' + (r.tipp || akt.tipp) + '<br><small>Zweiter Versuch – Eingabe ändern und nochmal prüfen.</small>';
      $('aufgeben').hidden = false;
      return;
    }
    box.className = 'rueck falsch'; box.innerHTML = '<b>✗ Leider nicht.</b> ' + (r.tipp ? '<span class="tl">Hinweis:</span> ' + r.tipp : '') + '<div class="lsg">Lösung: ' + akt.loesung + '</div>';
    abschluss(0); zeigeWeg();
  }
  function zeigeWeg() { $('weg').innerHTML = '<h3>Lösungsweg</h3>' + akt.weg.map(function (z) { return '<div class="wz">' + z + '</div>'; }).join(''); $('weg').hidden = false; $('wegZeigen').hidden = true; }
  function abschluss(e) {
    fertig = true; R.erg[R.i] = e;
    [].forEach.call(document.querySelectorAll('#felder input, #felder button'), function (i) { i.disabled = true; });
    $('pruefen').hidden = true; $('aufgeben').hidden = true; $('weiter').hidden = false; $('weiter').textContent = R.i + 1 < R.auf.length ? 'Weiter ▸' : 'Auswertung ▸';
    $('vorschau').innerHTML = ''; tastatur();
    var f = FP[akt.typ] || { n: 0, r1: 0 }; f.n++; if (e === 1) f.r1++; FP[akt.typ] = f; SP.schreib('fortschritt', FP);
    var li = $('punkte').children[R.i]; if (li) { li.className = (e === 1 ? 'r1' : e === 2 ? 'r2' : 'f') + ' akt'; li.textContent = e ? '✓' : '✗'; }
    $('weiter').focus();
  }
  $('pruefen').addEventListener('click', pruefen);
  $('aufgeben').addEventListener('click', function () {
    $('rueck').className = 'rueck falsch'; $('rueck').innerHTML = '<b>Lösung:</b> ' + akt.loesung; abschluss(0); zeigeWeg();
  });
  $('wegZeigen').addEventListener('click', zeigeWeg);
  function weiter() { if (R.i + 1 < R.auf.length) { R.i++; zeigeAufgabe(); } else ende(); }
  $('weiter').addEventListener('click', weiter);
  $('abbruch').addEventListener('click', function () { zeige('sAuswahl'); zeichneAuswahl(); });

  function ende() {
    zeige('sEnde');
    var r1 = R.erg.filter(function (e) { return e === 1; }).length, r2 = R.erg.filter(function (e) { return e === 2; }).length, n = R.auf.length;
    $('endeKopf').innerHTML = '<b>' + r1 + ' von ' + n + '</b> beim ersten Versuch richtig' + (r2 ? ', ' + r2 + ' im zweiten' : '') + '.' + (R.code ? ' <span class="code">Klassen-Code ' + R.code + '</span>' : '');
    var je = {}, reihe = [];
    R.auf.forEach(function (a, i) { if (!je[a.typ]) { je[a.typ] = [0, 0, 0]; reihe.push(a.typ); } je[a.typ][R.erg[i] === 1 ? 0 : R.erg[i] === 2 ? 1 : 2]++; });
    $('endeTab').innerHTML = '<thead><tr><th>Thema</th><th title="beim ersten Versuch richtig">✓</th><th title="im zweiten Versuch richtig">✓ 2.</th><th title="falsch">✗</th></tr></thead><tbody>' +
      reihe.map(function (t) { var x = je[t]; return '<tr><td>' + GW.esc(TYP[t].titel) + '<small>' + GW.esc(TYP[t].thema) + ' · Jgst. ' + TYP[t].jg + '</small></td><td>' + x[0] + '</td><td>' + x[1] + '</td><td>' + x[2] + '</td></tr>'; }).join('') + '</tbody>';
    var schwach = reihe.filter(function (t) { return je[t][1] + je[t][2] > 0; });
    $('gezielt').hidden = !schwach.length; $('gezielt').dataset.ids = schwach.join(',');
    $('gezielt').textContent = 'Gezielt üben: ' + (schwach.length === 1 ? TYP[schwach[0]].titel : schwach.length + ' Themen mit Fehlern') + ' ▸';
    $('nochmal').focus();
  }
  $('gezielt').addEventListener('click', function () { neueRunde(this.dataset.ids.split(','), R.n, GW.zufallsStart(32)); });
  $('nochmal').addEventListener('click', function () { neueRunde(R.ids, R.n, GW.zufallsStart(32)); });
  $('zurAuswahl').addEventListener('click', function () { if (R && R.code) { try { history.replaceState(null, '', location.pathname); } catch (e) {} } zeige('sAuswahl'); zeichneAuswahl(); });

  /* ---------- Klassen-Code ---------- */
  function codeRunde(c, txt) {
    var ids = [], fehlt = 0;
    c.nrs.forEach(function (nr) { var t = GW.nachNr(nr); if (t) ids.push(t.id); else fehlt++; });
    if (fehlt || !ids.length) { codeDialog(txt, 'Dieser Code passt nicht zu dieser Version des Trainers. Seite neu laden und nochmal versuchen.'); return; }
    $('dCode').hidden = true;
    neueRunde(ids, c.n, c.seed, GW.code.enc(c));
  }
  function codeDialog(vor, fehler) {
    $('dCode').hidden = false; $('codeIn').value = vor || ''; $('codeFehler').textContent = fehler || '';
    setTimeout(function () { $('codeIn').focus(); }, 30);
  }
  $('codeEin').addEventListener('click', function () { codeDialog(''); });
  $('codeAbbr').addEventListener('click', function () { $('dCode').hidden = true; });
  function codeLos() {
    var c = GW.code.dec($('codeIn').value);
    if (!c) { $('codeFehler').textContent = 'Code ungültig – bitte genau abtippen (Bindestriche sind egal).'; return; }
    codeRunde(c, $('codeIn').value);
  }
  $('codeOk').addEventListener('click', codeLos);
  $('codeIn').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); codeLos(); } if (e.key === 'Escape') $('dCode').hidden = true; });
  $('dCode').addEventListener('click', function (e) { if (e.target === this) this.hidden = true; });

  /* ---------- Beamer ---------- */
  var B = null, wake = null, tim = null;
  $('beamer').addEventListener('click', function () {
    var ids = gewaehlt(); if (!ids.length) return;
    var seed = GW.zufallsStart(15), nrs = ids.map(function (t) { return TYP[t].nr; }), code = GW.code.enc({ n: A.n, seed: seed, nrs: nrs });
    B = { auf: GW.runde(ids, A.n, seed), i: -1, code: code, offen: false };
    zeige('sBeamer'); $('bCode').textContent = code; $('bCodeKlein').textContent = 'Code ' + code;
    beamerZeig();
    try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (w) { wake = w; }, function () {}); } catch (e) {}
  });
  function beamerZeig() {
    clearInterval(tim); $('bTimer').hidden = true;
    var intro = B.i < 0;
    $('bIntro').hidden = !intro; $('bAufg').hidden = intro;
    $('bZurueck').disabled = intro; $('bLsg').hidden = intro; $('bWeiter').textContent = intro ? 'Start ▸' : B.i + 1 < B.auf.length ? 'Weiter ▸' : 'Ende';
    $('bPos').textContent = intro ? 'Klassen-Code' : 'Aufgabe ' + (B.i + 1) + ' von ' + B.auf.length;
    if (intro) { $('bWeiter').focus(); return; }
    var a = B.auf[B.i], T = TYP[a.typ];
    $('bThema').textContent = T.thema + ' · ' + T.titel;
    $('bFrage').innerHTML = a.frage; $('bTerm').innerHTML = a.term || ''; $('bTerm').hidden = !a.term; $('bBild').innerHTML = a.bild || ''; $('bBild').hidden = !a.bild;
    $('bLoesung').hidden = true; $('bLoesung').innerHTML = '<div class="bl">' + a.loesung + '</div>' + a.weg.map(function (z) { return '<div class="wz">' + z + '</div>'; }).join('');
    $('bLsg').textContent = 'Lösung zeigen';
    var sek = +$('bZeit').value;
    if (sek) {
      var ende = Date.now() + sek * 1000; $('bTimer').hidden = false; $('bTimer').className = 'btimer';
      var tick = function () {
        var r = Math.max(0, Math.ceil((ende - Date.now()) / 1000));
        $('bTimerZ').textContent = Math.floor(r / 60) + ':' + ('0' + r % 60).slice(-2);
        if (!r) { clearInterval(tim); $('bTimer').className = 'btimer aus'; $('bTimerZ').textContent = 'Zeit!'; }
      };
      tick(); tim = setInterval(tick, 250);
    }
  }
  function bWeiter() { if (B.i + 1 < B.auf.length) { B.i++; beamerZeig(); } else beamerEnde(); }
  function bZurueck() { if (B.i > 0) { B.i--; beamerZeig(); } else if (B.i === 0) { B.i = -1; beamerZeig(); } }
  function bLsg() { var l = $('bLoesung'); l.hidden = !l.hidden; $('bLsg').textContent = l.hidden ? 'Lösung zeigen' : 'Lösung ausblenden'; if (!l.hidden) { clearInterval(tim); $('bTimer').hidden = true; try { l.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {} } }
  function beamerEnde() {
    clearInterval(tim);
    try { if (wake) wake.release(); } catch (e) {} wake = null;
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
    document.body.classList.remove('voll');
    zeige('sAuswahl'); zeichneAuswahl();
  }
  $('bWeiter').addEventListener('click', bWeiter); $('bZurueck').addEventListener('click', bZurueck); $('bLsg').addEventListener('click', bLsg);
  $('bEnde').addEventListener('click', beamerEnde);
  $('bVoll').addEventListener('click', function () {
    var an = !document.body.classList.contains('voll');
    document.body.classList.toggle('voll', an);
    try { if (an && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {}); else if (!an && document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
  });
  document.addEventListener('fullscreenchange', function () { if (!document.fullscreenElement) document.body.classList.remove('voll'); });
  $('bZeit').addEventListener('change', function () { if (B && B.i >= 0) beamerZeig(); });
  document.addEventListener('keydown', function (e) {
    if ($('sBeamer').hidden || e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && e.target.tagName !== 'BUTTON')) { e.preventDefault(); bWeiter(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); bZurueck(); }
    else if ((e.key === 'l' || e.key === 'L') && B.i >= 0) bLsg();
  });

  start();
})();
