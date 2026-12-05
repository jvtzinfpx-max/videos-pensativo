// ===== Mega da Virada 2026 — times in ORIGINAL voice time (voice sped up by K) =====
const K=1.07;
const CAM=[
 [0,0,560,1.08,0],[0.3,0,560,1.0,4.8],
 [5.3,1500,560,1,.7],
 [18.7,3000,560,1,.7],
 [29.7,4500,560,1,.7],
 [39.45,6000,560,1,.7],
 [51.35,7500,560,1,.7],
 [60.75,9000,560,1,.7],
 [67.95,10500,560,1,.7],
 [79.45,12000,560,1,.7],[80.2,12000,560,1.03,8.0],
];
const PUNCH=[[2.44,.06],[4.68,.06],[5.76,.05],[9.36,.06],[11.04,.05],[12.64,.05],[13.92,.04],[17.84,.06],[20.72,.04],[22.56,.07],[25.84,.04],[28.8,.07],[32.4,.06],[33.64,.05],[35.64,.05],[37.36,.07],[41.52,.05],[43.72,.08],[46.96,.05],[50.16,.05],[52.64,.05],[54.44,.05],[55.52,.05],[59.44,.04],[60.12,.05],[62.8,.05],[65.68,.05],[69.36,.07],[72.8,.05],[74.24,.05],[76.88,.09],[81.52,.05],[84.16,.05],[88.0,.06]];
const SHAKE=[[9.36,.3,3],[43.72,.35,4],[76.88,.4,5]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.07,'PENSA COMIGO...'],[1.2,'E SE O BILHETE DE R$ 1 BILHÃO','ESTIVESSE NO SEU BOLSO?',3.44],
 [5.5,'MEGA DA VIRADA 2026'],[7.6,'PRIMEIRA SURPRESA:','NÃO VAI SER NA VIRADA',9.04],[10.92,'A CAIXA MUDOU O SORTEIO','PRO DIA 1º DE JANEIRO, 11H',12.24],[15.0,'NO ANO PASSADO','O SORTEIO ATRASOU',17.4],
 [18.94,'AGORA, A SUA CHANCE'],[20.72,'JOGO DE 6 NÚMEROS:','1 CHANCE EM 50 MILHÕES',22.56],[24.48,'MAIS GENTE DO QUE MORA','NO ESTADO DE SP INTEIRO',25.84],[28.68,'...E SAIR O SEU!'],
 [30.05,'MAS TEM UM DETALHE'],[31.24,'A MEGA DA VIRADA','NÃO ACUMULA',32.4],[33.44,'NINGUÉM ACERTOU OS 6?','O PRÊMIO DESCE PRO 5',35.12],[37.36,'ALGUÉM VAI SAIR','MILIONÁRIO',38.0],
 [39.68,'SÓ QUE TALVEZ','VOCÊ TENHA QUE DIVIDIR',40.72],[42.4,'EM 2018','52 BILHETES ACERTARAM',43.72],[45.92,'CADA UM LEVOU SÓ','R$ 5,8 MILHÕES',46.72],[48.88,'NO ANO PASSADO','FORAM 6 GANHADORES',49.76],
 [51.58,'O BILHETE VALE','COMO DINHEIRO VIVO',52.48],[53.72,'QUEM ESTIVER COM O PAPEL','PODE RECEBER',55.2],[56.36,'POR ISSO, ESCREVA ATRÁS','SEU NOME E SEU CPF',57.88],
 [60.95,'E SE VOCÊ ESQUECER?'],[62.4,'SÃO SÓ 90 DIAS'],[64.16,'DEPOIS, VAI PRO FIES','O CRÉDITO DOS ESTUDANTES',66.28],
 [68.1,''],[69.96,'O JOGO MAIS CARO','COM 20 NÚMEROS',71.2],[72.52,'CUSTA','R$ 232.560',72.8],[75.24,'E MESMO ASSIM...','A CHANCE É DE 1 EM 1.292',76.04],
 [79.6,'QUAL PARTE TE','SURPREENDEU MAIS?',80.24],[86.84,'ME CONTA AQUI...'],[87.84,'E ME SEGUE PRA VER','O RESULTADO NO DIA 1º',88.48],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
