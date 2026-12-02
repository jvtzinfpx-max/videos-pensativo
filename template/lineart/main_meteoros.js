const CAM=[
 [0,0,560,1.1,0],[0.3,0,560,1.0,4.0],[7.3,0,540,1.03,1.2],
 [13.6,1500,560,1,.7],
 [24.7,3000,560,1,.7],[30.8,3000,560,1.06,2.5],
 [34.3,4500,560,1,.7],[36.4,4300,560,1.22,1.4],[41.2,4500,560,1,1.4],
 [43.7,6000,560,1,.7],
 [55.7,7500,560,1,.7],[56.0,7500,560,1.06,5.0],
 [62.8,9000,560,1,.7],
 [75.6,10500,560,1,.7],[76.6,10500,575,1.04,2.0],
];
const PUNCH=[[9.44,.06],[16.88,.05],[19.92,.05],[29.6,.06],[31.6,.05],[38.4,.05],[40.32,.07],[46.4,.05],[52.0,.05],[55.2,.08],[59.76,.06],[67.32,.04],[71.0,.04],[78.12,.04],[78.4,.04],[79.2,.05]];
const SHAKE=[[40.32,.6,6],[55.2,.5,5]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.07,'PENSA COMIGO...'],[1.2,'E SE VOCÊ DEITASSE','NO CHÃO DO QUINTAL',2.4],[3.48,'NA MADRUGADA','DO DIA 13 PRO DIA 14 DE DEZEMBRO',4.16],[7.12,'E SÓ OLHASSE','PRO CÉU?',7.84],
 [8.84,'VOCÊ IA VER','DEZENAS DE ESTRELAS CADENTES',9.44],[12.4,'EM UMA HORA SÓ'],
 [13.95,'CHUVA DE METEOROS','GEMINÍDEAS',15.32],[16.28,'A MAIS FORTE','DO ANO',17.28],[18.0,'NO CÉU PERFEITO','ATÉ 120 POR HORA',19.04],[20.92,'AQUI DO BRASIL','UMAS 40 POR HORA',21.88],[23.08,'MAS ELA TEM','UM SEGREDO',23.76],
 [24.94,'QUASE TODA CHUVA','VEM DE UM COMETA',26.24],[27.84,'UMA BOLA DE GELO'],[29.28,'ESSA NÃO.'],[30.24,'ELA VEM DE UMA PEDRA','DE 6 KM',31.6],[32.84,'O NOME DELA:','FAETONTE',33.36],
 [34.56,'FAETONTE PASSA','PERTO DO SOL',35.84],[36.8,'E ESQUENTA','A MAIS DE 700 GRAUS',37.6],[39.24,'A CASCA DELA','RACHA',40.32],[41.2,'CADA RACHADURA','SOLTA POEIRA PELO CAMINHO',42.16],
 [44.05,'TODO MÊS DE DEZEMBRO'],[45.08,'A TERRA PASSA','NO MEIO DA POEIRA',45.92],[48.16,'CADA GRÃOZINHO','DO TAMANHO DE UM GRÃO DE AREIA',49.28],[50.8,'ENTRA NO NOSSO CÉU','A 35 KM POR SEGUNDO',52.0],[54.64,'E PEGA FOGO'],
 [56.0,'OU SEJA...'],[56.88,'AQUELE RISCO DE LUZ','QUE VOCÊ CHAMA DE ESTRELA',57.76],[59.56,'É UM PEDACINHO DE PEDRA','ASSADO PERTO DO SOL',61.08],
 [63.02,'PRA VER:'],[63.72,'LUGAR ESCURO','LONGE DAS LUZES DA CIDADE',64.8],[66.48,'OLHE PRO LADO','NORDESTE DO CÉU',67.32],[68.52,'DEPOIS DAS','10 DA NOITE',69.2],[70.12,'A LUA','NÃO VAI ATRAPALHAR',70.56],[71.6,'MEIA HORA','SEM OLHAR O CELULAR',72.72],[73.84,'PRO OLHO SE ACOSTUMAR','COM O ESCURO',74.8],
 [75.75,'E AÍ...'],[76.36,'VOCÊ VAI FICAR','ACORDADO PRA VER?',76.88],[78.12,'SIM OU NÃO?'],[79.0,'ME SEGUE','PRA NÃO PERDER O PRÓXIMO',79.52],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
