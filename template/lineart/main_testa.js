const CAM=[
 [0,0,560,1.08,0],[0.3,0,560,1.0,5.0],
 [7.28,1500,560,1,.7],
 [16.56,3000,560,1,.7],
 [29.28,4500,560,1,.7],
 [42.4,6000,560,1,.7],
 [47.9,7500,560,1,.7],
 [59.68,9000,560,1,.7],[60.4,9000,560,1.03,6.0],
];
const PUNCH=[[4.04,.05],[5.8,.04],[11.44,.07],[14.0,.04],[15.2,.05],[22.48,.06],[25.12,.06],[28.4,.08],[31.84,.06],[37.08,.06],[41.0,.06],[44.0,.04],[46.44,.08],[51.6,.08],[54.9,.04],[58.4,.05],[62.0,.05],[65.0,.05]];
const SHAKE=[[28.4,.4,4],[46.44,.35,3]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.07,'PENSA COMIGO...'],[1.36,'E SE TODO MUNDO ACORDASSE','COM UM NÚMERO NA TESTA...',2.4],[4.8,'MOSTRANDO QUANTO VALOR','A PESSOA TEM?',5.8],
 [7.4,'VOCÊ LEVANTA,','VAI ATÉ O ESPELHO...',8.4],[9.68,'E LÁ ESTÁ, BRILHANDO:','QUARENTA E DOIS',11.44],[13.0,'TENTA ESCONDER COM O BONÉ...','MAS O NÚMERO APARECE POR CIMA',14.64],
 [16.7,'NA RUA, TODO MUNDO','OLHA A TESTA DE TODO MUNDO',17.44],[19.96,'O MOÇO DA PADARIA','QUE SEMPRE TE DÁ BOM DIA',20.98],[23.32,'O VIZINHO','DO CARRO IMPORTADO',23.92],[25.96,'E AQUELE CHEFE','QUE GRITA COM TODO MUNDO...',26.4],
 [29.36,'AÍ VOCÊ PERCEBE:'],[30.83,'NÃO TEM NADA A VER','COM DINHEIRO',31.68],[32.8,'VOCÊ SEGURA O ELEVADOR','PRA UMA SENHORA',34.0],[38.2,'VOCÊ PAGA O LANCHE','DO AMIGO SEM GRANA',39.04],
 [42.4,'VOCÊ CHEGA EM CASA FELIZ'],[44.0,'CORRE PRO ESPELHO...','E LÁ CONTINUA: 42',45.16],
 [47.98,'AÍ SUA MÃE','ENTRA NO QUARTO',48.64],[49.68,'OLHA PRA VOCÊ E DIZ:'],
 [53.67,'O ESPELHO MOSTRA O NÚMERO','QUE VOCÊ ACHA QUE VALE',54.88],[57.0,'QUEM GOSTA DE VOCÊ...','ENXERGA OUTRO',58.4],
 [59.76,'ME FALA NOS COMENTÁRIOS:','QUE NÚMERO O SEU ESPELHO MOSTRARIA?',61.52],[64.28,'E ME SEGUE','PRA PRÓXIMA HISTÓRIA',64.84],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
const cnt=(t,a,b,v0,v1)=>Math.round(lerp(v0,v1,ease(seg(t,a,b))));
// A: hook — everyone wakes up with a number on the forehead
function sA(t){const X=0;let h=floor(X);
  const P=[[X-300,73,4.04,'hair'],[X,18,4.24,''],[X+300,55,4.44,'']];
  P.forEach(([x,n,st,acc],i)=>{const o=ap(t,.2+i*.3)[0];const wake=t>2.4?0:0;h+=fig(x,FY,t,{op:o,num:n,pop:t>st?seg(t,st,st+.4):0,acc,ph:i,shine:t>5.8?.6*ease(seg(t,5.8,6.2)):0})});
  if(t>2.4&&t<3.4){const [o,s]=ap(t,2.4,3.2);h+=G(X,470,s,o,T(0,0,'?',60,{w:900,ls:0,col:GOLD}))}
  return h}
// B: mirror shows 42; cap can't hide it
function sB(t){const X=1500;let h=floor(X);
  const num=t>11.44?42:undefined,pop=t>11.44?seg(t,11.44,11.84):0;const capY=t>13.4?seg(t,13.4,14.0):0;const up=t>15.2;const shine=t>11.44&&t<13.0?.8:0;
  h+=fig(X-230,FY,t,{op:ap(t,7.4)[0],num,pop,capY:capY>0?capY:undefined,numUp:up,shine});
  const [mo]=ap(t,7.6);
  const refl=fig(0,-70,t,{s:.62,raw:1,num,pop,capY:capY>0?capY:undefined,numUp:up});
  h+=G(X+200,FY,1.2,mo,mirror(seg(t,7.6,8.4),refl,t>11.44?ease(seg(t,11.44,11.8))*(1-seg(t,12.6,13.0)):0));
  if(t>15.2){const [o,s]=ap(t,15.2);h+=G(X-230,FY+50,s,o,pillC('NÃO DÁ PRA ESCONDER',GOLD,{size:18}))}
  return h}