const SIX=[4,17,23,38,45,56];
// A: hook — the R$ 1 billion ticket in your pocket
function sA(t){const X=0;let h=floor(X);
  const px=X-230;h+=person(px,FY,t,{op:ap(t,.2)[0],ring:t>4.9?.7:0});
  // pocket on body
  if(t>4.4){const po=ap(t,4.4)[0];h+=N(px,FY,1,po,`<path d="M-22 -62 L22 -62 L18 -28 Q0 -20 -18 -28 Z" fill="none" stroke="#050505" stroke-width="5" stroke-linejoin="round"/>`);
    if(t>5.0)h+=N(px,FY-80,1,1,sparkle(t,1-seg(t,5.6,6.2),70))}
  if(t>1.52&&t<5.1){const [o,s]=ap(t,1.52);const fl=eio(seg(t,4.5,5.0));const x=lerp(X+150,px,fl),y=lerp(560,FY-45,fl);const sc=lerp(1.05,.12,fl);
    h+=G(x,y,s*sc,o,`<g transform="rotate(${(Math.sin(t*2)*3-fl*30).toFixed(1)})">${ticket(t,seg(t,1.52,2.3),SIX.filter((n,i)=>t>2.0+i*.12),{glow:seg(t,2.44,2.8)})}</g>`)}
  if(t>2.44&&t<4.6){const [o,s]=ap(t,2.44,4.3);const v=ease(seg(t,2.44,3.3));h+=G(X+150,395,s,o,T(0,0,v<1?'R$ '+Math.round(v*1000)+' MILHÕES':'R$ 1 BILHÃO',44,{w:900,ls:2,col:GOLD}))+N(X+150,395,1,o,sparkle(t,seg(t,3.3,3.6),150))}
  return h}
// B: Mega da Virada → not at New Year's Eve → Jan 1st 11h → last year it was delayed
function sB(t){const X=1500;let h=floor(X);
  h+=person(X-330,FY,t,{op:ap(t,5.5)[0],headDY:t>9.36&&t<10.4?6:0});
  // phase 1: globe spinning
  if(t>5.76&&t<9.3){const [o,s]=ap(t,5.76,9.0);h+=G(X+170,FY-130,s,o,globe(t,seg(t,5.76,6.4),t*120));if(t>6.16){const [o2,s2]=ap(t,6.16,9.0);h+=G(X+170,415,s2,o2,pillC('MEGA DA VIRADA',MEGA,{size:22}))}}
  // phase 2: calendar 31 DEZ with fireworks → X → flips to 1º JAN; clock 11h
  if(t>9.1&&t<15.0){const [o]=ap(t,9.1,14.7);const flip=seg(t,11.04,11.6);
    if(flip<1){const ry=flip;h+=G(X-20+ry*60,FY-170+ry*160,1-ry*.3,o*(1-ry),`<g transform="rotate(${(ry*40).toFixed(1)})">${calBlock('DEZ','31',seg(t,9.1,9.7))}</g>`);
      [[9.5,GOLD,-120,-210],[9.8,BLUE,120,-230],[10.1,RED,0,-260],[10.4,GREEN,-150,-150]].forEach(([st,c,dx,dy])=>{h+=N(X-20+dx,FY-170+dy,1,o,firework(t,st,c,80))});
      if(t>10.2){const [o2,s2]=ap(t,10.2);h+=G(X+80,FY-270,s2,o2*(1-flip),xRed(1.6))}}
    if(t>11.04){const [o2,s2]=ap(t,11.04,14.7);h+=G(X-20,FY-170,1,o2,calBlock('JAN',t>12.64?'1º':'',1,MEGA))}
    if(t>12.64){h+=N(X-20,FY-170,1,ap(t,12.64)[0],sparkle(t,1-seg(t,13.2,13.8),150,GOLD))}
    if(t>13.8){const [o2,s2]=ap(t,13.8,14.7);h+=G(X+250,FY-200,s2,o2,clockSun(t,seg(t,13.8,14.3),ease(seg(t,13.92,14.6))))+G(X+250,FY-60,s2,o2,pillC('11H',GOLD,{size:24}))}}
  // phase 3: last year: crowd betting, draw delayed (spinner)
  if(t>15.0){const [o,s]=ap(t,15.0);h+=G(X+200,FY-130,s,o,globe(t,seg(t,15.0,15.6),t*25,.3))+G(X+200,415,s,o,pillC('2025',W,{size:22}));
    if(t>16.04){const n=Math.min(9,Math.floor((t-16.04)*10)+1);for(let i=0;i<n;i++){const x=X-230+(i%5)*58+(i>4?29:0),y=FY-(i>4?0:0)-Math.abs(Math.sin(t*4+i))*5;h+=G(x,y+(i>4?0:0),1,ap(t,16.04+i*.1)[0],mini(0,0,i>4?.34:.3,i%2?'#DDD':W))}}
    if(t>16.6){h+=G(X+200,FY-130,1,ap(t,16.6)[0],`<circle r="44" fill="#050505" opacity=".7"/>`+spinner(t))}
    if(t>17.84){const [o2,s2]=ap(t,17.84);const tr=Math.sin(t*30)*2;h+=G(X-90+tr,480,s2,o2,dpillC('ATRASOU',RED,26))}}
  return h}