function sky(X,t,a,y0=360,y1=640,n=46,seed=1){return a>0?N(X,0,1,a,stars(t,1100,y0,y1,n,1,seed)):''}
// lying person on a mat: k=0 standing, 1 lying (head to the left)
function lier(x,t,k,o=1,extra={}){const rot=-90*eio(k);const y=lerp(FY-14,FY-54,eio(k));return person(x,y,t,Object.assign({op:o,rot},extra))}
// A: backyard, lying on a mat, looking at the sky
const MA=[];for(let i=0;i<16;i++)MA.push([9.4+i*.27,-420+((i*233)%760),370+((i*57)%90),138+((i*13)%14)]);
function sA(t){const X=0;let h=floor(X);
  h+=sky(X,t,ease(seg(t,7.2,8.2)));
  h+=G(X+270,FY,1,ap(t,.1)[0],varal(t,seg(t,.1,1.0)));
  h+=G(X-110,FY,1,ap(t,.8)[0],mat(seg(t,.8,1.4)));
  h+=lier(X-30,t,seg(t,1.7,2.5),ap(t,.3)[0],{ring:t>9.44?.6*(1-seg(t,12,13)):0});
  if(t<7.3){const [o,s]=ap(t,3.5,6.9);h+=G(X+40,470,s*.85,o,calPage(t,1,seg(t,5.2,5.7)))+G(X+40,580,1,o,T(0,0,'MADRUGADA',15,{w:800,ls:5,col:'#A8A8A8',filt:''}))}
  for(const [t0,x,y,a] of MA)h+=N(X,0,1,1,meteor(t,t0,X+x+300,y,a,340,.6,GOLD,5));
  if(t>12.4){const [o,s]=ap(t,12.4);const n=Math.min(40,Math.floor((t-12.4)*40));h+=G(X+80,600,s,o,pillC('+'+n+' NUMA HORA',GOLD,{size:20}))}
  return h}
// B: Geminids — strongest of the year — 120 vs 40 — secret
function sB(t){const X=1500;let h=sky(X,t,ap(t,13.7)[0],360,700,50,2);
  if(t<18.0){const [o]=ap(t,14.4,17.7);h+=G(X-240,560,1,o,gemini(t,seg(t,14.6,16.0)))+G(X-240,700,1,ap(t,15.32,17.7)[0],T(0,0,'GÊMEOS',16,{w:800,ls:6,filt:''}));
    for(let i=0;i<8;i++){const a=i*45+20;h+=N(X-240,560,1,o,meteor(t,14.6+i*.35,Math.cos(a*Math.PI/180)*60,Math.sin(a*Math.PI/180)*60,a,180,.5,GOLD,3.5))}
    if(t>16.3){const [o2,s2]=ap(t,16.3,17.7);h+=G(X+250,FY,s2,o2,podium(seg(t,16.3,16.9)))+G(X+250,FY-150,1,o2*seg(t,16.88,17.1),`<circle r="12" fill="${GOLD}"/><path d="M0 0 L70 -50" stroke="${GOLD}" stroke-width="5" stroke-linecap="round" opacity=".7"/>`+sparkle(t,1,40))}
    h+=floor(X,FY,ap(t,16.3,17.7)[0],400)}
  if(t>18.0&&t<22.9){const [o1,s1]=ap(t,18.0,22.7);h+=G(X-230,540,s1,o1,skyWindow(t,1,1,W,3))+G(X-230,705,s1,o1,T(0,0,'120',44,{w:900,ls:1,col:GOLD,filt:''})+T(0,30,'POR HORA',14,{w:800,ls:5,col:'#A8A8A8',filt:''}));
    h+=G(X-230,390,1,o1,T(0,0,'CÉU PERFEITO',16,{w:800,ls:5,filt:''}));
    if(t>20.9){const [o2,s2]=ap(t,20.9,22.7);h+=G(X+230,540,s2,o2,skyWindow(t,1,0,W,4))+G(X+230,705,s2,o2,T(0,0,'~40',44,{w:900,ls:1,col:GOLD,filt:''})+T(0,30,'POR HORA',14,{w:800,ls:5,col:'#A8A8A8',filt:''}))+G(X+230,385,s2,o2,flagBR(1))}}
  if(t>23.0){const [o,s]=ap(t,23.0);h+=G(X,560,s*1.3,o,keyhole(t,seg(t,23.0,23.6)))}
  return h}
