const CAM=[
 [0,0,560,1.1,0],[0.3,0,560,1.0,4.0],
 [7.2,1500,560,1,.7],[13.2,1500,560,1.06,.4],[16.0,1500,560,1,.8],
 [17.8,3000,560,1,.7],
 [23.5,4500,560,1,.7],
 [37.8,6000,540,1,.75],
 [51.6,7500,560,1,.7],
 [57.4,9000,560,1,.7],
 [70.2,10500,560,1,.7],[71.2,10500,580,1.04,2.0],
];
const PUNCH=[[1.76,.04],[5.36,.04],[10.24,.04],[13.6,.08],[16.16,.04],[19.0,.05],[21.28,.04],[30.56,.04],[33.24,.04],[35.48,.08],[48.16,.05],[49.52,.07],[54.28,.04],[55.44,.04],[56.24,.04],[57.6,.06],[61.68,.05],[63.44,.06],[69.2,.04],[73.36,.04],[74.24,.05]];
const SHAKE=[[13.6,.6,8],[35.48,.6,7],[49.52,.5,5],[2.32,.4,4],[63.44,.3,3]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.07,'PENSA COMIGO...'],[1.16,'E SE AQUELE SUSTO DE CAIR','NA HORA DE DORMIR...',3.0],[4.8,'FOSSE O SEU CÉREBRO','TENTANDO TE SALVAR?',5.88],
 [7.44,'VOCÊ ESTÁ DEITADO','QUASE DORMINDO...',8.76],[10.04,'E DE REPENTE...'],[11.04,'PARECE QUE VOCÊ','CAIU DE UM DEGRAU',11.68],[13.08,'A PERNA CHUTA','O CORPO PULA',14.12],[15.24,'VOCÊ ACORDA','COM O CORAÇÃO ACELERADO',16.0],
 [17.9,'ISSO TEM NOME'],[19.0,'ABALO HÍPNICO'],[20.36,'ACONTECE COM','7 EM CADA 10 PESSOAS',21.28],
 [23.8,'FUNCIONA ASSIM'],[24.76,'QUANDO VOCÊ COMEÇA A DORMIR','OS MÚSCULOS RELAXAM',26.24],[27.6,'TODOS DE UMA VEZ'],[28.76,'O CORPO FICA MOLE...'],[30.28,'E O CÉREBRO','SE CONFUNDE',31.04],[32.28,'ELE ACHA QUE VOCÊ','ESTÁ CAINDO DE VERDADE',33.04],[34.72,'ENTÃO DÁ UM TRANCO','NOS MÚSCULOS',35.84],[36.52,'PRA VOCÊ','SE SEGURAR',36.88],
 [38.0,'OS CIENTISTAS','AINDA NÃO TÊM CERTEZA',38.72],[40.85,'UMA DAS IDEIAS'],[42.52,'NOSSOS ANTEPASSADOS','PRIMATAS',43.84],[44.59,'DORMIAM','EM CIMA DE ÁRVORES',45.12],[46.56,'QUEM RELAXAVA DEMAIS','PODIA CAIR DO GALHO',47.68],[49.32,'O SUSTO','AJUDAVA A SE SEGURAR',50.08],
 [51.82,'O QUE DEIXA','ISSO MAIS FORTE',52.56],[54.28,'CAFÉ À NOITE'],[55.44,'ESTRESSE'],[56.16,'DORMIR POUCO'],
 [57.6,''],[60.44,'É DA MESMA FAMÍLIA','DO SOLUÇO',61.12],[62.64,'UM MÚSCULO QUE SE CONTRAI','SOZINHO, DE REPENTE',64.0],[66.24,'NA MAIORIA DAS VEZES','NÃO É NADA GRAVE',67.52],[68.64,'É SÓ UM','ALARME FALSO',69.2],
 [70.45,'ENTÃO ME DIZ...'],[71.28,'ISSO JÁ ACONTECEU','COM VOCÊ ESSA SEMANA?',72.04],[74.24,'ME SEGUE','PRA VER MAIS',74.72],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