// C: your chance: 1 in 50 million → more people than the whole state of São Paulo → and it's yours
function sC(t){const X=3000;let h=floor(X);
  h+=person(X-330,FY,t,{op:ap(t,18.8)[0],s:.95});
  if(t>20.72&&t<24.6){const [o,s]=ap(t,20.72,24.3);const nm=SIX.filter((n,i)=>t>21.0+i*.2);h+=G(X+130,530,s,o,ticket(t,seg(t,20.72,21.3),nm));
    if(t>22.56){const [o2,s2]=ap(t,22.56,24.3);h+=G(X+130,715,s2,o2,pillC('1 EM 50 MILHÕES',GOLD,{size:24}))}}
  if(t>24.48){const [o]=ap(t,24.48);h+=G(X+70,560,1,o,spState(t,seg(t,24.5,25.6),ease(seg(t,25.84,27.9)),t>28.8?back(seg(t,28.8,29.4)):0));
    if(t>27.44){const [o2,s2]=ap(t,27.44);h+=G(X+70,735,s2,o2,I.pill('ESTADO DE SÃO PAULO',{size:20}))}
    if(t>28.8){const [o2,s2]=ap(t,28.8);h+=G(X+260,420,s2,o2,pillC('VOCÊ!',GOLD,{size:24,fill:false}))+N(X+130,540,1,o2,sparkle(t,1-seg(t,29.4,30),90))}}
  return h}
// D: it doesn't roll over: nobody hits 6 → prize goes down to 5 → somebody becomes a millionaire
function sD(t){const X=4500;let h=floor(X);
  h+=G(X+20,FY,1,ap(t,30.3)[0],stairs(seg(t,30.3,31.2)));
  if(t>31.44){const [o,s]=ap(t,31.44);const d=eio(seg(t,35.64,36.5));const x=lerp(X+190,X-5,d),y=lerp(FY-210-52,FY-140-52,d)-Math.sin(d*Math.PI)*60;
    h+=G(x,y,s*.5,o,`<g transform="rotate(${(Math.sin(d*Math.PI)*-12).toFixed(1)})">${cheque(t,seg(t,31.44,32.0))}</g>`)}
  if(t>32.4&&t<37.3){const [o,s]=ap(t,32.4,37.0);h+=G(X-280,430,s,o,dpillC('NÃO ACUMULA',W,22))}
  if(t>33.64){const [o,s]=ap(t,33.64,37.1);h+=G(X+190,FY-410,s,o,xRed(1.1))+G(X+190,FY-355,s,o,T(0,0,'NINGUÉM',18,{w:900,ls:3,col:RED,filt:''}))}
  if(t>35.64&&t<37.3){const [o]=ap(t,35.64,37.0);const q=seg(t,35.64,36.4);h+=N(X+130,FY-250+q*30,1,o,`<path d="M0 -20 L0 20 M-12 8 L0 22 L12 8" stroke="${GOLD}" stroke-width="5" fill="none" stroke-linecap="round"/>`)}
  if(t>37.36){const j=Math.abs(Math.sin((t-37.36)*7))*30*Math.exp(-(t-37.36)*1.6);h+=person(X-175,FY-70-j,t,{op:ap(t,37.36)[0],s:.62,ring:.9});
    const [o,s]=ap(t,37.36);h+=G(X-280,430,s,o,pillC('MILIONÁRIO',GOLD,{size:24}))+N(X-90,FY-210,1,o,sparkle(t,1,120))}
  return h}