// C: not a comet — a 6 km rock called Phaethon
function sC(t){const X=3000;let h=sky(X,t,ap(t,24.7)[0],360,780,50,3);
  if(t<30.4){const [o,s]=ap(t,26.9,29.9);const out=seg(t,29.6,30.3);h+=G(X-40-out*500,540,s,o,comet(t,seg(t,26.9,27.8)));
    if(t>27.84){const [o2,s2]=ap(t,27.84,29.9);h+=G(X+40,690,s2,o2,pillC('BOLA DE GELO',ICE,{size:20}))}
    if(t>29.3){const [o3,s3]=ap(t,29.3,29.9);h+=G(X-40,540,s3*1.6,o3,I.x(1).replace(/stroke="#FFFFFF"/g,`stroke="${RED}"`))}
    if(t<26.9){const [o4,s4]=ap(t,24.9,26.8);h+=G(X,560,s4,o4,T(0,0,'?',120,{w:900,ls:0,filt:''}))}}
  if(t>30.8){const [o,s]=ap(t,30.8);h+=G(X,540,s*1.25,o,rock(t,seg(t,30.8,31.5),0,0,t*6));
    if(t>31.6){const [o2]=ap(t,31.6);h+=G(X,705,1,o2,scaleBar(seg(t,31.6,32.0)))}
    if(t>33.36){const [o3,s3]=ap(t,33.36);h+=G(X,765,s3,o3,I.pill('FAETONTE',{fill:true,size:22}))}}
  return h}
// D: passes close to the Sun, heats to 700°, cracks, dust along the path
const OC={cx:70,cy:560,rx:300,ry:150};
function opos(th){return [OC.cx+OC.rx*Math.cos(th),OC.cy+OC.ry*Math.sin(th)]}
function thD(t){if(t<41.2)return lerp(-.15,-Math.PI+.12,eio(seg(t,34.6,36.6)));return lerp(-Math.PI+.12,-2*Math.PI+.4,eio(seg(t,41.2,43.6)))}
function sD(t){const X=4500;let h=sky(X,t,ap(t,34.3)[0],360,780,40,4);
  h+=G(X-360,560,1,ap(t,34.4)[0],sun(t,seg(t,34.4,35.2),80));
  h+=N(X,0,1,ap(t,34.6)[0]*.6,`<ellipse cx="${OC.cx}" cy="${OC.cy}" rx="${OC.rx}" ry="${OC.ry}" stroke="#777" stroke-width="2.5" stroke-dasharray="8 10" fill="none"/>`);
  const th=thD(t);const [rx,ry]=opos(th);const heat=ease(seg(t,36.8,38.4))*(1-.5*seg(t,42,43.6));const cr=seg(t,40.32,40.9);
  if(t>41.2){let d='';const th0=-Math.PI+.12;for(let i=0;i<46;i++){const a=lerp(th0,th,i/45);const [px,py]=opos(a);const jx=Math.sin(i*12.9)*10,jy=Math.cos(i*7.3)*10;d+=`<circle cx="${(X+px+jx).toFixed(1)}" cy="${(py+jy).toFixed(1)}" r="${(2+(i%3)).toFixed(1)}" fill="${GOLD}" opacity="${(.5+.5*Math.abs(Math.sin(t*2+i))).toFixed(2)}"/>`}h+=d}
  h+=G(X+rx,ry,.62,ap(t,34.5)[0],rock(t,1,heat,cr,t*12)+(heat>.3?`<g transform="translate(0 -96)">`+heatWaves(t,heat)+'</g>':''));
  if(t>37.6&&t<41.2){const [o,s]=ap(t,37.6,41.0);const v=Math.round(700*ease(seg(t,37.6,38.4)));h+=G(X-130,410,s,o,pillC('+'+v+' °C',ORANGE,{size:24}))}
  if(t>40.32&&t<41.4){h+=G(X+rx,ry,1,1-seg(t,40.6,41.4),sparkle(t,1,70,ORANGE))}
  return h}
