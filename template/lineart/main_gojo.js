const CAM=[
 [0,0,560,1.08,0],[0.3,0,560,1.0,5.0],
 [6.9,1500,560,1,.7],
 [17.15,3000,560,1,.7],
 [30.75,4500,560,1,.7],
 [40.25,6000,560,1,.7],
 [50.3,7500,560,1,.7],
 [63.3,9000,560,1,.7],
 [74.5,10500,560,1,.7],[75.3,10500,560,1.03,6.0],
];
const PUNCH=[[3.08,.05],[5.4,.06],[6.6,.06],[7.96,.05],[11.28,.08],[14.24,.05],[15.68,.05],[18.64,.05],[22.4,.05],[24.64,.05],[26.88,.05],[29.6,.06],[34.88,.06],[36.48,.05],[39.2,.07],[41.56,.05],[43.28,.04],[47.52,.05],[49.28,.08],[53.24,.05],[56.96,.07],[60.88,.06],[62.24,.06],[65.92,.06],[68.08,.06],[71.88,.08],[72.64,.1],[77.24,.05],[79.64,.05],[81.52,.05]];
const SHAKE=[[5.4,.3,4],[6.6,.3,4],[49.28,.3,3],[62.24,.35,4],[72.64,.5,7]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.07,'PENSA COMIGO...'],[1.5,'E SE NINGUÉM NO MUNDO','CONSEGUISSE ENCOSTAR EM VOCÊ?',3.0],[4.7,'NEM UM SOCO...','NEM UMA BALA',5.73],
 [7.2,'ESSE É O PODER','DO SATORU GOJO',7.96],[9.0,'DE JUJUTSU KAISEN'],[10.5,'O NOME É...','INFINITO',11.28],[12.6,'O SEGREDO: UMA IDEIA','DE MATEMÁTICA',14.24],[15.6,'DE MAIS DE','2.000 ANOS',15.68],
 [17.3,'FUNCIONA ASSIM:'],[18.5,'UM SOCO VEM','NA SUA DIREÇÃO',19.4],[20.5,'ANTES DE CHEGAR','ANDA METADE DO CAMINHO',22.1],[23.8,'DEPOIS, METADE','DO QUE SOBROU',24.64],[26.0,'DEPOIS, METADE','DA METADE...',27.5],[28.7,'E ESSA DIVISÃO','NUNCA ACABA',29.6],
 [30.8,'O SOCO VAI FICANDO','CADA VEZ MAIS DEVAGAR',32.16],[34.2,'E PARA A UM FIO','DE DISTÂNCIA',35.1],[36.24,'NÃO BATE NUMA PAREDE'],[38.0,'ELE SIMPLESMENTE','NUNCA CHEGA',39.2],
 [40.4,'ISSO É O PARADOXO DE','AQUILES E A TARTARUGA',41.56],[43.2,'DO GREGO ZENÃO'],[44.1,'E O GOJO MOSTRA','ISSO NUMA CENA',45.0],[46.4,'PEDE PRA ENCOSTAREM','NA MÃO DELE...',47.4],[48.3,'E A MÃO DO OUTRO','TRAVA NO AR',49.28],
 [50.5,'SÓ QUE CONTROLAR','UM ESPAÇO INFINITO',51.4],[52.6,'EXIGE UMA CONTA PERFEITA','O TEMPO TODO',54.3],[55.4,'POR ISSO ELE NASCEU','COM OS SEIS OLHOS',56.96],[57.9,'QUE ENXERGAM CADA DETALHE','DA ENERGIA EM VOLTA',59.4],[60.85,'SEM ELES, O INFINITO','NÃO FUNCIONARIA',62.24],
 [63.4,'E COM O MESMO PODER','ELE FAZ MAIS:',64.64],[65.85,'O AZUL','PUXA TUDO PRA UM PONTO',66.4],[68.0,'O VERMELHO','EMPURRA TUDO PRA LONGE',68.68],[70.3,'JUNTANDO OS DOIS','NASCE O ROXO',71.44],[72.6,'QUE APAGA O QUE','ESTIVER NA FRENTE',73.12],
 [74.7,'ME DIZ: SE FOSSE VOCÊ...'],[76.5,'FICARIA COM O INFINITO','QUE NINGUÉM ENCOSTA',77.9],[79.2,'OU COM O ROXO','QUE APAGA TUDO?',80.1],[81.4,'E ME SEGUE','PRO PRÓXIMO PODER',81.84],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
