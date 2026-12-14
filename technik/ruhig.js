/* Ruhige Seite beim Antippen und Schieben (Technik-Team)
   Viele Knöpfe und Regler zeichnen ihren Bereich neu. Chrome hält die Seite dabei mit „Scroll-Verankerung“ ruhig,
   Safari (iPhone/iPad) kann das nicht: Die Seite springt nach oben, wackelt kurz oder eine Wischleiste springt an den Anfang.
   Dieses Skript macht die Verankerung selbst:
   - vor dem Tippen/Schieben merkt es sich, wo das angetippte Element auf dem Bildschirm steht und wie weit jede Wischleiste gescrollt ist;
   - direkt nach dem Neuzeichnen (noch bevor Safari etwas anzeigt) sucht es dasselbe Element wieder und schiebt die Seite so,
     dass es an derselben Stelle steht; Wischleisten bekommen ihre Position zurück;
   - hat das Programm selbst bewusst gescrollt (z. B. „Nächste Lektion“), greift es nicht ein.
   Aufruf: RUHIG('Selektor der Bereiche, die bewusst woandershin führen') */
(function(){
 const ZIEL='button,[role=button],[role=slider],label,input,select,summary,a[data-a]';
 const sig=el=>{if(el.id)return'#'+CSS.escape(el.id);let s=el.tagName.toLowerCase();
  for(const a of el.attributes)if(a.name.startsWith('data-')&&a.name!=='data-state'||a.name==='name'||a.name==='type'||a.name==='for')s+=`[${a.name}="${CSS.escape(a.value)}"]`;return s};
 const finde=(sel,i)=>{try{return document.querySelectorAll(sel)[i]||null}catch(_){return null}};
 const hkey=el=>el.tagName+'.'+[...el.classList].filter(c=>!/^(on|sel|cur|act|aktiv|erk-hl)$/.test(c)).sort().join('.')+(el.id?'#'+el.id:'');
 function RUHIG(skip){
  let M=null;
  function merke(e){const b=e.target&&e.target.closest&&e.target.closest(ZIEL);if(!b||(skip&&b.closest(skip))){M=null;return}
   const sel=sig(b);let idx=0;try{idx=[...document.querySelectorAll(sel)].indexOf(b)}catch(_){}
   const H=e.type==='input'?[]:[...document.querySelectorAll('body *')].filter(el=>el.scrollLeft>0&&!(skip&&el.closest(skip))).map(el=>{const k=hkey(el);return[el,k,[...document.querySelectorAll(el.tagName)].filter(o=>hkey(o)===k).indexOf(el),el.scrollLeft]});
   M={b,sel,idx,top:b.getBoundingClientRect().top,y:scrollY,x:scrollX,H,t:e.type}}
  function anker(m){if(m.b.isConnected)return m.b;return finde(m.sel,m.idx)}
  function richte(m){const a=anker(m);
   if(m.top===null){}
   else if(a&&a.getClientRects().length){const d=a.getBoundingClientRect().top-m.top;if(Math.abs(d)>1)scrollTo(scrollX,scrollY+d)}
   else if(!m.b.isConnected&&Math.abs(scrollY-m.y)>2)scrollTo(m.x,m.y);
   
   m.H.forEach(([el,k,i,l])=>{if(el.isConnected)return;const n=[...document.querySelectorAll(el.tagName)].filter(o=>hkey(o)===k)[i];if(n&&Math.abs(n.scrollLeft-l)>2)n.scrollLeft=l})}
  function danach(){const m=M;M=null;if(!m)return;
   if(scrollY!==m.y){m.top=null}      /* das Programm hat selbst gescrollt: senkrecht so lassen, nur Wischleisten zurück */
   richte(m);requestAnimationFrame(()=>richte(m));setTimeout(()=>richte(m),120)}   /* Safari rechnet manchmal erst beim Zeichnen nach */
  for(const t of['click','input','change']){document.addEventListener(t,merke,true);window.addEventListener(t,danach)}}
 window.RUHIG=RUHIG})();