// E: Earth crosses the dust — a sand grain — 35 km/s — catches fire
function sE(t){const X=6000;let h=sky(X,t,ap(t,43.7)[0],360,780,40,5);
  if(t<48.1){const o=ap(t,43.9,47.9)[0];h+=N(X,0,1,o,dustTrail(t,1,-470,400,470,720,70,GOLD));
    const ex=lerp(X-560,X,eio(seg(t,44.2,46.4)));h+=G(ex,560,1,ap(t,44.0,47.9)[0],earthB(t,seg(t,44.0,44.6),70));
    if(t>46.4){h+=G(X,560,1,ap(t,46.4,47.9)[0],sparkle(t,1,100))}}
  if(t>48.1&&t<50.9){h+=floor(X,FY,ap(t,48.1,50.6)[0],400);const [o,s]=ap(t,48.1,50.6);h+=G(X,FY,s,o,sandPile(t,seg(t,48.1,48.6),seg(t,49.84,50.3)));
    if(t>50.0){const [o2,s2]=ap(t,50.0,50.6);h+=G(X+230,560,s2,o2,pillC('GRÃO DE AREIA',GOLD,{size:18}))}}
  if(t>50.8){const [o]=ap(t,50.8);h+=G(X,760,1,o,horizon(seg(t,50.8,51.5),560));
    const q=Math.pow(seg(t,51.0,54.8),2);const gx=lerp(X+380,X-40,q),gy=lerp(380,690,q);
    if(t<54.8){h+=G(gx,gy,1,1,`<path d="M0 0 L${(380*.25).toFixed(0)} ${(-310*.25).toFixed(0)}" stroke="${GOLD}" stroke-width="2" stroke-dasharray="4 8" opacity=".6"/><circle r="6" fill="${GOLD}"/>`)}
    else{const k=seg(t,54.8,55.1);h+=G(gx,gy,1,1-seg(t,55.6,55.9),`<path d="M0 0 L120 -98" stroke="${ORANGE}" stroke-width="10" stroke-linecap="round" opacity=".7"/><path d="M0 0 L190 -155" stroke="${GOLD}" stroke-width="4" stroke-linecap="round" opacity=".6"/>`+flame(t,1.3*back(k)))}
    if(t>52.0){const [o2,s2]=ap(t,52.0);const v=Math.round(35*ease(seg(t,52.0,53.2)));h+=G(X-230,450,s2,o2,pillC(v+' KM/S',GOLD,{size:24}))}}
  return h}
// F: the "star" is a stone baked near the Sun
function sF(t){const X=7500;let h=floor(X)+sky(X,t,ap(t,55.7)[0],360,620,40,6);
  h+=person(X-260,FY,t,{op:ap(t,55.9)[0]});
  for(let i=0;i<4;i++)h+=meteor(t,56.3+i*1.6,X+40,380,150,330,.8,GOLD,4);
  if(t>57.7){const [o,s]=ap(t,57.7);h+=G(X+210,450,s,o,I.pill('ESTRELA',{size:24}));
    if(t>59.6){const k=ease(seg(t,59.6,60.0));h+=N(X+210,450,1,o,`<path d="M-110 0 L${(-110+220*k).toFixed(1)} 0" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>`)}}
  if(t>59.76){const [o,s]=ap(t,59.76);h+=G(X+150,620,s*.42,o,rock(t,1,.8*ease(seg(t,61.3,61.9)),.5,t*20))+G(X+150,720,s,o,pillC('PEDRA',ORANGE,{size:20}))}
  if(t>61.3){const [o,s]=ap(t,61.3);h+=G(X+380,600,s*.45,o,sun(t,1,70))+G(X+290,610,1,o,heatWaves(t,1))}
  return h}