// C: street — everyone looks at foreheads; baker 90, neighbor 11, boss 3
function sC(t){const X=3000;let h=floor(X);
  h+=fig(X-380,FY,t,{op:ap(t,16.6)[0],num:42});
  if(t<20.1){const W3=[[X-60,64,''],[X+130,27,'bun'],[X+320,81,'hair']];W3.forEach(([x,n,acc],i)=>{const [o]=ap(t,17.3+i*.2,19.7);const sl=(1-ease(seg(t,17.3+i*.2,17.9+i*.2)))*200;h+=fig(x+sl,FY,t,{s:.75,op:o,num:n,acc,ph:i})});
    if(t>18.2){const [o,s]=ap(t,18.2,19.7);h+=G(X+130,450,s,o,'<path d="M-40 0 Q0 -26 40 0 Q0 26 -40 0 Z M-12 0 A12 12 0 1 0 12 0 A12 12 0 1 0 -12 0" stroke="#FFFFFF" stroke-width="4" fill="none"/>')}}
  if(t>19.96&&t<23.4){const [o]=ap(t,19.96,23.1);h+=fig(X+170,FY,t,{op:o,acc:'chef',num:90,pop:t>22.48?seg(t,22.48,22.9):0,shine:t>22.48?.8:0})+G(X+170,FY,1.35,o,counter(seg(t,20.0,20.6)));
    if(t>21.44&&t<22.4){const [o2,s2]=ap(t,21.44,22.2);h+=G(X+20,470,s2,o2,bubble('BOM DIA!',W,null,'right'))}}
  if(t>23.32&&t<26.05){const [o]=ap(t,23.32,25.8);h+=G(X+200,FY,1.2,o,sportsCar(t,seg(t,23.4,24.1)));h+=fig(X-60,FY,t,{op:o,num:11,pop:t>25.12?seg(t,25.12,25.5):0})}
  if(t>25.96){const [o]=ap(t,25.96);h+=fig(X+170,FY,t,{op:o,acc:'tie',num:3,pop:t>28.4?seg(t,28.4,28.8):0,headDY:t>26.84&&t<28.3?Math.sin(t*30)*2:0})+G(X+170,FY-254,1.3,o,shout(t,t>26.84&&t<28.4?1:0));
    if(t>26.84&&t<28.4){const [o2,s2]=ap(t,26.84,28.2);h+=G(X+20,440,s2,o2,bubble('ANDA LOGO!!!',RED,null,'right'))}}
  return h}
// D: not about money — elevator for an old lady (→50), lunch for a friend (→60)
function sD(t){const X=4500;let h=floor(X);
  let num=42;if(t>37.08)num=cnt(t,37.08,37.7,42,50);if(t>40.92)num=cnt(t,40.92,41.5,50,60);
  const ux=t<32.8?X-320:(t<38.2?X-70:X-200);
  h+=fig(ux,FY,t,{op:ap(t,29.4)[0],num,shine:(t>37.08&&t<38.2)||(t>40.92&&t<42.3)?.7:0});
  if((t>37.08&&t<38.4)||(t>40.92))h+=N(ux,FY-340,1,1,plusUp(t,1));
  if(t<32.85){const [o,s]=ap(t,29.9,32.6);h+=G(X+150,520,s*1.3,o,moneyX());if(t>31.84){const [o2,s2]=ap(t,31.84,32.6);h+=G(X+205,470,s2,o2,xRed(1.2))}}
  if(t>32.8&&t<38.3){const [o]=ap(t,32.8,38.0);const op=t<35.0?ease(seg(t,32.9,33.3)):1-.3*ease(seg(t,35.2,36));h+=G(X+190,FY,1.35,o,elevator(t,seg(t,32.8,33.3),op));
    const q=eio(seg(t,33.4,34.9));h+=fig(lerp(X-480,X+190,q),FY,t,{s:.85,op:o,acc:'bun',num:88,ph:2});h+=G(lerp(X-480,X+170,q),FY,.85,o,'');
    if(t>35.7){const [o2,s2]=ap(t,35.7,38.0);h+=G(X+170,400,s2,o2,bubble('NOSSA, SUBIU PRA 50!',W,null,'left'))}}
  if(t>38.2){const [o]=ap(t,38.2);h+=fig(X+220,FY,t,{op:o,num:77,ph:1});
    const q=eio(seg(t,38.72,39.4));if(t>38.4){const bx=lerp(X-150,X+150,q),by=FY-150-Math.sin(q*Math.PI)*80;h+=G(bx,by,1,ap(t,38.4)[0],burger())}
    if(t>40.92){const [o2,s2]=ap(t,40.92);h+=G(X+230,410,s2,o2,bubble('SESSENTA, HEIN!',GREEN,null,'right'))}}
  return h}
