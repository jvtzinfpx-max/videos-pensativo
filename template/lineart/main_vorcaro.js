const CAM=[
 [0,0,560,1.1,0],[0.3,0,560,1.0,4.0],
 [6.0,1500,560,1,.7],
 [12.6,3000,560,1,.7],
 [30.6,4500,560,1,.7],
 [37.8,6000,560,1,.7],
 [50.0,7500,560,1,.7],[55.6,7500,560,1.06,.5],[58.2,7500,560,1,.6],
 [61.6,9000,560,1,.7],
 [71.6,10500,560,1,.7],
 [80.6,12000,560,1,.7],[81.6,12000,580,1.04,2.0],
];
const PUNCH=[[3.2,.05],[11.84,.06],[18.8,.05],[24.24,.04],[28.72,.05],[32.8,.05],[34.28,.05],[46.32,.06],[56.64,.08],[60.0,.07],[67.6,.06],[73.16,.05],[76.56,.04],[84.08,.04],[85.0,.05]];
const SHAKE=[[56.64,.7,8],[60.0,.5,5]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.07,'PENSA COMIGO...'],[1.16,'E SE VOCÊ TIVESSE A MENTE','DO DANIEL VORCARO',2.8],[4.28,'O DONO DO','BANCO MASTER',4.88],
 [6.24,'2018'],[7.44,'VOCÊ COMPRA','UM BANCO PEQUENO',8.08],[9.04,'O BANCO MÁXIMA'],[10.16,'E TROCA O NOME','PRA BANCO MASTER',11.2],
 [12.8,'A SUA JOGADA'],[14.48,'UM INVESTIMENTO QUE PAGA','MUITO MAIS QUE OS OUTROS',16.4],[18.4,'ATÉ 130%','DO CDI',19.96],[21.04,'E LEMBRA A TODO MUNDO:','SE QUEBRAR, O FGC DEVOLVE',22.6],[26.32,'AS PESSOAS','CORREM PRA INVESTIR',26.96],[28.24,'MAIS DE','1,5 MILHÃO DE PESSOAS',28.72],
 [30.85,'O BANCO CRESCE','COMO UM FOGUETE',32.16],[33.76,'JATINHO, FAMA','E GENTE PODEROSA',35.12],
 [38.05,'PRA PAGAR JUROS TÃO ALTOS','O DINHEIRO PRECISA ENTRAR SEM PARAR',39.96],[42.4,'SEGUNDO A PF...'],[43.8,'O MASTER VENDEU AO BRB','R$ 12 BILHÕES EM CRÉDITOS',46.32],[48.56,'QUE NÃO EXISTIAM'],
 [50.13,'NOVEMBRO DE 2025'],[51.96,'VOCÊ ESTÁ NO AEROPORTO','PRESTES A EMBARCAR',53.36],[55.4,'E A POLÍCIA FEDERAL','TE PRENDE ALI MESMO',56.44],[58.2,'LOGO DEPOIS...'],[59.0,'O BANCO CENTRAL','FECHA O BANCO MASTER',60.0],
 [61.8,''],[64.56,'O FUNDO GARANTIDOR DEVOLVEU','CERCA DE R$ 40 BILHÕES',66.4],[69.16,'O MAIOR RESGATE','DA HISTÓRIA DO FGC',70.32],
 [71.89,'HOJE...'],[72.36,'VORCARO ESTÁ PRESO','DESDE MARÇO DE 2026',73.16],[74.52,'FOI INDICIADO','PELA POLÍCIA FEDERAL',75.2],[76.44,'E NEGA','TODAS AS ACUSAÇÕES',76.96],[78.56,'O CASO AINDA','NÃO FOI JULGADO',79.44],
 [80.8,'ENTÃO ME DIZ...'],[81.76,'VOCÊ TROCARIA','A SUA VIDA PELA DELE?',82.56],[85.0,'ME SEGUE','PRA VER MAIS',85.44],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
