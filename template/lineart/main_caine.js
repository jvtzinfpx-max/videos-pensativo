const CAM=[
 [0,0,560,1.08,0],[0.3,0,560,1.0,5.0],
 [8.0,1500,560,1,.7],
 [19.7,3000,560,1,.7],
 [33.2,4500,560,1,.7],
 [46.9,6000,560,1,.7],
 [51.5,7500,560,1,.7],
 [66.85,9000,560,1,.7],
 [70.3,10500,560,1,.7],[71.0,10500,560,1.03,6.0],
];
const PUNCH=[[2.4,.05],[7.2,.05],[9.92,.05],[13.28,.05],[18.16,.06],[21.92,.05],[25.04,.04],[29.76,.05],[32.44,.08],[37.84,.07],[39.92,.08],[45.6,.05],[49.08,.06],[50.64,.06],[52.08,.05],[56.64,.05],[58.96,.06],[62.44,.05],[65.28,.05],[68.8,.07],[75.0,.05],[77.92,.04],[80.6,.05]];
const SHAKE=[[32.44,.4,5],[58.96,.35,4]];
function cam(t){let cur=[CAM[0][1],CAM[0][2],CAM[0][3]];
  for(let i=1;i<CAM.length;i++){const k=CAM[i];if(t<k[0])break;const p=eio(seg(t,k[0],k[0]+k[4]));cur=[lerp(cur[0],k[1],p),lerp(cur[1],k[2],p),lerp(cur[2],k[3],p)]}
  cur[0]+=Math.sin(t*.35)*8;cur[1]+=Math.sin(t*.27+1)*5;cur[2]*=1+0.012*Math.sin(t*.22);
  for(const [pt,amt] of PUNCH){const q=t-pt;if(q>=0&&q<.5)cur[2]*=1+amt*Math.sin(Math.PI*q/.5)*(1-q/.5)}
  return cur}
const TITLES=[
 [0.08,'PENSA COMIGO...'],[1.16,'E SE VOCÊ TIVESSE 1 MINUTO','PRA ESCOLHER SEU NOME PRA SEMPRE',3.04],[6.16,'LENDO O LETREIRO','DE UM CINEMA?',7.0],
 [8.24,'FOI O QUE FEZ','O ATOR MICHAEL CAINE',9.28],[10.64,'O ALFRED','DO BATMAN',11.08],[12.0,'MORREU NESTA TERÇA','AOS 93 ANOS',13.12],[15.08,'MAS ELE NÃO NASCEU','MICHAEL CAINE',15.72],[17.16,'O NOME DE VERDADE ERA','MAURICE MICKLEWHITE',18.16],
 [19.9,'QUANDO COMEÇOU A ATUAR','ERA MICHAEL SCOTT',21.2],[23.36,'UM DIA, LIGOU PRA AGENTE','DE UMA CABINE EM LONDRES',24.8],[26.95,'E ELA AVISOU:','JÁ EXISTE OUTRO MICHAEL SCOTT',27.96],[30.76,'PRECISO DE UM','SOBRENOME NOVO',31.3],[32.44,'AGORA!'],
 [33.5,'ELE OLHOU','PELO VIDRO DA CABINE',34.16],[35.4,'O LETREIRO DO CINEMA','ANUNCIAVA UM FILME',36.64],[39.19,'PRONTO:','MICHAEL CAINE',39.92],[41.84,'ANOS DEPOIS, BRINCOU:','SE OLHASSE PRO OUTRO LADO...',43.36],[44.8,'SERIA MICHAEL','101 DÁLMATAS',45.6],
 [47.17,'COM ESSE NOME','FEZ UNS 160 FILMES',48.08],[50.08,'E GANHOU','2 OSCARS',50.64],
 [51.76,'MAS NO PASSAPORTE...','CONTINUOU SENDO MAURICE',53.12],[54.64,'NO AEROPORTO','O SEGURANÇA DIZIA:',55.52],[57.84,'E O DOCUMENTO','DIZIA OUTRO NOME',58.56],[59.92,'ELE FICAVA','ATÉ 1 HORA PARADO',60.48],[62.32,'EM 2016, AOS 83 ANOS','TROCOU O NOME NO PAPEL',65.28],
 [67.1,'O NOME TIRADO DE UM LETREIRO','VIROU O NOME DE VERDADE',68.8],
 [70.61,'AGORA FAZ O TESTE'],[71.88,'A 1ª PALAVRA ESCRITA','QUE VOCÊ ENXERGAR AÍ...',73.2],[74.48,'É O SEU SOBRENOME','DE ARTISTA',75.48],[76.4,'COMPLETA NOS COMENTÁRIOS:','MEU NOME DE ARTISTA SERIA...',77.92],[80.04,'SEGUE O PERFIL','PRA PRÓXIMA HISTÓRIA',80.84],
];
const G=(x,y,s,o,inner)=>g(x,y,s,o,inner,'filter="url(#tg)"');
const N=(x,y,s,o,inner)=>g(x,y,s,o,inner);
function floor(X,y=FY,o=1,w=620){return `<path d="M${X-w} ${y} L${X+w} ${y}" stroke="#8A8A8A" stroke-width="2" opacity="${o}"/>`}
function typedN(str,t0,t,cps=14){if(t<t0)return '';return str.slice(0,Math.min(str.length,Math.floor((t-t0)*cps)+1))}
// A: hook — 1 minute to choose your name forever, reading a cinema sign
function sA(t){const X=0;let h=floor(X);
  const [o,s]=ap(t,1.3);const nm=t<6.2?'':typedN('???',6.2,t,4);
  h+=G(X-150,520,s,o,nameTag(t,seg(t,1.3,1.8),'VOCÊ',{cursor:1}));
  h+=person(X-150,FY,t,{op:ap(t,.2)[0],s:.8,headDY:Math.sin(t*2)*2});
  if(t>2.4){const [o2,s2]=ap(t,2.4);const left=Math.max(0,60-Math.floor((t-2.4)*6));h+=G(X-150,380,s2,o2,pillC('00:'+String(left).padStart(2,'0'),left<30?RED:W,{size:24}))}
  if(t>6.16){const [o3]=ap(t,6.16);h+=G(X+270,FY-230,.7,o3,marquee(t,seg(t,6.16,7.2),['FILME DE','HOJE'],0,{w:360}))}
  return h}