function qmark(x,y,t,o,s=1){return G(x,y+Math.sin(t*4)*6,s,o,T(0,16,'?',54,{w:900,ls:0,filt:''}))}
function joltAt(t,a,d=.6){if(t<a||t>a+d)return 0;const q=(t-a)/d;return Math.sin(Math.PI*Math.min(1,q*2.2))*(1-q)*1.4}
// A: hook — the scare of falling at bedtime / your brain trying to save you
function sA(t){const X=0;let h=floor(X);
  h+=G(X+10,FY,1,ap(t,.05)[0],bedLow(t,seg(t,.05,.7),joltAt(t,2.32)));
  const j=joltAt(t,2.32);
  h+=lying(X+40,FY-70,t,{jolt:j,op:ap(t,.2)[0],s:.85});
  h+=N(X-110,FY-170,1,1,zzz(t,t<2.2?ap(t,.4)[0]:0,0,0));
  if(j>0)h+=G(X-80,FY-110,1,j,shockLines(t,j,60));
  h+=G(X+330,420,.9,ap(t,.6)[0],moon(t,seg(t,.6,1.2)));
  if(t>4.8){const [o,s]=ap(t,4.8);h+=G(X-250,430,s,o,brainI(t,seg(t,4.8,5.5),t>6.4?GOLD:W));
    if(t>6.4){h+=G(X-250,430,1,ap(t,6.4)[0],`<circle r="${(90+6*Math.sin(t*5)).toFixed(1)}" stroke="${GOLD}" stroke-width="3" fill="none" opacity=".6"/>`)}}
  return h}
// B: lying, almost asleep — dream of stepping off a stair — kick — heart racing
function sB(t){const X=1500;let h=floor(X);
  const j=joltAt(t,13.6,.9);
  h+=G(X-40,FY,1,ap(t,7.2)[0],bedLow(t,1,j));
  h+=lying(X-10,FY-70,t,{jolt:j,op:ap(t,7.3)[0],s:.85});
  h+=N(X-160,FY-170,1,1,zzz(t,t>8.7&&t<10.2?1:0));
  if(j>0)h+=G(X-10,FY-110,1,clamp(j),shockLines(t,clamp(j),90));
  // dream bubble with a step and a tiny person falling
  if(t>10.0&&t<13.4){const [o,s]=ap(t,10.0,13.2);const fq=ease(seg(t,11.68,12.6));
    h+=G(X+120,440,s,o,thoughtBubble(1,260,180)+`<g transform="translate(0 -20)">`+step(seg(t,10.2,10.8))+'</g>'+mini(lerp(-40,30,fq),-20+fq*80,.32,fq*40))}
  if(t>13.2&&t<15.2){const [o]=ap(t,13.2,15.0);h+=G(X+260,FY-130,1.1,o,T(0,0,'!',70,{w:900,ls:0,filt:''}))}
  if(t>16.16){const [o,s]=ap(t,16.16);h+=G(X+250,430,s,o,heart(t,seg(t,16.16,16.6),2.2));const bpm=Math.round(lerp(60,120,ease(seg(t,16.64,17.6))));h+=G(X+250,520,1,o,T(0,0,bpm+' BPM',22,{w:900,ls:3,col:RED,filt:''}))}
  return h}
// C: it has a name — 7 in 10 people
function sC(t){const X=3000;let h='';
  if(t>18.9){const [o,s]=ap(t,18.9);h+=G(X,420,s,o,I.pill('ABALO HÍPNICO',{fill:true,size:24}))}
  if(t>20.4){for(let i=0;i<10;i++){const r=Math.floor(i/5),c=i%5;const x=X-240+c*120,y=620+r*170;const lit=t>21.3+i*.08&&i<7;const [o,s]=ap(t,20.4+i*.05);const bob=lit?Math.abs(Math.sin(t*4+i))*6:0;
      h+=G(x,y-bob,s,o,mini(0,60,.42,0,lit?GOLD:'#6a6a6a'))}
    if(t>22.3){const [o,s]=ap(t,22.3);h+=G(X+400,620,s,o,T(0,0,'7/10',44,{w:900,ls:2,col:GOLD,filt:''}))}}
  return h}
