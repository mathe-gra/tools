/* Gemeinsame Klangerzeugung für Hörbeispiele (M32-Kurs „Tonpult erkunden“, Willkommen „Das Tonpult kurz erklärt“).
   Alles wird im Browser berechnet: Obertöne je Instrument, Gruppe aus mehreren leicht verstimmten Spielern, Vibrato, Saalhall. Keine Aufnahmen Dritter. */
(function(){
 const Gs=(x,c,w)=>Math.exp(-((x-c)/w)*((x-c)/w)),geige=x=>.3+Gs(x,290,90)+.8*Gs(x,470,150)+.55*Gs(x,1100,380)+.9*Gs(x,2700,900)+.3*Gs(x,4500,1300),celloK=x=>.4+Gs(x,200,80)+.8*Gs(x,450,180)+.5*Gs(x,1300,500)+.2*Gs(x,2600,900);
 const KL={1:{h:(f,k)=>geige(f*k)/k,a:.07,r:.18,v:.0055,e:4,d:9,max:30},
  2:{h:(f,k)=>geige(f*k)/k,a:.035,r:.07,v:.003,e:3,d:8,max:30},
  3:{h:(f,k)=>celloK(f*k)/k,a:.08,r:.2,v:.004,e:3,d:7,max:30},
  4:{h:(f,k)=>[1,.42,.13,.07,.03,.015][k-1]||0,a:.06,r:.12,v:.0045,e:1,d:0,n:.012,max:6},
  5:{h:(f,k)=>(k%2?1:.06)/Math.pow(k,.9)*(f*k<3500?1:.3),a:.05,r:.12,v:.001,e:1,d:0,n:.002,max:15},
  6:{h:(f,k)=>Math.pow(k,-.5)*(.5+Gs(f*k,1250,700)),a:.025,r:.1,v:.0025,e:1,d:0,max:18,blat:1}};
 function stimme(d,K,f,t0,du,lv,SR){const W=1024,tab=new Float32Array(W+1);let pk=0;
  for(let k=1;k<=K.max&&f*k<SR/2.3;k++){const a=K.h(f,k);for(let j=0;j<=W;j++)tab[j]+=a*Math.sin(2*Math.PI*k*j/W)}for(let j=0;j<=W;j++)pk=Math.max(pk,Math.abs(tab[j]));
  const N=d.length,ens=[];for(let j=0;j<K.e;j++)ens.push({r:Math.pow(2,(K.e>1?(j/(K.e-1)-.5)*K.d:0)/1200),ph:Math.random(),vp:Math.random()*6.28,vr:5.2+Math.random()*.8,o:Math.round((K.e>1?Math.random()*.018:0)*SR)});
  const vor=K.a*.35,a0=Math.round((t0-vor)*SR),n=Math.round((du+vor+K.r)*SR),dd=du+vor,g=lv/(pk||1)/Math.sqrt(K.e);let lp=0;
  for(const v of ens)for(let i=0;i<n;i++){const t=i/SR,ve=Math.min(1,Math.max(0,(t-.18)/.3)),fq=f*v.r*(1+K.v*ve*Math.sin(v.vp+6.283*v.vr*t));v.ph+=fq/SR;v.ph-=Math.floor(v.ph);
   let e=t<K.a?1-Math.pow(1-t/K.a,2):1;if(K.blat)e*=1+.25*Math.exp(-Math.max(0,t-K.a)*25);e*=t>dd?Math.max(0,1-(t-dd)/K.r):1;e*=1-.12*Math.min(1,t/2);
   if(e<=0)continue;const q=v.ph*W,j=q|0;let x=tab[j]+(tab[j+1]-tab[j])*(q-j);
   if(K.n){lp+=.25*((Math.random()*2-1)-lp);x+=K.n*lp*pk*4}
   const idx=a0+i+v.o;if(idx>=0)d[idx%N]+=g*e*x}}
 function hall(c){const sr=c.sampleRate,n=Math.round(sr*2.2),b=c.createBuffer(2,n,sr);for(let ch=0;ch<2;ch++){const d=b.getChannelData(ch);let lp=0;for(let i=0;i<n;i++){const t=i/sr;lp+=.35*((Math.random()*2-1)-lp);d[i]=t<.018?0:lp*Math.exp(-t*3.1)*(t<.06?(t-.018)/.042:1)}}return b}
 /* Bratsche und Kontrabass für das Streichorchester */
 KL.va={h:(f,k)=>(.35+Gs(f*k,240,90)+.8*Gs(f*k,420,160)+.5*Gs(f*k,1000,380)+.6*Gs(f*k,2400,900))/k,a:.05,r:.15,v:.004,e:3,d:8,max:30};
 KL.kb={h:(f,k)=>celloK(f*k*1.6)/k,a:.06,r:.18,v:.002,e:2,d:6,max:30};
 /* Solovioline, Holz- und Blechbläser */
 KL.solo={...KL[1],e:1,d:0,v:.007,a:.06,r:.16};
 KL.ob={h:(f,k)=>(.25+Gs(f*k,1150,350)+.7*Gs(f*k,2900,700))/Math.sqrt(k),a:.04,r:.1,v:.004,e:1,d:0,n:.004,max:20};
 KL.eh={h:(f,k)=>(.3+Gs(f*k,950,300)+.5*Gs(f*k,2300,600))/Math.sqrt(k),a:.07,r:.16,v:.0045,e:1,d:0,n:.005,max:20};
 KL.fg={h:(f,k)=>(.3+Gs(f*k,480,170)+.6*Gs(f*k,1200,400))/Math.pow(k,.7),a:.05,r:.12,v:.003,e:2,d:4,n:.003,max:24};
 KL.hr={h:(f,k)=>Math.pow(k,-1.5)*(.6+Gs(f*k,380,200)),a:.08,r:.2,v:.002,e:2,d:5,max:12};
 KL.pos={h:(f,k)=>Math.pow(k,-.6)*(.4+Gs(f*k,600,350)),a:.04,r:.12,v:.002,e:2,d:4,max:20,blat:1};
 /* Chor: Vokal „a“ über Formanten (F1, F2, Sängerformant), vier Stimmen je Register */
 const vok=(F1,F2,F3)=>(f,k)=>{const x=f*k;return(Gs(x,F1,F1*.2)+.6*Gs(x,F2,F2*.14)+.35*Gs(x,F3,380)+.04)/k};
 KL.sopran={h:vok(880,1250,2950),a:.09,r:.22,v:.006,e:4,d:14,n:.008,max:24};
 KL.alt={h:vok(800,1150,2800),a:.09,r:.22,v:.0055,e:4,d:14,n:.008,max:26};
 KL.tenor={h:vok(700,1100,2750),a:.08,r:.2,v:.005,e:4,d:12,n:.006,max:30};
 KL.bass={h:vok(620,1000,2600),a:.08,r:.2,v:.0045,e:4,d:12,n:.006,max:34};
 /* Orgel: Prinzipal-Plenum (8', 4', 2 2/3', 2', Mixtur), kein Vibrato, kurzer Anblaseton */
 KL.orgel={h:(f,k)=>({1:1,2:.75,3:.3,4:.55,5:.08,6:.22,8:.3,10:.05,12:.14,16:.12}[k]||0),a:.03,r:.12,v:0,e:2,d:2.5,n:.003,max:16};
 /* Klavier: Teiltöne mit leichter Inharmonizität, je höher, desto schneller verklingend; Hammeranschlag; Dämpfer beim Loslassen */
 function klavier(dL,dR,f,t0,du,lv,SR,pan){const N=dL.length,B=.00035*Math.pow(f/261.6,.5),tau=Math.min(7,Math.max(.5,3.2*Math.pow(261.6/f,.65))),
   vor=.003,a0=Math.round((t0-vor)*SR),hell=.6+.4*lv,lang=Math.min(du,tau*2.5),n=Math.round((lang+.3)*SR),P=[];
  for(let k=1;k<=24;k++){const fk=f*k*Math.sqrt(1+B*k*k);if(fk>SR/2.3)break;const a=Math.pow(k,-1.1)*Math.exp(-(k-1)*fk/(9000*hell))*(k===1?1:.9);if(a<.004)continue;
   const w=2*Math.PI*fk/SR,tk=tau/(1+.35*(k-1));P.push({a,c:2*Math.cos(w),y1:Math.sin(-w+k),y2:Math.sin(-2*w+k),d1:Math.exp(-1/(tk*.25*SR)),d2:Math.exp(-1/(tk*SR)),e1:.65,e2:.35})}
  const gL=Math.cos((pan+1)*Math.PI/4)*lv,gR=Math.sin((pan+1)*Math.PI/4)*lv,ende=Math.round(lang*SR),rel=Math.exp(-1/(.09*SR));let damp=1,lp=0;
  for(let i=0;i<n;i++){let x=0;for(const p of P){const y=p.c*p.y1-p.y2;p.y2=p.y1;p.y1=y;p.e1*=p.d1;p.e2*=p.d2;x+=p.a*y*(p.e1+p.e2)}
   if(i>ende)damp*=rel;if(i<SR*.012){lp+=.4*((Math.random()*2-1)-lp);x+=lp*.25*(1-i/(SR*.012))*hell}
   x*=damp*(i<24?i/24:1)*.35;const idx=a0+i;if(idx>=0){dL[idx%N]+=gL*x;dR[idx%N]+=gR*x}if(damp<1e-4)break}}
 /* Pauke: Membran-Teiltöne, Schlaggeräusch */
 function pauke(d,f,t0,lv,SR){const N=d.length,a0=Math.round(t0*SR),P=[[1,1,1.5],[1.5,.55,1.9],[1.98,.4,2.2],[2.44,.25,2.6],[2.9,.15,3]];let lp=0;
  for(let i=0;i<SR*2.4;i++){const t=i/SR;let x=0;for(const[r,a,dk]of P)x+=a*Math.sin(6.283*f*r*t*(1+.012*Math.exp(-t*15)))*Math.exp(-t*dk);
   lp+=.15*((Math.random()*2-1)-lp);x+=t<.03?lp*2.5*(1-t/.03):0;const idx=a0+i;if(idx>=0)d[idx%N]+=lv*.6*x}}
 /* ---------- Instrumententöne aus Aufnahmen (samples.js, klang/*.m4a): VSCO 2 Community Edition, CC0 ----------
    Je Instrument eine Datei mit festen Plätzen; der genaue Anfang jedes Tons wird beim Laden am Einsatz erkannt. */
 const ALIAS={vl2:'vl',eh:'ob'};
 const sid=i=>ALIAS[i]||i;
 function dekodiere(c,buf){return new Promise((ok,nein)=>{const p=c.decodeAudioData(buf,ok,nein);if(p&&p.then)p.then(ok,nein)})}
 const CACHE=new Map();
 /* lädt die Instrumente (ids) für den Kontext c; liefert {id:{x,sr,t:[{k,lo,hi,a,n,g}],rel,loop}} – fehlende werden ausgelassen (dann Ersatzklang) */
 async function lade(c,ids){const S=window.KLANG_SAMPLES||{},I={};
  await Promise.all([...new Set(ids.map(sid))].filter(i=>S[i]).map(async i=>{const D=S[i];
   try{let roh=CACHE.get(D.d);if(!roh){roh=await (await fetch(D.d)).arrayBuffer();CACHE.set(D.d,roh)}
    const b=await dekodiere(c,roh.slice(0)),x=b.getChannelData(0),sr=b.sampleRate,schritt=D.l+D.s;
    const t=D.t.map(([k,lo,hi,tune,vol,vor=0],j)=>{const nom=Math.round(j*schritt*sr),von=Math.max(0,nom-Math.round(.06*sr)),bis=Math.min(x.length,nom+Math.round(.4*sr));
     let pk=0;for(let q=nom;q<Math.min(x.length,nom+Math.round(D.l*sr));q++)pk=Math.max(pk,Math.abs(x[q]));let a=von;while(a<bis&&Math.abs(x[a])<pk*.004)a++;a=Math.max(von,a-Math.round(.002*sr));
     return{k:k+tune/100,lo,hi,a,vor,n:Math.min(x.length-a,Math.round((D.l-.02)*sr)-(a-nom)),g:Math.pow(10,vol/20)}});
    I[i]={x,sr,t,rel:D.rel,loop:D.loop}}catch(_){}}));
  return I}
 /* einen Ton aus der Aufnahme in d schreiben: Tonhöhe über die Abspielgeschwindigkeit, lange Töne mit Schleife (überblendet), Ausklingen beim Loslassen */
 function ton(d,I,m,t0,du,lv,SR,gl=1,gr=null,dR=null){const T=I.t.find(z=>m>=z.lo&&m<=z.hi)||I.t.reduce((a,z)=>Math.abs(z.k-m)<Math.abs(a.k-m)?z:a);
  /* Langsames Anstreichen der Aufnahme überspringen (wie „offset“ in Samplern): Wiedergabe beginnt kurz vor der Stelle, an der der Ton voll da ist,
     so liegt jeder Ton hörbar auf seiner Notenzeit, egal wie lange der Musiker in der Aufnahme zum Einschwingen gebraucht hat */
  const tempo=Math.pow(2,(m-T.k)/12),step=tempo*I.sr/SR,x=I.x,a=T.a,L=T.n,N=d.length,rel=I.rel,rest=Math.min(T.vor,.05),p0=(T.vor-rest)*I.sr,
   vorn=Math.round(rest/tempo*SR),an=vorn+Math.round(du*SR),ende=an+Math.round(rel*SR),A=Math.max(Math.min(I.sr*1.2,L*.4),p0+I.sr*.2),B=L-I.sr*.15,X=Math.min(I.sr*.25,(B-A)*.3),g=lv*T.g,ein=Math.round(.012*SR);
  let p=p0;const i0=Math.round(t0*SR)-vorn;
  for(let i=0;i<ende;i++){if(p>=L-1){if(!I.loop)break;p-=B-A}
   if(I.loop&&p>=B){p-=B-A}
   const j=p|0,f=p-j;let v=x[a+j]+(x[a+j+1]-x[a+j])*f;
   if(I.loop&&p>B-X&&p<B){const q=p-(B-A),jq=q|0,w=(p-(B-X))/X;v=v*(1-w)+(x[a+jq]+(x[a+jq+1]-x[a+jq])*(q-jq))*w}
   let e=i<ein?i/ein:1;if(i>an)e*=Math.exp(-4.6*(i-an)/(rel*SR));
   const o=((i0+i)%N+N)%N;d[o]+=g*gl*e*v;if(dR)dR[o]+=g*gr*e*v
   p+=step}}
 /* Klassiker-Hörbeispiele (klassik.js): Noten entpacken und je Pultkanal einen Puffer erzeugen */
 const hz=m=>440*Math.pow(2,(m-69)/12),LV={vl:1,vl2:.85,va:.85,vc:.95,kb:.8,solo:1.1,tp:.8,pos:.75,hr:.8,eh:1,ob:1,kla:.85,fg:.85,fl:.9,pk:1,sopran:1,alt:.9,tenor:.9,bass:.95,klavier:1,orgel:.8,orgelped:.8,becken:.7,becken2:.7};
 const KLG={vl:KL[1],vl2:KL[2],vc:KL[3],fl:KL[4],kla:KL[5],tp:KL[6],kb:KL.kb,va:KL.va,orgelped:KL.orgel};
 function entpacke(s){if(Array.isArray(s))return s;let t=0;return s.split(' ').map(x=>{const[a,b,c,v]=x.split('.');t+=parseInt(a,16);return[t/100,parseInt(b,16)/100,parseInt(c,16),Math.max(1,+v)/9]})}
 const stereo=(m,lo,br)=>{const p=Math.max(0,Math.min(1,(m-lo)/br));return[Math.cos(p*Math.PI/2),Math.sin(p*Math.PI/2)]};
 /* Liefert eine Liste von Arbeitsschritten (je Stimme einer), damit das Erzeugen in Häppchen laufen kann (iPad bleibt bedienbar).
    I: geladene Instrumententöne (lade); wo keine Aufnahme da ist (Chor, Ladefehler), wird der Klang selbst erzeugt. */
 /* Artikulation wie beim Abspielen in Notensatzprogrammen: Gehaltene Instrumente setzen vor dem nächsten Ton kurz ab
    (Bogenwechsel/Atem), bei gleicher Tonhöhe deutlicher – sonst verschwimmen Tonwiederholungen wie „E E F G G“ zu einem langen Ton */
 function artik(n,halt){if(!halt)return n;return n.map(([t,du,m,g],i)=>{let k=null;for(let j=i+1;j<n.length&&n[j][0]<t+du+.03;j++)if(n[j][0]>t+.01){k=n[j];break}
  if(!k)return[t,du,m,g];const luft=k[2]===m?Math.min(.12,du*.22):Math.min(.05,du*.1);return[t,Math.max(.06,Math.min(du,k[0]-t)-luft),m,g]})}
 function stueck(S,SR,I={}){const N=Math.round(S.len*SR),B={};for(const k in S.kan)B[k]=new Float32Array(N);
  const schritte=S.st.map(v=>()=>{const n=entpacke(v.n),lv=LV[v.i]||1,R=I[sid(v.i)],RK=I[sid(v.i)+'_k'],wahl=du=>RK&&du<KURZ?RK:R;
   if(Array.isArray(v.k)){const[bl,br]=[B[v.k[0]],B[v.k[1]]],lo=v.i==='klavier'?36:30,brt=v.i==='klavier'?52:60;
    if(R)n.forEach(([t,du,m,g])=>{const[a,b]=stereo(m,lo,brt);ton(bl,R,m,t,du,g*lv,SR,a,b,br)});
    else if(v.i==='klavier')n.forEach(([t,du,m,g])=>klavier(bl,br,hz(m),t,du,g*lv,SR,Math.max(-.85,Math.min(.85,(m-60)/30))));
    else n.forEach(([t,du,m,g])=>{const[a,b]=stereo(m,lo,brt);stimme(bl,KL.orgel,hz(m),t,du*.98,g*lv*a,SR);stimme(br,KL.orgel,hz(m),t,du*.98,g*lv*b,SR)})}
   else if(R)artik(n,R.loop).forEach(([t,du,m,g])=>ton(B[v.k],wahl(du),m,t,du,g*lv,SR));
   else if(v.i==='pk')n.forEach(([t,du,m,g])=>pauke(B[v.k],hz(m),t,g*lv,SR));
   else{const K=KLG[v.i]||KL[v.i];if(K)n.forEach(([t,du,m,g])=>stimme(B[v.k],K,hz(m),t,du*.96,g*lv,SR))}});
  return{B,N,schritte}}
 /* welche Instrumente ein Stück braucht (mit kurzer Spielweise, wo es kurze Noten gibt) */
 const KURZ=.4,braucht=S=>[...new Set(S.st.flatMap(v=>{const i=sid(v.i),k=(window.KLANG_SAMPLES||{})[i+'_k']&&entpacke(v.n).some(n=>n[1]<KURZ);return k?[i,i+'_k']:[i]}))];
 window.KLANG={stimme,KL,hall,Gs,klavier,pauke,stueck,entpacke,hz,lade,ton,braucht};
})();