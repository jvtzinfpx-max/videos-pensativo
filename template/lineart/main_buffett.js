const CAM=[
 [0,0,560,1.1,0],[0.3,0,560,1.0,4.0],
 [9.8,1500,560,1,.7],
 [20.7,3000,560,1,.7],
 [34.7,4500,560,1,.7],
 [50.0,6000,560,1,.7],
 [59.5,7500,560,1,.7],[60.2,7500,560,1.05,4.0],
 [69.7,9000,560,1,.7],
 [74.5,10500,560,1,.7],[75.5,10500,575,1.04,2.0],
];
const PUNCH=[[4.88,.06],[11.28,.05],[24.0,.05],[27.8,.05],[33.12,.05],[39.44,.05],[42.64,.04],[48.64,.07],[54.64,.05],[58.8,.06],[62.4,.07],[69.04,.05],[72.12,.05],[79.6,.04],[79.84,.04],[80.6,.05]];
const SHAKE=[[48.64,.4,4],[58.8,.35,4]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.08,'PENSA COMIGO...'],[1.28,'E SE VOCÊ TIVESSE A VIDA','DO HOMEM QUE MORREU NESTA SEMANA',2.8],[4.48,'COM 160 BILHÕES','DE DÓLARES',6.6],[7.8,'E NUNCA SAIU','DA MESMA CASA',8.72],
 [10.06,'ELE SE CHAMAVA','WARREN BUFFETT',10.88],[12.16,'MORREU AOS 96 ANOS','NOS ESTADOS UNIDOS',14.0],[15.32,'E A HISTÓRIA COMEÇA','COM VOCÊ CRIANÇA',16.48],[17.8,'VENDENDO CHICLETE E COCA-COLA','DE PORTA EM PORTA',19.6],
 [20.96,'AOS 11 ANOS'],[21.97,'VOCÊ COMPRA','SUA PRIMEIRA AÇÃO',22.88],[24.0,'3 AÇÕES','DE UMA EMPRESA DE PETRÓLEO',24.88],[26.28,'AOS 13'],[27.16,'JÁ DECLARA','IMPOSTO',27.76],[28.8,'ENTREGA JORNAL','ÀS 6 DA MANHÃ',30.08],[32.04,'E JÁ JUNTOU','QUASE 10 MIL DÓLARES',33.0],
 [34.86,'EM 1965'],[36.84,'VOCÊ COMPRA','UMA FÁBRICA DE TECIDO QUEBRADA',37.6],[39.44,'BERKSHIRE HATHAWAY'],[40.88,'E TRANSFORMA ELA','NUMA GIGANTE',41.9],[42.64,'DE SEGUROS, TRENS','E ENERGIA',43.4],[45.08,'QUEM COLOCOU 100 DÓLARES','COM VOCÊ NAQUELE ANO',46.48],[47.8,'CHEGOU A TER','UNS 7 MILHÕES',48.64],
 [50.3,'MAS OLHA QUE ESTRANHO'],[51.48,'EM 1958','VOCÊ COMPRA UMA CASA',53.44],[54.64,'DE 31 MIL DÓLARES'],[56.44,'E MORA NELA','ATÉ O FIM DA VIDA',57.2],[58.64,'SEM MANSÃO'],
 [59.68,'E AQUI VEM A PARTE','QUE QUASE NINGUÉM SABE',60.64],[62.4,'99% DESSE DINHEIRO','CHEGOU DEPOIS DOS 50 ANOS',64.56],[67.0,'O SEGREDO','NÃO FOI PRESSA',67.57],[68.76,'FOI TEMPO.'],
 [69.9,'NO FINAL...'],[70.68,'VOCÊ PROMETE DOAR','MAIS DE 99% DE TUDO',71.6],
 [74.76,'ENTÃO ME DIZ...'],[75.6,'VOCÊ IA QUERER ESSA VIDA?','BILIONÁRIO EM CASA SIMPLES',77.2],[79.6,'SIM OU NÃO?'],[80.52,'ME SEGUE','PRA MAIS HISTÓRIAS ASSIM',80.9],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
// A: the man with 160 billion who never left the same house
function sA(t){const X=0;let h=floor(X);
  h+=G(X-170,FY,1,ap(t,.1)[0],simpleHouse(t,seg(t,.1,1.2),t>8.0?ease(seg(t,8.0,8.6)):0));
  h+=person(X+250,FY,t,{op:ap(t,.4)[0],dollars:t>4.88?ease(seg(t,4.88,5.6)):0});
  if(t>4.88){const [o,s]=ap(t,4.88);const v=Math.round(160*ease(seg(t,4.88,6.4)));h+=G(X+40,440,s,o,T(0,0,'US$ '+v+' BILHÕES',44,{w:900,ls:2,col:GOLD,filt:''}))}
  if(t>9.04){const [o,s]=ap(t,9.04);h+=G(X-170,830,s,o,I.pill('MESMA CASA',{size:18}))}
  return h}