// E: home happy, runs to the mirror — still 42
function sE(t){const X=6000;let h=floor(X);
  const [od]=ap(t,42.4,45.8);h+=G(X-330,FY,1.4,od,door(seg(t,42.4,42.9),ease(seg(t,42.6,43.1))));
  const run=eio(seg(t,44.0,44.6));const x=lerp(X-330,X-60,run);const hop=t<44.0?Math.abs(Math.sin((t-42.6)*7))*14:0;
  h+=fig(x,FY-hop,t,{op:ap(t,42.7)[0],num:60,shine:t<44?.6:0});
  const [mo]=ap(t,44.0);const show=t>46.44;
  h+=G(X+210,FY,1.2,mo,mirror(seg(t,44.0,44.6),fig(0,-70,t,{s:.62,raw:1,num:show?42:undefined,pop:show?seg(t,46.44,46.84):0}),0));
  if(t>47.0){const [o,s]=ap(t,47.0);h+=G(X-60,FY-360+Math.sin(t*5)*5,s,o,T(0,0,'?',60,{w:900,ls:0,col:GOLD}))}
  return h}
// F: mom says "what a beautiful 100" → mirror shows what you think; who loves you sees another
function sF(t){const X=7500;let h=floor(X);
  if(t<53.8){const [o]=ap(t,47.95,53.5);const n=t>51.6?100:60;h+=fig(X-200,FY,t,{op:o,num:n,pop:t>51.6?seg(t,51.6,52.0):1,shine:t>51.6?1:0});
    const q=eio(seg(t,48.64,49.8));h+=fig(lerp(X+480,X+170,q),FY,t,{op:o,acc:'hair',s:.95,ph:3});
    if(t>51.36){const [o2,s2]=ap(t,51.36,53.5);h+=G(X+150,400,s2,o2,bubble('QUE CEM LINDO NESSA TESTA!',GOLD,null,'left'))+G(X+170,FY-330,1,o2,heart(.5))}}
  if(t>53.67){const [o]=ap(t,53.67);h+=G(X-230,FY,1.1,o,mirror(seg(t,53.7,54.3),fig(0,-70,t,{s:.62,raw:1,num:42}),0))+G(X-230,FY+40,1,o,I.pill('O QUE VOCÊ ACHA',{size:16}));
    if(t>57.0){const [o2,s2]=ap(t,57.0);h+=G(X+220,560,s2,o2,heart(3))+G(X+220,560,s2,o2,T(0,10,'100',48,{w:900,ls:1,col:GOLD}))+G(X+220,FY+40,s2,o2,pillC('QUEM GOSTA DE VOCÊ',RED,{size:16}));
      if(t>58.4)h+=G(X+220,540,1,ap(t,58.4)[0],sparkle(t,1,150))}}
  return h}
// G: comments — which number would your mirror show? + follow
function sG(t){const X=9000;let h=floor(X);
  const cyc=t<62.0?String(Math.floor((t*17*7)%101)):'?';
  h+=G(X-210,FY,1.2,ap(t,59.8)[0],mirror(seg(t,59.8,60.4),fig(0,-70,t,{s:.62,raw:1,num:t>60.6?cyc:undefined,pop:1}),t>62?.7:0));
  if(t>60.56){const [o,s]=ap(t,60.56,64.2);const cur=(t*2)%1<.5?'|':'';h+=G(X+200,500,s,o,`<rect x="-170" y="-50" width="340" height="100" rx="18" fill="#050505" stroke="${W}" stroke-width="4"/>`+T(0,-12,'MEU ESPELHO:',18,{w:800,ls:3,col:'#AAA',filt:''})+T(0,30,'__'+cur,30,{w:900,ls:2,col:GOLD,filt:''}))}
  if(t>64.28){const cl=t>65.0;const [o3,s3]=ap(t,64.28);const pul=cl?1+.06*Math.sin((t-65.0)*8)*Math.exp(-(t-65.0)*2):1;
    h+=G(X+200,560,s3*pul,o3,`<rect x="-160" y="-36" width="320" height="72" rx="36" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/>`+T(0,9,cl?'SEGUINDO':'SEGUIR',26,{w:900,ls:4,filt:'',col:cl?'#050505':W}));
    if(cl)h+=G(X+200,560,1,1-seg(t,65.8,66.6),sparkle(t,1,190))}
  return h}