// B: Michael Caine, Alfred, died at 93 — born Maurice Micklewhite
function sB(t){const X=1500;let h=floor(X);
  const po=ap(t,8.3)[0];h+=person(X-250,FY,t,{op:po});
  if(t>10.64){const [o,s]=ap(t,10.64);h+=G(X-250,FY,1,o,bowtie())+G(X-70,FY-150,s,o,cloche(t,seg(t,10.7,11.3)))+G(X-70,FY-150,1,o,`<rect x="-70" y="0" width="140" height="6" fill="#CFCFCF"/>`)}
  let nm='MICHAEL CAINE',strike=0,col=W;if(t>17.2){nm='MAURICE MICKLEWHITE';col=GOLD}else if(t>15.7)strike=seg(t,15.7,16.3);
  if(t>9.52){const [o,s]=ap(t,9.52);const flip=t>16.9&&t<17.5?Math.abs(Math.cos((t-16.9)/.6*Math.PI)):1;h+=G(X+220,470,s,o,`<g transform="scale(1 ${flip.toFixed(3)})">${nameTag(t,1,nm,{strike,col,head:t>17.2?'NOME DE NASCIMENTO':'OLÁ, MEU NOME É',w:440})}</g>`)}
  if(t>12.0&&t<17.0){const [o,s]=ap(t,12.0,16.6);h+=G(X+220,650,s*1.5,o,ribbon())}
  if(t>13.28&&t<17.0){const [o,s]=ap(t,13.28,16.6);h+=G(X+220,FY-20,s,o,pillC('93 ANOS',W,{size:22}))}
  if(t>18.16){const [o,s]=ap(t,18.16);h+=G(X+220,470,s,o*(1-seg(t,19.0,19.7)),sparkle(t,1,230))}
  return h}