function you(x,t,o={}){return person(x,o.y||FY,t,o)+tieOn(x,o.y||FY,o.s||1,o.op===undefined?1:o.op)}
function bal(x,y,txt,t,a,b,opt={}){if(t<a||t>b+.3)return '';const [o,s]=ap(t,a,b);return G(x,y,s,o,balloon(txt,1,opt))}
// A
function sA(t){const X=0;let h=floor(X);
  h+=you(X-120,t,{op:ap(t,.1)[0],ring:t>2.24?ease(seg(t,2.24,2.8))*.9:0});
  if(t>2.24){const [o,s]=ap(t,2.24);h+=G(X-120,FY-300,s*.8,o,brainI(t,seg(t,2.24,2.9),GOLD))}
  if(t>4.88){const [o,s]=ap(t,4.88);h+=G(X+220,600,s*.6,o,bankB(t,seg(t,4.88,5.6),'MASTER',GOLD))}
  return h}
// B: buys Banco Máxima, renames to Master
function sB(t){const X=1500;let h=floor(X);
  if(t>6.24){const [o,s]=ap(t,6.24);h+=G(X-300,430,s,o,`<rect x="-62" y="-50" width="124" height="100" rx="10" stroke="${W}" stroke-width="4" fill="none"/>`+T(0,24,'2018',34,{w:900,ls:2,filt:''}))}
  const flip=t<10.4?1:Math.abs(Math.cos(Math.PI*seg(t,10.4,11.2)));const nm=t<10.8?'MÁXIMA':'MASTER';
  h+=G(X+80,FY,1,ap(t,7.6)[0],`<g transform="translate(0 -216) scale(1 ${t>10.4&&t<11.2?flip.toFixed(3):1}) translate(0 216)">`+bankB(t,seg(t,7.7,8.6),nm,t>10.8?GOLD:W)+'</g>');
  h+=you(X-330,t,{op:ap(t,7.4)[0]});
  if(t>11.84)h+=N(X+80,FY-216,1,1,sparkle(t,1-seg(t,12.2,12.6)*.6,120));
  return h}
