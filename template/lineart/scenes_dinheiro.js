// ===== Kit: dinheiro esquecido (novo app da Caixa + Valores a Receber) =====
const GOLD='#F2B53A',RED='#E8604C',GREEN='#5CC97A',BLUE='#4DA6E8',ORANGE='#FF8A3D',NAVY='#3B6FD6',CXB='#2E7BD6';
function PC(d,p=1,sw=5,col=W,extra=''){if(p<=0)return '';return `<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-clamp(p)).toFixed(4)}" stroke="${col}" fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`}
function sparkle(t,a,r=60,col=GOLD){if(a<=0)return '';let h='';for(let i=0;i<8;i++){const an=i*Math.PI/4+t;const rr=r*(.7+.3*Math.sin(t*6+i));h+=`<path d="M${(Math.cos(an)*rr).toFixed(1)} ${(Math.sin(an)*rr-8).toFixed(1)} l0 16 M${(Math.cos(an)*rr-8).toFixed(1)} ${(Math.sin(an)*rr).toFixed(1)} l16 0" stroke="${col}" stroke-width="3.5" stroke-linecap="round" opacity="${a.toFixed(2)}"/>`}return h}
function pillC(txt,col,{fill=false,size=20}={}){return I.pill(txt,{fill,size}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${col}" stroke-width="4"`).replace(/fill="#FFFFFF" letter/,`fill="${col}" letter`)}
function dpillC(txt,col,size=24){return I.dpill(txt,size).replace(/stroke="#FFFFFF" stroke-width="4" stroke-dasharray/,`stroke="${col}" stroke-width="4" stroke-dasharray`).replace(/fill="#FFFFFF" letter/,`fill="${col}" letter`)}
function xRed(s=1){return I.x(s).replace(/stroke="#FFFFFF"/g,`stroke="${RED}"`)}
function checkG(s=1){return I.check(s).replace(/stroke="#FFFFFF"/g,`stroke="${GREEN}"`)}
// one banknote (green), centered
function note(p=1,col=GREEN){return PC('M-70 -36 L70 -36 L70 36 L-70 36 Z',p,4,col)+(p>.6?`<rect x="-70" y="-36" width="140" height="72" fill="${col}" opacity=".18"/><circle r="18" fill="none" stroke="${col}" stroke-width="3"/>`+T(0,7,'R$',17,{w:900,ls:0,col,filt:''})+`<path d="M-58 -24 L-40 -24 M40 24 L58 24" stroke="${col}" stroke-width="3"/>`:'')}
// stack of notes with optional cobweb (web 0..1) and dust
function stack(t,p=1,web=0,n=4){let h='';for(let i=n-1;i>=0;i--){h+=`<g transform="translate(${i*6} ${-i*16})">${note(seg(p,i*.12,i*.12+.5))}</g>`}
  if(web>0){const cx=-70,cy=-36-(n-1)*16;let w='';[0,1,2,3].forEach(k=>{const a=k*Math.PI/8;w+=`M${cx} ${cy} L${(cx+Math.cos(a)*90).toFixed(1)} ${(cy+Math.sin(a)*90).toFixed(1)} `});
    [30,55,80].forEach(r=>{let d=`M${cx+r} ${cy}`;for(let k=1;k<=3;k++){const a=k*Math.PI/8;d+=` Q${(cx+Math.cos(a-Math.PI/16)*r*.8).toFixed(1)} ${(cy+Math.sin(a-Math.PI/16)*r*.8).toFixed(1)} ${(cx+Math.cos(a)*r).toFixed(1)} ${(cy+Math.sin(a)*r).toFixed(1)}`}w+=d+' '});
    h+=PC(w,web,2,'#CFCFCF')}
  return h}
// big phone with app (header "APP NOVO"); content string inside screen (coords around 0)
function phone(t,p=1,inner='',{w=230,hh=420,head='APP NOVO'}={}){let h=PC(`M${-w/2+26} ${-hh/2} L${w/2-26} ${-hh/2} Q${w/2} ${-hh/2} ${w/2} ${-hh/2+26} L${w/2} ${hh/2-26} Q${w/2} ${hh/2} ${w/2-26} ${hh/2} L${-w/2+26} ${hh/2} Q${-w/2} ${hh/2} ${-w/2} ${hh/2-26} L${-w/2} ${-hh/2+26} Q${-w/2} ${-hh/2} ${-w/2+26} ${-hh/2} Z`,p,5);
  if(p>.6){h+=`<rect x="${-w/2+12}" y="${-hh/2+18}" width="${w-24}" height="46" rx="10" fill="${CXB}" opacity=".9"/>`+T(0,-hh/2+49,head,18,{w:900,ls:3,filt:''})+`<rect x="-28" y="${hh/2-20}" width="56" height="6" rx="3" fill="#888"/>`+inner}
  return h}
function accCard(txt,col=W,w=180){return `<rect x="${-w/2}" y="-26" width="${w}" height="52" rx="10" fill="#050505" stroke="${col}" stroke-width="3.5"/><circle cx="${-w/2+24}" cy="0" r="9" fill="${col}"/>`+T(12,7,txt,15,{w:900,ls:2,col,filt:''})}
// social post card "achei R$ 7 mil"
function post(t,p=1,txt='ACHEI R$ 7 MIL!',liked=0){let h=PC('M-170 -70 L170 -70 L170 70 L-170 70 Z',p,4);if(p>.6){h+=`<circle cx="-130" cy="-34" r="20" fill="#9A9A9A"/><path d="M-100 -42 L-20 -42 M-100 -26 L-50 -26" stroke="#777" stroke-width="5" stroke-linecap="round"/>`+T(0,16,txt,24,{w:900,ls:2,col:GOLD,filt:''});
  const hs=1+.25*Math.sin(clamp(liked)*Math.PI);h+=`<g transform="translate(-130 48) scale(${hs.toFixed(3)})"><path d="M0 8 C-14 -2 -14 -14 -6 -14 C-2 -14 0 -10 0 -8 C0 -10 2 -14 6 -14 C14 -14 14 -2 0 8 Z" fill="${liked>0?RED:'none'}" stroke="${RED}" stroke-width="3"/></g>`+T(-104,55,liked>0?'+999':'',14,{w:800,ls:1,col:'#BBB',anchor:'start',filt:''})}return h}
// envelope with label
function envelope(txt,col=W,p=1){return PC('M-80 -48 L80 -48 L80 48 L-80 48 Z M-80 -48 L0 8 L80 -48',p,4,col)+(p>.6?`<rect x="-62" y="16" width="124" height="26" rx="5" fill="#050505" stroke="${col}" stroke-width="2.5"/>`+T(0,35,txt,txt.length>10?11:14,{w:900,ls:1,col,filt:''}):'')}
// drawer box ("poupança digital") — open 0..1 (drawer slides out to the right-front)
function drawer(t,p=1,open=0,label='POUPANÇA DIGITAL',col=CXB){let h=PC('M-150 -150 L150 -150 L150 40 L-150 40 Z',p,5,col);
  if(p>.6){h+=T(0,-172,label,20,{w:900,ls:3,col,filt:''});
    const dy=open*85,ds=1+open*.18;h+=`<g transform="translate(0 ${dy.toFixed(1)}) scale(${ds.toFixed(3)})"><rect x="-120" y="-80" width="240" height="100" rx="8" fill="#050505" stroke="${W}" stroke-width="4"/><rect x="-30" y="-12" width="60" height="14" rx="7" fill="none" stroke="${W}" stroke-width="3.5"/></g>`}
  return h}
function coinG(s=1,col=GOLD){return `<g transform="scale(${s})"><circle r="20" fill="${col}" fill-opacity=".3" stroke="${col}" stroke-width="3.5"/>${T(0,6,'$',18,{w:900,ls:0,col,filt:''})}</g>`}
// tall Banco Central style building (slab with floors)
function bcBuild(t,p=1){let h=PC('M-90 0 L-90 -400 L90 -400 L90 0',p,5);if(p>.5){for(let i=1;i<14;i++){h+=`<path d="M-90 ${-i*28} L90 ${-i*28}" stroke="#9A9A9A" stroke-width="2" opacity="${clamp((p-.5)*2)}"/>`}
  h+=`<path d="M-120 0 L120 0 M-60 0 L-60 -30 L60 -30 L60 0" stroke="${W}" stroke-width="4" fill="none"/>`}return h}
// lost & found box
function lostBox(t,p=1,fill=0){let h='';const n=Math.floor(fill*9);
  for(let i=0;i<n;i++){const x=-120+(i%5)*60,y=-70-Math.floor(i/5)*34+Math.sin(t*2+i)*2;h+=`<g transform="translate(${x} ${y}) rotate(${(i*23)%14-7}) scale(.42)">${note(1)}</g>`}
  h+=PC('M-180 -40 L180 -40 L160 120 L-160 120 Z',p,5);if(p>.6)h+=`<rect x="-180" y="-40" width="360" height="160" fill="#050505" opacity="0"/>`+T(0,30,'ACHADOS',26,{w:900,ls:5,filt:''})+T(0,66,'E PERDIDOS',26,{w:900,ls:5,filt:''});
  return h}
function qMark(s=1,col=W){return T(0,0,'?',40*s,{w:900,ls:0,col})}
// coin grid 10x10: lit = count white-ish, gold = count gold (last ones)
function coinGrid(t,p=1,lit=0,gold=0){let h='';for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10;const x=-180+c*40,y=-180+r*40;const show=seg(p,i/140,i/140+.3);if(show<=0)continue;
  let col='#555',fo=.0;if(i<lit){col='#E6E6E6';fo=.25}if(i>=98&&gold>0){col=GOLD;fo=.45}
  const pul=(i>=98&&gold>0)?1+.15*Math.sin(t*6):1;h+=`<circle cx="${x}" cy="${y}" r="${(13*show*pul).toFixed(1)}" fill="${col}" fill-opacity="${fo}" stroke="${col}" stroke-width="3"/>`}return h}
// SMS bubble with link
function sms(t,p=1,stamp=0){let h=PC('M-190 -90 L190 -90 Q206 -90 206 -74 L206 70 Q206 86 190 86 L-130 86 L-160 112 L-156 86 L-190 86 Q-206 86 -206 70 L-206 -74 Q-206 -90 -190 -90 Z',p,4);
  if(p>.6){h+=T(0,-52,'SEU DINHEIRO',20,{w:900,ls:2,filt:''})+T(0,-22,'ESQUECIDO! PAGUE',20,{w:900,ls:2,filt:''})+T(0,8,'A TAXA AQUI:',20,{w:900,ls:2,filt:''});
    h+=T(0,50,'www.libera-ja...',20,{w:800,ls:1,col:BLUE,filt:''})+`<path d="M-100 58 L100 58" stroke="${BLUE}" stroke-width="2.5"/>`}
  if(stamp>0){const s=1+.6*(1-back(stamp));h+=`<g transform="rotate(-14) scale(${s.toFixed(3)})" opacity="${clamp(stamp*2)}"><rect x="-130" y="-46" width="260" height="92" rx="10" fill="#050505" fill-opacity=".6" stroke="${RED}" stroke-width="7"/>${T(0,22,'GOLPE',60,{w:900,ls:8,col:RED,filt:''})}</g>`}
  return h}
// fishing hook on a line
function hook(t,len=200){return `<path d="M0 ${-len} L0 0" stroke="#AAA" stroke-width="2.5"/><path d="M0 0 L0 40 Q0 64 -20 64 Q-38 64 -38 46 L-30 52" stroke="${W}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}
function linkIcon(col=W){return `<path d="M-30 6 L-14 -10 Q-4 -20 6 -10 M30 -6 L14 10 Q4 20 -6 10 M-12 12 L12 -12" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-30 6 Q-40 16 -30 26 Q-20 36 -10 26 M30 -6 Q40 -16 30 -26 Q20 -36 10 -26" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/>`}
function callIcon(col=W){return `<path d="M-22 -26 L-10 -26 L-4 -10 L-12 -4 Q-4 10 8 16 L14 8 L28 14 L28 26 Q28 30 22 30 Q-24 26 -28 -20 Q-28 -26 -22 -26 Z" stroke="${col}" stroke-width="4" fill="none" stroke-linejoin="round"/>`}
function comment(p=1){return PC('M-60 -40 L60 -40 Q74 -40 74 -26 L74 16 Q74 30 60 30 L-10 30 L-34 52 L-30 30 L-60 30 Q-74 30 -74 16 L-74 -26 Q-74 -40 -60 -40 Z',p,5)+(p>.6?`<circle cx="-30" cy="-6" r="5" fill="${W}"/><circle cx="0" cy="-6" r="5" fill="${W}"/><circle cx="30" cy="-6" r="5" fill="${W}"/>`:'')}
function mini(x,y,s=.35,col=W){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0 L-40 -82 A40 40 0 0 1 40 -82 L40 0 Z" fill="${col}"/><circle cy="-160" r="31" fill="${col}"/></g>`}
function plusUp(t,a,col=GREEN){if(a<=0)return '';let h='';for(let i=0;i<4;i++){const q=((t*.8+i/4)%1);h+=`<g transform="translate(${(-60+i*40)} ${(-q*90).toFixed(1)})" opacity="${(a*(1-q)).toFixed(2)}">${T(0,0,'+',34,{w:900,ls:0,col,filt:''})}</g>`}return h}
function bell(s=1,col=W){return `<g transform="scale(${s})"><path d="M-18 10 L-18 -6 Q-18 -24 0 -24 Q18 -24 18 -6 L18 10 L24 16 L-24 16 Z" stroke="${col}" stroke-width="4" fill="none" stroke-linejoin="round"/><circle cy="22" r="5" fill="${col}"/></g>`}
