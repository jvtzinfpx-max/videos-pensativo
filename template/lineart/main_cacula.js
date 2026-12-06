// ===== O caçula que ninguém leva a sério (hipotético "você") =====
const CAM=[
 [0,0,560,1.08,0],[0.3,0,560,1.0,5.0],
 [5.3,1500,560,1,.7],
 [16.95,3000,560,1,.7],
 [25.85,4500,560,1,.7],
 [35.55,6000,560,1,.7],
 [43.25,7500,560,1,.7],
 [53.4,9000,560,1,.7],[54.0,9000,580,1.06,3.5],
 [57.3,10500,560,1,.7],[58.0,10500,560,1.03,8],
];
const PUNCH=[[2.16,.05],[2.88,.05],[5.5,.04],[8.78,.04],[9.66,.06],[11.54,.05],[12.64,.06],[17.88,.05],[20.16,.05],[23.16,.04],[24.26,.04],[27.6,.05],[28.76,.07],[31.14,.06],[34.38,.06],[36.38,.05],[37.9,.06],[39.04,.05],[41.74,.07],[44.22,.05],[46.78,.05],[49.56,.05],[51.92,.08],[56.06,.04],[58.52,.04],[62.6,.06]];
const SHAKE=[[9.66,.5,3],[33.9,.6,2.5]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.0,'PENSA COMIGO...'],[1.18,'E SE VOCÊ FOSSE O CAÇULA','QUE NINGUÉM LEVA A SÉRIO?',2.66],
 [5.5,'CEIA DE NATAL'],[6.9,'VOCÊ CONTA QUE QUER','ABRIR O SEU NEGÓCIO',7.8],[9.66,'A MESA INTEIRA RI'],[11.54,'SEU TIO DIZ:'],[14.48,'SEU IRMÃO MAIS VELHO','SÓ BALANÇA A CABEÇA',15.44],
 [17.18,'NINGUÉM ESPERA','NADA DE VOCÊ',18.28],[19.52,'ENTÃO VOCÊ NÃO TEM','NADA A PERDER',20.44],[21.64,'NO DIA SEGUINTE...'],[22.6,'VOCÊ PEGA O CELULAR','E GRAVA VÍDEOS PRAS LOJAS',24.1],
 [25.98,'PRIMEIRO CLIENTE:','A PADARIA DA ESQUINA',27.5],[30.24,'EM 1 MÊS','10 LOJAS',30.8],[32.48,'EM 6 MESES','O CELULAR NÃO PARA',33.66],
 [35.76,'VOCÊ ALUGA UMA SALINHA'],[37.04,'CONTRATA SEU MELHOR AMIGO'],[38.6,'E COMPRA UMA CÂMERA','DE VERDADE',39.4],[40.54,'NUMA SEGUNDA-FEIRA...'],[41.64,'UMA MARCA GRANDE','TE LIGA',42.4],
 [43.44,'AÍ CHEGA O NATAL DE NOVO'],[45.44,'A MESMA MESA','O MESMO TIO',46.7],[48.1,'SÓ QUE AGORA','É ELE QUE TE CHAMA',48.9],[50.82,'E PERGUNTA SE VOCÊ TEM','UMA VAGA PRO FILHO DELE',51.56],
 [53.6,'VOCÊ NEM PRECISA','CONTAR NADA',54.26],[56.06,'TODO MUNDO JÁ SABE'],
 [57.58,'COMPLETA AÍ NOS COMENTÁRIOS:'],[61.74,'E ME SEGUE','PRA MAIS HISTÓRIAS ASSIM',62.2],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