// C: Michael Scott → calls agent from London phone booth → "another Michael Scott exists. New surname. NOW."
function sC(t){const X=3000;let h=floor(X);
  // name tag first
  if(t<23.4){const [o,s]=ap(t,19.95,23.2);h+=person(X-200,FY,t,{op:o,s:.85});h+=G(X+160,520,s,o,nameTag(t,seg(t,20,20.5),t>21.9?'MICHAEL SCOTT':'',{cursor:t<21.9?1:0}));
    if(t>20.08){const [o2,s2]=ap(t,20.08,23.2);h+=G(X+160,FY-60,s2,o2,clapper(t,1,t>20.4&&t<21?Math.abs(Math.sin((t-20.4)*10)):0))}}
  if(t>23.3){const bo=ap(t,23.3)[0];
    const inner=`<g transform="translate(0 -6) scale(.62)">${person(0,0,t,{op:1})}</g><g transform="translate(26 -106)">${handset(.9)}</g>`;
    h+=G(X-260,FY,1,bo,booth(t,seg(t,23.4,24.4),{ins:inner}));
    // agent on right
    const ao=ap(t,24.44)[0];h+=person(X+250,FY,t,{op:ao,s:.9,ph:1})+G(X+222,FY-150,1,ao,handset(.9,W));
    // ring waves
    if(t>24.0&&t<26.9){for(let i=0;i<3;i++){const q=((t-24)*1.4+i/3)%1;h+=`<path d="M${X+290+q*40} ${FY-190} q12 -16 0 -32" stroke="${W}" stroke-width="3.5" fill="none" opacity="${(1-q)*.8}"/>`}}
    if(t>26.08&&t<27.9){const [o,s]=ap(t,26.08,27.6);h+=G(X-260,FY+-370,s,o,pillC('LONDRES',RED,{size:18}))}
    if(t>27.96&&t<30.7){const [o,s]=ap(t,27.96,30.5);h+=G(X+120,430,s,o,bubble('JÁ EXISTE OUTRO|MICHAEL SCOTT!',{w:380,tail:'right'}))}
    if(t>29.76&&t<33.3){const [o,s]=ap(t,29.76,33.1);h+=G(X+40,FY,1,o,mini(0,0,.7,'#9A9A9A',true))+G(X+40,FY+36,s,o,T(0,0,'O OUTRO',16,{w:800,ls:4,col:'#A8A8A8',filt:''}))}
    if(t>30.76){const [o,s]=ap(t,30.76);const tr=t>32.44?Math.sin(t*40)*3:0;h+=G(X+150+tr,430,s,o,nameTag(t,1,'MICHAEL ____',{w:380,hgt:170}))}
    if(t>32.44){const [o,s]=ap(t,32.44);h+=G(X+150,540,s*1.1,o,I.dpill('AGORA!',30).replace(/stroke="#FFFFFF" stroke-width="4" stroke-dasharray/,`stroke="${RED}" stroke-width="4" stroke-dasharray`))}}
  return h}
// D: looks through glass → marquee THE CAINE MUTINY → MICHAEL CAINE; joke: 101 Dalmatians
function sD(t){const X=4500;let h=floor(X);
  const look=t<43.4?1:(t<45.9?-1:1);
  const inner=`<g transform="translate(0 -6) scale(.62)">${person(0,0,t,{op:1,headDY:0})}</g><circle cx="${12*look}" cy="${-6-160*.62}" r="5" fill="#050505"/>`;
  h+=G(X-120,FY,1,ap(t,33.3)[0],booth(t,1,{ins:inner}));
  // eye line
  if(t>34.16&&t<39.2){const q=ease(seg(t,34.16,35.0));h+=`<path d="M${X-80} ${FY-200} L${lerp(X-80,X+120,q)} ${lerp(FY-200,FY-300,q)}" stroke="${GOLD}" stroke-width="3" stroke-dasharray="8 8" opacity=".8"/>`}
  if(t>35.3){const [o]=ap(t,35.3);h+=G(X+225,520,.72,o,marquee(t,seg(t,35.3,36.3),[['THE ','CAINE',''],'MUTINY'],t>37.84?ease(seg(t,37.84,38.3)):0,{w:420,posts:false}))}
  if(t>39.19){const [o,s]=ap(t,39.19);let nm=t>39.92?'MICHAEL CAINE':'MICHAEL ____';if(t>45.12&&t<46.9)nm='MICHAEL 101 DÁLMATAS';
    // flying CAINE word from marquee to tag
    if(t>39.19&&t<39.92){const q=eio(seg(t,39.19,39.9));h+=G(lerp(X+225,X+170,q),lerp(440,690,q),1,1,T(0,0,'CAINE',32,{w:900,ls:4,col:GOLD,filt:''}))}
    h+=G(X+170,680,s,o,nameTag(t,1,nm,{col:t>39.92&&t<45.12?GOLD:W,w:380,hgt:170}));
    if(t>39.92&&t<41.5)h+=G(X+170,680,1,1-seg(t,40.8,41.5),sparkle(t,1,150))}
  if(t>41.12&&t<43.2)h+=G(X+40,540,1,1-seg(t,42.6,43.2),laugh(t,1));
  if(t>43.36&&t<46.9){const [o]=ap(t,43.36,46.6);h+=G(X-340,FY-170,.85,o,poster101(t,seg(t,43.36,44.2)))}
  if(t>45.12&&t<46.9)h+=G(X+40,540,1,1-seg(t,46.3,46.9),laugh(t,1));
  return h}