const tr=(t,k=40,a=2.5)=>Math.sin(t*k)*a;
// A: nobody can touch you: punch and bullet stop in the air
function sA(t){const X=0;let h=floor(X);
  h+=person(X,FY,t,{op:ap(t,.2)[0]});
  if(t>3.08)h+=G(X,FY-110,1,ease(seg(t,3.08,3.6)),aura(t,1,150*back(seg(t,3.08,3.6))));
  if(t>4.84){const q=ease(seg(t,4.84,5.4));const x=lerp(X-540,X-205,q)+(t>5.4?tr(t):0);h+=G(x,FY-110,1,ap(t,4.84)[0],fist(1.1));
    for(let i=0;i<3;i++)h+=`<path d="M${x-90-i*16} ${FY-130+i*20} l-30 0" stroke="${W}" stroke-width="3" opacity="${(1-seg(t,5.3,5.6))*.7}"/>`}
  if(t>6.08){const q=ease(seg(t,6.08,6.6));const x=lerp(X+560,X+200,q)+(t>6.6?tr(t,50,2):0);h+=G(x,FY-170,1,ap(t,6.08)[0],`<g transform="scale(-1 1)">${bullet(1.2)}</g>`)}
  return h}
// B: Satoru Gojo / Jujutsu Kaisen / INFINITO / math idea 2000 years old
function sB(t){const X=1500;let h=floor(X);
  h+=person(X-250,FY,t,{op:ap(t,7.0)[0]})+G(X-250,FY-110,1,ap(t,7.0)[0],aura(t,1,150));
  if(t>7.96){const [o,s]=ap(t,7.96);h+=G(X-250,FY+50,s,o,I.pill('SATORU GOJO',{size:20,fill:true}))}
  if(t>9.12){const [o,s]=ap(t,9.12);h+=G(X-250,FY+110,s,o,I.pill('JUJUTSU KAISEN',{size:16}))}
  if(t>11.28&&t<14.3){const [o,s]=ap(t,11.28,14.0);h+=G(X+190,520,s*1.4,o,infSym(seg(t,11.28,12.1)))+G(X+190,660,s,o,T(0,0,'INFINITO',40,{w:900,ls:6,col:CYAN}))}
  if(t>14.24){const [o,s]=ap(t,14.24);h+=G(X+190,540,s,o,scroll(t,seg(t,14.24,14.9)))}
  if(t>15.68){const [o,s]=ap(t,15.68);h+=G(X+190,690,s,o,pillC('+ DE 2.000 ANOS',GOLD,{size:20}))}
  return h}
// C: halving the distance forever
const C_A=3000-420,C_E=3000+260,C_Y=680;
function cPos(t){let k=0;const marks=[22.4,24.64,26.88,27.6,28.0,28.4,28.75,29.1,29.4,29.7,30.0,30.3];let p=0;
  for(let i=0;i<marks.length;i++){if(t>=marks[i]){const prev=1-Math.pow(.5,i);const nxt=1-Math.pow(.5,i+1);p=lerp(prev,nxt,ease(seg(t,marks[i],marks[i]+.35)));k=i+1}}
  return [lerp(C_A,C_E,p),k]}