// D: mechanism — muscles relax — brain confused — thinks you're falling — jolt
function sD(t){const X=4500;let h=floor(X);
  const j=joltAt(t,35.48,.8);const soft=t>26.88?ease(seg(t,26.88,29.6)):0;
  h+=G(X-60,FY,1,ap(t,23.6)[0],bedLow(t,1,j));
  // body sagging: scaleY slightly down when soft
  h+=`<g transform="translate(${X-30} ${FY-70}) scale(1 ${(1-.18*soft*(1-clamp(j))).toFixed(3)}) translate(${-(X-30)} ${-(FY-70)})">`+lying(X-30,FY-70,t,{jolt:j,s:.85,op:ap(t,23.7)[0]})+'</g>';
  if(t>26.4){const tv=t<35.48?1-soft:lerp(0,1,ease(seg(t,35.48,35.8)));const [o]=ap(t,26.4);h+=G(X-60,FY+90,1,o,meter(tv,seg(t,26.4,26.9)))}
  if(t>30.4){const [o,s]=ap(t,30.4);h+=G(X+290,430,s,o,brainI(t,seg(t,30.4,31.0)));
    if(t>31.28&&t<32.3)h+=qmark(X+390,370,t,ap(t,31.28,32.1)[0],.8);
    if(t>32.28&&t<35.3){const [o2,s2]=ap(t,32.28,35.1);const fq=((t-32.28)*1.2)%1;h+=G(X+120,410,s2,o2,thoughtBubble(1,180,150)+mini(0,-40+fq*70,.28,fq*30)+`<path d="M50 -40 L50 30 M38 18 L50 32 L62 18" ${LS} stroke-width="4"/>`)}
    if(t>35.48){const q=ease(seg(t,35.48,35.9));h+=G(0,0,1,1-seg(t,36.8,37.5),PC(`M${X+250} 470 Q${X+150} 560 ${X+60} ${FY-110}`,q,4,GOLD,'stroke-dasharray="1 1"'))+G(X+150,560,1,(1-seg(t,36.8,37.5))*q,boltG(1.1))}}
  if(j>0)h+=G(X+80,FY-110,1,clamp(j),shockLines(t,clamp(j),90));
  return h}
// E: theory — primates sleeping in trees
function sE(t){const X=6000;let h=floor(X);
  if(t>38.0&&t<42.4){const [o,s]=ap(t,38.0,42.1);h+=G(X+280,430,s,o,I.pill('TEORIA',{size:20}))+qmark(X+280,520,t,o,.9)}
  h+=G(X-160,FY,1,ap(t,42.4)[0],tree(t,seg(t,42.5,43.6)));
  // monkey on branch end
  const BX=X-160+180,BY=FY-245;
  const slide=t<46.72?0:ease(seg(t,46.72,47.6));const fall=t<48.16?0:ease(seg(t,48.16,48.9))*(1-ease(seg(t,49.52,50.0)));
  const grab=t>49.52?ease(seg(t,49.52,49.8)):0;
  if(t>43.6){const [o]=ap(t,43.6);const rot=lerp(0,25,slide)+fall*30;h+=G(BX+slide*30,BY+fall*130,1,o,monkey(t,{rot,s:.9,grab}));
    if(t>43.84&&t<46.5){const [o3,s3]=ap(t,43.84,46.3);h+=G(BX+170,BY-60,s3,o3,I.pill('PRIMATA',{size:18}))}
    if(t>44.7&&t<46.6)h+=N(BX-40,BY-90,1,1,zzz(t,ap(t,44.7,46.4)[0]));
    if(t>49.52){const j=joltAt(t,49.52,.7);h+=G(BX,BY-40,1,clamp(j),shockLines(t,clamp(j),60))}
    if(t>50.1){const [o2,s2]=ap(t,50.1);h+=G(BX+150,BY-80,s2,o2,I.check(.9))}}
  return h}
// F: what makes it stronger — coffee at night, stress, little sleep
function sF(t){const X=7500;let h='';
  const xs=[X-280,X,X+280];const st=[54.28,55.44,56.16];const lb=['CAFÉ À NOITE','ESTRESSE','DORMIR POUCO'];
  if(t>52.0){h+=G(X,430,ap(t,52.0)[1],ap(t,52.0)[0],T(0,0,'+',60,{w:900,ls:0,col:RED,filt:''}))}
  st.forEach((a,i)=>{if(t>a-.1){const [o,s]=ap(t,a-.1);let ic=i==0?coffeeNight(t,seg(t,a-.1,a+.4))+`<g transform="translate(60 -60) scale(.45)">${moon(t,1)}</g>`:i==1?stressHead(t,seg(t,a-.1,a+.4)):clockLow(t,seg(t,a-.1,a+.4));
    h+=G(xs[i],600,s,o,ic)+G(xs[i],740,1,o,T(0,0,lb[i],18,{w:800,ls:4,filt:''}))}});
  return h}