// G: how to watch
function watch(t,p=1,txt='22:00'){return PC('M-40 -60 L-34 -110 L34 -110 L40 -60 M-40 60 L-34 110 L34 110 L40 60',p,5)+PC('M-60 -60 L60 -60 Q72 -60 72 -48 L72 48 Q72 60 60 60 L-60 60 Q-72 60 -72 48 L-72 -48 Q-72 -60 -60 -60 Z',p,5)+(p>.6?T(0,13,txt,36,{w:900,ls:2,col:GOLD,filt:''}):'')}
function sG(t){const X=9000;let h=floor(X)+sky(X,t,ap(t,62.8)[0],360,620,40,7);
  const wk=eio(seg(t,64.9,66.2));h+=person(lerp(X+40,X+340,wk),FY,t,{op:ap(t,62.9)[0]});
  if(t<66.5){const [o,s]=ap(t,63.7,66.3);h+=G(X-250,FY,s,o,cityFar(t,seg(t,63.7,64.3),1));if(t>64.8){const [o2]=ap(t,64.8,66.3);h+=G(X-40,600,1,o2,PC('M-60 0 L60 0 M40 -16 L60 0 L40 16',seg(t,64.8,65.2),5))+G(X-250,610,1,o2,T(0,0,'LONGE',16,{w:800,ls:6,col:'#A8A8A8',filt:''}))}}
  if(t>66.4&&t<68.5){const [o,s]=ap(t,66.4,68.3);const ang=t<67.3?(t-66.4)*700:lerp(45+40,45,ease(seg(t,67.3,67.9)))+(t>67.9?0:0);h+=G(X-150,560,s*1.15,o,compass(t,seg(t,66.4,66.9),t<67.3?ang:ang));
    if(t>67.32){h+=N(X-150,560,1,o,meteor(t,67.5,40,-160,140,180,.5,GOLD,3.5)+meteor(t,67.9,80,-140,135,160,.5,GOLD,3.5))}}
  if(t>68.5&&t<70.1){const [o,s]=ap(t,68.5,69.9);h+=G(X-150,560,s,o,watch(t,seg(t,68.5,69.0)))}
  if(t>70.1&&t<71.6){const [o,s]=ap(t,70.1,71.4);const dn=ease(seg(t,70.5,71.3))*120;h+=`<clipPath id="moonclip"><rect x="${X-400}" y="300" width="500" height="${FY-300}"/></clipPath>`+`<g clip-path="url(#moonclip)">`+G(X-150,560+dn,s*1.2,o,crescent(t,1))+'</g>';if(t>71.0)h+=G(X-40,470,ap(t,71.0,71.4)[1],ap(t,71.0,71.4)[0],I.check(1.1))}
  if(t>71.6){const [o,s]=ap(t,71.6,75.4);h+=G(X-290,600,s*.85,o,phoneDown(seg(t,71.6,72.1)))+G(X-230,500,ap(t,72.9,75.4)[1],ap(t,72.9,75.4)[0],I.x(1).replace(/stroke="#FFFFFF"/g,`stroke="${RED}"`));
    if(t<73.9){h+=G(X-30,560,s,o*(1-seg(t,73.7,73.9)),timerRing(t,1,seg(t,72.1,73.6)))}
    else{const [o2,s2]=ap(t,73.9,75.4);h+=G(X-30,560,s2,o2,eyeI(t,lerp(.2,1,ease(seg(t,74.3,75.2)))))}}
  return h}
// H: lying under the shower — yes or no — follow
const MH=[];for(let i=0;i<14;i++)MH.push([75.9+i*.42,-380+((i*197)%700),370+((i*41)%70),140+((i*11)%12)]);
function sH(t){const X=10500;let h=floor(X)+sky(X,t,ap(t,75.6)[0],360,640,50,8);
  h+=G(X+80,FY,1,ap(t,75.7)[0],mat(1))+lier(X+160,t,1,ap(t,75.7)[0],{ring:.5});
  for(const [t0,x,y,a] of MH)h+=N(X,0,1,1,meteor(t,t0,X+x+300,y,a,260,.55,GOLD,4));
  if(t>78.12){const [o,s]=ap(t,78.12);h+=G(X-230,560,s,o,pillC('SIM',GREEN,{size:26}))}
  if(t>78.4){const [o,s]=ap(t,78.4);h+=G(X+230,560,s,o,pillC('NÃO',RED,{size:26}))}
  if(t>79.2){const cl=t>80.0;const [o3,s3]=ap(t,79.2);const pul=cl?1+.06*Math.sin((t-80)*8)*Math.exp(-(t-80)*2):1;
    h+=G(X,430,s3*pul,o3,`<rect x="-150" y="-34" width="300" height="68" rx="34" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><path d="M-118 0 L-94 0 M-106 -12 L-106 12" stroke="${cl?'#050505':W}" stroke-width="5" stroke-linecap="round"/>`+T(14,9,cl?'SEGUINDO':'SEGUIR',24,{w:900,ls:4,filt:'',col:cl?'#050505':W}))}
  return h}