function sC(t){const X=3000;let h=floor(X);
  h+=person(X+330,FY,t,{op:ap(t,17.3)[0]});
  if(t>18.64){const o=ap(t,18.64)[0];
    h+=`<path d="M${C_A} ${C_Y+60} L${C_E} ${C_Y+60}" stroke="#666" stroke-width="3" stroke-dasharray="6 8" opacity="${o}"/>`;
    const [x,k]=cPos(t);const labels=['½','¼','⅛','1/16','1/32'];
    for(let i=0;i<k;i++){const px=lerp(C_A,C_E,1-Math.pow(.5,i+1));h+=`<path d="M${px.toFixed(1)} ${C_Y+46} L${px.toFixed(1)} ${C_Y+74}" stroke="${CYAN}" stroke-width="3" opacity="${o}"/>`;
      if(i<5){const sx=lerp(C_A,C_E,1-Math.pow(.5,i)),ex=px;h+=G((sx+ex)/2,C_Y-(i%2?95:110),1,ap(t,[22.4,24.64,26.88,27.6,28.0][i])[0],T(0,0,labels[i],i<3?30:20,{w:900,ls:1,col:CYAN}))}}
    const fx=lerp(C_A-120,x,ease(seg(t,18.64,19.6)));h+=G(fx-30,C_Y-20,1,o,fist(1))}
  if(t>29.6){const [o,s]=ap(t,29.6);h+=G(X-120,460,s,o,pillC('METADE, METADE... PRA SEMPRE',CYAN,{size:18}))}
  return h}
// D: slows down, stops a thread away, no wall, never arrives
function sD(t){const X=4500;let h=floor(X);const BX=X+250;
  h+=person(BX,FY,t,{op:ap(t,30.85)[0]})+G(BX,FY-110,1,ap(t,30.85)[0],aura(t,1,150));
  const q=1-Math.pow(1-seg(t,31.0,34.4),3);const fx=lerp(X-460,BX-205,q)+(t>34.4?tr(t,40,1.5):0);h+=G(fx,FY-110,1,ap(t,30.9)[0],fist(1.1));
  if(t<36.3){const [o,s]=ap(t,31.2,36.0);const v=1-q;h+=G(X-250,460,s,o,`<rect x="-150" y="-18" width="300" height="36" rx="18" fill="none" stroke="${W}" stroke-width="4"/><rect x="-142" y="-10" width="${(284*v).toFixed(1)}" height="20" rx="10" fill="${v>.3?CYAN:RED}"/>`+T(0,-34,'VELOCIDADE',16,{w:800,ls:5,col:'#AAA',filt:''}))}
  if(t>34.88){const [o,s]=ap(t,34.88);const cx=BX-40,cy=440;
    h+=`<path d="M${BX-170} ${FY-110} L${cx} ${cy+70}" stroke="${CYAN}" stroke-width="2.5" stroke-dasharray="6 6" opacity="${o*.8}"/>`;
    h+=G(cx,cy,s,o,`<circle r="70" fill="#050505" stroke="${W}" stroke-width="4"/><path d="M-10 -40 L-10 40" stroke="${W}" stroke-width="6"/><path d="M6 -40 Q12 0 6 40" stroke="${CYAN}" stroke-width="5" stroke-dasharray="8 6" fill="none"/><path d="M-6 0 L2 0" stroke="${GOLD}" stroke-width="3"/>`+T(150,8,'UM FIO',24,{w:900,ls:4,col:GOLD}))}
  if(t>36.48&&t<38.1){const [o,s]=ap(t,36.48,37.8);h+=G(X-250,620,s,o,wall(1))+G(X-250,550,s*(t>36.9?1:0),o,xRed(1.3))}
  if(t>39.2){const [o,s]=ap(t,39.2);h+=G(X-250,520,s*1.1,o,pillC('NUNCA CHEGA',CYAN,{size:26}))}
  return h}