// E: ~160 films, 2 Oscars
function sE(t){const X=6000;let h=floor(X);
  h+=person(X-300,FY,t,{op:ap(t,47.0)[0],s:.85});
  if(t>47.6){const [o]=ap(t,47.6);h+=G(X+80,450,1,o,filmStrip(t,520,t*90))}
  if(t>48.1){const [o,s]=ap(t,48.1);h+=G(X-90,690,s,o,clapper(t,1,Math.abs(Math.sin(t*5))*.8))}
  if(t>49.08){const [o,s]=ap(t,49.08);const v=Math.round(160*ease(seg(t,49.08,50.0)));h+=G(X+140,570,s,o,T(0,0,v+' FILMES',36,{w:900,ls:3,filt:''}))}
  if(t>50.64){[0,1].forEach(i=>{const [o,s]=ap(t,50.64+i*.25);h+=G(X+180+i*120,FY,s,o,statue(1))});h+=G(X+240,FY-90,1,ap(t,50.9)[0],sparkle(t,1,100))}
  return h}
// F: passport still Maurice; airport guard "Hello Michael Caine!"; doc says other name; 1 hour stuck; 2016 at 83 changes on paper
function sF(t){const X=7500;let h=floor(X);
  if(t<54.5){const [o,s]=ap(t,51.6,54.3);const op=ease(seg(t,52.6,53.2));h+=G(X,520,s,o,passport(t,seg(t,51.7,52.2),op));
    h+=person(X-330,FY,t,{op:o,s:.8});if(t>53.8){const [o2,s2]=ap(t,53.8,54.3);h+=G(X+100,650,s2,o2,pillC('AINDA MAURICE',GOLD,{size:18}))}}
  if(t>54.4&&t<62.25){const fo=ap(t,54.4,62.05)[0];
    h+=G(X+20,FY,1,fo,arch(t,seg(t,54.5,55.2),t>58.96?1:0));
    // guard right
    h+=person(X+300,FY,t,{op:fo,s:.9,ph:2})+G(X+300,FY,.9,fo,guardCap());
    // traveller walks into arch then stops
    const wx=lerp(X-420,X+20,ease(seg(t,54.6,57.6)));h+=person(wx,FY,t,{op:fo,s:.8});
    if(t>56.64&&t<58.9){const [o,s]=ap(t,56.64,58.7);h+=G(X+300,410,s,o,bubble('OLÁ,|MICHAEL CAINE!',{w:320,tail:'right'}))}
    if(t>58.0&&t<62.0){const [o,s]=ap(t,58.0,61.8);h+=G(X-300,470,s*.7,o,passport(t,1,1))}
    if(t>58.96&&t<62.0){const [o,s]=ap(t,58.96,61.8);h+=G(X-120,470,s*.85,o,`<circle r="32" fill="#050505" stroke="${RED}" stroke-width="4"/>`+T(0,14,'≠',44,{w:900,ls:0,col:RED,filt:''}))}
    if(t>60.4){const [o,s]=ap(t,60.4,62.0);const a=(t-60.4)*5;h+=G(X+300,540,s*1.3,o,`<circle r="40" fill="#050505" stroke="${W}" stroke-width="4"/><path d="M0 0 L${(26*Math.sin(a)).toFixed(1)} ${(-26*Math.cos(a)).toFixed(1)} M0 0 L${(16*Math.sin(a/12)).toFixed(1)} ${(-16*Math.cos(a/12)).toFixed(1)}" stroke="${W}" stroke-width="4" stroke-linecap="round"/>`)+G(X+300,630,s,o,pillC('1 HORA',RED,{size:18}))}}
  if(t>62.2){const [o]=ap(t,62.2);h+=person(X-330,FY,t,{op:o,s:.8});
    if(t>62.44){const [o2,s2]=ap(t,62.44);h+=G(X-330,520,s2,o2,pillC('2016',GOLD,{size:22}))}
    if(t>63.84){const [o2,s2]=ap(t,63.84);h+=G(X-330,580,s2,o2,I.pill('83 ANOS',{size:18}))}
    h+=G(X-30,560,ap(t,62.4)[1],o,docName(t,seg(t,62.4,63.0),seg(t,65.28,66.4)));
    if(t>65.0&&t<66.6){const q=seg(t,65.28,66.4);h+=G(X-90+q*120,640-Math.abs(Math.sin(q*12))*14,1,ap(t,65.0,66.3)[0],pen(1))}
    if(t>65.8){const [o3,s3]=ap(t,65.8);const fl=t<66.6?Math.abs(Math.cos(seg(t,66.0,66.6)*Math.PI)):1;h+=G(X+290,520,s3*.8,o3,`<g transform="scale(1 ${fl.toFixed(3)})">${passport(t,1,1,t>66.3?'MICHAEL|CAINE':'MAURICE|MICKLEWHITE',t>66.3?GOLD:W)}</g>`);
      if(t>66.5)h+=G(X+330,630,back(seg(t,66.5,66.9)),1,checkG(1))}}
  return h}