// E: sharing: 2018 → 52 tickets, R$ 5,8 mi each; last year 6 winners
const PIECES=(()=>{const a=[];for(let i=0;i<52;i++){const r=Math.floor(i/13),c=i%13;a.push([c,r])}return a})();
function sE(t){const X=6000;let h=floor(X);
  h+=person(X-340,FY,t,{op:ap(t,39.5)[0],s:.9,dim:t>46.7&&t<48.8?.4:0});
  const cx=X+110,cy=520;
  if(t>39.68&&t<43.8){const [o,s]=ap(t,39.68);h+=G(cx,cy,s,o,cheque(t,seg(t,39.7,40.3)));
    if(t>41.52){let d='';for(let c=1;c<13;c++)d+=`M${-180+c*27.7} -85 L${-180+c*27.7} 85 `;for(let r=1;r<4;r++)d+=`M-180 ${-85+r*42.5} L180 ${-85+r*42.5} `;h+=N(cx,cy,1,o,PC(d,seg(t,41.52,42.3),2.5,RED,'stroke-dasharray="6 6"'))}}
  if(t>43.72&&t<48.9){const sp=back(seg(t,43.72,44.6));const fo=1-seg(t,48.5,48.9);PIECES.forEach(([c,r],i)=>{const x0=-180+(c+.5)*27.7,y0=-85+(r+.5)*42.5;const x1=(c-6)*36,y1=(r-1.5)*58;
      const x=lerp(x0,x1,sp),y=lerp(y0,y1,sp)+Math.sin(t*3+i)*2;h+=N(cx,cy,1,fo,`<rect x="${(x-12).toFixed(1)}" y="${(y-18).toFixed(1)}" width="24" height="36" rx="3" fill="${GOLD}" fill-opacity=".35" stroke="${GOLD}" stroke-width="2.5"/>`)});
    const v=Math.round(52*ease(seg(t,43.72,45.2)));h+=G(cx,cy+170,ap(t,43.72,48.5)[1],fo,T(0,0,v+' BILHETES',34,{w:900,ls:2,col:GOLD}))}
  if(t>42.4&&t<48.7){const [o,s]=ap(t,42.4,48.4);h+=G(X-340,470,s,o,I.pill('2018',{size:22}))}
  if(t>45.92&&t<48.7){const [o,s]=ap(t,46.72,48.4);h+=G(cx,cy-140,s,o,pillC('R$ 5,8 MI CADA',W,{size:22}))}
  if(t>48.88){const [o,s]=ap(t,48.88);h+=G(X-340,470,s,o,I.pill('2025',{size:22}));
    for(let i=0;i<6;i++){const st=50.16+i*.12;const [o2,s2]=ap(t,st);const x=cx-250+i*100,b=Math.abs(Math.sin(t*3+i))*5;h+=G(x,FY-b,1,o2,mini(0,0,.5*s2,W))+G(x,FY-130-b,s2,o2,`<rect x="-26" y="-14" width="52" height="28" rx="3" fill="${GOLD}" fill-opacity=".3" stroke="${GOLD}" stroke-width="3"/>`)}
    if(t>50.16){const [o2,s2]=ap(t,50.16);h+=G(cx,440,s2,o2,pillC('6 GANHADORES',GOLD,{size:22}))}}
  return h}