// E: Achilles & tortoise → hand scene
function sE(t){const X=6000;let h=floor(X);
  if(t<44.3){const o=ap(t,40.4,44.0)[0];const tx=lerp(X+150,X+260,seg(t,40.4,44.2));let ax=X-380;const steps=[41.0,41.9,42.6,43.2,43.7];steps.forEach((st,i)=>{if(t>st){const gap=tx-ax;ax+=gap*.5*ease(seg(t,st,st+.35))}});
    h+=person(ax,FY,t,{op:o,s:.85,headDY:Math.abs(Math.sin(t*10))*-4})+G(ax,FY,.85,o,crest());h+=G(tx,FY-4,1,o,tortoise(t,.9,1));
    if(t>41.56){const [o2,s2]=ap(t,41.56,44.0);h+=G(ax,FY+44,s2,o2,T(0,0,'AQUILES',16,{w:800,ls:4,col:'#BBB',filt:''}))+G(tx+20,FY+44,s2,o2,T(0,0,'TARTARUGA',16,{w:800,ls:4,col:'#BBB',filt:''}))}
    if(t>43.28){const [o2,s2]=ap(t,43.28,44.0);h+=G(X-80,470,s2,o2,pillC('ZENÃO · GRÉCIA',GOLD,{size:20}))}}
  if(t>44.24){const o=ap(t,44.24)[0];h+=person(X-300,FY,t,{op:o})+person(X+320,FY,t,{op:o,ph:1});
    h+=G(X-130,560,1,o,aura(t,1,78))+G(X-130,560,1,o,hand(1,W,-1));
    if(t>46.48){const q=1-Math.pow(1-seg(t,47.2,49.28),3);const hx=lerp(X+220,X+15,q)+(t>49.28?tr(t,45,2):0);h+=G(hx,560,1,ap(t,46.48)[0],hand(1,W,1))}
    if(t>49.28){const [o2,s2]=ap(t,49.28);h+=G(X-40,400,s2,o2,pillC('TRAVOU NO AR',RED,{size:22}))}}
  return h}
// F: perfect math all the time → Six Eyes → without them, no Infinity
function sF(t){const X=7500;let h=floor(X);
  const broken=t>60.88;const ao=broken?Math.max(0,1-seg(t,61.0,62.2))*(Math.sin(t*30)>0?1:.3):1;
  h+=person(X-290,FY,t,{op:ap(t,50.4)[0]})+G(X-290,FY-110,1,ap(t,50.4)[0]*ao,aura(t,1,150));
  if(t>50.72&&t<55.6){const [o]=ap(t,50.72,55.3);h+=G(X+180,540,1,o,mathStream(t))}
  if(t>53.24&&t<55.6){const [o,s]=ap(t,53.24,55.3);h+=G(X+180,760,s,o,pillC('SEM PARAR',CYAN,{size:18}))}
  if(t>55.44){const o=ap(t,55.44)[0];const cx=X+180,cy=540;const open=t>60.88?1-ease(seg(t,60.88,61.4)):1;
    if(t>59.52&&t<61.2){for(let i=0;i<14;i++){const a=i*0.45+t*.8,r=150+40*Math.sin(t*2+i);h+=`<circle cx="${(cx+Math.cos(a)*r).toFixed(1)}" cy="${(cy+Math.sin(a)*r*.75).toFixed(1)}" r="4" fill="${CYAN}" opacity="${(o*(1-seg(t,60.9,61.2))*.8).toFixed(2)}"/>`}}
    for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;const [o2,s2]=ap(t,56.96+i*.1);h+=G(cx+Math.cos(a)*90,cy+Math.sin(a)*90,s2,o2*o,eye(1.2,open))}
    if(t>56.96){const [o2,s2]=ap(t,56.96);h+=G(cx,cy,s2,o2,T(0,9,'6',30,{w:900,ls:0,col:CYAN}))+G(cx,cy+170,s2,o2,I.pill('SEIS OLHOS',{size:20}))}
    if(t>62.24){const [o2,s2]=ap(t,62.24);h+=G(X-290,480,s2,o2,xRed(1.4))+G(X-290,FY+50,s2,o2,pillC('NÃO FUNCIONA',RED,{size:18}))}}
  return h}