// A: the youngest nobody takes seriously; spotlight on the older brother
function sA(t){const X=0;let h=floor(X);
  h+=N(X+60,FY,1,ap(t,.3)[0],cone(.9));
  h+=N(X+60,FY,1,ap(t,.4)[0],fig(t,{s:1.1,medal:true}))+N(X+230,FY,1,ap(t,.6)[0],fig(t,{stache:true,ph:1}));
  h+=N(X-230,FY,1,ap(t,1.2)[0],fig(t,{s:.75,dim:t>2.88?.45:.2,ph:2}));
  if(t>2.16){const [o,s]=ap(t,2.16);h+=G(X-230,580,s,o,pillC('CAÇULA',GOLD,{size:22}))}
  if(t>2.88){const [o,s]=ap(t,2.88);const tr=Math.sin(t*30)*1.5;h+=G(X-150+tr,430,s,o,dpillC('NINGUÉM LEVA A SÉRIO',RED,20))}
  if(t>.8){h+=G(X+60,520,ap(t,.8)[1]*.9,ap(t,.8)[0],pillC('O ORGULHO',W,{size:16}))}
  return h}
// B: Christmas dinner: you tell your plan → everyone laughs → uncle: get a real job → older brother shakes his head
function sB(t){const X=1500;let h=floor(X);
  h+=G(X+310,FY,1,ap(t,5.5)[0],xtree(t,seg(t,5.5,6.5),.85));
  const laugh=t>9.66&&t<11.6?Math.abs(Math.sin(t*14))*8:0;
  const hx=t>14.48&&t<16.6?Math.sin((t-14.48)*14)*12*(1-seg(t,16.0,16.6)):0;
  h+=N(X-110,FY-laugh,1,ap(t,5.7)[0],fig(t,{medal:true,hx}))+N(X+90,FY-laugh*.8,1,ap(t,5.8)[0],fig(t,{stache:true,ph:1}));
  h+=G(X-20,FY,1,ap(t,5.5)[0],table(t,seg(t,5.6,6.4),440));
  h+=N(X-330,FY,1,ap(t,5.4)[0],fig(t,{s:.8,dim:t>9.66?.35:0,ph:2}));
  if(t>6.9&&t<9.7){const [o,s]=ap(t,6.9,9.4);h+=G(X-250,440,s,o,balloon(seg(t,6.9,7.4),'QUERO ABRIR','MEU NEGÓCIO!',{dir:-1}))}
  if(t>9.66&&t<11.6){[[X-110,0],[X+90,.15],[X+290,.3]].forEach(([x,d],i)=>{const [o,s]=ap(t,9.66+d,11.3);h+=G(x+Math.sin(t*20+i)*3,i==2?430:420,s,o,T(0,0,'KKKK',30,{w:900,ls:2,col:GOLD}))})}
  if(t>11.54&&t<14.5){const [o,s]=ap(t,11.54,14.2);h+=G(X+150,430,s,o,balloon(seg(t,11.54,12.1),'ARRUMA UM EMPREGO','DE VERDADE!',{dir:-1,size:20}))}
  if(t>14.48&&t<16.9){const [o,s]=ap(t,14.9,16.6);h+=G(X-110,450,s,o,pillC('NÃO, NÃO...',W,{size:18}))}
  return h}
// C: nobody expects anything → nothing to lose → next day: phone, recording videos for local shops
function sC(t){const X=3000;let h=floor(X);
  h+=N(X-320,FY,1,ap(t,17.0)[0],fig(t,{s:.85,ph:2}));
  if(t>17.18&&t<21.7){const [o]=ap(t,17.18,21.4);const v=.02+.02*Math.sin(t*9);h+=G(X+120,FY-120,1,o,gauge(t,seg(t,17.18,17.9),v))}
  if(t>19.52&&t<21.7){const [o,s]=ap(t,19.52,21.4);h+=G(X+120,440,s,o,pillC('NADA A PERDER',GREEN,{size:24}))}
  if(t>21.64){const [o,s]=ap(t,21.64,23.0);h+=G(X-320,500,s,o,I.pill('DIA SEGUINTE',{size:18}))}
  if(t>22.76){const [o,s]=ap(t,22.76);h+=G(X-215,620,s*.8,o,`<g transform="rotate(-8)">${recPhone(t,seg(t,22.76,23.3),t>24.26?1:0)}</g>`)}
  [[X+20,RED,25.14],[X+175,BLUE,25.3],[X+330,GREEN,25.46]].forEach(([x,c,st])=>{if(t>st){const [o,s]=ap(t,st);h+=G(x,FY,.8*s,o,shop(t,seg(t,st,st+.4),c))}});
  if(t>24.26){const [o]=ap(t,24.26);h+=N(X+60,560,1,o*.6,`<path d="M-200 30 L120 -40 M-200 30 L120 100" stroke="${W}" stroke-width="2" stroke-dasharray="6 8" opacity=".5"/>`)}
  return h}