const SCENES=[[sA,0,8.2],[sB,6.4,17.5],[sC,15.7,30.2],[sD,28.4,43.3],[sE,41.5,48.8],[sF,47.0,60.6],[sG,58.8,99]];
const TOTAL=67.2;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(.25, ease(seg(t,47.9,48.3))*(1-ease(seg(t,53.6,54.0)))*.35);
  const flash=(t>11.44&&t<11.75?(1-seg(t,11.44,11.75))*.10:0)+(t>51.6&&t<51.9?(1-seg(t,51.6,51.9))*.12:0)+(t>46.44&&t<46.7?(1-seg(t,46.44,46.7))*.06:0);
  const redf=0;
  document.getElementById('s').innerHTML=`
  <defs>
   <filter id="fP" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="fD" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="tg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <radialGradient id="spot" cx=".5" cy=".48" r=".55"><stop offset="0" stop-color="#2a2a2a"/><stop offset=".55" stop-color="#121212"/><stop offset="1" stop-color="#050505"/></radialGradient>
   <radialGradient id="vig" cx=".5" cy=".5" r=".7"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
   <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1" fill="#fff" opacity=".035"/></pattern>
  </defs>
  <rect width="1080" height="1080" fill="url(#spot)"/>
  <rect width="1080" height="1080" fill="url(#dots)"/>
  <g transform="translate(${(540+sx).toFixed(2)} ${(540+sy).toFixed(2)}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(2)} ${(-cy).toFixed(2)})">${world}</g>
  ${dust}
  <rect width="1080" height="1080" fill="url(#vig)" opacity="${vig.toFixed(3)}"/>
  ${titleLayer(t)}
  <rect width="1080" height="1080" fill="${RED}" opacity="${redf.toFixed(3)}"/>
  <rect width="1080" height="1080" fill="#fff" opacity="${flash.toFixed(3)}"/>
  <rect width="1080" height="1080" fill="#000" opacity="${(1-fade).toFixed(3)}"/>`;
}
window.render=render;window.TOTAL=TOTAL;
window.SFX=[
 [0.1,'pop',.4],[0.5,'pop',.3],[0.8,'pop',.3],[2.4,'pop',.4],[4.04,'ding',.5],[4.24,'ding',.4],[4.44,'ding',.4],[5.8,'sparkle',.4],
 [7.28,'whoosh',.4],[7.6,'pop',.4],[11.44,'chaching',.6],[11.5,'sparkle',.5],[13.4,'fall',.3],[14.0,'pop',.6],[15.2,'neon',.5],[15.25,'pop',.4],
 [16.56,'whoosh',.4],[17.3,'steps',.4],[18.2,'pop',.3],[20.0,'shopbell',.5],[21.44,'pop',.4],[22.48,'smallwin',.6],[23.4,'pop',.4],[23.6,'fan',.3],[25.12,'error',.5],[26.0,'pop',.4],[26.84,'buzz',.5],[28.4,'error',.7],[28.42,'hit',.4],
 [29.28,'whoosh',.4],[29.9,'coin',.4],[31.84,'error',.5],[32.8,'pop',.4],[33.0,'ding',.4],[33.4,'steps',.4],[35.7,'pop',.4],[37.08,'ticks',.4],[37.7,'smallwin',.6],[38.2,'pop',.4],[38.72,'throwswoosh',.4],[39.4,'pop',.4],[40.92,'pop',.4],[41.0,'ticks',.4],[41.5,'smallwin',.6],
 [42.4,'whoosh',.4],[42.6,'door',.5],[44.0,'steps',.5],[46.44,'sad',.5],[47.0,'pop',.4],
 [47.9,'whoosh',.3],[48.64,'steps',.4],[51.36,'pop',.4],[51.6,'chaching',.7],[51.62,'sparkle',.6],[53.7,'pop',.4],[54.9,'pop',.3],[57.0,'pop',.5],[58.4,'grow',.5],[58.45,'sparkle',.5],
 [59.68,'whoosh',.4],[59.8,'pop',.4],[60.6,'reels',.4],[62.0,'ding',.5],[60.56,'typing',.4],[64.28,'pop',.6],[65.0,'click',1.2],[65.06,'smallwin',.8],
].filter(x=>x[2]>0);