// G: twist — same family as hiccups; harmless; false alarm
function sG(t){const X=9000;let h=floor(X);
  if(t<60.5){const [o]=ap(t,57.6,60.3);const l=['AGORA','A PARTE QUE','QUASE NINGUÉM CONTA'];const st=[57.6,58.3,58.8];
    l.forEach((s,i)=>{if(t>st[i])h+=G(X,470+i*70,ap(t,st[i],60.3)[1],o,T(0,0,typed(s,st[i],t,32),i==2?46:40,{w:900,ls:4,filt:''}))})}
  if(t>60.44&&t<66.3){const o=ap(t,60.44,66.1)[0];
    // left: hiccup person; right: jolting person
    const hic=t>61.68?Math.max(0,Math.sin((t-61.68)*5))*12:0;
    h+=person(X-200,FY-hic,t,{op:o,s:.8});
    if(t>61.68){const q=((t-61.68)*.8)%1;h+=G(X-130,FY-230-q*40,1,o*(1-q),T(0,0,'HIC!',24,{w:900,ls:2,filt:''}))}
    const j=t>62.64?Math.max(0,Math.sin((t-62.64)*4))**6:0;
    h+=person(X+200,FY-j*30,t,{op:o,s:.8,rot:-j*8});if(j>.2)h+=G(X+200,FY-90,1,j,shockLines(t,j,50));
    h+=G(X-200,FY+40,1,o,T(0,0,'SOLUÇO',16,{w:800,ls:4,filt:''}))+G(X+200,FY+40,1,o,T(0,0,'SUSTO',16,{w:800,ls:4,filt:''}));
    if(t>61.0){const q=ease(seg(t,61.0,61.6));h+=G(X,430,1,o,PC('M-200 40 L-200 0 L200 0 L200 40',q,4,GOLD))+G(X,400,ap(t,61.2)[1],o*ap(t,61.2)[0],pillGold('MESMA FAMÍLIA'))}}
  if(t>66.1){const ring=t<68.64?1:1-ease(seg(t,69.2,69.9));const [o,s]=ap(t,66.1);h+=G(X-60,FY-160,s,o,alarmBell(t,seg(t,66.1,66.6),ring));
    if(t>67.52){const [o2,s2]=ap(t,67.52);h+=G(X+170,FY-230,s2,o2,I.check(1))}
    if(t>69.2){const [o3,s3]=ap(t,69.2);h+=G(X-60,FY+50,s3,o3,I.pill('ALARME FALSO',{fill:true,size:18}))}}
  return h}