// B: Warren Buffett, 96 — child selling gum and soda door to door
function sB(t){const X=1500;let h=floor(X);
  if(t<16.4){const [o,s]=ap(t,10.1,16.1);h+=G(X,470,s*1.35,o,signB(1,'WARREN BUFFETT').replace(/stroke="#F2B53A"/,'stroke="#FFFFFF"').replace(/fill="#F2B53A" letter/,'fill="#FFFFFF" letter'));
    if(t>12.2){const [o2]=ap(t,12.2,16.1);h+=G(X,600,1,o2,ageRibbon(seg(t,12.2,12.9)))+G(X,650,1,o2*seg(t,13.0,13.4),T(0,0,'96 ANOS',22,{w:900,ls:4,filt:''}))}
    h+=person(X+330,FY,t,{op:ap(t,10.0,16.1)[0]*.9})}
  if(t>15.9){const doors=[-260,0,260];const cx=lerp(X-480,X+380,eio(seg(t,17.6,20.6)));
    doors.forEach((dx,i)=>{const near=1-clamp(Math.abs(cx-(X+dx))/120);h+=G(X+dx,FY,1,ap(t,16.0+i*.15)[0],doorK(seg(t,16.0+i*.15,16.6+i*.15),near))});
    const [o]=ap(t,16.6);h+=person(cx,FY,t,{op:o,s:.6})+G(cx,FY-128,1,o*seg(t,17.8,18.2),tray(t,1))}
  return h}
// C: age 11 first stock, 13 taxes, newspapers at 6 am, savings jar
function sC(t){const X=3000;let h=floor(X);
  if(t<26.2){const [o]=ap(t,20.9,26.0);h+=person(X-260,FY,t,{op:o,s:.7})+G(X-260,560,ap(t,20.96,26.0)[1],o,pillC('11 ANOS',GOLD,{size:20}));
    for(let i=0;i<3;i++){const st=24.0+i*.22;if(t>st){const [o2,s2]=ap(t,st,26.0);h+=G(X+120+(i-1)*70,580+(i-1)*-10,s2,o2,`<g transform="rotate(${(i-1)*12})">${stockCert(seg(t,st,st+.4))}</g>`)}}
    if(t>22.4&&t<24){const [o3,s3]=ap(t,22.4,23.8);h+=G(X+120,580,s3,o3,stockCert(seg(t,22.4,22.9)))}}
  if(t>26.2&&t<28.8){const [o]=ap(t,26.2,28.6);h+=person(X-260,FY,t,{op:o,s:.8})+G(X-260,540,ap(t,26.28,28.6)[1],o,pillC('13 ANOS',GOLD,{size:20}))+G(X+130,620,ap(t,26.6,28.6)[1],o,taxForm(seg(t,26.6,27.1),seg(t,27.76,28.1)))}
  if(t>28.7&&t<32.1){const bx=lerp(X-420,X+380,eio(seg(t,28.8,31.9)));const o=ap(t,28.7,31.9)[0];h+=G(bx,FY,1,o,bike(t,1,t*8))+person(bx+5,FY-80,t,{op:o,s:.55});
    for(let i=0;i<3;i++){const tt=29.4+i*.8;if(t>tt&&t<tt+.9){const q=seg(t,tt,tt+.8);const x0=lerp(X-420,X+380,eio(seg(tt,28.8,31.9)));h+=G(x0+lerp(70,40,q),FY-130+lerp(0,110,q)-Math.sin(q*Math.PI)*80,1,1,newspaper(t,i))}}
    if(t>30.08){const [o2,s2]=ap(t,30.08,31.9);h+=G(X+330,440,s2,o2,pillC('6:00',GOLD,{size:22}))}}
  if(t>32.0){const [o]=ap(t,32.0);const lv=ease(seg(t,32.3,33.9));h+=person(X-200,FY,t,{op:o,s:.8})+G(X+150,FY,1,o,jar(seg(t,32.0,32.5),lv));
    if(t>33.12){const [o2,s2]=ap(t,33.12);h+=G(X+150,560,s2,o2,pillC('US$ '+fmt(Math.round(9800*ease(seg(t,33.12,34.0)))),GREEN,{size:22}))}}
  return h}