// D: first client = bakery, R$ 50 → 10 shops in a month → in 6 months the phone doesn't stop
function sD(t){const X=4500;let h=floor(X);
  h+=N(X-320,FY,1,ap(t,25.9)[0],fig(t,{s:.85,ph:2}));
  if(t>26.48&&t<30.5){const [o,s]=ap(t,26.48,30.2);h+=G(X+150,FY,1.2*s,o,shop(t,seg(t,26.48,27.1),GOLD,t>27.6?'PADARIA':'',t>27.6?bread():''))}
  if(t>28.76&&t<31.0){const q=eio(seg(t,29.2,30.0));const x=lerp(X+150,X-320,q),y=lerp(560,FY-230,q)-Math.sin(q*Math.PI)*120;const [o,s]=ap(t,28.76,30.6);h+=G(x,y,s,o,note(1,GREEN,'R$ 50'))}
  if(t>30.24&&t<32.6){const [o]=ap(t,30.24,32.3);for(let i=0;i<10;i++){const st=30.4+i*.08;if(t<st)continue;const c=i%5,r=Math.floor(i/5);const cols=[RED,BLUE,GREEN,GOLD,RED];h+=G(X+20+c*80,FY-150+r*150,.42*ap(t,st)[1],o,shop(t,1,cols[(i+r)%5]))}
    if(t>31.14){const [o2,s2]=ap(t,31.14,32.3);h+=G(X+180,420,s2,o2,pillC('10 LOJAS',GOLD,{size:24}))}}
  if(t>32.48){const [o,s]=ap(t,32.48);h+=G(X-320,500,s,o,I.pill('6 MESES',{size:20}));
    if(t>33.66){const [o2,s2]=ap(t,33.66);const b=Math.min(99,Math.round(99*ease(seg(t,33.7,35.2))));h+=G(X+130,560,s2*1.2,o2,ringPhone(t,1,1,'+'+b))}}
  return h}
// E: rent a small room → hire your best friend → buy a real camera → Monday: a big brand calls
function sE(t){const X=6000;let h=floor(X);
  const rd=t>41.5?.35:0;
  h+=N(X,FY,1,ap(t,35.98)[0]*(1-rd),room(t,seg(t,35.98,36.8),t>36.9&&t<38.0?ease(seg(t,36.9,37.2))*(1-seg(t,37.7,38.0)):0));
  h+=N(X-200,FY,1,ap(t,35.7)[0],fig(t,{s:.85,ph:2}));
  if(t>37.04){const q=ease(seg(t,37.1,37.8));h+=N(lerp(X+170,X-70,q),FY,1,ap(t,37.04)[0],fig(t,{s:.82,col:'#E6E6E6',ph:4}));if(t>37.9)h+=N(X-135,FY-120,1,1-seg(t,38.4,38.9),sparkle(t,1,40))}
  if(t>38.6){const [o,s]=ap(t,38.6);h+=G(X+60,FY,s,o*(1-rd),camTripod(t,seg(t,38.6,39.3)))}
  if(t>40.54){const [o,s]=ap(t,40.54);h+=G(X-200,480,s,o,I.pill('SEGUNDA-FEIRA',{size:18}))}
  if(t>41.64){const [o,s]=ap(t,41.64);h+=G(X+170,560,s*.78,o,callScreen(t,seg(t,41.64,42.2)))+N(X+170,560,1,o,sparkle(t,1-seg(t,42.6,43.2),220))}
  return h}
