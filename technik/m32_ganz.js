/* „Ganzes Pult“: das Midas M32 so aufgebaut wie das Original (Tonpult erkunden, Wunsch Luca 14.12.2026).
   Gezeichnet nach einem Foto von oben (nur als Zeichenvorlage, nicht veröffentlicht).
   Oben: Config/Preamp · Gate · Dynamics · Equaliser · Bus Sends · Recorder · Main Bus · Bildschirm mit Tasten · Monitor · Talkback.
   Unten: Ebenen-Tasten · 16 Kanalzüge · Sends on Fader / Gruppen-Ebenen · 8 Gruppenzüge · Main · Assign · Mute Groups · Show Control.
   Was im Kurs funktioniert, benutzt dieselben Tasten-Kennungen (data-a / data-r) wie die Kurs-Ansicht und ist echt bedienbar;
   alles andere ist nur zum Erklären da (data-m → Text in m32_erk.js).
   Gezeichnet wird in fester Breite (1600 px) und auf die Bildschirmbreite verkleinert; am Handy mit zwei Fingern aufziehen. */
(function(){
const W=1600;let EQB='h',led,fz,esc,CH,db,GNAME,scrIn;
const css=`
.g32w{width:100%;overflow:hidden;overflow:clip;position:relative;border-radius:14px}
.g32{width:${W}px;transform-origin:0 0;background:linear-gradient(#26252b,#1a191e);border:2px solid #0b0b0e;border-radius:18px;padding:16px 18px 22px;color:#dcdbe3;font:600 12px Barlow,system-ui,sans-serif;box-shadow:inset 0 1px 0 #3b3a42}
.g32 *{box-sizing:border-box}
.g32 .top{display:flex;gap:8px;height:262px}
.g32 .blk{border:1.5px solid #8e8c97;border-radius:6px;padding:8px 8px 6px;position:relative;background:#18171c}
.g32 .blk>h5{position:absolute;top:4px;right:8px;margin:0;font:700 11px/1 Barlow,sans-serif;letter-spacing:.06em;color:#f0eff5;text-transform:uppercase}
.g32 .col{display:flex;flex-direction:column;gap:8px}
.g32 .kn{position:relative;width:62px;display:flex;flex-direction:column;align-items:center;gap:3px;padding:0;background:none;border:0}
.g32 .kd{width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 50% 38%,#4a4952,#16151a 70%);border:2px solid #0b0b0e;box-shadow:0 0 0 3px #2c2b33,0 0 8px rgba(110,140,255,.45);position:relative;transform:rotate(var(--a,0deg))}
.g32 .kd:after{content:"";position:absolute;left:50%;top:3px;width:3px;height:12px;margin-left:-1.5px;border-radius:2px;background:#e9e8f0}
.g32 .kn.d .kd{box-shadow:0 0 0 3px #2c2b33}
.g32 .kn label,.g32 .kn .kl{font:700 9.5px/1.1 Barlow,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#f0eff5;text-align:center;pointer-events:none}
.g32 .kn output{font:600 10px Barlow,sans-serif;color:#9fe0ff;min-height:12px}
.g32 .kn input{position:absolute;inset:0 0 14px 0;width:100%;height:auto;opacity:0;margin:0;cursor:ew-resize;touch-action:none}
.g32 .b{min-height:0;min-width:0;height:24px;padding:0 8px;border-radius:5px;border:1.5px solid #0b0b0e;background:linear-gradient(#cfd0d8,#9fa0aa);color:#141318;font:700 9.5px/1 Barlow,sans-serif;letter-spacing:.03em;text-transform:uppercase;box-shadow:0 2px 0 #0b0b0e}
.g32 .b.on{background:linear-gradient(#ffd38a,#f0a23c);box-shadow:0 0 10px rgba(255,170,60,.7),0 2px 0 #0b0b0e}
.g32 .b.red{background:linear-gradient(#f2a3ad,#c96a78)}.g32 .b.red.on{background:linear-gradient(#ff5d6c,#d11f33);color:#fff;box-shadow:0 0 12px rgba(255,60,80,.8),0 2px 0 #0b0b0e}
.g32 .b.yel{background:linear-gradient(#e9e39a,#c8be4c)}.g32 .b.yel.on{background:linear-gradient(#fff36b,#e1cf10);box-shadow:0 0 12px rgba(255,240,80,.8),0 2px 0 #0b0b0e}
.g32 .b.blu.on,.g32 .b.selb.lit{background:linear-gradient(#8fd8ff,#36a8f0);box-shadow:0 0 12px rgba(80,180,255,.85),0 2px 0 #0b0b0e}
.g32 .b.d{opacity:.92}
.g32 .b.flash{animation:g32f 1s steps(2) infinite}@keyframes g32f{50%{filter:brightness(.6)}}
.g32 .row{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.g32 .pm{display:flex;flex-direction:column-reverse;gap:2px;width:12px;height:76px;padding:0;background:none;border:0}
.g32 .pm b{flex:1;border-radius:2px;background:#2b2a31}.g32 .pm b.on.g{background:#3ee07a}.g32 .pm b.on.y{background:#f5d142}.g32 .pm b.on.r{background:#ff3b3b}
.g32 .pm .led{display:flex;flex-direction:column-reverse;gap:2px;height:100%;width:12px;margin:0}
.g32 .pm .led b{height:auto;flex:1}
.g32 .scrb{flex:0 0 400px;background:#0e0e11;border-color:#5a5865;display:flex;gap:8px;padding:8px}
.g32 .scrb .scrw{flex:1;display:flex;flex-direction:column;gap:6px}
.g32 .scrb .scr{flex:1;min-height:0;height:196px;overflow:hidden;border-radius:6px;font-size:12px}
.g32 .scrb .scr *{font-size:inherit}
.g32 .scrb .sbody{height:100%}
.g32 .scrb .scr .dtop{font-size:13px}
.g32 .rot{display:flex;justify-content:space-between;align-items:center;gap:4px}
.g32 .rot .kn{width:40px}.g32 .rot .kd{width:26px;height:26px}.g32 .rot .kd:after{height:8px}
.g32 .nav{width:46px;height:30px;border-radius:15px;background:#2c2b33;border:2px solid #0b0b0e;color:#ccc;font:700 10px Barlow,sans-serif;padding:0;min-height:0}
.g32 .sbt{display:flex;flex-direction:column;gap:5px;width:78px}
.g32 .sbt .b{height:22px;padding:0 4px;background:linear-gradient(#34333b,#232228);color:#cfc8ff;border-color:#5b5a66;font-size:9px}
.g32 .sbt .b.on{background:linear-gradient(#ffcf7a,#f39a2c);color:#141318}
.g32 .usb{display:inline-block;width:46px;height:16px;border:2px solid #9a98a3;border-radius:3px;position:relative}
.g32 .usb.in:after{content:"";position:absolute;inset:2px 6px;background:#d8d8e0;border-radius:1px}
.g32 .acc{display:inline-block;width:10px;height:10px;border-radius:50%;background:#333;margin-left:6px;vertical-align:middle}.g32 .acc.on{background:#ff3b3b;box-shadow:0 0 6px #ff3b3b}
.g32 .xlr{width:40px;height:40px;border-radius:50%;background:radial-gradient(circle,#0b0b0e 40%,#55545c 42%,#2c2b33 60%);border:2px solid #0b0b0e;padding:0;min-height:0}
.g32 .bot{display:flex;gap:10px;margin-top:12px;align-items:stretch}
.g32 .lay{display:flex;flex-direction:column;gap:6px;width:74px;padding-top:120px}
.g32 .lay .b{height:28px;font-size:8.5px;padding:0 3px;line-height:1.05;white-space:normal}
.g32 .bank{display:flex;gap:3px;padding:8px 6px;border:1.5px solid #4b4955;border-radius:6px;background:#141317}
.g32 .bank.gap{margin-left:6px}
.g32 .cz{width:40px;display:flex;flex-direction:column;align-items:center;gap:5px;padding:0;background:none;border:0}
.g32 .cz .b{width:38px;padding:0;font-size:9px}
.g32 .cz .smt{display:flex;align-items:center;justify-content:center;height:46px;width:100%;padding:0;background:none;border:0}
.g32 .cz .smt .led{display:flex;flex-direction:column-reverse;gap:2px;width:8px;height:44px;margin:0}
.g32 .cz .smt .led b{flex:1;height:auto;border-radius:1px}
.g32 .cz .smt .mlab{display:none}
.g32 .cz .lcd{width:40px;max-width:none;min-height:40px;height:40px;padding:2px 1px;font:700 10px/1.05 "Barlow Condensed",sans-serif;border-radius:3px;border:1.5px solid #0a0a0d;letter-spacing:0;white-space:normal;overflow:hidden;box-shadow:none}
.g32 .cz .fz{height:200px;margin:2px 0 0;width:40px}
.g32 .cz .fz .fsc{display:none}
.g32 .cz .vf{width:30px!important}
.g32 .cz .v{font:600 9.5px Barlow,sans-serif;color:#b9b8c2;min-height:12px}
.g32 .cz.d .fz{display:flex;justify-content:center}
.g32 .cz.d .fz i{width:6px;height:100%;background:#0b0b0e;border-radius:3px;position:relative}
.g32 .cz.d .fz i:after{content:"";position:absolute;left:-12px;width:30px;height:18px;bottom:var(--p,12%);border-radius:4px;background:linear-gradient(#e4e4ea,#9c9ca6);border:1px solid #0b0b0e}
.g32 .mid{display:flex;flex-direction:column;gap:6px;width:80px;padding-top:120px}
.g32 .mid .b{height:28px;font-size:8.5px;padding:0 3px;white-space:normal;line-height:1.05}
.g32 .rgt{display:flex;flex-direction:column;gap:8px;flex:1;min-width:210px}
.g32 .rgt .blk{padding-top:20px}
.g32 .rgt h5{left:8px;right:auto}
.g32 .mg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.g32 .mg .b{height:26px}
.g32 .hint{font:500 11px Barlow,sans-serif;color:#9d9aa8}
.g32 .logo{position:absolute;left:50%;transform:translateX(-50%);top:4px;font:800 13px/1 "Barlow Condensed",sans-serif;letter-spacing:.18em;color:#fff}
.g32w.erk .g32 input[type=range]{pointer-events:none}
.g32 .erk-hl{outline:3px solid #ff4fa3;outline-offset:2px;border-radius:6px}
.ganzhint{font-size:13px;color:#9d9aa8;margin:6px 2px 0}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const knob=(lab,r,min,max,val,unit,id)=>{const a=-135+270*(val-min)/(max-min);return`<div class="kn gr"><span class="kd" style="--a:${a}deg"></span><input type="range" ${id?`id="${id}"`:''} min="${min}" max="${max}" step="1" value="${val}" data-r="${r}" data-min="${min}" data-max="${max}" aria-label="${lab}"><output${id?` id="${id==='gain'?'go':id+'o'}"`:''}>${val>0&&unit==='dB±'?'+':''}${val}${unit?' '+unit.replace('±',''):''}</output><span class="kl">${lab}</span></div>`};
const dk=(lab,m,a=0)=>`<button type="button" class="kn d" data-m="${m}" aria-label="${lab} (nur Erklärung)"><span class="kd" style="--a:${a}deg"></span><span class="kl">${lab}</span></button>`;
const b=(t,a,cls='',extra='')=>`<button type="button" class="b ${cls}" data-a="${a}" ${extra}>${t}</button>`;
const bm=(t,m,cls='')=>`<button type="button" class="b d ${cls}" data-m="${m}">${t}</button>`;
function ganz(s){const sel=s.sel,c=s.ch[sel],showSend=s.sof&&s.bus1,eqv=c.eq[EQB];
 const ch=i=>{const k=s.ch[i],v=showSend?k.send:k.f;return`<div class="cz st">${b('SEL','sel','selb'+(s.sel===i?' lit':''),`data-v="${i}" aria-pressed="${s.sel===i}" aria-label="SEL Kanal ${i}"`)}<div class="smt">${led('c'+i,6,1)}</div><div class="lcd c${CH[i][1]}">${String(i).padStart(2,'0')}<br>${esc(CH[i][0])}</div>${b('SOLO','solo','yel'+(k.solo?' on':''),`data-v="${i}" aria-pressed="${k.solo}" aria-label="SOLO Kanal ${i}"`)}${b('MUTE','mute','red'+(k.mute?' on':''),`data-v="${i}" aria-pressed="${k.mute}" aria-label="MUTE Kanal ${i}"`)}${fz(`<input type="range" class="vf" min="0" max="100" step="5" value="${v}" data-r="f" data-v="${i}" aria-label="${showSend?'Send Bus 1':'Fader'} Kanal ${i}">`)}<div class="v" id="v${i}">${showSend?'S '+db(v):db(v)}</div></div>`};
 const dz=(name,m,p=12)=>`<div class="cz d" data-m="${m}">${bm('SEL',m)}<div class="smt"><div class="led v">${'<b></b>'.repeat(6)}</div></div><div class="lcd" style="opacity:.55">${name}</div>${bm('SOLO',m,'yel')}${bm('MUTE',m,'red')}<div class="fz"><i style="--p:${p}%"></i></div><div class="v">—</div></div>`;
 const grp=[];for(let i=1;i<=8;i++){
  if(s.right==='dca')grp.push(i===1?`<div class="cz st">${bm('SEL','dcaf')}<div class="smt"></div><div class="lcd" style="background:#0d1f2b;color:#9fe0ff">DCA 1<br>${GNAME()}</div>${bm('SOLO','dcaf','yel')}${bm('MUTE','dcaf','red')}${fz(`<input class="vf" id="dca" type="range" min="0" max="100" step="5" value="${s.dca1}" data-r="dca" aria-label="DCA 1">`)}<div class="v" id="dcao">${db(s.dca1)}</div></div>`:dz('DCA '+i,'dcax'));
  else grp.push(i===1?`<div class="cz st">${b('SEL','bus1','selb'+(s.bus1?' lit':''),`aria-pressed="${s.bus1}" aria-label="SEL Bus 1"`)}<div class="smt"></div><div class="lcd" style="background:#2a1d3d;color:#e0c8ff">BUS 1<br>Monitor 1</div>${bm('SOLO','busm','yel')}${bm('MUTE','busm','red')}${fz(`<input class="vf" id="busm" type="range" min="0" max="100" step="5" value="${s.busm}" data-r="busm" aria-label="Bus 1 Master">`)}<div class="v" id="busmo">${db(s.busm)}</div></div>`:dz('BUS '+i,'busx'))}
 const anySolo=s.ch.some(x=>x&&x.solo);
 return`<div class="g32w${'${ERK}'}" id="g32w"><div class="g32" id="g32">
 <div class="top">
  <div class="col" style="width:250px"><div class="blk" style="height:126px"><h5>Config / Preamp</h5><div class="row" style="align-items:flex-start;gap:4px">${knob('Gain','gain',0,60,c.gain,'dB','gain')}<div class="pm" title="Eingang">${led('g','p')}</div>${dk('Frequency','lcfreq',-60)}<div class="col" style="gap:5px;margin-top:2px">${b('48V','p48',c.p48?'red on':'red')}${bm('Ø','phase')}${b('Low Cut','lc',c.lc?'on':'')}${bm('View','view')}</div></div></div>
   <div class="row" style="gap:8px;flex-wrap:nowrap"><div class="blk" style="height:128px;flex:1"><h5>Gate</h5><div class="row" style="margin-top:14px;flex-wrap:nowrap;gap:2px">${dk('Threshold','gate')}<div class="col" style="gap:5px">${bm('Gate','gate')}</div></div></div><div class="blk" style="height:128px;flex:1"><h5>Dynamics</h5><div class="row" style="margin-top:14px;flex-wrap:nowrap;gap:2px">${dk('Threshold','dynthr')}<div class="col" style="gap:5px">${b('Comp','comp',c.comp?'on':'')}${bm('View','view')}</div></div></div></div></div>
  <div class="blk" style="width:190px"><h5>Equaliser</h5><div class="row" style="align-items:flex-start;margin-top:12px;gap:4px;flex-wrap:nowrap"><div class="col" style="gap:6px">${dk('Width','eqfreq',20)}${dk('Frequency','eqfreq',-30)}${knob('Gain','eq'+EQB,-12,12,eqv,'dB±','eq'+EQB)}</div><div class="col" style="gap:5px;margin-top:4px">${[['h','High'],['m','Hi Mid'],['l','Low']].map(([k,t])=>`<button type="button" class="b${EQB===k?' on':''}" data-x="eqb" data-v="${k}" aria-pressed="${EQB===k}" data-m="eqband">${t}</button>`).join('').replace('>Low<','>Low<').replace(/(data-v="m"[^>]*>Hi Mid<\/button>)/,'$1'+bm('Lo Mid','eqband'))}${bm('Mode','eqmode')}${bm('EQ','eqband')}</div></div><div class="hint" style="margin-top:6px">Band wählen, dann Gain drehen</div></div>
  <div class="blk" style="width:150px"><h5>Bus Sends</h5><div class="row" style="margin-top:14px;align-items:flex-start;flex-wrap:nowrap;gap:6px"><div class="col" style="gap:4px">${knob('1','bs',0,100,c.send,'','bs')}${dk('2','busbank')}${dk('3','busbank')}</div><div class="col" style="gap:6px;margin-top:4px">${['Bus 1–4','Bus 5–8','Bus 9–12','Bus 13–16'].map((t,j)=>j?bm(t,'busbank'):`<button type="button" class="b on" data-m="busbank">${t}</button>`).join('')}${bm('View','view')}</div></div></div>
  <div class="col" style="width:150px"><div class="blk" style="height:84px"><h5>Recorder</h5><div class="row" style="margin-top:20px"><button type="button" class="usb${s.rec.stick?' in':''}" data-a="eject" aria-label="USB-Stick ${s.rec.stick?'ziehen':'einstecken'}" style="padding:0;min-height:0;background:none"></button><span class="acc${s.rec.st==='rec'?' on':''}"></span>${b('View','recview',s.screen==='rec'?'on':'')}</div></div>
   <div class="blk" style="height:170px"><h5>Main Bus</h5><div class="row" style="margin-top:14px;flex-wrap:nowrap;gap:4px"><div class="col" style="gap:4px">${dk('M/C Level','mainbus')}${dk('Pan/Bal','mainbus')}</div><div class="col" style="gap:6px">${bm('Mono Centre','mainbus')}${bm('Main Stereo','mainbus','red')}${bm('View','view')}</div></div></div></div>
  <div class="blk scrb"><div class="logo">MIDAS</div><div class="scrw" style="margin-top:14px">${scrIn(s,null)}<div class="rot">${[1,2,3,4,5,6].map(()=>dk('','rotary')).join('')}<button type="button" class="nav" data-m="nav" aria-label="Navigationstasten">◂ ▴ ▾ ▸</button></div></div>
   <div class="sbt" role="group" aria-label="Bildschirm-Tasten" style="margin-top:14px">${b('Home','scr',s.screen==='home'?'on':'','data-v="home"')}${b('Meters','scr',s.screen==='meters'?'on':'','data-v="meters"')}${bm('Routing','routing')}${bm('Setup','setup')}${bm('Library','library')}${bm('Effects','effects')}${b('Mute Grp','scr',s.screen==='mgrp'?'on':'','data-v="mgrp"')}${b('Utility','util',s.util?'on':'')}</div></div>
  <div class="blk" style="width:112px"><h5>Monitor</h5><div class="col" style="margin-top:16px;align-items:center;gap:6px">${dk('Monitor Level','monlvl')}${dk('Phones Level','phones')}<div class="row">${bm('Mono','mondim')}${bm('Dim','mondim')}</div>${bm('View','view')}</div></div>
  <div class="blk" style="width:104px"><h5>Talkback</h5><div class="col" style="margin-top:16px;align-items:center;gap:6px"><button type="button" class="xlr" data-m="talk" aria-label="Ext Mic"></button><span class="kl" style="font:700 9px Barlow;letter-spacing:.04em">EXT MIC</span>${dk('Talk Level','talk')}<div class="row">${bm('Talk A','talk')}${bm('Talk B','talk')}</div></div></div>
 </div>
 <div class="bot">
  <div class="lay" role="group" aria-label="Ebenen links">${b('Inputs 1–16','layer','blu on','data-v="A" aria-pressed="true"')}${bm('Inputs 17–32','layerx','blu')}${bm('Aux In / USB','layerx','blu')}${bm('Bus Master','layerx','blu')}</div>
  <div class="bank">${[1,2,3,4,5,6,7,8].map(ch).join('')}</div><div class="bank">${[9,10,11,12,13,14,15,16].map(ch).join('')}</div>
  <div class="mid">${b('Sends on Fader','sof',s.sof?'on flash':'')}${b('Group DCA 1–8','right',s.right==='dca'?'blu on':'blu','data-v="dca"')}${b('Bus 1–8','right',s.right==='bus'?'blu on':'blu','data-v="bus"')}${bm('Bus 9–16','busx','blu')}${bm('Matrix 1–6 · Main C','matrix','blu')}</div>
  <div class="bank">${grp.join('')}</div>
  <div class="bank"><div class="cz st">${bm('SEL','main')}<div class="smt">${''}</div><div class="lcd" style="background:#1c2b17;color:#c6f5a0">MAIN<br>LR</div>${bm('SOLO','main','yel')}${bm('MUTE','main','red')}${fz(`<input class="vf" id="main" type="range" min="0" max="100" step="5" value="${s.main}" data-r="main" aria-label="Main LR">`)}<div class="v" id="maino">${db(s.main)}</div></div></div>
  <div class="rgt">
   <div class="blk"><h5>Assign</h5><div class="rot" style="justify-content:space-around">${[1,2,3,4].map(()=>dk('','assign')).join('')}</div><div class="row" style="margin-top:6px">${bm('Set A','assign')}${bm('Set B','assign')}${bm('Set C','assign')}</div></div>
   <div class="blk"><h5>Show Control</h5><div class="row">${b('View','scview',s.screen==='scenes'?'on':'')}${bm('Undo','undo')}${b('Go','scnow')}${b('◂ Prev','sclast')}${b('Next ▸','scnext')}</div></div>
   <div class="blk"><h5>Mute Groups</h5><div class="mg">${[1,2,3,4,5,6].map(g=>g===1?b('1','mg1','red'+(s.mg1?' on':''),`aria-pressed="${s.mg1}" aria-label="Mute Group 1 (${GNAME()})"`):bm(String(g),'mgx','red')).join('')}</div><div class="hint" style="margin-top:4px">1 = ${GNAME()}</div></div>
   <div class="row">${b('Clear Solo','clrsolo',anySolo?'yel on flash':'yel')}</div>
  </div>
 </div></div></div>
 <p class="ganzhint">Das ganze Pult wie das echte M32 (Ansicht verkleinert – am Handy mit zwei Fingern aufziehen). Bedienbar ist, was im Kurs vorkommt: Kanäle 1–16, Gain, 48V, Low Cut, Comp, EQ, Bus 1, DCA 1, Main, Mute Group 1, Bildschirm, Recorder, Show Control. Der Rest erklärt sich bei „Tasten erklären“.</p>`}
function fit(){const w=document.getElementById('g32w'),g=document.getElementById('g32');if(!w||!g)return;const sc=Math.min(1,w.clientWidth/W);g.style.transform=`scale(${sc})`;w.style.height=Math.ceil(g.offsetHeight*sc)+'px'}
addEventListener('resize',fit);
document.addEventListener('input',e=>{const r=e.target;if(!r.closest||!r.closest('.g32 .kn'))return;const k=r.closest('.kn'),mn=+r.dataset.min,mx=+r.dataset.max,v=+r.value;k.querySelector('.kd').style.setProperty('--a',(-135+270*(v-mn)/(mx-mn))+'deg');const o=k.querySelector('output');if(o)o.textContent=(r.dataset.r.startsWith('eq')&&v>0?'+':'')+v+(r.dataset.r==='bs'?'':' dB')});
window.G32={html:(s,erk,H)=>{({led,fz,esc,CH,db,GNAME,scrIn}=H);return ganz(s).replace('${ERK}',erk?' erk':'')},fit,band:v=>{EQB=v},get eqb(){return EQB}};
})();