// G: the name taken from a sign became the real name
function sG(t){const X=9000;let h=floor(X);
  h+=G(X-300,FY-250,.6,ap(t,66.9)[0],marquee(t,1,[['THE ','CAINE',''],'MUTINY'],1,{w:420}));
  h+=person(X,FY,t,{op:ap(t,67.0)[0],ring:t>68.8?.8:0});
  if(t>67.92){const q=ease(seg(t,68.0,68.8));h+=`<path d="M${X-180} 420 Q${X} ${300} ${lerp(X-180,X+260,q)} ${lerp(420,450,q)}" stroke="${GOLD}" stroke-width="4" stroke-dasharray="10 10" fill="none" opacity=".9"/>`}
  if(t>68.8){const [o,s]=ap(t,68.8);h+=G(X+290,560,s*.75,o,passport(t,1,1,'MICHAEL|CAINE',GOLD))+G(X+290,560,1,o,sparkle(t,1,170))}
  return h}
// H: the test — first written word you see = your artist surname. complete the sentence + follow
function sH(t){const X=10500;let h=floor(X);
  h+=person(X-330,FY,t,{op:ap(t,70.4)[0],s:.85});
  // eye looking around
  if(t>71.88&&t<76.4){const [o,s]=ap(t,71.88,76.2);const a=Math.sin(t*3)*14;h+=G(X-330,520,s,o,`<path d="M-50 0 Q0 -36 50 0 Q0 36 -50 0 Z" fill="#050505" stroke="${W}" stroke-width="4"/><circle cx="${a.toFixed(1)}" cy="0" r="14" fill="${W}"/>`)}
  const words=[['CAFÉ',GOLD,X+60,FY-60,72.4],['SAÍDA',GREEN,X+340,FY-60,72.84],['PROMOÇÃO',RED,X+200,FY-150,73.36]];
  if(t<76.4)words.forEach(([w,c,x,y,st])=>{if(t>st){const [o,s]=ap(t,st,76.2);h+=G(x,y,s,o,wordSign(w,c))}});
  // tag with cycling surname
  if(t>74.48){const cyc=['CAFÉ','SAÍDA','PROMOÇÃO'];let sur=cyc[Math.floor((t-75.0)*1.6+30)%3];if(t<75.0)sur='____';if(t>76.4)sur=t<79.12?'____':'...';
    const [o,s]=ap(t,74.48);h+=G(X+170,450,s,o,nameTag(t,1,'SEU NOME '+sur,{head:'MEU NOME DE ARTISTA',w:460,hgt:180,col:t>75&&t<76.4?GOLD:W,cursor:t>76.4?1:0}))}
  if(t>76.4&&t<80.1){const [o,s]=ap(t,76.4,79.9);h+=G(X+170,650,s,o,comment(seg(t,76.4,76.9)))}
  if(t>80.04){const cl=t>81.0;const [o3,s3]=ap(t,80.04);const pul=cl?1+.06*Math.sin((t-81)*8)*Math.exp(-(t-81)*2):1;
    h+=G(X+170,660,s3*pul,o3,`<rect x="-150" y="-34" width="300" height="68" rx="34" fill="${cl?W:'#050505'}" stroke="${W}" stroke-width="4"/><path d="${cl?'M-118 0 L-108 10 L-92 -10':'M-118 0 L-94 0 M-106 -12 L-106 12'}" stroke="${cl?'#050505':W}" stroke-width="5" stroke-linecap="round" fill="none"/>`+T(14,9,cl?'SEGUINDO':'SEGUIR',24,{w:900,ls:4,filt:'',col:cl?'#050505':W}))}
  return h}