// G: Blue pulls, Red pushes, together Purple erases
function sG(t){const X=9000;let h=floor(X);const SX=X+120,SY=540;
  h+=person(X-330,FY,t,{op:ap(t,63.4)[0]})+G(X-330,FY-110,1,ap(t,63.4)[0]*(t<70?1:.6),aura(t,1,150));
  // crates around
  if(t>64.64&&t<70.3){const pos=[[-200,-90],[200,-70],[-180,110],[190,120],[0,-170]];pos.forEach(([dx,dy],i)=>{let k=1;
      if(t>66.4)k=lerp(1,.32,ease(seg(t,66.4,67.4)));if(t>68.68)k=lerp(.32,1.45,ease(seg(t,68.68,69.3)));
      const o=ap(t,64.64+i*.08,69.1)[0];h+=G(SX+dx*k,SY+dy*k,1,o,`<g transform="rotate(${(t>66.4?(t-66.4)*120*(i%2?1:-1):0).toFixed(1)})">${crate(1)}</g>`)})}
  if(t>65.92&&t<68.1){const [o,s]=ap(t,65.92,67.9);h+=G(SX,SY,s,o,sphere(t,BLUE,44))+G(SX,SY+150,s,o,pillC('AZUL',BLUE,{size:20}))}
  if(t>68.08&&t<70.3){const [o,s]=ap(t,68.08,70.0);h+=G(SX,SY,s,o,sphere(t,RED,44))+G(SX,SY+150,s,o,pillC('VERMELHO',RED,{size:20}))}
  if(t>70.4&&t<71.95){const q=eio(seg(t,70.8,71.88));h+=G(lerp(SX-130,SX,q),SY,1,ap(t,70.4)[0],sphere(t,BLUE,36))+G(lerp(SX+130,SX,q),SY,1,ap(t,70.4)[0],sphere(t,RED,36))}
  if(t>71.88){const [o,s]=ap(t,71.88);const bx=X-120;h+=G(bx,SY,s,o,sphere(t,PURPLE,56))+G(bx,SY+150,s,o,pillC('ROXO',PURPLE,{size:22}));
    // row of crates to erase
    [220,300,380].forEach((dx,i)=>{const er=t>72.64?seg(t,72.7+i*.12,73.1+i*.12):0;h+=G(X+dx,SY,1,ap(t,71.9+i*.08)[0],crate(1)).replace(/stroke="#C9A27A"/g,`stroke="#C9A27A" opacity="${(1-er).toFixed(2)}"`)+(er>0?N(X+dx,SY,1,er,`<rect x="-30" y="-30" width="60" height="60" fill="none" stroke="#777" stroke-width="2.5" stroke-dasharray="6 6"/>`):'')});
    if(t>72.64){const q=ease(seg(t,72.64,73.0));const w=lerp(0,560,q);const fo=1-seg(t,73.6,74.3);h+=`<rect x="${bx}" y="${SY-34}" width="${w.toFixed(1)}" height="68" rx="34" fill="${PURPLE}" opacity="${(.55*fo).toFixed(2)}" filter="url(#tg)"/><rect x="${bx}" y="${SY-12}" width="${w.toFixed(1)}" height="24" rx="12" fill="#fff" opacity="${(.7*fo).toFixed(2)}"/>`}}
  return h}
// H: choice Infinity or Purple + follow
function sH(t){const X=10500;let h=floor(X);
  h+=person(X-330,FY,t,{op:ap(t,74.6)[0]});
  if(t>74.92&&t<81.5){const [o,s]=ap(t,74.92,81.3);h+=G(X-330,470,s,o,comment(seg(t,74.92,75.4)))}
  if(t<81.5){if(t>77.24){const [o,s]=ap(t,77.24,81.3);const hl=t<79.6?1:.55;h+=G(X+20,540,s,o*hl,aura(t,1,80)+infSym(1,CYAN,5).replace('<path','<path transform="scale(.45)"'))+G(X+20,670,s,o*hl,pillC('INFINITO',CYAN,{size:20}))}
    if(t>78.0){const [o,s]=ap(t,78.0,81.3);h+=G(X+165,540,s,o,T(0,12,'OU',30,{w:900,ls:2,col:'#AAA'}))}
    if(t>79.64){const [o,s]=ap(t,79.64,81.3);h+=G(X+310,540,s,o,sphere(t,PURPLE,48))+G(X+310,670,s,o,pillC('ROXO',PURPLE,{size:20}))}}
  if(t>81.52){const cl=t>82.4;const [o3,s3]=ap(t,81.52);const pul=cl?1+.06*Math.sin((t-82.4)*8)*Math.exp(-(t-82.4)*2):1;
    h+=G(X+150,560,s3*pul,o3,`<rect x="-160" y="-36" width="320" height="72" rx="36" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><g transform="translate(-118 0)">${cl?`<path d="M-12 0 L-4 9 L12 -9" stroke="#050505" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<path d="M-12 0 L12 0 M0 -12 L0 12" stroke="${W}" stroke-width="5" stroke-linecap="round"/>`}</g>`+T(18,9,cl?'SEGUINDO':'SEGUIR',26,{w:900,ls:4,filt:'',col:cl?'#050505':W}));
    if(cl)h+=G(X+150,560,1,1-seg(t,83.2,84.0),sparkle(t,1,190,CYAN))}
  return h}