const SCENES=[[sA,0,14.4],[sB,12.9,25.5],[sC,24.0,35.1],[sD,33.6,44.5],[sE,43.0,56.5],[sF,55.0,63.6],[sG,62.1,76.4],[sH,74.9,99]];
const TOTAL=82.1;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(.3, ease(seg(t,55.8,56.3))*(1-ease(seg(t,62.6,63.0)))*.65);
  const flash=(t>9.44&&t<9.8?(1-seg(t,9.44,9.8))*.1:0)+(t>40.32&&t<40.7?(1-seg(t,40.32,40.7))*.14:0)+(t>55.2&&t<55.6?(1-seg(t,55.2,55.6))*.16:0);
  document.getElementById('s').innerHTML=`
  <defs>
   <filter id="fP" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="fD" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <filter id="tg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
   <radialGradient id="spot" cx=".5" cy=".48" r=".55"><stop offset="0" stop-color="#262626"/><stop offset=".55" stop-color="#101010"/><stop offset="1" stop-color="#050505"/></radialGradient>
   <radialGradient id="vig" cx=".5" cy=".5" r=".7"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>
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
const SM=MA.map(([t0],i)=>[t0,'meteor',i%3==0?.8:.45]).filter((_,i)=>i%2==0);
const SH_=MH.map(([t0],i)=>[t0,'meteor',.4]).filter((_,i)=>i%3==0);
window.SFX=[
 [0.1,'pop',.4],[0.3,'steps',.4],[0.8,'paper',.4],[1.8,'chairsit',.5],[3.5,'pageflip',.6],[5.2,'flip',.6],[7.2,'sparkle',.4],
 ...SM,[9.44,'riser2',.35],[12.4,'smallwin',.6],
 [13.6,'whoosh',.5],[14.6,'sparkle',.6],[15.32,'ding',.6],[16.3,'pop',.6],[16.88,'chaching',.6],[18.0,'pop',.6],[18.4,'meteor',.5],[19.92,'ding',.6],[20.9,'pop',.6],[21.24,'meteor',.4],[23.0,'lock',.7],
 [24.7,'whoosh',.5],[26.9,'swirl',.5],[27.84,'pop',.5],[29.3,'error',.7],[29.6,'whoosh',.5],[30.8,'thud',.7],[31.6,'tap',.7],[33.36,'stamp',.6],
 [34.3,'whoosh',.5],[34.6,'swirl',.4],[36.8,'fire',.5],[37.6,'riser',.4],[38.4,'ding',.5],[40.32,'crack',1.0],[41.2,'crumble',.5],[41.6,'sparkle',.4],
 [43.7,'whoosh',.5],[44.2,'swirl',.4],[46.4,'sparkle',.6],[48.16,'pop',.5],[49.84,'pop',.7],[50.8,'whoosh',.4],[51.0,'fallwhistle',.5],[52.0,'beep',.5],[54.6,'meteor',.9],[55.2,'fire',1.0],
 [55.7,'whoosh',.4],[56.3,'meteor',.4],[57.7,'pop',.5],[57.9,'meteor',.3],[59.6,'marker',.7],[59.76,'thud',.6],[61.3,'fire',.4],
 [62.8,'whoosh',.5],[63.7,'pop',.5],[64.9,'steps',.6],[66.4,'swirl',.5],[67.32,'click',.6],[67.5,'meteor',.35],[68.5,'beep',.6],[70.1,'pop',.5],[71.0,'ding',.6],[71.6,'thud',.4],[72.1,'ticks',.5],[72.9,'error',.5],[74.3,'sparkle',.5],
 [75.6,'whoosh',.5],...SH_,[78.12,'pop',.8],[78.4,'pop',.8],[79.2,'pop',.9],[80.0,'click',1.2],[80.06,'smallwin',.8],
];