// F: Christmas again: same table, same uncle → he calls you to a corner → asks for a job for his son
function sF(t){const X=7500;let h=floor(X);
  h+=G(X+310,FY,1,ap(t,43.4)[0],xtree(t,seg(t,43.4,44.2),.85));
  if(t>43.6){const [o,s]=ap(t,43.6);h+=G(X+310,450,s,o,pillC('1 ANO DEPOIS',GOLD,{size:18}))}
  h+=N(X-110,FY,1,ap(t,43.6)[0],fig(t,{medal:true}));
  const w=eio(seg(t,48.3,49.4));const tx=lerp(X+90,X-235,w);
  if(w<.5)h+=N(tx,FY,1,ap(t,43.7)[0],fig(t,{stache:true,ph:1}));
  h+=G(X-20,FY,1,ap(t,43.5)[0],table(t,seg(t,43.5,44.3),440));
  if(w>=.5)h+=N(tx,FY,1,1,fig(t,{stache:true,ph:1}));
  if(t>46.7&&t<48.3){h+=G(X+90,FY-260,1,ap(t,46.7,48.0)[0],`<path d="M0 -24 L0 16 M-14 4 L0 18 L14 4" stroke="${GOLD}" stroke-width="5" fill="none" stroke-linecap="round"/>`)}
  h+=N(X-330,FY,1,ap(t,43.3)[0],person(0,0,t,{s:.9,ring:.9}));
  if(t>50.82){const [o,s]=ap(t,50.82);h+=G(X-170,410,s,o,balloon(seg(t,50.82,51.4),'TEM UMA VAGA','PRO MEU FILHO?',{col:GOLD,dir:-1}))}
  return h}
// G (calm): spotlight on you; everyone around lights up — they already know
function sG(t){const X=9000;let h=floor(X);
  h+=N(X,FY,1,ap(t,53.6)[0],cone(.95,190));
  h+=person(X,FY,t,{op:ap(t,53.5)[0],ring:.9});
  [[-330,0],[-200,.2],[200,.4],[330,.6]].forEach(([dx,d],i)=>{const lit=seg(t,56.06+d,56.5+d);const col=lit>.5?GOLD:'#9A9A9A';h+=N(X+dx,FY,1,ap(t,53.8+d*.5)[0],fig(t,{s:.62,col,dim:lit>.5?0:.4,ph:i}));
    if(lit>0)h+=N(X+dx,FY-140,1,lit*(1-seg(t,57.0,57.4)),sparkle(t,1,30))});
  return h}
// H: complete the sentence + follow
function sH(t){const X=10500;let h=floor(X);
  h+=N(X-330,FY,1,ap(t,57.4)[0],fig(t,{s:.85,ph:2}));
  const up=eio(seg(t,61.74,62.3));
  if(t>58.4){const [o,s]=ap(t,58.4);const by=lerp(520,450,up),bs=lerp(1,.82,up);
    let inner=PC('M-250 -110 L250 -110 L250 110 L-250 110 Z',seg(t,58.4,58.9),5,GOLD);
    inner+=T(0,-48,'NO PRÓXIMO NATAL,',26,{w:900,ls:2,filt:''});if(t>59.76)inner+=T(0,0,'EU VOU CHEGAR',26,{w:900,ls:2,filt:''});if(t>60.14)inner+=T(-30,48,'CONTANDO QUE',26,{w:900,ls:2,filt:''})+`<rect x="${(T?150:150)}" y="28" width="16" height="30" fill="${GOLD}" opacity="${Math.sin(t*7)>0?1:0}"/>`;
    h+=G(X+110,by,s*bs,o,inner)}
  if(t>60.72&&t<62.0){const [o,s]=ap(t,60.72,61.7);h+=G(X-330,520,s,o,comment(seg(t,60.72,61.1)))}
  if(t>61.74){const cl=t>62.6;const [o3,s3]=ap(t,61.74);const pul=cl?1+.06*Math.sin((t-62.6)*8)*Math.exp(-(t-62.6)*2):1;
    h+=G(X+110,680,s3*pul,o3,`<rect x="-150" y="-36" width="300" height="72" rx="36" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/>`+T(0,9,cl?'SEGUINDO ✓':'SEGUIR',26,{w:900,ls:4,filt:'',col:cl?'#050505':W}));
    if(cl)h+=G(X+110,680,1,1-seg(t,63.4,64.2),sparkle(t,1,180))}
  return h}