const SCENES=[[sA,0,8.2],[sB,6.3,18.4],[sC,16.5,32],[sD,30.1,41.5],[sE,39.6,51.6],[sF,49.6,64.5],[sG,62.6,75.7],[sH,73.8,99]];
const TOTAL=84.5;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(.25, ease(seg(t,28.6,29.0))*(1-ease(seg(t,30.6,31.0)))*.5, ease(seg(t,63.3,63.8))*(1-ease(seg(t,74.3,74.8)))*.4);
  const flash=(t>11.28&&t<11.6?(1-seg(t,11.28,11.6))*.1:0)+(t>71.88&&t<72.2?(1-seg(t,71.88,72.2))*.12:0)+(t>72.64&&t<73.0?(1-seg(t,72.64,73.0))*.15:0);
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
  <rect width="1080" height="1080" fill="#fff" opacity="${flash.toFixed(3)}"/>
  <rect width="1080" height="1080" fill="#000" opacity="${(1-fade).toFixed(3)}"/>`;
}
window.render=render;window.TOTAL=TOTAL;
window.SFX=[
 [0.1,'pop',.4],[3.08,'shield',.6],[4.84,'whoosh',.5],[5.4,'thud',.5],[5.42,'glitch',.3],[6.08,'throwswoosh',.5],[6.6,'thud',.4],[6.62,'glitch',.3],
 [6.9,'whoosh',.4],[7.96,'pop',.6],[9.12,'pop',.5],[11.28,'neon',.7],[11.3,'riser2',.3],[14.24,'paper',.6],[15.68,'pop',.5],
 [17.15,'whoosh',.4],[18.64,'whoosh',.4],[22.4,'tap',.8],[22.42,'pop',.4],[24.64,'tap',.8],[24.66,'pop',.4],[26.88,'tap',.8],[26.9,'pop',.4],[27.6,'ticks',.5],[29.6,'pop',.5],
 [30.75,'whoosh',.4],[31.0,'whoosh',.4],[34.4,'glitch',.3],[34.88,'pop',.5],[36.48,'thud',.4],[36.9,'error',.5],[39.2,'ding',.6],
 [40.25,'whoosh',.4],[41.0,'steps',.4],[41.56,'pop',.4],[43.28,'pop',.5],[44.24,'whoosh',.4],[44.3,'shield',.4],[47.2,'swirl',.3],[49.28,'glitch',.4],[49.3,'pop',.6],
 [50.3,'whoosh',.4],[50.72,'typing',.5],[53.24,'pop',.4],[56.96,'sparkle',.6],[57.0,'neon',.5],[59.52,'swirl',.4],[60.88,'glitch',.6],[61.0,'fadeout',.4],[62.24,'error',.6],
 [63.3,'whoosh',.4],[64.64,'pop',.4],[65.92,'vacuum',.6],[66.4,'swirl',.4],[68.08,'boom',.4],[68.68,'whoosh',.6],[70.4,'riser',.4],[71.88,'hit',.6],[72.64,'boom',.8],[72.66,'whoosh',.5],
 [74.5,'whoosh',.4],[74.92,'pop',.5],[77.24,'shield',.5],[78.0,'pop',.4],[79.64,'pop',.6],[81.52,'pop',.7],[82.4,'click',1.2],[82.46,'smallwin',.8],
].filter(x=>x[2]>0);