const SCENES=[[sA,0,8.8],[sB,7.4,20.5],[sC,19.0,34.0],[sD,32.5,47.6],[sE,46.2,52.3],[sF,50.8,67.6],[sG,66.1,71.1],[sH,69.6,99]];
const TOTAL=83.3;
function render(t){
  const [cx,cy,z]=cam(t);
  let sx=0,sy=0;for(const [a,d,amp] of SHAKE){const q=t-a;if(q>=0&&q<d){const k=amp*(1-q/d);sx+=Math.sin(q*67)*k;sy+=Math.cos(q*53)*k}}
  let world='';for(const [f,a,b] of SCENES){if(t>=a&&t<=b)world+=f(t)}
  let dust='';for(let i=0;i<26;i++){const px=((i*137.5+t*(6+i%5))%1240)-80, py=((i*89.3-t*(4+i%3))%1080+1080)%1080;dust+=`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${1+(i%3)*.6}" fill="#fff" opacity="${.05+.05*Math.sin(t+i)}"/>`}
  const fade=Math.min(ease(seg(t,0,.25)),1-seg(t,TOTAL-.45,TOTAL));
  const vig=Math.max(.25, ease(seg(t,51.6,52.2))*(1-ease(seg(t,54.4,54.9)))*.5, ease(seg(t,59.9,60.4))*(1-ease(seg(t,62.0,62.4)))*.55);
  const flash=(t>39.92&&t<40.25?(1-seg(t,39.92,40.25))*.12:0)+(t>32.44&&t<32.7?(1-seg(t,32.44,32.7))*.1:0)+(t>68.8&&t<69.1?(1-seg(t,68.8,69.1))*.1:0);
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
 [0.1,'pop',.4],[1.3,'pop',.5],[2.4,'clockfast',.5],[6.16,'neon',.6],
 [8.0,'whoosh',.4],[8.3,'pop',.4],[9.52,'pop',.6],[10.64,'shopbell',.5],[12.0,'sad',.4],[13.28,'pop',.5],[15.7,'marker',.6],[16.9,'flip',.6],[18.16,'sparkle',.6],
 [19.7,'whoosh',.4],[20.0,'pop',.5],[20.4,'snap',.25],[21.92,'typing',.5],[23.4,'door',.5],[24.0,'ring',.5],[24.8,'pickup',.6],[26.08,'pop',.4],[27.96,'pop',.6],[29.76,'swirl',.4],[30.76,'paper',.5],[32.44,'alarm',.5],[32.44,'hit',.6],
 [33.2,'whoosh',.4],[34.16,'scan',.4],[35.3,'neon',.7],[37.84,'ding',.7],[39.19,'swoosh',0],[39.2,'throwswoosh',.6],[39.92,'chaching',.9],[41.12,'pop',.3],[43.36,'whoosh',.4],[43.5,'pop',.5],[45.12,'pop',.6],
 [46.9,'whoosh',.4],[47.6,'reels',.4],[48.1,'snap',.3],[49.08,'riser',.3],[50.0,'ding',.5],[50.64,'smallwin',.8],[50.9,'sparkle',.5],
 [51.5,'whoosh',.4],[51.7,'pop',.5],[52.6,'pageflip',.6],[53.8,'pop',.5],[54.5,'pop',.4],[54.6,'steps',.5],[56.64,'pop',.5],[58.0,'pageflip',.5],[58.96,'beep',.8],[58.96,'error',.7],[60.4,'clock',.5],
 [62.44,'pop',.6],[63.84,'pop',.5],[62.4,'paper',.5],[65.28,'marker',.6],[66.0,'flip',.5],[66.5,'stamp',.8],
 [66.85,'whoosh',.4],[67.0,'neon',.5],[68.0,'swirl',.4],[68.8,'chaching',.8],
 [70.3,'whoosh',.4],[71.88,'pop',.4],[72.4,'pop',.5],[72.84,'pop',.5],[73.36,'pop',.5],[74.48,'pop',.6],[75.0,'reels',.5],[76.4,'notif',.6],[79.12,'typing',.4],[80.04,'pop',.8],[81.0,'click',1.2],[81.06,'smallwin',.8],
].filter(x=>x[2]>0);