function pillGold(txt){return I.pill(txt,{size:18}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${GOLD}" stroke-width="4"`)}
// H: reflection — has it happened to you this week?
function sH(t){const X=10500;let h=floor(X);
  const sp=ease(seg(t,70.3,71.2));
  if(sp>0)h+=`<path d="M${X} 330 L${X+250} ${FY} L${X-250} ${FY} Z" fill="url(#cone)" opacity="${sp.toFixed(2)}"/>`;
  h+=G(X,FY,1,ap(t,70.2)[0],bedLow(t,1,0));
  h+=lying(X+30,FY-70,t,{op:ap(t,70.3)[0],s:.85});
  h+=N(X-120,FY-170,1,1,zzz(t,ap(t,70.6)[0]*.8));
  h+=G(X+330,420,.7,ap(t,70.4)[0],moon(t,seg(t,70.4,71.0)));
  if(t>73.36&&t<74.3){const [o,s]=ap(t,73.36,74.2);h+=G(X-110,440,s,o,I.pill('SIM',{size:20}))+G(X+110,440,ap(t,73.6,74.2)[1],ap(t,73.6,74.2)[0],I.pill('NÃO',{size:20}))}
  if(t>74.24){const cl=t>74.9;const [o3,s3]=ap(t,74.24);const pul=cl?1+.06*Math.sin((t-74.9)*8)*Math.exp(-(t-74.9)*2):1;
    h+=G(X,440,s3*pul,o3,`<rect x="-150" y="-34" width="300" height="68" rx="34" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><path d="M-118 0 L-94 0 M-106 -12 L-106 12" stroke="${cl?'#050505':W}" stroke-width="5" stroke-linecap="round"/>`+T(14,9,cl?'SEGUINDO':'SEGUIR',24,{w:900,ls:4,filt:'',col:cl?'#050505':W}))}
  return h}
const SCENES=[[sA,0,8.0],[sB,6.4,18.6],[sC,17.0,24.3],[sD,22.7,38.6],[sE,37.0,52.4],[sF,50.8,58.2],[sG,56.6,71.0],[sH,69.4,99]];
const TOTAL=76.8;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(.35*(1-ease(seg(t,17.6,18.2))), ease(seg(t,23.6,24.2))*(1-ease(seg(t,37.6,38.0)))*.35, ease(seg(t,57.5,57.9))*(1-ease(seg(t,60.3,60.7)))*.6, ease(seg(t,70.3,71.0))*.5);
  const flash=(t>13.6&&t<13.95?(1-seg(t,13.6,13.95))*.15:0)+(t>35.48&&t<35.8?(1-seg(t,35.48,35.8))*.12:0)+(t>2.32&&t<2.6?(1-seg(t,2.32,2.6))*.1:0);
  document.getElementById('s').innerHTML=`
  <defs>
   <filter id="fP" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="fD" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="tg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <radialGradient id="spot" cx=".5" cy=".48" r=".55"><stop offset="0" stop-color="#2a2a2a"/><stop offset=".55" stop-color="#121212"/><stop offset="1" stop-color="#050505"/></radialGradient>
   <radialGradient id="vig" cx=".5" cy=".5" r=".7"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
   <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".02"/><stop offset=".6" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity=".28"/></linearGradient>
   <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1" fill="#fff" opacity=".035"/></pattern>
  </defs>
  <rect width="1080" height="1080" fill="url(#spot)"/>
  <rect width="1080" height="1080" fill="url(#dots)"/>
  <g transform="translate(${(540+sx).toFixed(2)} ${(540+sy).toFixed(2)}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(2)} ${(-cy).toFixed(2)})">${world}</g>
  ${dust}
  <rect width="1080" height="1080" fill="url(#vig)" opacity="${vig.toFixed(3)}"/>
  ${titleLayer(t)}
  <rect width="1080" height="1080" fill="#fff" opacity="${flash.toFixed(3)}"/>
  <rect width="1080" height="1080" fill="#000" opacity="${(1-fade).toFixed(3)}"/>`;
}
window.render=render;window.TOTAL=TOTAL;
window.SFX=[
 [0.1,'pop',.4],[0.6,'sparkle',.3],[2.32,'thud',.8],[2.35,'gasp',.6],[4.8,'pop',.6],[6.4,'riser',.4],[6.8,'ding',.6],
 [7.2,'whoosh',.5],[8.7,'clock',.4],[10.0,'pop',.6],[11.68,'fallwhistle',.6],[12.5,'swirl',.4],[13.6,'thudbig',.9],[13.62,'creak',.7],[13.7,'gasp',.7],[16.16,'heartbeat',.9],[16.9,'heartbeat',.8],
 [17.8,'whoosh',.6],[19.0,'stamp',.8],[20.4,'pop',.5],[21.3,'pop',.4],[21.6,'pop',.4],[21.9,'pop',.4],[22.3,'ding',.7],
 [23.5,'whoosh',.6],[26.4,'pop',.5],[26.9,'swirl',.5],[30.4,'pop',.6],[31.28,'glitch',.5],[32.28,'pop',.5],[32.6,'fallwhistle',.5],[35.48,'buzz',.7],[35.5,'thudbig',.8],[35.55,'creak',.7],[36.6,'smallwin',.4],
 [37.8,'whoosh',.6],[38.0,'pop',.6],[42.5,'grow',.6],[43.6,'pop',.5],[44.7,'birds',.4],[46.72,'creak',.6],[48.16,'fallwhistle',.6],[49.52,'snap',.6],[49.55,'thud',.6],[50.1,'smallwin',.7],
 [51.6,'whoosh',.6],[52.0,'pop',.6],[54.2,'pop',.7],[54.5,'drop',.4],[55.35,'pop',.7],[55.5,'buzz',.4],[56.08,'pop',.7],[56.3,'clock',.5],
 [57.4,'whoosh',.8],[57.6,'heartbeat',.6],[59.0,'riser',.4],[60.44,'pop',.6],[61.0,'marker',.5],[61.68,'hit',.4],[62.3,'hit',.4],[62.64,'thud',.5],[63.9,'thud',.5],[66.1,'alarm',.35],[67.52,'ding',.7],[69.2,'stamp',.7],
 [70.2,'whoosh',.5],[70.3,'spotlight',.7],[73.36,'pop',.7],[73.6,'pop',.7],[74.24,'pop',.9],[74.9,'click',1.2],[74.96,'smallwin',.8],
];