// D: 1965 broken textile factory → Berkshire → insurance, trains, energy; $100 → $7 million
function sD(t){const X=4500;let h=floor(X);
  if(t<41.2){const [o,s]=ap(t,34.8,40.9);h+=G(X+60,FY,.9,o,factory(t,seg(t,36.8,37.8),1,1));h+=person(X-320,FY,t,{op:o,s:.85});
    h+=G(X-320,560,ap(t,34.86,40.9)[1],o,pillC('1965',GOLD,{size:22}));
    if(t>39.44&&t<40.9){const [o2,s2]=ap(t,39.44,41.5);h+=G(X+60,450,s2,o2,signB(1))}}
  if(t>40.9&&t<45.1){const [o]=ap(t,40.9,44.9);h+=G(X+60,450,1,t<41.3?1:o,signB(1));
    const it=[[X-270,42.64,shieldI(1),'SEGUROS'],[X,43.4,trainI(t,1),'TRENS'],[X+270,43.92,boltI(1),'ENERGIA']];
    it.forEach(([x,st,ic,lb])=>{if(t>st){const [o2,s2]=ap(t,st,44.9);h+=G(x,630,s2,o2,ic)+G(x,730,1,o2,T(0,0,lb,16,{w:800,ls:5,filt:''}))}});
    if(t<42.64)h+=G(X,640,ap(t,40.9,42.5)[1],ap(t,40.9,42.5)[0],sparkle(t,1,90))}
  if(t>45.0){const [o]=ap(t,45.0);h+=person(X-250,FY,t,{op:o,dollars:t>48.64?.8:0});
    if(t>45.76){const [o2,s2]=ap(t,45.76);h+=G(X-250,520,s2,o2,pillC('US$ 100',W,{size:20}))}
    h+=G(X+170,FY,1,ap(t,46.4)[0],growBar(t,ease(seg(t,47.8,48.9))))+(t>48.64?G(X+170,500,1,1-seg(t,49.4,50),sparkle(t,1,90,GREEN)):'')}
  return h}
// E: 1958 house for $31,500 — lives there his whole life — no mansion
function sE(t){const X=6000;let h=floor(X);
  h+=G(X-220,FY,1,ap(t,50.2)[0],simpleHouse(t,seg(t,51.5,52.6)));
  h+=person(X+110,FY,t,{op:ap(t,50.2)[0],s:.85});
  if(t>51.6&&t<54.5){const [o,s]=ap(t,51.6,54.3);h+=G(X+260,450,s,o,pillC('1958',GOLD,{size:22}))}
  if(t>54.64&&t<58.5){const [o,s]=ap(t,54.64,58.3);h+=G(X+250,450,s,o,priceTag(seg(t,54.64,55.1)))}
  if(t>56.44&&t<58.6){const [o,s]=ap(t,56.44,58.4);const y=Math.round(lerp(1958,2026,ease(seg(t,56.6,58.0))));h+=G(X-220,880,s,o,T(0,0,String(y),34,{w:900,ls:4,col:GOLD,filt:''}))}
  if(t>58.64){const [o,s]=ap(t,58.64);h+=G(X+340,FY,.5*s,o*.9,mansionD(1))+G(X+340,600,s,o,xRed(1.3))}
  return h}
// F: 99% of the money came after 50 — not hurry, time
function sF(t){const X=7500;let h='';
  if(t<67.0){const [o]=ap(t,59.7,66.8);h+=G(X,720,1,o,wealthChart(t,ease(seg(t,60.0,62.3)),ease(seg(t,62.4,63.4))));
    if(t>63.04){const [o2,s2]=ap(t,63.04,66.8);h+=G(X+40,470,s2,o2,T(0,0,'99%',70,{w:900,ls:2,col:GOLD,filt:''}))}
    if(t>65.68){const [o3,s3]=ap(t,65.68,66.8);h+=G(X-200,470,s3,o3,pillC('DEPOIS DOS 50',GOLD,{size:18}))}}
  if(t>67.0){h+=floor(X);h+=person(X,FY,t,{op:ap(t,67.0)[0],ring:t>69.04?.7:0});
    if(t>67.92){const [o,s]=ap(t,67.92);h+=G(X-260,560,s,o,I.pill('PRESSA',{size:22}))+G(X-260,490,s,o,xRed(1))}
    if(t>69.04){const [o,s]=ap(t,69.04);h+=G(X+260,560,s,o,pillC('TEMPO',GOLD,{size:22}))+G(X+260,490,s,o,checkG(1))}}
  return h}
// G: promises to give away 99%
function sG(t){const X=9000;let h=floor(X);
  const [o,s]=ap(t,70.0);h+=G(X,500,s*1.4,o,bagG(seg(t,70.0,70.6),'99%'));
  for(let i=0;i<5;i++){const x=X-400+i*200;h+=person(x,FY,t,{op:ap(t,71.0+i*.12)[0],s:.6,ph:i});
    const st=71.4+i*.25;if(t>st){const q=ease(seg(t,st,st+1.0));h+=G(lerp(X,x,q),lerp(540,FY-150,q),1,1,heart(1.3))}}
  return h}
