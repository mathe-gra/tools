/* Grundwissen-Trainer – Oberfläche: Auswahl (Schüler- und Lehrkraft-Ansicht), Üben (iPad / zu Hause), Beamer, Klassen-Code,
   Auswertung mit Verweisen, Abgeben (Ticket), Tickets einlesen, Schmierblatt.
   Speichert nur lokal: Fortschritt je Aufgabentyp, letzte Auswahl und Ansicht (ohne Namen); auf dem Lehrergerät zusätzlich
   eingelesene Tickets (nur Ergebnisse + Klassen-Code, ohne Namen, nach 12 Stunden gelöscht). Code: MIT · mathe-gra (GRA) */
(function () {
  'use strict';
  var GW = window.GW, $ = function (id) { return document.getElementById(id); }, M = '−';
  var GROB = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  var KAT = GW.katalog, TYP = GW.typen;
  function txt(h) { return String(h || '').replace(/<sup>(\d+)<\/sup>/g, '^$1').replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, function (_, z, n) { var e = function (t) { t = t.replace(/<[^>]+>/g, ''); return /^[\w−-]+$/.test(t) ? t : '(' + t + ')'; }; return e(z) + '/' + e(n); }).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
  function alle(sel) { return [].slice.call(document.querySelectorAll(sel)); }

  /* ---------- Speicher (nur lokal) ---------- */
  var SP = {
    lies: function (k, d) { try { var v = localStorage.getItem('gw.v1.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    schreib: function (k, v) { try { localStorage.setItem('gw.v1.' + k, JSON.stringify(v)); } catch (e) {} },
    weg: function (k) { try { localStorage.removeItem('gw.v1.' + k); } catch (e) {} }
  };
  var FP = SP.lies('fortschritt', {});

  /* ---------- Ansicht: SuS (einfach) / Lehrkraft (voll) ---------- */
  var LK = SP.lies('ansicht', 'sus') === 'lk';
  function ansicht(lk) {
    LK = lk; SP.schreib('ansicht', lk ? 'lk' : 'sus');
    document.body.classList.toggle('lk', lk); document.body.classList.toggle('sus', !lk);
    $('ansSus').setAttribute('aria-pressed', lk ? 'false' : 'true'); $('ansLk').setAttribute('aria-pressed', lk ? 'true' : 'false');
    if (lk) $('themenBox').open = true;
    zeichneAuswahl();
  }
  $('ansSus').addEventListener('click', function () { ansicht(false); });
  $('ansLk').addEventListener('click', function () { ansicht(true); });

  /* „Ausführlicher üben“: eigene Tools/Selbsttests; Adressen mit https:// (GeoGebra) sind extern und bekommen kein „Selbsttest Mathe 9“ davor */
  function mehrLink(s) {
    var ext = /^https?:/.test(s[1]);
    return '<a href="' + s[1] + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + (ext ? '' : (s[2] ? 'Tool ' + s[2] : 'Selbsttest Mathe 9') + ': ') + GW.esc(s[0]) + (ext ? ' ↗' : '') + '</a>';
  }

  /* ---------- Auswahl ---------- */
  var A = { von: 5, bis: 8, sel: {}, n: 5, st: true, afb: { I: true, II: true, III: true }, kf: {}, th: '', fa: '', ff: false };
  function gebaut(jg) { var out = []; KAT.forEach(function (j) { if (jg == null || j.jg === jg) j.lbs.forEach(function (l) { l.typen.forEach(function (t) { if (TYP[t]) out.push(t); }); }); }); return out; }
  function imBereich() { var out = []; KAT.forEach(function (j) { if (j.jg >= A.von && j.jg <= A.bis) out = out.concat(gebaut(j.jg)); }); return out; }
  function filterAktiv() { return LK && (!A.afb.I || !A.afb.II || !A.afb.III || Object.keys(A.kf).some(function (k) { return A.kf[k]; })); }
  /* Schwierigkeit (Luca 18.12.2026): Schüler wählen einfach / mittel / knifflig = AFB I / II / III. Gibt es in der Auswahl
     zur gewählten Stufe keine Aufgabe, kommt die nächstliegende Stufe dazu (lieber leichter) – mit Hinweis. */
  var STUFEN = ['I', 'II', 'III'], STUFE_NAME = { I: 'einfach', II: 'mittel', III: 'knifflig' };
  function effAfb() {
    if (LK) return A.afb;
    var e = { I: A.afb.I, II: A.afb.II, III: A.afb.III }, basis = imBereich().filter(function (t) { return A.sel[t]; });
    function treffer() { return basis.some(function (t) { return e[TYP[t].afb]; }); }
    while (basis.length && !treffer()) {
      var best = null, bd = 9;
      STUFEN.forEach(function (s, i) {
        if (e[s]) return;
        var d = Math.min.apply(null, STUFEN.map(function (x, j) { return e[x] ? Math.abs(i - j) : 9; }));
        if (d < bd) { bd = d; best = s; }   // bei Gleichstand die leichtere (kommt zuerst)
      });
      if (!best) break; e[best] = true;
    }
    return e;
  }
  /* Selbst üben (Luca 22.12.2026): Thema quer über die Jgst., typische Fehler, nur „Fehler finden“ – nur in der Schüler-Ansicht */
  var THEMA = {}, FART = {};
  KAT.forEach(function (j) { j.lbs.forEach(function (l) { var th = GW.themaVon(j.jg, l.lb); l.typen.forEach(function (t) { THEMA[t] = th; }); }); });
  (GW.fehlerArten || []).forEach(function (f) { FART[f.id] = f.typen.split(' '); });
  function istFF(t) { return /^Fehler finden/.test(TYP[t].titel); }
  function susPasst(t, ohne) {
    return (!A.th || ohne === 'th' || THEMA[t] === A.th) && (!A.fa || ohne === 'fa' || (FART[A.fa] || []).indexOf(t) >= 0) && (!A.ff || ohne === 'ff' || istFF(t));
  }
  function passt(t) {   // Schwierigkeit in beiden Ansichten, Kompetenz-Filter nur in der Lehrkraft-Ansicht
    var T = TYP[t], e = effAfb();
    if (!LK) return !!e[T.afb] && susPasst(t);
    var ks = Object.keys(A.kf).filter(function (k) { return A.kf[k]; });
    return e[T.afb] && (!ks.length || T.k.some(function (k) { return ks.indexOf(k) >= 0; }));
  }
  function gewaehlt() { return imBereich().filter(function (t) { return A.sel[t] && passt(t); }); }
  function alleWaehlen(an) { imBereich().forEach(function (t) { A.sel[t] = an; }); }
  /* Kapitel zu einem Lernbereich: Buchkapitel der Seite (9, 10, 12, 13); sonst für Jgst. 5–8 das Lambacher Grundwissen-Heft (L-16) */
  function kapitelVon(jg, lb) {
    var k = (GW.kapitel[jg] || {})[String(lb).split('.')[0]];
    if (k && k.length) return { k: k, txt: 'Kap. ' + k.map(function (x) { return x[0]; }).join(', '), tip: 'Lambacher Schweizer, Kapitel ' + k.map(function (x) { return x[0] + ' ' + x[1]; }).join(', ') };
    var h = jg <= 8 && GW.heftKap ? GW.heftKap(jg, lb) : null;
    if (h && h.length) return { k: h, txt: 'GW-Heft ' + h.map(function (x) { return x[0]; }).join(', '), tip: 'Lambacher Schweizer Grundwissen ' + GW.heft.kapitel[jg].heft + ', Klasse ' + jg + ': ' + h.map(function (x) { return 'Kap. ' + x[0] + ' ' + x[1] + ', S. ' + x[2]; }).join('; ') };
    return null;
  }
  function nGueltig(n) { n = parseInt(n, 10); return isNaN(n) ? 5 : Math.max(1, Math.min(GW.MAXN, n)); }

  function liesHash() {
    var h = location.hash.replace(/^#/, ''), o = {};
    h.split('&').forEach(function (p) { var i = p.indexOf('='); if (i > 0) o[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1)); });
    return o;
  }
  function schreibHash() {
    var t = gewaehlt(), alleT = imBereich().filter(passt), stS = STUFEN.filter(function (x) { return A.afb[x]; }), roh = imBereich().filter(function (x) { return A.sel[x]; });
    var h = 'j=' + A.von + '-' + A.bis + (t.length === alleT.length && !filterAktiv() ? '' : '&t=' + t.join(',')) + (A.n === 5 ? '' : '&n=' + A.n) + (LK || stS.length === 3 ? '' : '&s=' + stS.join('.')) + (LK ? '' : (A.th ? '&th=' + A.th : '') + (A.fa ? '&fa=' + A.fa : '') + (A.ff ? '&ff=1' : ''));
    try { history.replaceState(null, '', '#' + h); } catch (e) {}
    SP.schreib('auswahl', { von: A.von, bis: A.bis, t: roh, n: A.n, st: A.st, afb: A.afb, th: A.th, fa: A.fa, ff: A.ff });
  }
  function clamp(v) { v = parseInt(v, 10); return isNaN(v) ? 5 : Math.max(5, Math.min(13, v)); }

  function zeichneAuswahl() {
    $('vonOut').textContent = A.von; $('bisOut').textContent = A.bis; $('von').value = A.von; $('bis').value = A.bis;
    var html = '';
    KAT.forEach(function (j) {
      if (j.jg < A.von || j.jg > A.bis) return;
      var g = gebaut(j.jg).filter(passt), an = g.filter(function (t) { return A.sel[t]; }).length;
      html += '<details class="jg"' + (g.length ? ' open' : '') + '><summary><span class="jgt">Jgst. ' + j.jg + '</span>' +
        (g.length ? '<label class="ganz" onclick="event.stopPropagation()"><input type="checkbox" data-jg="' + j.jg + '"' + (an === g.length ? ' checked' : '') + (an && an < g.length ? ' data-teil="1"' : '') + '> ganze Jgst.</label><span class="zahl">' + an + ' von ' + g.length + '</span>'
          : '<span class="kommt">' + (gebaut(j.jg).length ? 'durch Filter ausgeblendet' : 'kommt') + '</span>') + '</summary><ul class="lbs">';
      j.lbs.forEach(function (l) {
        var alleTs = l.typen.filter(function (t) { return TYP[t]; }), ts = alleTs.filter(passt), kap = kapitelVon(j.jg, l.lb), lan = ts.filter(function (t) { return A.sel[t]; }).length;
        var titel = '<span class="lbt"><span class="lbn">LB ' + l.lb + '</span> ' + GW.esc(l.titel) + (kap ? ' <span class="kap" title="' + GW.esc(kap.tip) + '">' + GW.esc(kap.txt) + '</span>' : '') + '</span>';
        if (!ts.length) { html += '<li class="lb grau"><span class="lbz">' + titel + '</span> <span class="kommt">' + (alleTs.length ? 'ausgeblendet' : 'kommt') + '</span>' + (alleTs.length ? '' : planHTML(l)) + '</li>'; return; }
        html += '<li class="lb"><label class="lbz"><input type="checkbox" data-lb="' + j.jg + '|' + l.lb + '"' + (lan === ts.length ? ' checked' : '') + (lan && lan < ts.length ? ' data-teil="1"' : '') + '>' + titel + '</label><ul class="typen">';
        ts.forEach(function (t) {
          var f = FP[t], T = TYP[t];
          html += '<li><label><input type="checkbox" data-typ="' + t + '"' + (A.sel[t] ? ' checked' : '') + '><span class="tn">' + GW.esc(T.titel) + '</span>' +
            '<span class="afb nurLk" title="Anforderungsbereich ' + T.afb + ' (' + GW.AFB_NAME[T.afb] + ') · ' + T.k.join(', ') + '">' + T.afb + ' · ' + T.k.join(' ') + '</span>' +
            (f && f.n ? ' <span class="fp" title="beim ersten Versuch richtig / bearbeitet">' + f.r1 + '/' + f.n + ' ✓</span>' : '') + '</label>' +
            '<button type="button" class="info nurLk" data-info="' + t + '" aria-label="Hintergrund: ' + GW.esc(T.titel) + '" title="Hintergrund für Lehrkräfte">ⓘ</button></li>';
        });
        html += '</ul>' + planHTML(l) + '</li>';
      });
      html += '</ul></details>';
    });
    $('baum').innerHTML = html;
    alle('#baum [data-teil]').forEach(function (c) { c.indeterminate = true; });
    var n = gewaehlt().length;
    $('anzahl').textContent = n ? n + (n === 1 ? ' Aufgabentyp' : ' Aufgabentypen') + ' gewählt' : 'Noch nichts gewählt';
    $('themenZahl').textContent = n ? '(' + n + ' gewählt)' : '(nichts gewählt)';
    $('los').disabled = $('beamer').disabled = !n;
    alle('#rundenl button').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.n === A.n ? 'true' : 'false'); });
    $('nEigen').value = A.n === 5 || A.n === 10 ? '' : A.n;
    $('nEigen').classList.toggle('an', A.n !== 5 && A.n !== 10);
    $('staffel').checked = A.st;
    alle('#filter [data-afb], #susStufe [data-afb]').forEach(function (b) { b.setAttribute('aria-pressed', A.afb[b.dataset.afb] ? 'true' : 'false'); });
    var eA = effAfb(), dazu = STUFEN.filter(function (x) { return eA[x] && !A.afb[x]; }), sh = $('stufeHin');
    if (!LK && dazu.length) {
      var gw = STUFEN.filter(function (x) { return A.afb[x]; }).map(function (x) { return '„' + STUFE_NAME[x] + '“'; }).join(' und ');
      sh.textContent = 'Zu ' + gw + ' gibt es in dieser Auswahl noch keine Aufgaben. Geübt wird deshalb auch ' + dazu.map(function (x) { return '„' + STUFE_NAME[x] + '“'; }).join(' und ') + '.';
      sh.hidden = false;
    } else sh.hidden = true;
    alle('#filter [data-k]').forEach(function (b) { b.setAttribute('aria-pressed', A.kf[b.dataset.k] ? 'true' : 'false'); });
    $('filterHin').hidden = !filterAktiv();
    // M1 (17.12.2026): ehrlicher Hinweis, solange es für höhere Jahrgangsstufen noch keine Aufgaben gibt
    var hoch = 0; KAT.forEach(function (j) { if (gebaut(j.jg).length) hoch = Math.max(hoch, j.jg); });
    var hin = $('hinAb');
    if (A.bis > hoch) {
      var ab = Math.max(A.von, hoch + 1), ohne = ab === A.bis ? 'Jgst. ' + ab : 'Jgst. ' + ab + '–' + A.bis;
      hin.innerHTML = '<b>Hinweis:</b> Für ' + ohne + ' gibt es noch keine Aufgaben, sie folgen nach und nach. ' + (A.von <= hoch ? 'Geübt wird bis dahin das Grundwissen aus Jgst. ' + A.von + '–' + hoch + '.' : 'Bitte eine Jahrgangsstufe bis ' + hoch + ' wählen.');
      hin.hidden = false;
    } else hin.hidden = true;
    // „bis Kapitel …“ für die Jgst. „bis“ (beide Ansichten)
    var jb = KAT.filter(function (j) { return j.jg === A.bis; })[0], opt = '<option value="">' + (LK ? 'bis … (Jgst. ' + A.bis + ')' : 'ganze Jahrgangsstufe ' + A.bis) + '</option>';
    jb.lbs.forEach(function (l, i) {
      var kap = kapitelVon(A.bis, l.lb), gb = l.typen.some(function (t) { return TYP[t]; });
      opt += '<option value="' + i + '">' + (kap ? GW.esc(kap.txt) + ' · ' : '') + 'LB ' + l.lb + ' ' + GW.esc(l.titel) + (gb ? '' : ' (kommt)') + '</option>';
    });
    $('bisKap').innerHTML = opt; $('susKap').innerHTML = opt;
    $('bisKapL').textContent = 'Alles ab Jgst. ' + A.von + ' bis einschließlich';
    $('susJg').value = A.bis; $('susVon').value = A.von;
    zeichneSelbst();
    schreibHash();
  }
  function planHTML(l) { return l.plan && l.plan.length ? '<ul class="plan">' + l.plan.map(function (p) { return '<li class="grau">' + GW.esc(p) + ' <span class="kommt">kommt</span></li>'; }).join('') + '</ul>' : ''; }

  $('baum').addEventListener('change', function (e) {
    var c = e.target, an = c.checked;
    if (c.dataset.typ) A.sel[c.dataset.typ] = an;
    if (c.dataset.jg) gebaut(+c.dataset.jg).filter(passt).forEach(function (t) { A.sel[t] = an; });
    if (c.dataset.lb) { var p = c.dataset.lb.split('|'); KAT.forEach(function (j) { if (j.jg === +p[0]) j.lbs.forEach(function (l) { if (l.lb === p[1]) l.typen.forEach(function (t) { if (TYP[t] && passt(t)) A.sel[t] = an; }); }); }); }
    var offen = alle('#baum details').map(function (d) { return d.open; });
    zeichneAuswahl();
    alle('#baum details').forEach(function (d, i) { if (offen[i] != null) d.open = offen[i]; });
  });
  $('baum').addEventListener('click', function (e) { var b = e.target.closest('[data-info]'); if (b) zeigeInfo(b.dataset.info); });
  function bereich(e) {
    var v = clamp($('von').value), b = clamp($('bis').value);
    if (v > b) { if (e && e.target.id === 'von') b = v; else v = b; }
    var alt = imBereich();
    A.von = v; A.bis = b;
    imBereich().forEach(function (t) { if (alt.indexOf(t) < 0) A.sel[t] = true; });   // neu sichtbare Stufen: alles an
    zeichneAuswahl();
  }
  $('von').addEventListener('input', bereich); $('bis').addEventListener('input', bereich);
  $('alle').addEventListener('click', function () { alleWaehlen(true); zeichneAuswahl(); });
  $('keine').addEventListener('click', function () { A.sel = {}; zeichneAuswahl(); });
  function bisKapitel(i) {
    if (i === '') { alleWaehlen(true); zeichneAuswahl(); return; }
    A.sel = {};
    KAT.forEach(function (j) {
      if (j.jg < A.von || j.jg > A.bis) return;
      j.lbs.forEach(function (l, k) { if (j.jg < A.bis || k <= +i) l.typen.forEach(function (t) { if (TYP[t]) A.sel[t] = true; }); });
    });
    zeichneAuswahl(); $('bisKap').value = i; $('susKap').value = i;
  }
  $('bisKap').addEventListener('change', function () { if (this.value !== '') bisKapitel(this.value); });
  $('susKap').addEventListener('change', function () { bisKapitel(this.value); });
  /* Schnellwahl, Thema, typische Fehler und Fehlerprofil im Kasten „Selbst üben“ */
  function zeichneSelbst() {
    var b = A.bis, q = A.von === b ? 'nur' : A.von === b - 1 ? 'vor' : A.von === 5 ? 'alle' : '';
    alle('#susSchnell [data-q]').forEach(function (x) {
      var k = x.dataset.q; x.hidden = (k === 'vor' && b === 5) || (k === 'alle' && b <= 6);
      x.textContent = k === 'nur' ? 'Nur Jgst. ' + b : k === 'vor' ? 'Jgst. ' + (b - 1) + ' + ' + b : 'Alles bis Jgst. ' + b;
      x.setAttribute('aria-pressed', q === k ? 'true' : 'false');
    });
    var basis = imBereich();
    $('susThema').innerHTML = '<option value="">alle Themen</option>' + GW.themen.map(function (th) {
      var n = basis.filter(function (t) { return THEMA[t] === th.id && susPasst(t, 'th'); }).length;
      return n || A.th === th.id ? '<option value="' + th.id + '">' + GW.esc(th.name) + ' (' + n + ')</option>' : '';
    }).join('');
    $('susThema').value = A.th;
    $('susFehler').innerHTML = '<option value="">– aus –</option>' + GW.fehlerArten.map(function (f) {
      var n = basis.filter(function (t) { return FART[f.id].indexOf(t) >= 0 && susPasst(t, 'fa'); }).length;
      return n || A.fa === f.id ? '<option value="' + f.id + '">' + GW.esc(f.name) + ' (' + n + ')</option>' : '';
    }).join('');
    $('susFehler').value = A.fa;
    $('susFF').checked = A.ff;
    // B4 Fehlerprofil: Typen im Bereich, die auf diesem Gerät oft nicht beim ersten Versuch geklappt haben
    var pr = basis.filter(function (t) { var f = FP[t]; return f && f.n >= 3 && f.r1 / f.n < 0.7; })
      .sort(function (x, y) { return FP[x].r1 / FP[x].n - FP[y].r1 / FP[y].n || FP[y].n - FP[x].n; }).slice(0, 6);
    $('susProfil').hidden = !pr.length;
    $('profilListe').innerHTML = pr.map(function (t) { var f = FP[t]; return '<li>' + GW.esc(TYP[t].titel) + ' <small>Jgst. ' + TYP[t].jg + ' · ' + f.r1 + ' von ' + f.n + ' gleich richtig</small></li>'; }).join('');
    $('profilUeben').dataset.ids = pr.join(',');
  }
  function susFilter() { alleWaehlen(true); zeichneAuswahl(); }
  $('susSchnell').addEventListener('click', function (e) {
    var x = e.target.closest('[data-q]'); if (!x) return;
    A.von = x.dataset.q === 'nur' ? A.bis : x.dataset.q === 'vor' ? Math.max(5, A.bis - 1) : 5; susFilter();
  });
  $('susThema').addEventListener('change', function () { A.th = this.value; susFilter(); });
  $('susFehler').addEventListener('change', function () { A.fa = this.value; susFilter(); });
  $('susFF').addEventListener('change', function () { A.ff = this.checked; susFilter(); });
  $('profilUeben').addEventListener('click', function () { if (this.dataset.ids) neueRunde(this.dataset.ids.split(','), Math.max(5, A.n), GW.zufallsStart(32), null, true); });
  // Selbst üben: Bereich von–bis (Wunsch Luca 22.12.2026), die andere Grenze rückt bei Überschneidung nach
  function susBereich(e) {
    var v = clamp($('susVon').value), b = clamp($('susJg').value);
    if (v > b) { if (e.target.id === 'susVon') b = v; else v = b; }
    A.von = v; A.bis = b; alleWaehlen(true); zeichneAuswahl();
  }
  $('susVon').addEventListener('change', susBereich); $('susJg').addEventListener('change', susBereich);
  $('rundenl').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; A.n = +b.dataset.n; zeichneAuswahl(); });
  $('nEigen').addEventListener('change', function () { if (this.value === '') return; A.n = nGueltig(this.value); zeichneAuswahl(); });
  $('staffel').addEventListener('change', function () { A.st = this.checked; schreibHash(); });
  function stufeKlick(b) { A.afb[b.dataset.afb] = !A.afb[b.dataset.afb]; if (!A.afb.I && !A.afb.II && !A.afb.III) A.afb[b.dataset.afb] = true; }
  $('susStufe').addEventListener('click', function (e) { var b = e.target.closest('button[data-afb]'); if (!b) return; stufeKlick(b); zeichneAuswahl(); });
  $('filter').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.afb) stufeKlick(b);
    if (b.dataset.k) A.kf[b.dataset.k] = !A.kf[b.dataset.k];
    if (b.id === 'filterAus') { A.afb = { I: true, II: true, III: true }; A.kf = {}; }
    zeichneAuswahl();
  });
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

  /* ---------- Hintergrund für Lehrkräfte ---------- */
  function zeigeInfo(t) {
    var T = TYP[t], kat = null; KAT.forEach(function (j) { j.lbs.forEach(function (l) { if (l.typen.indexOf(t) >= 0) kat = { jg: j.jg, l: l }; }); });
    var e = (GW.lp[T.jg] || {})[T.lb] || {}, bsp = T.gen(GW.rng(GW.zufallsStart(32))), heft = GW.heftVerweis(t), se = GW.serlo[t] || [];
    $('dInfoT').textContent = T.titel;
    $('dInfoB').innerHTML =
      '<dl class="hg"><dt>Lehrplanbezug</dt><dd>Mathematik ' + T.jg + ' · LB ' + T.lb + ' ' + GW.esc(kat ? kat.l.titel : '') + ' – <a href="' + GW.lpUrl(T.jg, T.lb) + '" target="_blank" rel="noopener noreferrer">LehrplanPLUS ↗</a></dd>' +
      (e.ke ? '<dt>Kompetenzerwartung (sinngemäß)</dt><dd>' + GW.esc(e.ke) + '</dd>' : '') +
      '<dt>Operator</dt><dd>' + GW.esc(T.op) + '</dd>' +
      '<dt>Anforderungsbereich</dt><dd>AFB ' + T.afb + ' – ' + GW.AFB_NAME[T.afb] + '</dd>' +
      '<dt>Kompetenzen</dt><dd>' + T.k.map(function (k) { return k + ' ' + GW.K_NAME[k]; }).join('<br>') + '</dd>' +
      '<dt>Typische Fehler</dt><dd><ul>' + T.fehler.map(function (f) { return '<li>' + GW.esc(f) + '</li>'; }).join('') + '</ul></dd>' +
      (heft ? '<dt>Grundwissen-Heft</dt><dd>' + GW.esc(heft) + ' (Lambacher Schweizer, Klett)</dd>' : '') +
      (se.length ? '<dt>Zum Wiederholen (serlo.org)</dt><dd>' + se.map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener noreferrer">' + GW.esc(s[0]) + ' ↗</a>'; }).join(' · ') + '</dd>' : '') +
      ((GW.mehr || {})[t] ? '<dt>Ausführlicher üben</dt><dd>' + GW.mehr[t].map(function (s) { return mehrLink(s); }).join(' · ') + '</dd>' : '') +
      '<dt>Beispiel</dt><dd class="bsp">' + bsp.frage + (bsp.term ? '<div class="bspT">' + bsp.term + '</div>' : '') + (bsp.bild ? '<div class="bspB">' + bsp.bild + '</div>' : '') + '<div class="bspL">Lösung: ' + bsp.loesung + '</div></dd></dl>';
    $('dInfo').hidden = false; $('dInfoX').focus();
  }
  $('dInfoX').addEventListener('click', function () { $('dInfo').hidden = true; });
  $('dInfo').addEventListener('click', function (e) { if (e.target === this) this.hidden = true; });

  /* ---------- Bildschirme ---------- */
  var SCHIRME = ['sAuswahl', 'sAufgabe', 'sEnde', 'sBeamer', 'sTicket', 'sTickets'];
  function zeige(id) {
    SCHIRME.forEach(function (s) { $(s).hidden = s !== id; });
    document.body.classList.toggle('bm', id === 'sBeamer');
    window.scrollTo(0, 0);
  }

  /* ---------- Runde (iPad / zu Hause / Klassen-Code) ---------- */
  var R = null;
  function neueRunde(ids, n, seed, code, st) {
    R = { auf: GW.runde(ids, n, seed, st), i: 0, erg: [], det: [], code: code || null, ids: ids, n: n, st: st };
    zeige('sAufgabe'); zeigeAufgabe();
  }
  $('los').addEventListener('click', function () { var ids = gewaehlt(); if (ids.length) neueRunde(ids, A.n, GW.zufallsStart(32), null, LK ? A.st : true); });

  var akt = null, versuch = 0, fertig = false, aktFeld = null, mengeWahl = null, WA = {};
  function zeigeAufgabe() {
    var a = R.auf[R.i], T = TYP[a.typ];
    akt = a; versuch = 0; fertig = false; mengeWahl = null; WA = {};
    $('pos').textContent = 'Aufgabe ' + (R.i + 1) + ' von ' + R.auf.length;
    $('codeAnz').textContent = R.code ? 'Klassen-Code ' + R.code : '';
    $('punkte').innerHTML = R.auf.map(function (_, i) {
      var e = R.erg[i], s = e === 1 ? '✓' : e === 2 ? '✓' : e === 0 ? '✗' : (i + 1);
      return '<li class="' + (e === 1 ? 'r1' : e === 2 ? 'r2' : e === 0 ? 'f' : '') + (i === R.i ? ' akt' : '') + '" aria-label="Aufgabe ' + (i + 1) + (e === 1 ? ': richtig' : e === 2 ? ': im 2. Versuch richtig' : e === 0 ? ': falsch' : '') + '">' + s + '</li>';
    }).join('');
    $('thema').innerHTML = GW.esc(T.thema + ' · ' + T.titel + ' · Jgst. ' + T.jg) + (T.afb !== 'I' ? ' <span class="stufe">' + (T.afb === 'II' ? 'Verstehen' : 'Knobeln') + '</span>' : '');
    $('frage').innerHTML = a.frage;
    $('term').innerHTML = a.term || ''; $('term').hidden = !a.term; $('term').classList.toggle('satz', !!a.satz);
    $('bild').innerHTML = a.bild || ''; $('bild').hidden = !a.bild;
    $('felder').innerHTML = felderHTML(a.felder);
    $('felder').classList.toggle('mitWahl', a.felder.some(function (f) { return f.art === 'wahl'; }));
    alle('#felder .eigen').forEach(function (el) {
      var f = a.felder.filter(function (x) { return x.id === el.dataset.id; })[0];
      GW.eingaben[f.w].init(el, f, function (v) { if (fertig) return false; WA[f.id] = v; el.classList.remove('falsch'); return true; });
    });
    $('rueck').innerHTML = ''; $('rueck').className = 'rueck'; $('weg').hidden = true; $('weg').innerHTML = '';
    $('pruefen').hidden = false; $('weiter').hidden = true; $('aufgeben').hidden = true; $('wegZeigen').hidden = true;
    $('vorschau').innerHTML = '';
    schmierLeeren();
    var erstes = document.querySelector('#felder input');
    aktFeld = erstes || null; if (erstes && !GROB) erstes.focus();
    tastatur();
  }
  /* Paket 20 (Vektoren): aufeinanderfolgende Felder mit gleichem f.vek bilden eine Gruppe – Spaltenvektor in großer Klammer
     oder (f.zeile) Punkt P( | | ). Jedes Feld bleibt ein eigenes Eingabefeld mit eigener id. */
  function felderHTML(fs) {
    var h = '', i = 0;
    while (i < fs.length) {
      if (!fs[i].vek) { h += feldHTML(fs[i]); i++; continue; }
      var g = [], k = fs[i].vek;
      while (i < fs.length && fs[i].vek === k) g.push(fs[i++]);
      var z = g[0].zeile;
      h += '<div class="feld vek' + (z ? ' zeile' : '') + '" role="group" aria-label="' + GW.esc(txt(g[0].vekVor || 'Vektor')) + '">' + (g[0].vekVor ? '<span class="vor">' + g[0].vekVor + '</span>' : '') +
        '<span class="vk">' + g.map(function (f) { return inpHTML(f); }).join(z ? '<span class="vs">|</span>' : '') + '</span></div>';
    }
    return h;
  }
  function inpHTML(f) {
    var im = GROB ? ' inputmode="none"' : (f.art === 'term' || f.art === 'fterm' || f.art === 'gleichung' || f.art === 'wurzel' || (f.art === 'menge' && f.mehr) ? '' : ' inputmode="decimal"');
    return '<input id="f_' + f.id + '" data-art="' + f.art + '" data-id="' + f.id + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"' + im + ' aria-label="' + (f.vor ? txt(f.vor) : f.art === 'gleichung' ? 'Gleichung' : 'Antwort') + '">';
  }
  function feldHTML(f) {
    if (f.art === 'eigen') {   // eigene Zeichenfläche des Aufgabentyps (Paket 7: Boxplot ziehen, Punkte stapeln); Wert in WA
      return '<div class="feld eigen" data-id="' + f.id + '" data-w="' + f.w + '">' + (f.vor ? '<span class="vor">' + f.vor + '</span>' : '') + GW.eingaben[f.w].html(f) + '</div>';
    }
    if (f.art === 'wahl') {
      return '<div class="feld wahl' + (f.klein ? ' klein' : '') + '" role="radiogroup" data-gruppe="' + f.id + '" aria-label="' + GW.esc(txt(f.vor)) + '">' + (f.vor ? '<span class="vor">' + f.vor + '</span>' : '') +
        '<div class="opts">' + f.opt.map(function (o, i) {
          return '<button type="button" role="radio" aria-checked="false" data-f="' + f.id + '" data-w="' + GW.esc(o.w) + '">' + (f.klein ? '' : '<b class="ob">' + GW.buchst(i) + '</b>') + '<span>' + o.h + '</span></button>';
        }).join('') + '</div></div>';
    }
    var inp = inpHTML(f);
    if (f.art === 'menge' && f.liste) return '<label class="feld breit"><span class="vor">' + f.vor + '</span>' + inp + '</label><p class="mengeHin">Mehrere Zahlen mit ; trennen, z. B. ' + f.liste + '</p>';   // Aufzählung ohne „L = {}“ (Paket 32)
    if (f.art === 'menge') return '<div class="feld menge' + (f.mehr ? ' breit' : '') + '"><span class="vor">L = {</span>' + inp + '<span class="nach">}</span></div>' + (f.mehr ? '<p class="mengeHin">Mehrere Lösungen mit ; trennen, z. B. ' + (f.pi ? 'π/6; 5π/6' : '3; ' + M + '3') + '</p>' : '') +
      '<div class="mengeKn" role="group" aria-label="Sonderfälle"><button type="button" data-m="LEER" aria-pressed="false">keine Lösung: L = { }</button>' + (f.ohneAlle ? '' : '<button type="button" data-m="ALLE" aria-pressed="false">alle Zahlen: L = ' + (f.reell ? 'ℝ' : 'ℚ') + '</button>') + '</div>';
    return '<label class="feld' + (f.art === 'term' || f.art === 'fterm' || f.art === 'gleichung' || (f.art === 'wurzel' && !f.schmal) ? ' breit' : '') + '">' + (f.vor ? '<span class="vor">' + f.vor + '</span>' : '') + inp + (f.nach ? '<span class="nach">' + f.nach + '</span>' : '') + '</label>';
  }
  // M3 (17.12.2026): auf kleinen Bildschirmen beim Antippen so weit scrollen, dass Tastatur samt Prüfen-Taste sichtbar ist (Feld bleibt oben sichtbar)
  function tastaturZeigen() {
    var k = $('tastatur'); if (k.hidden || !aktFeld) return;
    var d = Math.min(k.getBoundingClientRect().bottom - innerHeight + 8, aktFeld.getBoundingClientRect().top - 8);
    if (d > 0) window.scrollBy(0, d);
  }
  $('felder').addEventListener('focusin', function (e) { if (e.target.tagName === 'INPUT') { aktFeld = e.target; tastatur(); vorschau(); tastaturZeigen(); } });
  $('felder').addEventListener('input', function (e) {
    if (e.target.dataset.art === 'menge' && mengeWahl) { mengeWahl = null; mengeKn(); }
    e.target.classList.remove('falsch'); vorschau();
  });
  $('felder').addEventListener('click', function (e) {
    if (fertig) return;
    var w = e.target.closest('[data-f]');
    if (w) {
      WA[w.dataset.f] = w.dataset.w;
      alle('#felder [data-f="' + w.dataset.f + '"]').forEach(function (b) { b.setAttribute('aria-checked', b === w ? 'true' : 'false'); });
      var g = w.closest('.wahl'); g.classList.remove('falsch');
      return;
    }
    var b = e.target.closest('[data-m]'); if (!b) return;
    mengeWahl = mengeWahl === b.dataset.m ? null : b.dataset.m;
    if (mengeWahl) { var i = document.querySelector('#felder input[data-art="menge"]'); i.value = ''; }
    mengeKn(); vorschau();
  });
  function mengeKn() { alle('[data-m]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === mengeWahl ? 'true' : 'false'); }); }
  $('felder').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); if (!fertig) pruefen(); else weiter(); }
  });
  /* M9 (17.12.2026): „x = 3“ und die Einheit, die schon hinter dem Feld steht („12 cm²“), annehmen; andere Einheit → Hinweis (kostet keinen Versuch) */
  var EINHEIT = null;
  function einheitNorm(t) { return GW.norm(t).replace(/\s+/g, '').toLowerCase(); }
  function ohneZusatz(f, v) {
    var t = GW.norm(v), m;
    if ((m = /^[a-zA-Z][a-zA-Z0-9₀-₉]*\s*=\s*(\S.*)$/.exec(t))) t = m[1];
    if ((m = /^(.*[\dπ)])\s*([A-Za-zÄÖÜäöüµ€°][^]*)$/.exec(t)) && !/^(sqrt|wurzel|pi)/i.test(m[2])) {
      var soll = f.nach ? einheitNorm(txt(f.nach)) : '';
      if (soll && einheitNorm(m[2]) === soll) t = m[1];
      else if (soll) EINHEIT = { ist: m[2].trim(), soll: txt(f.nach) };
    }
    return t;
  }
  function werte() {
    var w = {}; EINHEIT = null;
    akt.felder.forEach(function (f) {
      if (f.art === 'wahl' || f.art === 'eigen') { w[f.id] = WA[f.id] || ''; return; }
      var v = $('f_' + f.id).value;
      if (f.art === 'zahl' || f.art === 'bruch' || f.art === 'wurzel') v = ohneZusatz(f, v);
      w[f.id] = f.art === 'menge' && mengeWahl ? mengeWahl : v;
    });
    return w;
  }
  function vorschau() {
    if (!aktFeld || fertig) { $('vorschau').innerHTML = ''; return; }
    var art = aktFeld.dataset.art, v = aktFeld.value, h = '', f = akt.felder.filter(function (x) { return x.id === aktFeld.dataset.id; })[0];
    if ((art === 'term' || art === 'gleichung') && v.trim()) {
      var teile = art === 'gleichung' ? GW.norm(v).split('=') : [v], out = [];
      for (var i = 0; i < teile.length; i++) {
        if (!teile[i].trim()) { out.push('…'); continue; }
        var r = GW.versuchParse(teile[i], f.vars || ['x']);
        if (!r.ast) { out = null; h = '<span class="vl">Eingabe:</span> <span class="vf">' + GW.esc(r.fehler) + '</span>'; break; }
        out.push(GW.astHTML(r.ast));
      }
      if (out) h = '<span class="vl">Eingabe:</span> ' + out.join(' = ');
    } else if (art === 'fterm' && v.trim()) {   // Jgst. 12 (Paket 17): Funktionsterme mit e, ln, sin, cos, √
      var rf = GW.leseF(v, f.vars);
      h = '<span class="vl">Eingabe:</span> ' + (rf.ast ? GW.fHTML(rf.ast) : '<span class="vf">' + GW.esc(rf.fehler) + '</span>');
    } else if (art === 'menge' && f.mehr && v.trim()) {   // Jgst. 9: mehrere Lösungen
      var rm = GW.leseMenge(v);
      h = '<span class="vl">Eingabe:</span> ' + (rm.asts ? 'L = { ' + rm.asts.map(function (a) { return a.k === 'pm' ? '±' + GW.wAstHTML(a.e) : GW.wAstHTML(a); }).join('; ') + ' }' : '<span class="vf">' + GW.esc(rm.fehler) + '</span>');
    } else if (art === 'wurzel' && v.trim()) {   // Jgst. 9: Zahlen mit Wurzeln
      var rw = GW.leseWurzel(v);
      h = '<span class="vl">Eingabe:</span> ' + (rw.ast ? GW.wAstHTML(rw.ast) : '<span class="vf">' + GW.esc(rw.fehler) + '</span>');
    } else if (/\//.test(v)) {
      var z = GW.leseZahl(v);
      if (z && z.art === 'bruch') h = '<span class="vl">Eingabe:</span> ' + (z.q.n < 0 ? M : '') + GW.frac(z.z, z.n);
      else if (z && z.art === 'gemischt') h = '<span class="vl">Eingabe:</span> ' + (z.q.n < 0 ? M : '') + z.g + ' ' + GW.frac(z.z, z.n);
    }
    $('vorschau').innerHTML = h;
  }

  /* eigene Bildschirmtastatur (die iPad-Tastatur hat kein „−“, „²“ oder Bruchstrich in einer Ebene) */
  function tastatur() {
    if (!aktFeld || fertig) { $('tastatur').innerHTML = ''; $('tastatur').hidden = true; return; }
    var art = aktFeld.dataset.art, f = akt.felder.filter(function (x) { return x.id === aktFeld.dataset.id; })[0], rows;
    if (art === 'term' || art === 'gleichung') {
      var vs = f.vars || ['x'];
      rows = [['7', '8', '9', '+', M, '⌫'], ['4', '5', '6', '·', '/', '←'], ['1', '2', '3', '(', ')', '→'], (art === 'gleichung' ? ['0', ','].concat(vs).concat(['²', '=']) : ['0', ','].concat(vs).concat(['²', '^'])).slice(0, 6), ['✓']];
    } else if (art === 'fterm') rows = [['7', '8', '9', '+', M, '⌫'], ['4', '5', '6', '·', '/', '←'], ['1', '2', '3', '(', ')', '→'], ['0', ',', (f.vars && f.vars[0]) || 'x', '²', '^', 'π'], ['eˣ', 'e', 'ln', 'sin', 'cos', '√'], ['✓']];
    else if (art === 'menge' && f.mehr) rows = [['7', '8', '9', ';', M, '⌫'], ['4', '5', '6', '/', '√', '←'], ['1', '2', '3', '(', ')', '→'], ['0', ','].concat(f.pi ? ['π'] : []).concat(['±', '✓'])];
    else if (art === 'wurzel') rows = [['7', '8', '9', '+', M, '⌫'], ['4', '5', '6', '·', '/', '←'], ['1', '2', '3', '(', ')', '→'], ['0', ','].concat(f.pi ? ['π', '√'] : ['√', '²']).concat(['✓'])];   // f.pi: Bogenmaß, Volumen mit π (Jgst. 10)
    else rows = [['7', '8', '9', '/', '⌫'], ['4', '5', '6', M, '←'], ['1', '2', '3', ',', '→'], ['0'].concat(art === 'bruch' ? ['␣'] : []).concat(['✓'])];
    $('tastatur').hidden = false;
    $('tastatur').innerHTML = rows.map(function (r) {
      return '<div class="tr">' + r.map(function (k) {
        if (k === '✓') return '<button type="button" class="tk ok" data-k="✓">Prüfen ✓</button>';   // M3 (17.12.2026): Prüfen direkt unter den Fingern
        var lab = k === '␣' ? 'Leerzeichen' : k === '⌫' ? 'Löschen' : k === '←' ? 'Cursor links' : k === '→' ? 'Cursor rechts' : k;
        return '<button type="button" class="tk' + (/^[0-9]$/.test(k) ? ' z' : '') + (/^[a-z]$/.test(k) ? ' v' : '') + '" data-k="' + k + '" aria-label="' + (k === 'eˣ' ? 'e hoch' : k === '√' ? 'Wurzel' : lab) + '">' + (k === 'eˣ' ? '<i>e</i><sup><i>x</i></sup>' : /^[a-z]$/.test(k) ? '<i>' + k + '</i>' : k) + '</button>';
      }).join('') + '</div>';
    }).join('');
  }
  var FT_TASTE = { 'eˣ': 'e^(', ln: 'ln(', sin: 'sin(', cos: 'cos(', '√': '√(' };   // Funktionsterm: Funktion gleich mit Klammer
  $('tastatur').addEventListener('mousedown', function (e) { if (e.target.closest('.tk')) e.preventDefault(); });   // Fokus bleibt im Feld (mousedown statt pointerdown: Safari-Touch löst sonst kein click aus)
  $('tastatur').addEventListener('click', function (e) {
    var b = e.target.closest('.tk'); if (!b || !aktFeld || fertig) return;
    if (b.dataset.k === '✓') { pruefen(); return; }
    var k = b.dataset.k, el = aktFeld, s = el.selectionStart == null ? el.value.length : el.selectionStart, en = el.selectionEnd == null ? s : el.selectionEnd;
    if (k === '⌫') { if (s === en && s > 0) s--; el.setRangeText('', s, en, 'end'); }
    else if (k === '←') { s = Math.max(0, s - 1); el.setSelectionRange(s, s); }
    else if (k === '→') { s = Math.min(el.value.length, en + 1); el.setSelectionRange(s, s); }
    else { el.setRangeText(k === '␣' ? ' ' : el.dataset.art === 'fterm' && FT_TASTE[k] ? FT_TASTE[k] : k, s, en, 'end'); }
    if (el.dataset.art === 'menge' && mengeWahl) { mengeWahl = null; mengeKn(); }
    el.classList.remove('falsch');
    if (!GROB) el.focus();
    vorschau();
  });

  function pruefen() {
    if (fertig) return;
    var r;
    try { r = akt.pruefe(werte()); } catch (x) { r = { ungueltig: true, tipp: 'Eingabe nicht lesbar.' }; }
    if (EINHEIT) r = { ungueltig: true, tipp: 'Die Einheit steht schon hinter dem Feld: <b>' + GW.esc(EINHEIT.soll) + '</b>. „' + GW.esc(EINHEIT.ist) + '“ passt nicht dazu – bitte nur die Zahl in ' + GW.esc(EINHEIT.soll) + ' eingeben.' };
    var box = $('rueck');
    if (r.ungueltig) { box.className = 'rueck info'; box.innerHTML = '<b>ⓘ</b> ' + r.tipp; return; }
    versuch++;
    var felder = alle('#felder input, #felder .wahl, #felder .eigen');
    if (r.ok) {
      felder.forEach(function (i) { i.classList.add('richtig'); });
      box.className = 'rueck ok'; box.innerHTML = '<b>✓ Richtig!</b>' + (versuch > 1 ? ' – im zweiten Versuch.' : '');
      abschluss(versuch === 1 ? 1 : 2);
      $('wegZeigen').hidden = false;
      return;
    }
    felder.forEach(function (i) { var id = i.dataset.id || i.dataset.gruppe; if (!r.falsch || r.falsch.indexOf(id) >= 0) i.classList.add('falsch'); });
    if (versuch === 1) {
      R.det[R.i] = { tipp: txt(r.tipp || akt.tipp) };
      box.className = 'rueck tipp'; box.innerHTML = '<b>✗ Noch nicht.</b> <span class="tl">Tipp:</span> ' + (r.tipp || akt.tipp) + '<br><small>Zweiter Versuch – Antwort ändern und nochmal prüfen.</small>';
      $('aufgeben').hidden = false;
      return;
    }
    box.className = 'rueck falsch'; box.innerHTML = '<b>✗ Leider nicht.</b> ' + (r.tipp ? '<span class="tl">Hinweis:</span> ' + r.tipp : '') + '<div class="lsg">Lösung: ' + akt.loesung + '</div>';
    abschluss(0); zeigeWeg();
  }
  function zeigeWeg() { $('weg').innerHTML = '<h3>Lösungsweg</h3>' + akt.weg.map(function (z) { return '<div class="wz">' + z + '</div>'; }).join(''); $('weg').hidden = false; $('wegZeigen').hidden = true; }
  function abschluss(e) {
    fertig = true; R.erg[R.i] = e; R.det[R.i] = R.det[R.i] || {};
    alle('#felder input, #felder button').forEach(function (i) { i.disabled = true; });
    alle('#felder .eigen').forEach(function (el) { el.classList.add('aus'); });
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

  /* ---------- Auswertung: Fehler und Lücken, Schlussfolgerung, Verweise, Vertiefen ---------- */
  var STUFE_SUS = { I: 'Grundaufgaben', II: 'Verstehen und Begründen', III: 'Knobeln (Umkehraufgaben)' };
  function auswerten(auf, erg) {
    var je = {}, reihe = [], afb = {};
    auf.forEach(function (a, i) {
      var T = TYP[a.typ];
      if (!je[a.typ]) { je[a.typ] = { r1: 0, r2: 0, f: 0, n: 0, tipps: [] }; reihe.push(a.typ); }
      var x = je[a.typ], e = erg[i]; x.n++;
      if (e === 1) x.r1++; else if (e === 2) x.r2++; else x.f++;
      var s = afb[T.afb] = afb[T.afb] || { r1: 0, n: 0 }; s.n++; if (e === 1) s.r1++;
    });
    return { je: je, reihe: reihe, afb: afb };
  }
  function ende() {
    zeige('sEnde');
    var r1 = R.erg.filter(function (e) { return e === 1; }).length, r2 = R.erg.filter(function (e) { return e === 2; }).length, n = R.auf.length, A2 = auswerten(R.auf, R.erg);
    R.auf.forEach(function (a, i) { var d = R.det[i]; if (d && d.tipp && R.erg[i] !== 1) { var l = A2.je[a.typ].tipps; if (l.indexOf(d.tipp) < 0) l.push(d.tipp); } });
    $('endeKopf').innerHTML = '<b>' + r1 + ' von ' + n + '</b> beim ersten Versuch richtig' + (r2 ? ', ' + r2 + ' im zweiten' : '') + '.' + (R.code ? ' <span class="code">Klassen-Code ' + R.code + '</span>' : '');
    // je Anforderungsbereich
    $('endeAfb').innerHTML = ['I', 'II', 'III'].filter(function (k) { return A2.afb[k]; }).map(function (k) {
      var s = A2.afb[k], p = Math.round(100 * s.r1 / s.n);
      return '<div class="afbz"><span class="afbn">' + STUFE_SUS[k] + '</span><span class="balken" aria-hidden="true"><span style="width:' + p + '%"></span></span><span class="afbw">' + s.r1 + ' von ' + s.n + '</span></div>';
    }).join('');
    // Schlussfolgerung
    var q = function (k) { var s = A2.afb[k]; return s ? s.r1 / s.n : null; }, I = q('I'), II = q('II'), III = q('III'), fz;
    var schwach = A2.reihe.filter(function (t) { return A2.je[t].r1 < A2.je[t].n; });
    if (!schwach.length) fz = 'Alles beim ersten Versuch richtig.' + (II == null && III == null ? ' Nächster Schritt: Aufgaben zum Verstehen und Begründen (Fehler finden, Entscheiden, Umkehraufgaben) dazunehmen.' : ' Nächster Schritt: ein weiteres Thema oder mehr Aufgaben.');
    else if (I != null && I < 0.6) fz = 'Zuerst die Grundaufgaben sichern – dort entstehen die meisten Fehler. Die Verweise unten helfen beim Wiederholen.';
    else if (I != null && I >= 0.8 && ((II != null && II < 0.6) || (III != null && III < 0.6))) fz = 'Die Grundaufgaben sitzen. Lücken zeigen sich beim Verstehen und Begründen – genau dort lohnt sich das Vertiefen.';
    else if (schwach.length === 1) fz = 'Fast alles sicher – nur bei „' + TYP[schwach[0]].titel + '“ gab es Schwierigkeiten.';
    else fz = 'Bei ' + schwach.length + ' Themen gab es Fehler. Am besten diese gezielt wiederholen.';
    $('endeFazit').textContent = fz;
    // Lücken mit Hinweisen und Verweisen
    $('endeLuecken').innerHTML = schwach.length ? '<h2>Noch Lücken</h2>' + schwach.map(function (t) {
      var x = A2.je[t], T = TYP[t], heft = GW.heftVerweis(t), se = GW.serlo[t] || [];
      return '<div class="luecke"><h3>' + GW.esc(T.titel) + ' <small>' + GW.esc(T.thema) + ' · Jgst. ' + T.jg + '</small></h3>' +
        '<p class="lw">' + (x.f ? '✗ ' + x.f + ' falsch' : '') + (x.f && x.r2 ? ', ' : '') + (x.r2 ? '✓ ' + x.r2 + ' erst im zweiten Versuch' : '') + ' (von ' + x.n + ')</p>' +
        (x.tipps.length ? '<p class="lt"><b>Woran es lag:</b> ' + x.tipps.slice(0, 2).map(GW.esc).join(' · ') + '</p>' : '') +
        '<p class="lz"><b>Zum Wiederholen:</b> ' + (heft ? GW.esc(heft) + ' (Lambacher Schweizer)' : '') + (heft && se.length ? '<br>' : '') +
        se.map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener noreferrer">serlo: ' + GW.esc(s[0]) + ' ↗</a>'; }).join(' · ') +
        ((GW.mehr || {})[t] || []).map(function (s) { return '<br>' + mehrLink(s); }).join('') + '</p></div>';
    }).join('') + '<p class="extern">serlo.org ist ein freies Lernangebot (externe Seite, öffnet in neuem Fenster).</p>' : '';
    $('endeTab').innerHTML = '<thead><tr><th>Thema</th><th title="beim ersten Versuch richtig">✓</th><th title="im zweiten Versuch richtig">✓ 2.</th><th title="falsch">✗</th></tr></thead><tbody>' +
      A2.reihe.map(function (t) { var x = A2.je[t]; return '<tr><td>' + GW.esc(TYP[t].titel) + '<small>' + GW.esc(TYP[t].thema) + ' · Jgst. ' + TYP[t].jg + ' · ' + STUFE_SUS[TYP[t].afb] + '</small></td><td>' + x.r1 + '</td><td>' + x.r2 + '</td><td>' + x.f + '</td></tr>'; }).join('') + '</tbody>';
    $('vertiefen').hidden = !schwach.length; $('gezielt').dataset.ids = schwach.join(',');
    $('gezielt').textContent = 'Ja, ' + (schwach.length === 1 ? '„' + TYP[schwach[0]].titel + '“' : 'diese ' + schwach.length + ' Themen') + ' üben ▸';
    $('abgabe').hidden = !R.code;
    (R.code ? $('abgeben') : $('nochmal')).focus();
  }
  $('gezielt').addEventListener('click', function () { neueRunde(this.dataset.ids.split(','), Math.max(5, R.n), GW.zufallsStart(32), null, true); });
  // Nach einem Klassen-Code: die Typen dieser Runde (der Code kann für ganze Lernbereiche stehen, auch für von der Lehrkraft abgewählte Typen)
  $('nochmal').addEventListener('click', function () { neueRunde(R.code ? R.ids.filter(function (t) { return R.auf.some(function (a) { return a.typ === t; }); }) : R.ids, R.n, GW.zufallsStart(32), null, R.st); });
  $('zurAuswahl').addEventListener('click', function () { if (R && R.code) { try { history.replaceState(null, '', location.pathname); } catch (e) {} } zeige('sAuswahl'); zeichneAuswahl(); });

  /* ---------- Abgeben: Ticket (nur Klassen-Code + Ergebnisse, kein Name) ---------- */
  // Format: GW1.<Code ohne Bindestriche>.<je Aufgabe 1 = 1. Versuch, 2 = 2. Versuch, 0 = falsch>.<Zufallskennung gegen Doppelte>
  var TICKET_RE = /GW1\.([2-9A-HJ-NP-Z]{5,})\.([012]{1,30})\.([2-9A-HJ-NP-Z]{4})/g;
  function ticketText() {
    var id = ''; for (var i = 0; i < 4; i++) id += GW.code.ALPH[GW.zufallsStart(5)];
    return 'GW1.' + R.code.replace(/-/g, '') + '.' + R.erg.map(function (e) { return e === 1 ? 1 : e === 2 ? 2 : 0; }).join('') + '.' + id;
  }
  var TK = null;
  $('abgeben').addEventListener('click', function () {
    if (!R || !R.code) return;
    TK = TK && TK.runde === R ? TK : { t: ticketText(), runde: R };
    var url = location.href.split('#')[0] + '#t=' + TK.t;
    $('tQr').innerHTML = GW.qrSvg(url, 'QR-Code mit dem Ergebnis (Ticket)');
    $('tKenn').textContent = TK.t;
    var datei = 'gw-ticket-' + R.code.replace(/-/g, '') + '-' + TK.t.slice(-4) + '.txt', inhalt = 'Grundwissen-Trainer – Ticket (ohne Namen)\n' + TK.t + '\n' + url + '\n';
    TK.blob = new Blob([inhalt], { type: 'text/plain' }); TK.datei = datei;
    var a = $('tLaden'); try { URL.revokeObjectURL(a.href); } catch (e) {} a.href = URL.createObjectURL(TK.blob); a.download = datei;
    var kannTeilen = false; try { kannTeilen = !!(navigator.canShare && navigator.canShare({ files: [new File([TK.blob], datei, { type: 'text/plain' })] })); } catch (e) {}
    $('tTeilen').hidden = !kannTeilen; $('tMeldung').textContent = '';
    zeige('sTicket');
  });
  $('tTeilen').addEventListener('click', function () {
    try {
      navigator.share({ files: [new File([TK.blob], TK.datei, { type: 'text/plain' })], title: 'Grundwissen-Ticket' })
        .then(function () { $('tMeldung').textContent = 'Gesendet ✓'; }, function (e) { if (e && e.name !== 'AbortError') $('tMeldung').textContent = 'Teilen hat nicht geklappt – „Datei sichern“ nutzen.'; });
    } catch (e) { $('tMeldung').textContent = 'Teilen hat nicht geklappt – „Datei sichern“ nutzen.'; }
  });
  $('tZurueck').addEventListener('click', function () { zeige('sEnde'); });

  /* ---------- Tickets einlesen (Lehrkraft): Datei(en), IServ-ZIP, eingefügter Text oder Scan an der Tür (#t=…) ---------- */
  var HALTBAR = 12 * 3600 * 1000;
  function ticketsLesen() { var l = SP.lies('tickets', []), jetzt = Date.now(); l = l.filter(function (x) { return jetzt - x.z < HALTBAR; }); return l; }
  function ticketsAus(text) {   // alle gültigen Tickets aus einem Text
    var out = [], m; TICKET_RE.lastIndex = 0;
    while ((m = TICKET_RE.exec(text))) { var c = GW.code.dec(m[1]); if (c && c.n === m[2].length) out.push(m[0]); }
    return out;
  }
  function ticketsDazu(liste) {
    var l = ticketsLesen(), neu = 0, schon = {};
    l.forEach(function (x) { schon[x.t] = 1; });
    liste.forEach(function (t) { if (!schon[t]) { l.push({ t: t, z: Date.now() }); schon[t] = 1; neu++; } });
    SP.schreib('tickets', l);
    return neu;
  }
  function zipTexte(buf) {   // ZIP (z. B. Sammel-Download aus IServ) → Promise mit den Texten aller Dateien
    var dv = new DataView(buf), n = buf.byteLength, eocd = -1, p, i;
    for (p = n - 22; p >= Math.max(0, n - 65557); p--) if (dv.getUint32(p, true) === 0x06054b50) { eocd = p; break; }
    if (eocd < 0) return Promise.resolve([]);
    var anz = dv.getUint16(eocd + 10, true), cd = dv.getUint32(eocd + 16, true), jobs = [];
    for (i = 0, p = cd; i < anz && dv.getUint32(p, true) === 0x02014b50; i++) {
      var meth = dv.getUint16(p + 10, true), cs = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), el = dv.getUint16(p + 30, true), kl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
      var start = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true), roh = buf.slice(start, start + cs);
      if (cs && cs < 2e6) {
        if (meth === 0) jobs.push(Promise.resolve(new TextDecoder().decode(roh)));
        else if (meth === 8 && typeof DecompressionStream !== 'undefined') jobs.push(new Response(new Blob([roh]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text().catch(function () { return ''; }));
      }
      p += 46 + nl + el + kl;
    }
    return Promise.all(jobs);
  }
  $('tDateien').addEventListener('change', function () {
    var dateien = [].slice.call(this.files || []), texte = [];
    Promise.all(dateien.map(function (f) {
      return f.arrayBuffer().then(function (b) {
        var u = new Uint8Array(b);
        if (u[0] === 0x50 && u[1] === 0x4b) return zipTexte(b).then(function (t) { texte = texte.concat(t); });
        texte.push(new TextDecoder().decode(b));
      });
    })).then(function () {
      var gef = []; texte.forEach(function (t) { gef = gef.concat(ticketsAus(t)); });
      var neu = ticketsDazu(gef);
      $('tMeld').textContent = dateien.length + (dateien.length === 1 ? ' Datei' : ' Dateien') + ' gelesen: ' + gef.length + ' Tickets gefunden, ' + neu + ' neu.';
      $('tDateien').value = ''; zeigeTickets(gef.length ? gef[gef.length - 1].split('.')[1] : null);
    });
  });
  $('tEinf').addEventListener('click', function () { $('tTextBox').hidden = !$('tTextBox').hidden; if (!$('tTextBox').hidden) $('tText').focus(); });
  $('tTextOk').addEventListener('click', function () {
    var gef = ticketsAus($('tText').value), neu = ticketsDazu(gef);
    $('tMeld').textContent = gef.length + ' Tickets gefunden, ' + neu + ' neu.'; $('tText').value = ''; $('tTextBox').hidden = true;
    zeigeTickets(gef.length ? gef[gef.length - 1].split('.')[1] : null);
  });
  $('tLeeren').addEventListener('click', function () {
    var b = this;
    if (!b.dataset.sicher) { b.dataset.sicher = '1'; b.textContent = 'Wirklich alle löschen? Nochmal tippen'; setTimeout(function () { delete b.dataset.sicher; b.textContent = 'Liste leeren'; }, 4000); return; }
    delete b.dataset.sicher; b.textContent = 'Liste leeren'; SP.weg('tickets'); $('tMeld').textContent = 'Alle Tickets gelöscht.'; zeigeTickets();
  });
  $('tZurAuswahl').addEventListener('click', function () { try { history.replaceState(null, '', location.pathname); } catch (e) {} zeige('sAuswahl'); zeichneAuswahl(); });
  $('tickets').addEventListener('click', function () { $('tMeld').textContent = ''; zeigeTickets(); });
  $('tCode').addEventListener('change', function () { zeigeTickets(this.value); });
  var UEB = '';
  function zeigeTickets(code) {
    zeige('sTickets');
    var l = ticketsLesen(), nach = {};
    SP.schreib('tickets', l);
    l.forEach(function (x) { var c = x.t.split('.')[1]; (nach[c] = nach[c] || []).push(x.t); });
    var codes = Object.keys(nach).sort(function (a, b) { return nach[b].length - nach[a].length; });
    if (!code || !nach[code]) code = codes[0];
    $('tCode').innerHTML = codes.map(function (c) { return '<option value="' + c + '"' + (c === code ? ' selected' : '') + '>Code ' + c.replace(/(.{4})(?=.)/g, '$1-') + ' · ' + nach[c].length + (nach[c].length === 1 ? ' Ticket' : ' Tickets') + '</option>'; }).join('');
    $('tCodeL').hidden = !codes.length; $('tKopieren').hidden = !codes.length;
    if (!codes.length) { $('tUeber').innerHTML = '<p class="leer">Noch keine Tickets. Am Ende einer Klassen-Code-Runde tippen die Schüler auf „Abgeben“: QR-Code an der Tür scannen (Kamera-App) oder Datei per AirDrop/IServ senden und hier einlesen.</p>'; UEB = ''; return; }
    var c = GW.code.dec(code), ids = c.nrs.map(function (nr) { var t = GW.nachNr(nr); return t && t.id; });
    if (ids.some(function (x) { return !x; })) { $('tUeber').innerHTML = '<p class="leer">Dieser Code passt nicht zu dieser Version des Trainers.</p>'; return; }
    var auf = GW.runde(ids, c.n, c.seed, c.st), ts = nach[code], n = ts.length;
    var pos = auf.map(function () { return [0, 0, 0]; });
    ts.forEach(function (t) { t.split('.')[2].split('').forEach(function (d, i) { pos[i][d === '1' ? 0 : d === '2' ? 1 : 2]++; }); });
    var proz = function (a) { return Math.round(100 * a / n); };
    var zeilen = auf.map(function (a, i) {
      var T = TYP[a.typ], p = pos[i];
      return '<tr' + (proz(p[0]) < 50 ? ' class="schwach"' : '') + '><td>' + (i + 1) + '</td><td>' + GW.esc(T.titel) + '<small>' + GW.esc(txt(a.term || a.frage).slice(0, 70)) + ' · AFB ' + T.afb + '</small></td>' +
        '<td><span class="balken" aria-hidden="true"><span style="width:' + proz(p[0]) + '%"></span></span> ' + proz(p[0]) + ' %</td><td>' + p[1] + '</td><td>' + p[2] + '</td></tr>';
    });
    var afb = {}; auf.forEach(function (a, i) { var k = TYP[a.typ].afb; afb[k] = afb[k] || [0, 0]; afb[k][0] += pos[i][0]; afb[k][1] += n; });
    var schwach = auf.map(function (a, i) { return [i, pos[i][0] / n]; }).filter(function (x) { return x[1] < 0.5; }).sort(function (a, b) { return a[1] - b[1]; });
    $('tUeber').innerHTML = '<p class="tkopf"><b>' + n + (n === 1 ? ' Ticket' : ' Tickets') + '</b> · ' + c.n + ' Aufgaben · ' + ['I', 'II', 'III'].filter(function (k) { return afb[k]; }).map(function (k) { return 'AFB ' + k + ': ' + proz(afb[k][0] / (afb[k][1] / n)) + ' % beim 1. Versuch'; }).join(' · ') + '</p>' +
      (schwach.length ? '<p class="thin"><b>Nochmal aufgreifen:</b> ' + schwach.slice(0, 3).map(function (x) { return 'Aufgabe ' + (x[0] + 1) + ' (' + GW.esc(TYP[auf[x[0]].typ].titel) + ', ' + Math.round(100 * x[1]) + ' %)'; }).join(' · ') + '</p>' : '<p class="thin">Keine Aufgabe unter 50 % – gut gesichert.</p>') +
      '<table class="ende ttab"><thead><tr><th>Nr.</th><th>Aufgabe</th><th>✓ 1. Versuch</th><th title="im zweiten Versuch richtig">✓ 2.</th><th title="falsch">✗</th></tr></thead><tbody>' + zeilen.join('') + '</tbody></table>';
    UEB = 'Grundwissen-Trainer · Code ' + code + ' · ' + n + ' Tickets · ' + c.n + ' Aufgaben\n' + auf.map(function (a, i) { var p = pos[i]; return (i + 1) + '. ' + TYP[a.typ].titel + ' (AFB ' + TYP[a.typ].afb + '): ' + proz(p[0]) + ' % richtig im 1. Versuch, ' + p[1] + ' im 2., ' + p[2] + ' falsch'; }).join('\n');
  }
  $('tKopieren').addEventListener('click', function () {
    var b = this;
    try { navigator.clipboard.writeText(UEB).then(function () { b.textContent = 'Kopiert ✓'; setTimeout(function () { b.textContent = 'Als Text kopieren'; }, 2000); }); } catch (e) {}
  });

  /* ---------- Klassen-Code ---------- */
  function codeRunde(c, txtCode) {
    var ids = [], fehlt = 0;
    c.nrs.forEach(function (nr) { var t = GW.nachNr(nr); if (t) ids.push(t.id); else fehlt++; });
    if (fehlt || !ids.length) { codeDialog(txtCode, 'Dieser Code passt nicht zu dieser Version des Trainers. Seite neu laden und nochmal versuchen.'); return; }
    $('dCode').hidden = true;
    neueRunde(ids, c.n, c.seed, GW.code.enc(c), c.st);
  }
  function codeDialog(vor, fehler) {
    $('dCode').hidden = false; $('codeIn').value = vor || ''; $('codeFehler').textContent = fehler || '';
    setTimeout(function () { $('codeIn').focus(); }, 30);
  }
  $('codeEin').addEventListener('click', function () { codeDialog(''); });
  $('codeEinSus').addEventListener('click', function () { codeDialog(''); });
  $('codeAbbr').addEventListener('click', function () { $('dCode').hidden = true; });
  function codeLos() {
    var c = GW.code.dec($('codeIn').value);
    if (!c) { $('codeFehler').textContent = 'Code ungültig – bitte genau abtippen (Bindestriche sind egal). Stimmt alles, die Seite einmal neu laden.'; return; }
    codeRunde(c, $('codeIn').value);
  }
  $('codeOk').addEventListener('click', codeLos);
  $('codeIn').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); codeLos(); } if (e.key === 'Escape') $('dCode').hidden = true; });
  $('dCode').addEventListener('click', function (e) { if (e.target === this) this.hidden = true; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('dInfo').hidden) $('dInfo').hidden = true; });

  /* ---------- Beamer ---------- */
  var B = null, wake = null, tim = null;
  $('beamer').addEventListener('click', function () {
    var ids = gewaehlt(); if (!ids.length) return;
    // Kurzer Code (22.12.2026): kurz() legt fest, aus welchen Typen und mit welchem Startwert gezogen wird – daraus auch die Beamer-Runde
    var k = GW.code.kurz({ n: A.n, st: A.st, nrs: ids.map(function (t) { return TYP[t].nr; }) }), code = k.code;
    B = { auf: GW.runde(k.nrs.map(function (nr) { return GW.nachNr(nr).id; }), k.n, k.seed, k.st), i: -1, code: code, offen: false };
    zeige('sBeamer'); $('bCode').textContent = code; $('bCodeKlein').textContent = 'Code ' + code;
    // M2 (17.12.2026): Mitmachen per QR-Code – Kurzlink k/gw/ reicht #c=… an den Trainer weiter, Code ohne Bindestriche (kürzer, gröberer QR)
    var mitmachen = new URL('../k/gw/', location.href).href + '#c=' + code.replace(/-/g, '');
    $('bQr').innerHTML = GW.qrSvg(mitmachen, 'QR-Code: mit dem Klassen-Code mitmachen');
    // Über 12 Zeichen: QR-Code groß, Code klein darunter (Wunsch Luca 22.12.2026) – Größen im CSS (.bintro.lang)
    $('bIntro').classList.toggle('lang', code.replace(/-/g, '').length > 12);
    beamerZeig();
    try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (w) { wake = w; }, function () {}); } catch (e) {}
  });
  function optHTML(a) {   // Auswahl-Antworten am Beamer auflisten (Fehlerarten, Begründungen)
    return a.felder.filter(function (f) { return f.art === 'wahl' && f.beamer !== false; }).map(function (f) {
      return '<div class="bopt"><div class="bol">' + f.vor + '</div><ol>' + f.opt.map(function (o, i) { return '<li><b>' + GW.buchst(i) + '</b> ' + o.h + '</li>'; }).join('') + '</ol></div>';
    }).join('');
  }
  function beamerZeig() {
    clearInterval(tim); $('bTimer').hidden = true;
    var intro = B.i < 0;
    $('bIntro').hidden = !intro; $('bAufg').hidden = intro;
    $('bZurueck').disabled = intro; $('bLsg').hidden = intro; $('bWeiter').textContent = intro ? 'Start ▸' : B.i + 1 < B.auf.length ? 'Weiter ▸' : 'Ende';
    $('bPos').textContent = intro ? 'Klassen-Code' : 'Aufgabe ' + (B.i + 1) + ' von ' + B.auf.length;
    if (intro) { $('bThema').textContent = ''; $('bWeiter').focus(); return; }
    var a = B.auf[B.i], T = TYP[a.typ];
    $('bThema').textContent = T.thema + ' · ' + T.titel;
    $('bFrage').innerHTML = a.frage; $('bTerm').innerHTML = a.term || ''; $('bTerm').hidden = !a.term; $('bTerm').classList.toggle('satz', !!a.satz); $('bBild').innerHTML = a.bild || ''; $('bBild').hidden = !a.bild;
    $('bOpt').innerHTML = optHTML(a); $('bOpt').hidden = !$('bOpt').innerHTML;
    $('bAufg').dataset.kb = (a.bild || $('bOpt').innerHTML || a.satz) ? '1' : '';
    $('bAufg').classList.toggle('kompakt', !!$('bAufg').dataset.kb);
    $('bAufg').classList.toggle('mitOpt', !!($('bOpt').innerHTML && a.bild));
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
  function bLsg() { var l = $('bLoesung'); l.hidden = !l.hidden; $('bLsg').textContent = l.hidden ? 'Lösung zeigen' : 'Lösung ausblenden'; bPassen(); if (!l.hidden) { clearInterval(tim); $('bTimer').hidden = true; if (document.documentElement.scrollHeight > innerHeight + 1) try { l.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {} } }
  // M8 (17.12.2026): Lösung am Beamer verkleinern (bis 60 %, lange Wege zweispaltig), damit nichts scrollt
  function bPassen() {
    var l = $('bLoesung'), A = $('bAufg'), z, zu = function () { return document.documentElement.scrollHeight > innerHeight + 1; };
    A.classList.toggle('kompakt', !!A.dataset.kb);
    A.classList.remove('ohneOpt'); A.style.removeProperty('--bh'); A.style.removeProperty('--bhk');
    if (l.hidden || $('sBeamer').hidden) { l.style.setProperty('--lz', 1); l.classList.remove('zwei'); return; }
    var versuch = function () {
      z = 1; l.style.setProperty('--lz', 1); l.classList.remove('zwei');
      while (z > 0.7 && zu()) { z -= 0.06; l.style.setProperty('--lz', z.toFixed(2)); }
      if (zu() && l.querySelectorAll('.wz').length > 1) {   // lange Lösungswege zweispaltig statt winzig
        l.classList.add('zwei'); z = 1; l.style.setProperty('--lz', 1);
        while (z > 0.64 && zu()) { z -= 0.06; l.style.setProperty('--lz', z.toFixed(2)); }   // nicht kleiner als 60 %: sonst von hinten nicht lesbar – dann lieber scrollen
      }
    };
    versuch();
    if (zu() && !A.classList.contains('kompakt')) { A.classList.add('kompakt'); versuch(); }   // dann auch die Aufgabe kleiner (wie bei Bild-Aufgaben)
    if (zu() && $('bOpt').innerHTML) { A.classList.add('ohneOpt'); versuch(); }   // zuletzt die Auswahlliste ausblenden – die Lösung nennt die richtige Wahl
    if (zu() && A.querySelector('#bBild svg.fg, #bBild>.gwf')) {   // Skizze schrittweise kleiner, höchstens bis 30 % der Höhe (Beschriftung bleibt lesbar)
      for (var bh = 40, bmin = A.querySelector('#bBild>.gwf') ? 22 : 30; bh >= bmin && zu(); bh -= 2) { A.style.setProperty('--bh', bh + 'vh'); versuch(); }
    }
    if (zu() && A.classList.contains('kompakt') && !A.querySelector('#bBild>.gwf') && A.querySelector('#bBild .zr.bk svg.ks, #bBild .zr.bk svg.hist')) {   // Paket 17: Term oben, vier Graph-Kärtchen darunter – Kärtchen bis 22 % der Höhe
      for (var bk = 34; bk >= 22 && zu(); bk -= 2) { A.style.setProperty('--bhk', bk + 'vh'); versuch(); }
    }
  }
  window.addEventListener('resize', function () { if (B && !$('sBeamer').hidden) bPassen(); });
  function beamerEnde() {
    clearInterval(tim);
    try { if (wake) wake.release(); } catch (e) {} wake = null;
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
    document.body.classList.remove('voll');
    zeige('sAuswahl'); zeichneAuswahl();
  }
  $('bWeiter').addEventListener('click', bWeiter); $('bZurueck').addEventListener('click', bZurueck); $('bLsg').addEventListener('click', bLsg);
  $('bEnde').addEventListener('click', beamerEnde);
  $('bTickets').addEventListener('click', function () { var c = B && B.code.replace(/-/g, ''); beamerEnde(); $('tMeld').textContent = ''; zeigeTickets(c); });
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

  /* ---------- Schmierblatt (Stift oder Finger; wird nicht ausgewertet und nicht gespeichert) ---------- */
  var SB = { c: $('sbC'), ctx: null, zug: null, radier: false };
  function sbGroesse() {
    var c = SB.c, w = c.parentNode.clientWidth, h = Math.max(220, Math.min(420, Math.round(w * 0.42))), d = window.devicePixelRatio || 1;
    if (!w) return;
    var alt = null; if (SB.ctx && c.width) { try { alt = SB.ctx.getImageData(0, 0, c.width, c.height); } catch (e) {} }
    c.width = Math.round(w * d); c.height = Math.round(h * d); c.style.height = h + 'px';
    SB.ctx = c.getContext('2d'); SB.ctx.setTransform(d, 0, 0, d, 0, 0); SB.ctx.lineCap = SB.ctx.lineJoin = 'round';
    if (alt) SB.ctx.putImageData(alt, 0, 0);
  }
  function schmierLeeren() { if (SB.ctx) SB.ctx.clearRect(0, 0, SB.c.width, SB.c.height); }
  $('schmier').addEventListener('toggle', function () { SP.schreib('schmier', this.open); if (this.open) sbGroesse(); });
  window.addEventListener('resize', function () { if ($('schmier').open) sbGroesse(); });
  function sbPunkt(e) { var r = SB.c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, e.pointerType === 'pen' && e.pressure ? e.pressure : 0.5]; }
  SB.c.addEventListener('pointerdown', function (e) {
    if (!SB.ctx) sbGroesse();
    e.preventDefault(); try { SB.c.setPointerCapture(e.pointerId); } catch (x) {}
    SB.zug = sbPunkt(e);
  });
  SB.c.addEventListener('pointermove', function (e) {
    if (!SB.zug) return;
    var p = sbPunkt(e), g = SB.ctx;
    g.globalCompositeOperation = SB.radier ? 'destination-out' : 'source-over';
    g.strokeStyle = '#1b1f27'; g.lineWidth = SB.radier ? 22 : 1.4 + 2.6 * p[2];
    g.beginPath(); g.moveTo(SB.zug[0], SB.zug[1]); g.lineTo(p[0], p[1]); g.stroke();
    SB.zug = p;
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) { SB.c.addEventListener(t, function () { SB.zug = null; }); });
  $('sbStift').addEventListener('click', function () { SB.radier = false; this.setAttribute('aria-pressed', 'true'); $('sbRadier').setAttribute('aria-pressed', 'false'); });
  $('sbRadier').addEventListener('click', function () { SB.radier = true; this.setAttribute('aria-pressed', 'true'); $('sbStift').setAttribute('aria-pressed', 'false'); });
  $('sbLeer').addEventListener('click', schmierLeeren);

  /* ---------- Start ---------- */
  function start() {
    var h = liesHash(), s = SP.lies('auswahl', null), m;
    if (h.v === 'lk') LK = true;
    if (h.j && (m = /^(\d{1,2})(?:-(\d{1,2}))?$/.exec(h.j))) {
      A.von = clamp(m[1]); A.bis = clamp(m[2] ? m[2] : m[1]); if (A.von > A.bis) { var x = A.von; A.von = A.bis; A.bis = x; }
      if (h.t) h.t.split(',').forEach(function (t) { if (TYP[t]) A.sel[t] = true; }); else alleWaehlen(true);
      if (h.n) A.n = nGueltig(h.n);
      if (GW.themen.some(function (x) { return x.id === h.th; })) A.th = h.th;
      if (FART[h.fa]) A.fa = h.fa;
      A.ff = h.ff === '1';
      if (h.s) { var st = {}; h.s.split('.').forEach(function (x) { if (STUFE_NAME[x]) st[x] = true; }); if (st.I || st.II || st.III) A.afb = { I: !!st.I, II: !!st.II, III: !!st.III }; }
    } else if (s) {
      A.von = clamp(s.von); A.bis = clamp(s.bis); (s.t || []).forEach(function (t) { if (TYP[t]) A.sel[t] = true; }); A.n = nGueltig(s.n || 5); A.st = s.st !== false;
      if (s.afb && (s.afb.I || s.afb.II || s.afb.III)) A.afb = { I: !!s.afb.I, II: !!s.afb.II, III: !!s.afb.III };
      if (GW.themen.some(function (x) { return x.id === s.th; })) A.th = s.th;
      if (FART[s.fa]) A.fa = s.fa;
      A.ff = s.ff === true;
    } else alleWaehlen(true);
    if (SP.lies('schmier', false)) $('schmier').open = true;
    ansicht(LK);
    if (h.t && /^GW1\./.test(h.t)) {   // Ticket per Scan an der Tür
      var gef = ticketsAus(h.t), neu = ticketsDazu(gef);
      $('tMeld').textContent = gef.length ? (neu ? 'Ticket empfangen ✓' : 'Dieses Ticket war schon da.') : 'Kein gültiges Ticket im Link.';
      try { history.replaceState(null, '', location.pathname); } catch (e) {}
      zeigeTickets(gef.length ? gef[0].split('.')[1] : null); return;
    }
    if (h.c) { var c = GW.code.dec(h.c); if (c) return codeRunde(c, h.c); codeDialog(h.c); }
  }
  start();
})();
