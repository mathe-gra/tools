/* Abzeichen des Technik-Teams: inoffiziell, nur aus dem gespeicherten Fortschritt auf diesem Gerät.
   Nichts wird übertragen. Genutzt von index.html (Übersicht), start.html, trainer.html und m32.html (Verleih-Moment). */
(function () {
  var GEZEIGT = 'khg-technik-abz-gezeigt';
  function j(k) { try { return JSON.parse(localStorage.getItem(k) || 'null') || {} } catch (e) { return {} } }
  function bis(d, n) { for (var i = 0; i < n; i++) if (d.indexOf(i) < 0) return false; return true }
  function zahl(d, n) { return d.filter(function (i) { return i < n }).length }
  /* Grundkurs (Luca 19.12.2026) – gleiche Auswahl wie VERT in trainer.html bzw. m32.html: Trainer ohne Index 5, 6, 9, 10, M32 Lektion 1–6.
     Seit 20.12.2026 gehört die Pausenhalle (Index 12) dazu (O-11). Mindestens 13 Trainer-Schritte, damit ältere Speicherstände (n: 12) nicht ohne Pausenhalle Crew-Chef werden. */
  var TG = [0, 1, 2, 3, 4, 7, 8, 12, 11], MG = [0, 1, 2, 3, 4, 5], TN = 13;
  function alle(d, l) { return l.every(function (i) { return d.indexOf(i) >= 0 }) }
  function von(d, l) { return l.filter(function (i) { return d.indexOf(i) >= 0 }).length }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }

  /* id, Symbol, Name, Beschreibung, erreicht, Fortschritt, fehlt (Kurztext), Farbe, Link zum Weitermachen */
  function liste() {
    var w = j('khgTechnikWillkommen'), t = j('khg-technik-trainer-v1'), m = j('khg-m32-kurs-v1');
    var td = t.done || [], md = m.done || [], tn = Math.max(t.n || 0, TN), mn = m.n || 12, tOk = alle(td, TG), mOk = alle(md, MG), tAll = bis(td, tn), mAll = bis(md, mn);
    return [
      { id: 'roadie', s: '🎒', n: 'Roadie', b: '„Willkommen im Team“ durchgeklickt', ok: !!w.fertig, p: '', f: 'Willkommen im Team zu Ende klicken', c: '#20a898', href: 'start.html' },
      { id: 'stagehand', s: '🔌', n: 'Stagehand', b: 'Trainer Schritte 1–4: Stecker, Kabel, Signalwege', ok: bis(td, 4), p: zahl(td, 4) + ' von 4', f: 'noch ' + (4 - zahl(td, 4)) + ' Trainer-Schritt' + (4 - zahl(td, 4) === 1 ? '' : 'e'), c: '#3b7ddd', href: 'trainer.html' },
      { id: 'operator', s: '💡', n: 'Operator', b: 'Grundkurs im Trainer (' + TG.length + ' Schritte): Licht und Ton selbst schalten', ok: tOk, p: von(td, TG) + ' von ' + TG.length, f: 'noch ' + (TG.length - von(td, TG)) + ' Grundkurs-Schritt' + (TG.length - von(td, TG) === 1 ? '' : 'e') + ' im Trainer', c: '#e3a500', href: 'trainer.html' },
      { id: 'foh', s: '🎚️', n: 'FOH', b: 'Front of House – wer am Abend mischt: Grundkurs im Trainer und im M32-Kurs (Lektion 1–' + MG.length + ')', ok: tOk && mOk, p: 'M32-Kurs ' + von(md, MG) + ' von ' + MG.length, f: (tOk ? '' : 'Trainer-Grundkurs fertig und ') + 'noch ' + (MG.length - von(md, MG)) + ' Grundkurs-Lektion' + (MG.length - von(md, MG) === 1 ? '' : 'en') + ' im M32-Kurs', c: '#e0006f', href: tOk ? 'm32.html' : 'trainer.html' },
      { id: 'crewchef', s: '🎖️', n: 'Crew-Chef', b: 'Alles inklusive Vertiefung: alle ' + tn + ' Trainer-Schritte und alle ' + mn + ' M32-Lektionen', ok: tAll && mAll, p: (zahl(td, tn) + zahl(md, mn)) + ' von ' + (tn + mn), f: 'noch ' + ((tn - zahl(td, tn)) + (mn - zahl(md, mn))) + ' Schritte/Lektionen unter „Alles“', c: '#7a3cff', href: tAll ? 'm32.html' : 'trainer.html' }
    ];
  }
  function begonnen() {
    var w = j('khgTechnikWillkommen'), t = j('khg-technik-trainer-v1'), m = j('khg-m32-kurs-v1');
    return w.k > 0 || !!w.fertig || (t.done || []).length > 0 || (m.done || []).length > 0;
  }
  function medaille(a, gross) {
    return '<span class="med' + (gross ? ' gross' : '') + '" style="--c:' + a.c + '" aria-hidden="true"><i><span>' + a.s + '</span></i></span>';
  }

  var CSS =
    '.med{position:relative;display:inline-block;width:88px;height:114px;flex:none;filter:drop-shadow(0 5px 6px rgba(0,0,0,.32))}' +
    '.med::before,.med::after{content:"";position:absolute;top:0;width:26px;height:54px;background:linear-gradient(90deg,rgba(0,0,0,.18),transparent 30%,transparent 70%,rgba(0,0,0,.22)),linear-gradient(90deg,var(--c) 0 28%,rgba(255,255,255,.75) 28% 40%,var(--c) 40% 60%,rgba(255,255,255,.75) 60% 72%,var(--c) 72%)}' +
    '.med::before{left:20px;transform:skewX(17deg)}.med::after{right:20px;transform:skewX(-17deg);filter:brightness(.78)}' +
    '.med i{position:absolute;left:0;bottom:0;z-index:1;width:88px;height:88px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:36px;line-height:1;' +
    'background:conic-gradient(from 210deg,color-mix(in srgb,var(--c) 45%,#fff),var(--c) 18%,color-mix(in srgb,var(--c) 60%,#000) 40%,var(--c) 58%,color-mix(in srgb,var(--c) 35%,#fff) 75%,var(--c) 90%,color-mix(in srgb,var(--c) 45%,#fff));' +
    'box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55),inset 0 -3px 4px rgba(0,0,0,.25)}' +
    '.med i::before{content:"";position:absolute;inset:9px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#fff 0,color-mix(in srgb,var(--c) 14%,#fff) 45%,color-mix(in srgb,var(--c) 40%,#fff) 100%);box-shadow:inset 0 3px 5px rgba(0,0,0,.35),inset 0 -2px 3px rgba(255,255,255,.8),0 0 0 1.5px rgba(0,0,0,.12)}' +
    '.med i::after{content:"";position:absolute;inset:0;border-radius:50%;background:linear-gradient(140deg,rgba(255,255,255,.6),rgba(255,255,255,0) 38%,rgba(255,255,255,0) 70%,rgba(255,255,255,.18));pointer-events:none}' +
    '.med i span{position:relative;filter:drop-shadow(0 2px 1px rgba(0,0,0,.3))}' +
    '.med.gross{transform:scale(1.3);margin:18px 0 22px}' +
    '.abzneu{margin:18px auto 6px;padding:14px 16px 16px;max-width:360px;border-radius:16px;text-align:center;background:color-mix(in srgb,var(--c) 12%,transparent);border:2px solid color-mix(in srgb,var(--c) 55%,transparent)}' +
    '.abzneu p{margin:4px 0}.abzneu .t{font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.8}.abzneu .n{font-size:22px;font-weight:800}' +
    '.abzneu a{display:inline-flex;align-items:center;min-height:44px;font-weight:700;color:inherit}' +
    '@media (prefers-reduced-motion:no-preference){.abzneu .med{animation:abzpop .7s cubic-bezier(.2,1.6,.4,1) both}@keyframes abzpop{from{transform:scale(.2) rotate(-25deg);opacity:0}to{transform:scale(1.3) rotate(0);opacity:1}}}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  var cache = {};
  window.KHGABZ = {
    liste: liste, begonnen: begonnen, medaille: medaille, esc: esc,
    /* Erstes Abzeichen, das noch fehlt (für „Als Nächstes“) */
    naechstes: function () { var l = liste(); for (var i = 0; i < l.length; i++) if (!l[i].ok) return l[i]; return null },
    /* Verleih-Moment: Gibt für ein neu erreichtes, noch nie gezeigtes Abzeichen einen Kasten zurück (sonst '').
       ctx hält den Kasten fest, solange dieselbe Fertig-Ansicht neu gezeichnet wird. */
    neu: function (ctx) {
      if (ctx && cache[ctx] != null) return cache[ctx];
      var g = []; try { g = JSON.parse(localStorage.getItem(GEZEIGT) || '[]') } catch (e) { }
      var l = liste(), a = null;
      for (var i = l.length - 1; i >= 0; i--) if (l[i].ok && g.indexOf(l[i].id) < 0) { a = a || l[i]; g.push(l[i].id) }
      var h = '';
      if (a) {
        try { localStorage.setItem(GEZEIGT, JSON.stringify(g)) } catch (e) { }
        h = '<div class="abzneu" style="--c:' + a.c + '" role="status">' + medaille(a, true) +
          '<p class="t">Neues Abzeichen</p><p class="n">' + esc(a.n) + '</p><p>' + esc(a.b) + '</p>' +
          '<p><a href="index.html#abz">Zu deinen Abzeichen ›</a></p></div>';
      }
      if (ctx) cache[ctx] = h;
      return h;
    }
  };
})();