// H: would you want this life? yes/no + follow
function sH(t){const X=10500;let h=floor(X);
  const sp=ease(seg(t,74.6,75.4));if(sp>0)h+=`<path d="M${X+170} 360 L${X+290} ${FY} L${X+50} ${FY} Z" fill="url(#cone)" opacity="${sp.toFixed(2)}"/>`;
  h+=G(X-200,FY,1,ap(t,74.6)[0],simpleHouse(t,1,1));
  h+=person(X+170,FY,t,{op:ap(t,74.7)[0],dollars:t>77.2?.7:0});
  if(t>79.6&&t<80.6){const [o,s]=ap(t,79.6,80.4);h+=G(X-230,470,s,o,pillC('SIM',GREEN,{size:26}))}
  if(t>79.84&&t<80.6){const [o,s]=ap(t,79.84,80.4);h+=G(X+230,470,s,o,pillC('NÃO',RED,{size:26}))}
  if(t>80.6){const cl=t>81.4;const [o3,s3]=ap(t,80.6);const pul=cl?1+.06*Math.sin((t-81.4)*8)*Math.exp(-(t-81.4)*2):1;
    h+=G(X,450,s3*pul,o3,`<rect x="-150" y="-34" width="300" height="68" rx="34" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><path d="M-118 0 L-94 0 M-106 -12 L-106 12" stroke="${cl?'#050505':W}" stroke-width="5" stroke-linecap="round"/>`+T(14,9,cl?'SEGUINDO':'SEGUIR',24,{w:900,ls:4,filt:'',col:cl?'#050505':W}))}
  return h}
const SCENES=[[sA,0,10.6],[sB,9.0,21.5],[sC,19.9,35.5],[sD,33.9,50.8],[sE,49.2,60.3],[sF,58.7,70.5],[sG,68.9,75.3],[sH,73.7,99]];
const TOTAL=83.6;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(.25, ease(seg(t,59.5,60.0))*(1-ease(seg(t,69.5,69.9)))*.6, ease(seg(t,74.6,75.4))*.45);
  const flash=(t>4.88&&t<5.2?(1-seg(t,4.88,5.2))*.1:0)+(t>48.64&&t<49.0?(1-seg(t,48.64,49.0))*.12:0)+(t>62.4&&t<62.8?(1-seg(t,62.4,62.8))*.12:0);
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
 [0.1,'pop',.4],[0.3,'door',.4],[4.88,'chaching',.9],[5.0,'coinstream',.4],[8.0,'switch',.5],[9.04,'pop',.6],
 [9.8,'whoosh',.5],[10.1,'stamp',.6],[12.2,'pop',.5],[13.0,'clock',.4],[16.0,'pop',.5],[17.8,'steps',.5],[18.4,'door',.5],[19.3,'door',.5],[20.0,'door',.4],
 [20.7,'whoosh',.5],[20.96,'pop',.6],[22.4,'paper',.6],[24.0,'paper',.5],[24.22,'paper',.5],[24.44,'paper',.5],[26.28,'pop',.6],[26.6,'paper',.5],[27.76,'stamp',.8],[28.8,'pulley',.4],[29.4,'throwswoosh',.5],[30.2,'throwswoosh',.5],[31.0,'throwswoosh',.5],[30.08,'ding',.4],[32.3,'coinstream',.6],[33.12,'chaching',.7],
 [34.7,'whoosh',.5],[34.86,'pop',.6],[36.84,'creak',.6],[37.6,'crumble',.4],[39.44,'stamp',.7],[40.9,'riser',.4],[42.64,'shield',.6],[43.4,'pop',.6],[43.6,'ding',.3],[43.92,'switch',.6],[45.76,'coin',.7],[47.8,'riser2',.5],[48.64,'chaching',1.0],
 [50.0,'whoosh',.5],[51.5,'pop',.5],[54.64,'register',.7],[56.6,'timelapse',.5],[58.64,'error',.7],
 [59.5,'whoosh',.4],[59.7,'heartbeat',.5],[60.0,'marker',.5],[62.4,'riser2',.4],[63.04,'ding',.8],[65.68,'pop',.5],[67.0,'pop',.4],[67.92,'error',.6],[69.04,'smallwin',.8],
 [69.7,'whoosh',.5],[70.0,'coinbag',.7],[71.4,'sparkle',.5],[71.65,'pop',.4],[71.9,'pop',.4],[72.15,'pop',.4],[72.4,'pop',.4],[72.65,'pop',.4],
 [74.5,'whoosh',.4],[74.6,'spotlight',.6],[79.6,'pop',.8],[79.84,'pop',.8],[80.6,'pop',.9],[81.4,'click',1.2],[81.46,'smallwin',.8],
];