// F: the ticket is like cash: whoever holds it gets paid → write name + CPF on the back
function sF(t){const X=7500;let h=floor(X);
  h+=person(X-340,FY,t,{op:ap(t,51.4)[0],s:.9,headDY:t>53.9&&t<56.3?4:0});
  // phase 1: ticket = note
  if(t>51.76&&t<53.8){const [o,s]=ap(t,51.76,53.5);h+=G(X-40,520,s*.75,o,ticket(t,seg(t,51.76,52.3),SIX));
    if(t>52.64){const [o2,s2]=ap(t,52.64,53.5);h+=G(X+120,520,s2,o2,T(0,18,'=',60,{w:900,ls:0}))+G(X+250,520,s2*1.1,o2,note(seg(t,52.64,53.1)))}}
  // phase 2: ticket on the floor, stranger picks it up
  if(t>53.72&&t<56.5){const [o]=ap(t,53.72,56.2);const fall=ease(seg(t,53.72,54.2));const pick=eio(seg(t,54.9,55.5));
    const tx=X+100,ty=lerp(520,FY-14,fall)-pick*180;h+=G(tx+pick*40,ty,.42,o,`<g transform="rotate(${(fall*-8+pick*8).toFixed(1)})">${ticket(t,1,SIX)}</g>`);
    const wi=ease(seg(t,54.2,54.9));h+=ghostP(lerp(X+520,X+200,wi),FY,t,o*clamp(wi*2));
    if(t>55.52){const [o2,s2]=ap(t,55.52,56.2);h+=G(X,410,s2,o2,dpillC('QUEM TEM O PAPEL, RECEBE',GOLD,20))}}
  // phase 3: flip to the back and write name + CPF
  if(t>56.36){const [o]=ap(t,56.36);const fl=seg(t,57.0,57.5);const sx=Math.abs(Math.cos(fl*Math.PI));const back_=fl>.5;
    h+=G(X+90,540,1,o,`<g transform="scale(${sx.toFixed(3)} 1)">${back_?ticketBack(t,1,seg(t,58.12,59.1),seg(t,59.2,60.0)):ticket(t,seg(t,56.36,56.8),SIX)}</g>`);
    if(t>58.0&&t<60.4){const w=seg(t,58.12,59.1),c=seg(t,59.2,60.0);let px,py;if(t<59.15){px=-44+w*182;py=-48+Math.sin(t*30)*5}else{px=-44+c*182;py=32+Math.sin(t*30)*5}
      h+=G(X+90+px,540+py,1,ap(t,58.0,60.2)[0],pen())}
    if(t>60.12){const [o2,s2]=ap(t,60.12);h+=G(X+260,430,s2,o2,checkG(1.3))}}
  return h}
// G (whisper): forget it? only 90 days → then the money goes to FIES (student credit)
function sG(t){const X=9000;let h=floor(X);
  h+=person(X-340,FY,t,{op:ap(t,60.8)[0],s:.9,dim:.25});
  if(t>61.12){const [o,s]=ap(t,61.12);const gray=t>64.6?1:0;h+=G(X-110,560,s*.62,o*(1-seg(t,66.8,67.4)*.5),ticket(t,seg(t,61.12,61.7),SIX,{gray}))}
  if(t>62.8&&t<65.2){const [o,s]=ap(t,62.8,64.9);const v=Math.round(90*(1-ease(seg(t,63.4,64.7))));h+=G(X+220,520,s,o,dayBox(v,seg(t,62.8,63.3),v<20?RED:W))}
  if(t>65.04){for(let i=0;i<4;i++){const q=eio(seg(t,65.04+i*.15,65.9+i*.15));if(q<=0||q>=1)continue;const x=lerp(X-110,X+220,q),y=lerp(560,500,q)-Math.sin(q*Math.PI)*120;h+=G(x,y,.45,1,note(1))}
    const [o,s]=ap(t,65.68);h+=G(X+220,520,s,o,capelo(seg(t,65.68,66.2)))+G(X+220,640,s,o,pillC('FIES',BLUE,{size:24}));
    if(t>66.4){const [o2,s2]=ap(t,66.4);for(let i=0;i<3;i++)h+=G(X+150+i*70,FY-Math.abs(Math.sin(t*3+i))*4,1,o2,mini(0,0,.3*s2,i==1?'#DDD':W))}}
  return h}