// C: CDB 130% CDI, FGC promise, 1.5 million people
function sC(t){const X=3000;let h=floor(X);
  if(t<26.2){h+=you(X-330,t,{op:ap(t,12.8,26.0)[0]});
    if(t>14.48){const o=ap(t,14.48,20.8)[0];const k=ease(seg(t,15.6,17.2));h+=G(X-60,FY,1,o,`<rect x="-40" y="${(-160*k).toFixed(1)}" width="80" height="${(160*k).toFixed(1)}" rx="6" fill="#777" opacity=".4" stroke="#999" stroke-width="3"/>`+T(0,30,'OUTROS',14,{w:800,ls:3,filt:''}))+G(X+90,FY,1,o,`<rect x="-40" y="${(-210*k).toFixed(1)}" width="80" height="${(210*k).toFixed(1)}" rx="6" fill="${GOLD}" opacity=".45" stroke="${GOLD}" stroke-width="3"/>`+T(0,30,'MASTER',14,{w:800,ls:3,col:GOLD,filt:''}))}
    if(t>18.4&&t<21.0){const [o,s]=ap(t,18.4,20.8);h+=G(X+300,450,s,o,cdbCard(1))}
    if(t>21.04){const [o,s]=ap(t,21.04,26.0);h+=G(X+260,480,s,o,shieldFGC(seg(t,21.04,21.6)));h+=bal(X-200,FY-310,'SE QUEBRAR, O FGC DEVOLVE',t,21.6,25.8,{size:16})}}
  if(t>26.2){// people walking into the bank
    h+=G(X+330,FY,.7,ap(t,26.2)[0],bankB(t,1,'MASTER',GOLD));
    for(let i=0;i<12;i++){const ph=((t-26.2)*.35+i/12)%1;const x=lerp(X-560,X+250,ph);h+=G(x,FY,1,ap(t,26.3+i*.05)[0]*(ph>.92?1-(ph-.92)/.08:1),mini(0,0,.4,i%3==0?GOLD:W))}
    if(t>28.24){const k=ease(seg(t,28.6,30.2));const n=Math.round(k*1600000);h+=G(X-60,430,1,ap(t,28.24)[0],T(0,0,'+'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.'),48,{w:900,ls:2,col:GOLD,filt:''})+T(0,40,'PESSOAS',18,{w:800,ls:5,filt:''}))}}
  return h}
// D: grows like a rocket — jet, fame, powerful people
function sD(t){const X=4500;let h=floor(X);
  if(t<33.7){const [o]=ap(t,30.8,33.5);h+=G(X,640,1,o,growthChart(t,seg(t,31.0,32.6)))}
  if(t>33.6){h+=you(X-60,t,{op:ap(t,33.6)[0],ring:.6,dollars:.8});
    if(t>34.28){const fx=lerp(X+700,X+230,eio(seg(t,34.28,35.0)));h+=G(fx,FY-210,.85,ap(t,34.28)[0],jet(t,1))}
    if(t>35.12){h+=G(X-60,FY-300,ap(t,35.12)[1],ap(t,35.12)[0],T(0,0,'★',54,{w:900,ls:0,col:GOLD,filt:''}))}
    if(t>35.76){for(let i=0;i<3;i++){h+=you(X-300-i*90,t,{op:ap(t,35.76+i*.2)[0],s:.7,ph:i})}}}
  return h}
// E: money must flow — PF: R$12 bi credits sold to BRB that didn't exist
function sE(t){const X=6000;let h=floor(X);
  if(t<42.3){const o=ap(t,37.9,42.1)[0];h+=G(X-200,FY,.7,o,bankB(t,1,'MASTER',GOLD));
    for(let i=0;i<8;i++){const q=((t*.8+i/8)%1);h+=G(lerp(X-600,X-260,q),FY-240+Math.sin(q*6+i)*10,1,o*(1-Math.abs(q-.5)*1.4),coinG(t,i))}
    for(let i=0;i<8;i++){const q=((t*.8+i/8+.05)%1);h+=G(lerp(X-140,X+480,q),FY-120-q*60,1,o*(1-q),coinG(t,i))}
    if(t>39.96){h+=G(X+300,440,ap(t,39.96,42.1)[1],o,I.pill('SEM PARAR',{size:18}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${RED}" stroke-width="4"`))}}
  if(t>42.3){const o=ap(t,42.3)[0];
    h+=G(X+260,430,ap(t,42.4,46.2)[1],ap(t,42.4,46.2)[0],I.pill('SEGUNDO A PF',{fill:true,size:18}));
    h+=G(X-300,FY,.62,o,bankB(t,1,'MASTER',GOLD))+G(X+300,FY,.62,ap(t,44.88)[0],bankB(t,seg(t,44.88,45.6),'BRB',BLUE));
    for(let i=0;i<4;i++){const q=((t-44.36)*.5+i*.25)%1;if(t<44.36)continue;h+=G(lerp(X-170,X+170,q),FY-90-Math.sin(q*Math.PI)*90,.8,1,emptyBox(1))}
    if(t>46.32){const [o2,s2]=ap(t,46.32);h+=G(X,440,s2,o2,T(0,0,'R$ 12 BI',56,{w:900,ls:2,col:GOLD,filt:''}))}
    if(t>48.96){const [o3,s3]=ap(t,48.96);h+=G(X,560,s3,o3,I.pill('NÃO EXISTIAM',{size:18}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${RED}" stroke-width="4"`))}}
  return h}
// F: airport arrest; Central Bank closes Master
function sF(t){const X=7500;let h=floor(X);
  if(t<58.3){const o=ap(t,50.1,58.0)[0];
    h+=G(X+250,FY-40,1,o,jet(t,seg(t,50.2,51.0)));
    const wk=eio(seg(t,52.0,55.2));const yx=lerp(X-450,X-20,wk);const stp=wk<1&&wk>0?Math.abs(Math.sin(t*10))*6:0;
    h+=you(yx,t,{op:o,y:FY-stp,s:.95});
    if(t>53.6){h+=G(yx+70,FY-60,1,o,`<rect x="-26" y="-34" width="52" height="56" rx="6" stroke="${W}" stroke-width="4" fill="none"/><path d="M-10 -34 L-10 -46 L10 -46 L10 -34" ${LS} stroke-width="4"/>`)}
    if(t>55.6){const px=lerp(X-700,X-160,eio(seg(t,55.6,56.5)));h+=person(px,FY,t,{op:1,s:1})+capPF(px,FY,1,1);h+=person(X+130,FY,t,{op:ap(t,55.9)[0]})+capPF(X+130,FY,1,ap(t,55.9)[0])}
    if(t>56.64){h+=G(yx,FY-240,ap(t,56.64)[1],ap(t,56.64)[0],cuffs(seg(t,56.64,57.2)))}
    // police lights
    if(t>55.6){const b=Math.sin(t*14)>0;h+=`<circle cx="${X-400}" cy="400" r="160" fill="${b?RED:BLUE}" opacity=".07"/><circle cx="${X+400}" cy="400" r="160" fill="${b?BLUE:RED}" opacity=".07"/>`}}
  if(t>58.2){const [o]=ap(t,58.2);h+=G(X,FY,.95,o,bankB(t,1,'MASTER',GOLD,t>60.0?ease(seg(t,60.0,60.4)):0))}
  return h}
// G: twist — FGC paid ~R$40 bi, biggest in its history
function sG(t){const X=9000;let h='';
  if(t<64.6){const [o]=ap(t,61.8,64.4);const l=['AGORA','A PARTE QUE','QUASE NINGUÉM CONTA'];const st=[61.81,62.4,62.96];
    l.forEach((s,i)=>{if(t>st[i])h+=G(X,470+i*70,ap(t,st[i],64.4)[1],o,T(0,0,typed(s,st[i],t,32),i==2?46:40,{w:900,ls:4,filt:''}))})}
  if(t>64.56){h+=floor(X);const o=ap(t,64.56)[0];h+=G(X-320,560,1,o,shieldFGC(seg(t,64.6,65.2)));
    for(let i=0;i<14;i++){const q=((t*.6+i/14)%1);const tx=X-100+(i%7)*75;h+=G(lerp(X-260,tx,q),lerp(560,FY-80,q)-Math.sin(q*Math.PI)*120,1,o*(1-q*.3),coinG(t,i))}
    for(let i=0;i<7;i++)h+=G(X-100+i*75,FY,1,ap(t,65.0+i*.08)[0],mini(0,0,.4,W));
    if(t>66.88){const k=ease(seg(t,66.88,68.3));h+=G(X+150,440,1,ap(t,66.88)[0],T(0,0,'R$ '+Math.round(k*40)+' BI',60,{w:900,ls:2,col:GOLD,filt:''}))}
    if(t>69.28){h+=G(X+150,520,ap(t,69.28)[1],ap(t,69.28)[0],I.pill('MAIOR DA HISTÓRIA',{fill:true,size:18}))}}
  return h}
// H: today — jailed since March, indicted, denies, not judged
function sH(t){const X=10500;let h=floor(X);
  if(t>72.36){const [o,s]=ap(t,72.36);h+=G(X-300,560,s*.9,o,bars(seg(t,72.4,73.3)))+G(X-300,730,1,o,T(0,0,'PRESO DESDE MARÇO',16,{w:800,ls:3,filt:''}))}
  if(t>74.64){const [o,s]=ap(t,74.64);h+=G(X,560,s,o,docI(seg(t,74.64,75.3)))}
  if(t>76.56){h+=bal(X+300,450,'NEGA TUDO',t,76.56,90,{size:20,tail:-1})}
  if(t>78.56){const [o,s]=ap(t,78.56);h+=G(X+300,620,s,o,hourglass(t,seg(t,78.56,79.2)))+G(X+300,730,1,o,T(0,0,'SEM JULGAMENTO',16,{w:800,ls:3,filt:''}))}
  return h}
// I: would you trade your life for his?
function sI(t){const X=12000;let h=floor(X);
  const sp=ease(seg(t,80.8,81.6));
  if(sp>0)h+=`<path d="M${X-170} 330 L${X-50} ${FY} L${X-290} ${FY} Z" fill="url(#cone)" opacity="${sp.toFixed(2)}"/>`;
  h+=person(X-170,FY,t,{op:ap(t,80.8)[0],ring:.6});
  h+=G(X+200,FY-10,.7,ap(t,81.0)[0],bankB(t,1,'MASTER','#777',1));
  if(t>82.0){h+=G(X+20,600,ap(t,82.0)[1],ap(t,82.0)[0],`<path d="M-40 -14 L40 -14 L28 -26 M40 14 L-40 14 L-28 26" ${LS} stroke-width="5"/>`)}
  if(t>84.08&&t<85.0){const [o,s]=ap(t,84.08,84.9);h+=G(X-110,440,s,o,I.pill('SIM',{size:20}))+G(X+110,440,ap(t,84.3,84.9)[1],ap(t,84.3,84.9)[0],I.pill('NÃO',{size:20}))}
  if(t>85.0){const cl=t>85.6;const [o3,s3]=ap(t,85.0);const pul=cl?1+.06*Math.sin((t-85.6)*8)*Math.exp(-(t-85.6)*2):1;
    h+=G(X,440,s3*pul,o3,`<rect x="-150" y="-34" width="300" height="68" rx="34" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><path d="M-118 0 L-94 0 M-106 -12 L-106 12" stroke="${cl?'#050505':W}" stroke-width="5" stroke-linecap="round"/>`+T(14,9,cl?'SEGUINDO':'SEGUIR',24,{w:900,ls:4,filt:'',col:cl?'#050505':W}))}
  return h}
const SCENES=[[sA,0,6.8],[sB,5.3,13.4],[sC,11.9,31.4],[sD,29.9,38.6],[sE,37.1,50.8],[sF,49.3,62.4],[sG,60.9,72.4],[sH,70.9,81.4],[sI,79.9,99]];
const TOTAL=87.5;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(ease(seg(t,37.9,38.3))*(1-ease(seg(t,61.4,61.8)))*.35, ease(seg(t,61.8,62.2))*(1-ease(seg(t,64.4,64.8)))*.6, ease(seg(t,71.7,72.2))*(1-ease(seg(t,80.4,80.8)))*.35, ease(seg(t,80.8,81.6))*.45);
  const flash=(t>56.64&&t<57.0?(1-seg(t,56.64,57.0))*.18:0)+(t>60.0&&t<60.35?(1-seg(t,60.0,60.35))*.14:0)+(t>11.84&&t<12.1?(1-seg(t,11.84,12.1))*.08:0);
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
 [0.1,'pop',.5],[2.24,'sparkle',.6],[2.3,'riser',.3],[3.2,'ding',.6],[4.88,'pop',.6],
 [6.0,'whoosh',.6],[6.24,'pop',.6],[7.6,'grow',.5],[10.4,'flip',.8],[11.84,'chaching',.8],
 [12.6,'whoosh',.6],[15.6,'grow',.5],[18.4,'pop',.7],[18.8,'ding',.6],[21.04,'shield',.8],[21.6,'pop',.5],[26.2,'steps',.6],[28.6,'coinstream',.6],[30.2,'smallwin',.6],
 [30.6,'whoosh',.6],[31.0,'riser',.5],[32.8,'boom',.5],[34.28,'planewhoosh',.9],[35.12,'sparkle',.6],[35.76,'pop',.5],
 [37.8,'whoosh',.6],[38.0,'coinstream',.5],[39.96,'heartbeat',.6],[42.4,'stamp',.7],[44.36,'throwswoosh',.5],[44.9,'throwswoosh',.5],[46.32,'stamp',.9],[48.96,'error',.7],
 [50.0,'whoosh',.6],[50.2,'planewhoosh',.4],[52.0,'steps',.7],[55.6,'alarm',.5],[55.9,'steps',.6],[56.64,'cage',.9],[56.7,'thudbig',.7],[58.2,'whoosh',.5],[60.0,'stamp',1.0],[60.05,'thudbig',.6],
 [61.6,'whoosh',.8],[61.8,'heartbeat',.7],[63.4,'riser',.4],[64.6,'shield',.6],[64.9,'coinstream',.8],[66.88,'chaching',.7],[69.28,'stamp',.8],
 [71.6,'whoosh',.6],[72.36,'cage',.8],[74.64,'stampsoft',.8],[75.2,'pageflip',.5],[76.56,'pop',.7],[78.56,'clock',.6],
 [80.6,'whoosh',.5],[80.8,'spotlight',.7],[82.0,'swirl',.4],[84.08,'pop',.7],[84.3,'pop',.7],[85.0,'pop',.9],[85.6,'click',1.2],[85.66,'smallwin',.8],
];