const SCENES=[[sA,0,6.2],[sB,4.6,17.8],[sC,16.3,26.7],[sD,25.2,36.4],[sE,34.9,44.1],[sF,42.6,54.3],[sG,52.7,58.2],[sH,56.6,99]];
const TOTAL=66.0;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(.25, ease(seg(t,53.4,53.9))*(1-ease(seg(t,57.2,57.7)))*.6);
  const flash=(t>28.76&&t<29.05?(1-seg(t,28.76,29.05))*.1:0)+(t>41.74&&t<42.05?(1-seg(t,41.74,42.05))*.1:0)+(t>51.92&&t<52.2?(1-seg(t,51.92,52.2))*.1:0);
  document.getElementById('s').innerHTML=`
  <defs>
   <filter id="fP" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="fD" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="tg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <radialGradient id="spot" cx=".5" cy=".48" r=".55"><stop offset="0" stop-color="#2a2a2a"/><stop offset=".55" stop-color="#121212"/><stop offset="1" stop-color="#050505"/></radialGradient>
   <radialGradient id="vig" cx=".5" cy=".5" r=".7"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
   <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/></linearGradient>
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
 [0.3,'spotlight',.5],[1.2,'pop',.4],[2.16,'pop',.5],[2.88,'error',.4],
 [5.3,'whoosh',.4],[5.5,'shopbell',.4],[5.6,'chairmove',.3],[6.9,'pop',.4],[9.66,'crowd',.45],[11.54,'pop',.5],[12.64,'thud',.4],[14.48,'swirl',.3],[14.9,'pop',.3],
 [16.95,'whoosh',.4],[17.18,'pop',.4],[17.9,'ticks',.3],[19.52,'ding',.5],[21.64,'pop',.4],[22.76,'pickup',.5],[24.26,'beep',.5],[25.14,'pop',.4],[25.3,'pop',.4],[25.46,'pop',.4],
 [25.85,'whoosh',.4],[26.48,'shopbell',.5],[27.6,'pop',.4],[28.76,'notefl',.6],[29.9,'chaching',.8],[30.4,'pop',.3],[30.7,'pop',.3],[31.0,'pop',.3],[31.14,'ding',.5],[32.48,'pop',.4],[33.66,'ring',.6],[34.4,'notif',.5],
 [35.55,'whoosh',.4],[35.98,'marker',.4],[36.9,'door',.5],[37.1,'steps',.4],[37.9,'snap',.5],[38.6,'click',.8],[40.54,'pop',.4],[41.64,'ring',.6],[41.74,'sparkle',.5],
 [43.25,'whoosh',.4],[43.5,'shopbell',.4],[44.22,'pop',.3],[46.7,'pop',.4],[48.3,'steps',.5],[50.82,'pop',.5],[51.92,'smallwin',.6],
 [53.4,'spotlight',.5],[56.06,'sparkle',.4],[56.3,'sparkle',.3],
 [57.3,'whoosh',.4],[58.4,'pop',.5],[58.6,'typing',.4],[60.72,'pop',.4],[61.74,'pop',.6],[62.6,'click',1.2],[62.66,'smallwin',.8],
];