// H: craziest part: 20-number game costs R$ 232.560 → still 1 in 1.292
const TWENTY=[3,7,11,14,18,22,25,29,31,34,37,40,42,46,49,51,53,57,59,60];
function sH(t){const X=10500;let h='';
  if(t<70.0){const [o,s]=ap(t,68.15,69.8);h+=G(X,470,s,o,T(0,0,'E AGORA',40,{w:900,ls:6,col:'#CCC'}))+G(X,540,s,o,T(0,0,'A PARTE',52,{w:900,ls:6}))+G(X,610,s,o,T(0,0,'MAIS DOIDA',58,{w:900,ls:5,col:GOLD}))}
  if(t>69.9){h+=floor(X,FY,ap(t,69.9)[0]);h+=person(X-350,FY,t,{op:ap(t,69.9)[0],s:.9,dim:t>75.44?.35:0,rot:t>75.44?-5*ease(seg(t,75.44,75.9)):0});
    const sl=eio(seg(t,72.4,73.0));const nm=TWENTY.filter((n,i)=>t>71.44+i*.05);h+=G(lerp(X+100,X-110,sl),lerp(540,530,sl),lerp(1.05,.62,sl),ap(t,70.0)[0],ticket(t,seg(t,70.0,70.6),nm,{glow:seg(t,71.6,72.3)}));
    if(t>72.8){h+=G(X+220,390,1,ap(t,72.8)[0],receipt(t,ease(seg(t,72.8,74.6)),'R$ '+(Math.round(232560*ease(seg(t,73.4,74.4)))).toLocaleString('pt-BR')))}
    if(t>76.88){const [o,s]=ap(t,76.88);h+=G(X+60,735,s,o,pillC('CHANCE: 1 EM 1.292',GOLD,{size:24}))+N(X+60,735,1,o,sparkle(t,1-seg(t,77.5,78.2),200))}}
  return h}
// I: which part surprised you most? → follow to see the result on Jan 1st
function card(t,p,kind,l1,l2,col){let h=PC('M-170 -120 L170 -120 L170 120 L-170 120 Z',p,4.5,col);
  if(p>.55){if(kind==0){for(let i=0;i<12;i++){const c=i%6,r=Math.floor(i/6);h+=`<rect x="${-75+c*26}" y="${-82+r*42+Math.sin(t*3+i)*2}" width="20" height="32" rx="3" fill="${GOLD}" fill-opacity=".35" stroke="${GOLD}" stroke-width="2.5"/>`}}
    else{h+=`<path d="M-50 -90 L50 -90 L50 -14 L40 -4 L30 -14 L20 -4 L10 -14 L0 -4 L-10 -14 L-20 -4 L-30 -14 L-40 -4 L-50 -14 Z" fill="#0d0d0d" stroke="${W}" stroke-width="3.5" stroke-linejoin="round"/>`+T(0,-44,'R$',22,{w:900,ls:0,col:GOLD,filt:''})}
    h+=T(0,46,l1,24,{w:900,ls:2,filt:''})+T(0,82,l2,22,{w:900,ls:2,col,filt:''})}
  return h}
function sI(t){const X=12000;let h=floor(X);
  const mv=eio(seg(t,87.6,88.2));const px=lerp(X,X-280,mv);
  h+=person(px,FY,t,{op:ap(t,79.5)[0],s:.85,headDY:Math.sin(t*2.2)*3});
  if(t>80.24&&t<87.7){const [o,s]=ap(t,80.24,87.4);h+=G(px,450+Math.sin(t*4)*6,s,o,qMark(1.5,GOLD))}
  if(t>81.36&&t<87.8){const [o,s]=ap(t,81.36,87.5);const hl=t>81.5&&t<84.0?1:0;h+=G(X-260,520,s*(hl?1.04:.96),o*(t>84.1?.6:1),card(t,seg(t,81.36,81.9),0,'52 BILHETES','DIVIDINDO',GOLD))}
  if(t>84.0&&t<87.8){const [o,s]=ap(t,84.0,87.5);h+=G(X+260,520,s*1.04,o,card(t,seg(t,84.0,84.5),1,'JOGO DE','R$ 232 MIL',GOLD))}
  if(t>86.84&&t<88.0){const [o,s]=ap(t,86.84,87.7);h+=G(X+150,FY-120,s,o,comment(seg(t,86.84,87.3)))}
  if(t>87.84){const cl=t>88.9;const [o3,s3]=ap(t,87.84);const pul=cl?1+.06*Math.sin((t-88.9)*8)*Math.exp(-(t-88.9)*2):1;
    h+=G(X+150,520,s3*pul,o3,`<rect x="-160" y="-36" width="320" height="72" rx="36" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/>`+T(0,9,cl?'SEGUINDO ✓':'SEGUIR',26,{w:900,ls:4,filt:'',col:cl?'#050505':W}));
    if(cl)h+=G(X+150,520,1,1-seg(t,89.8,90.6),sparkle(t,1,190));
    if(t>88.64){const [o4,s4]=ap(t,88.64);h+=G(X+60,660,s4*.55,o4,globe(t,1,t*120))+G(X+250,660,s4,o4,pillC('RESULTADO 1º JAN',MEGA,{size:18}))}}
  return h}
