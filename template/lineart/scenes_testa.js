// ===== Kit: número na testa (história hipotética, tema do usuário 08/12) =====
const GOLD='#F2B53A',RED='#E8604C',GREEN='#5CC97A',BLUE='#4DA6E8',BROWN='#A0703E',PINK='#F07FA8';
function PC(d,p=1,sw=5,col=W,extra=''){if(p<=0)return '';return `<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-clamp(p)).toFixed(4)}" stroke="${col}" fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`}
function sparkle(t,a,r=60,col=GOLD){if(a<=0)return '';let h='';for(let i=0;i<8;i++){const an=i*Math.PI/4+t;const rr=r*(.7+.3*Math.sin(t*6+i));h+=`<path d="M${(Math.cos(an)*rr).toFixed(1)} ${(Math.sin(an)*rr-8).toFixed(1)} l0 16 M${(Math.cos(an)*rr-8).toFixed(1)} ${(Math.sin(an)*rr).toFixed(1)} l16 0" stroke="${col}" stroke-width="3.5" stroke-linecap="round" opacity="${a.toFixed(2)}"/>`}return h}
function pillC(txt,col,{fill=false,size=20}={}){return I.pill(txt,{fill,size}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${col}" stroke-width="4"`).replace(/fill="#FFFFFF" letter/,`fill="${col}" letter`)}
function xRed(s=1){return I.x(s).replace(/stroke="#FFFFFF"/g,`stroke="${RED}"`)}
// number colour by value (dark tones, readable on the white head)
function nCol(n){if(n>=100)return '#B07A00';if(n>=75)return '#1E8F4E';if(n<=20)return '#C0392B';return '#1A1A1A'}
// figure = person + accessory + number on the forehead
// o: s, num (number or string), pop (0..1 scale of number), acc:'cap'|'chef'|'tie'|'bun'|'hair', capY (0..1 cap drop), shine, dim, op, rot
function fig(x,y,t,o={}){const s=(o.s||1)*(o.raw?1:1.45),ph=o.ph||0;const hy=-2*Math.sin(t*2.2+ph);const hdy=o.headDY||0;
  let h=person(x,y,t,{s,op:o.op,dim:o.dim,rot:o.rot||0,ph});
  let a='';const hc=-160+hy+hdy;
  if(o.acc==='hair')a+=`<path d="M-36 ${hc-6} Q-40 ${hc+40} -30 ${hc+52} L-22 ${hc+10} M36 ${hc-6} Q40 ${hc+40} 30 ${hc+52} L22 ${hc+10}" stroke="${BROWN}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-33 ${hc-8} Q0 ${hc-46} 33 ${hc-8}" stroke="${BROWN}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  if(o.acc==='bun')a+=`<circle cx="0" cy="${hc-38}" r="13" fill="#BDBDBD"/><path d="M-31 ${hc-6} Q0 ${hc-40} 31 ${hc-6}" stroke="#BDBDBD" stroke-width="7" fill="none"/>`;
  if(o.acc==='chef')a+=`<path d="M-26 ${hc-26} L-26 ${hc-44} Q-44 ${hc-56} -30 ${hc-72} Q-20 ${hc-86} 0 ${hc-78} Q20 ${hc-86} 30 ${hc-72} Q44 ${hc-56} 26 ${hc-44} L26 ${hc-26} Z" fill="#050505" stroke="${W}" stroke-width="4" stroke-linejoin="round"/>`;
  if(o.acc==='tie')a+=`<path d="M-8 -120 L8 -120 L5 -108 L12 -60 L0 -46 L-12 -60 L-5 -108 Z" fill="#050505" stroke="#050505" stroke-width="2"/>`;
  if(o.acc==='cane')a+=`<path d="M52 0 L52 -100 Q52 -116 66 -116" stroke="${BROWN}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  if(o.capY!==undefined&&o.capY>0){const cy=lerp(hc-160,hc-14,ease(o.capY));a+=`<g transform="translate(0 ${cy.toFixed(1)})"><path d="M-34 0 Q-34 -38 0 -38 Q34 -38 34 0 Z" fill="${BLUE}" fill-opacity=".35" stroke="${BLUE}" stroke-width="5" stroke-linejoin="round"/><path d="M-36 0 L58 0 Q62 8 52 10 L-36 6 Z" fill="${BLUE}" stroke="${BLUE}" stroke-width="3"/></g>`}
  if(o.num!==undefined&&(o.pop===undefined||o.pop>0)){const p=o.pop===undefined?1:back(o.pop);const n=o.num;const str=String(n);const col=typeof n==='number'?nCol(n):'#1A1A1A';
    const fy=o.numUp?hc-62:hc+9;const fs=str.length>2?22:27;
    if(o.numUp)a+=`<g transform="translate(0 ${fy}) scale(${p.toFixed(3)})"><rect x="-34" y="-24" width="68" height="40" rx="10" fill="${W}" stroke="${GOLD}" stroke-width="3"/>${T(0,6,str,fs,{w:900,ls:0,col,filt:''})}</g>`;
    else a+=`<g transform="translate(0 ${fy}) scale(${p.toFixed(3)})">${T(0,0,str,fs,{w:900,ls:0,col,filt:''})}</g>`;
    if(o.shine)a+=`<g transform="translate(0 ${hc})" opacity="${o.shine}"><circle r="46" fill="none" stroke="${GOLD}" stroke-width="3" opacity=".8"/>${sparkle(t,1,58)}</g>`}
  return h+`<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${o.rot||0}) scale(${s})" opacity="${(o.op===undefined?1:o.op).toFixed(3)}">${a}</g>`}
// cheval mirror (oval on a stand). inner = svg of the reflection (coords centred in the oval)
let MIRN=0;
function mirror(p=1,inner='',shine=0){const id='mc'+(MIRN++);let h=`<clipPath id="${id}"><ellipse cx="0" cy="-200" rx="88" ry="140"/></clipPath>`;
  h+=PC('M-60 0 L-30 -70 M60 0 L30 -70 M-100 -200 L-88 -200 M100 -200 L88 -200',p,5,BROWN);
  h+=PC('M0 -340 A88 140 0 1 1 0 -60 A88 140 0 1 1 0 -340',p,6,BROWN);
  if(p>.6){h+=`<ellipse cx="0" cy="-200" rx="82" ry="134" fill="${BLUE}" fill-opacity=".08"/><g clip-path="url(#${id})">${inner}<path d="M-50 -300 L-10 -320 M-60 -270 L-30 -284" stroke="#9fd0f2" stroke-width="4" opacity=".5"/></g>`;
    if(shine>0)h+=`<g transform="translate(0 -200)">${sparkle(0,shine,120)}</g>`}
  return h}
// speech bubble with text
function bubble(txt,col=W,w=null,tail='left'){const ww=w||txt.length*15+60;const tx=tail==='left'?-ww/2+30:ww/2-30;const td=tail==='left'?-18:18;
  return `<path d="M${-ww/2+16} -34 L${ww/2-16} -34 Q${ww/2} -34 ${ww/2} -18 L${ww/2} 18 Q${ww/2} 34 ${ww/2-16} 34 L${tx+12} 34 L${tx+td} 56 L${tx-6} 34 L${-ww/2+16} 34 Q${-ww/2} 34 ${-ww/2} 18 L${-ww/2} -18 Q${-ww/2} -34 ${-ww/2+16} -34 Z" fill="#050505" stroke="${col}" stroke-width="4" stroke-linejoin="round"/>`+T(0,8,txt,22,{w:900,ls:1,col,filt:''})}
// bakery counter with bread
function counter(p=1){let h=PC('M-110 0 L-110 -90 L110 -90 L110 0 M-124 -90 L124 -90',p,5,BROWN);if(p>.6)h+=`<path d="M-70 -92 Q-70 -122 -30 -122 Q10 -122 10 -92 Z" fill="${GOLD}" fill-opacity=".35" stroke="${GOLD}" stroke-width="4"/><path d="M-50 -116 L-44 -100 M-30 -120 L-24 -102 M-10 -116 L-4 -100" stroke="${GOLD}" stroke-width="3"/><circle cx="56" cy="-106" r="14" fill="${GOLD}" fill-opacity=".35" stroke="${GOLD}" stroke-width="4"/>`+T(0,-40,'PADARIA',18,{w:900,ls:3,col:BROWN,filt:''});return h}
// low imported sports car with spoiler (gold)
function sportsCar(t,p=1){const sp=t*8;let h=PC('M-150 -20 L-150 -44 L-110 -50 L-60 -82 L40 -84 L100 -52 L150 -44 L150 -20 Z M-150 -58 L-126 -58 L-126 -48',p,5,GOLD);
  if(p>.6){h+=`<path d="M-50 -76 L30 -78 L76 -52 L-82 -50 Z" fill="${BLUE}" fill-opacity=".2" stroke="${W}" stroke-width="3"/>`;[-95,95].forEach(x=>{h+=`<g transform="translate(${x} -18) rotate(${(sp*57)%360})"><circle r="24" fill="#050505" stroke="${W}" stroke-width="5"/><path d="M0 -14 L0 14 M-14 0 L14 0" stroke="#888" stroke-width="3"/></g>`})}return h}
// elevator with two sliding doors (open 0..1)
function elevator(t,p=1,open=0){let h=PC('M-110 0 L-110 -260 L110 -260 L110 0',p,5);if(p>.6){const w=100*(1-open);h+=`<rect x="-100" y="-250" width="${w.toFixed(1)}" height="250" fill="#111" stroke="#AAA" stroke-width="3"/><rect x="${(100-w).toFixed(1)}" y="-250" width="${w.toFixed(1)}" height="250" fill="#111" stroke="#AAA" stroke-width="3"/>`+`<rect x="-30" y="-300" width="60" height="30" rx="6" fill="#050505" stroke="${W}" stroke-width="3"/><path d="M-8 -278 L0 -292 L8 -278 Z" fill="${GOLD}"/>`}return h}
function burger(){return `<path d="M-30 -6 Q-30 -30 0 -30 Q30 -30 30 -6 Z" fill="${GOLD}" fill-opacity=".4" stroke="${GOLD}" stroke-width="4"/><path d="M-32 0 L32 0" stroke="${GREEN}" stroke-width="5" stroke-linecap="round"/><rect x="-30" y="4" width="60" height="9" rx="4" fill="${BROWN}"/><path d="M-30 18 L30 18 Q30 26 22 26 L-22 26 Q-30 26 -30 18 Z" fill="${GOLD}" fill-opacity=".4" stroke="${GOLD}" stroke-width="4"/>`}
function shout(t,a){if(a<=0)return '';const k=1+.15*Math.sin(t*20);return `<g opacity="${a}" transform="scale(${k.toFixed(3)})"><path d="M44 -10 L70 -22 M46 6 L76 6 M44 22 L70 34" stroke="${RED}" stroke-width="5" stroke-linecap="round"/></g>`}
function moneyX(){return `<circle r="40" fill="${GREEN}" fill-opacity=".2" stroke="${GREEN}" stroke-width="5"/>`+T(0,14,'R$',34,{w:900,ls:0,col:GREEN,filt:''})}
function plusUp(t,a,col=GREEN){if(a<=0)return '';let h='';for(let i=0;i<3;i++){const q=((t*.9+i/3)%1);h+=`<g transform="translate(${(-30+i*30)} ${(-q*70).toFixed(1)})" opacity="${(a*(1-q)).toFixed(2)}">${T(0,0,'+',30,{w:900,ls:0,col,filt:''})}</g>`}return h}
function heart(s=1,col=RED){return `<g transform="scale(${s})"><path d="M0 26 C-40 -4 -40 -40 -16 -40 C-6 -40 0 -30 0 -24 C0 -30 6 -40 16 -40 C40 -40 40 -4 0 26 Z" fill="${col}" fill-opacity=".3" stroke="${col}" stroke-width="5" stroke-linejoin="round"/></g>`}
function door(p=1,open=0){return PC('M-60 0 L-60 -220 L60 -220 L60 0',p,5,BROWN)+(p>.6?`<g transform="translate(-60 0) scale(${(1-open*.75).toFixed(3)} 1)"><rect x="0" y="-216" width="120" height="216" fill="#0b0b0b" stroke="${BROWN}" stroke-width="4"/><circle cx="102" cy="-108" r="6" fill="${GOLD}"/></g>`:'')}