const SCENES=[[sA,0,6.2],[sB,4.7,19.5],[sC,18.1,30.5],[sD,29.0,40.3],[sE,38.8,52.2],[sF,50.7,61.6],[sG,60.1,68.8],[sH,67.3,80.3],[sI,78.8,99]];
const TEND=91.5;
const TOTAL=+(TEND/K).toFixed(3);
function render(TT){const t=TT*K;
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(TT,0,.25)),1-seg(TT,TOTAL-.45,TOTAL));
  const vig=Math.max(.25, ease(seg(t,60.8,61.3))*(1-ease(seg(t,67.8,68.3)))*.6, ease(seg(t,68.0,68.4))*(1-ease(seg(t,69.9,70.4)))*.55);
  const flash=(t>2.44&&t<2.75?(1-seg(t,2.44,2.75))*.1:0)+(t>28.8&&t<29.1?(1-seg(t,28.8,29.1))*.1:0)+(t>43.72&&t<44.0?(1-seg(t,43.72,44.0))*.1:0)+(t>76.88&&t<77.2?(1-seg(t,76.88,77.2))*.12:0);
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
 [0.1,'pop',.4],[1.52,'paper',.6],[2.0,'marker',.4],[2.44,'chaching',.8],[2.5,'sparkle',.4],[4.5,'throwswoosh',.5],[4.95,'pickup',.5],[5.0,'sparkle',.4],
 [5.3,'whoosh',.4],[5.76,'roulette',.5],[6.16,'pop',.4],[9.1,'pop',.4],[9.5,'firework',.5],[9.8,'firework',.4],[10.1,'firework',.4],[10.2,'error',.5],[11.04,'rip',.6],[11.1,'pageflip',.4],[12.64,'ding',.5],[13.8,'clock',.4],[14.4,'ding',.3],
 [15.0,'pop',.4],[16.04,'crowd',.35],[16.6,'glitch',.3],[17.84,'buzz',.5],
 [18.7,'whoosh',.4],[20.72,'pop',.5],[21.0,'marker',.5],[22.56,'hit',.5],[24.5,'swirl',.4],[25.84,'timelapse',.35],[27.44,'pop',.4],[28.8,'smallwin',.8],[28.85,'sparkle',.5],
 [29.7,'whoosh',.4],[30.3,'pop',.4],[31.44,'paper',.5],[32.4,'stampsoft',.6],[33.64,'error',.5],[35.64,'fall',.4],[36.4,'thud',.4],[37.36,'chaching',.8],[37.4,'sparkle',.5],
 [39.45,'whoosh',.4],[39.7,'pop',.4],[41.52,'marker',.5],[42.4,'pop',.4],[43.72,'rip',.6],[43.75,'coinstream',.5],[45.2,'ding',.4],[46.72,'pop',.4],[47.0,'sad',.35],[48.88,'pop',.4],[50.16,'pop',.4],[50.3,'pop',.4],[50.5,'pop',.4],[50.7,'pop',.4],
 [51.35,'whoosh',.4],[51.76,'paper',.5],[52.64,'notefl',.6],[53.72,'paperdrop',.5],[54.2,'steps',.4],[55.0,'pickup',.5],[55.52,'pop',.5],[56.36,'whoosh',.3],[57.0,'flip',.6],[58.12,'marker',.6],[59.2,'marker',.6],[60.12,'ding',.6],
 [60.75,'whoosh',.3],[62.8,'pop',.4],[63.4,'clockfast',.4],[64.6,'fadeout',.4],[65.04,'coinstream',.4],[65.68,'pop',.5],[66.4,'pop',.3],
 [67.95,'whoosh',.4],[68.15,'hit',.5],[70.0,'pop',.4],[71.44,'marker',.5],[72.8,'register',.6],[73.4,'typing',.4],[74.4,'ding',.4],[75.44,'sad',.4],[76.88,'hit',.6],[76.9,'sparkle',.5],
 [79.45,'whoosh',.4],[80.24,'pop',.5],[81.36,'pop',.6],[84.0,'pop',.6],[86.84,'pop',.5],[87.84,'pop',.6],[88.64,'roulette',.3],[88.9,'click',1.2],[88.96,'smallwin',.8],
].map(x=>[+(x[0]/K).toFixed(3),x[1],x[2]]);
