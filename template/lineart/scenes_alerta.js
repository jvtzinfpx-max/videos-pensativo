// ===== Kit: alerta da Defesa Civil no celular (ventania SP 07/12/2026) =====
const GOLD='#F2B53A',RED='#E8604C',GREEN='#5CC97A',BLUE='#4DA6E8',ORANGE='#FF8A3D',BROWN='#A0703E',AMBER='#F5A623';
function PC(d,p=1,sw=5,col=W,extra=''){if(p<=0)return '';return `<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-clamp(p)).toFixed(4)}" stroke="${col}" fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`}
function sparkle(t,a,r=60,col=GOLD){if(a<=0)return '';let h='';for(let i=0;i<8;i++){const an=i*Math.PI/4+t;const rr=r*(.7+.3*Math.sin(t*6+i));h+=`<path d="M${(Math.cos(an)*rr).toFixed(1)} ${(Math.sin(an)*rr-8).toFixed(1)} l0 16 M${(Math.cos(an)*rr-8).toFixed(1)} ${(Math.sin(an)*rr).toFixed(1)} l16 0" stroke="${col}" stroke-width="3.5" stroke-linecap="round" opacity="${a.toFixed(2)}"/>`}return h}
function pillC(txt,col,{fill=false,size=20}={}){return I.pill(txt,{fill,size}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${col}" stroke-width="4"`).replace(/fill="#FFFFFF" letter/,`fill="${col}" letter`)}
function dpillC(txt,col,size=24){return I.dpill(txt,size).replace(/stroke="#FFFFFF" stroke-width="4" stroke-dasharray/,`stroke="${col}" stroke-width="4" stroke-dasharray`).replace(/fill="#FFFFFF" letter/,`fill="${col}" letter`)}
function xRed(s=1){return I.x(s).replace(/stroke="#FFFFFF"/g,`stroke="${RED}"`)}
function checkG(s=1){return I.check(s).replace(/stroke="#FFFFFF"/g,`stroke="${GREEN}"`)}
function rr(w,h,r){return `M${-w/2+r} ${-h/2} L${w/2-r} ${-h/2} Q${w/2} ${-h/2} ${w/2} ${-h/2+r} L${w/2} ${h/2-r} Q${w/2} ${h/2} ${w/2-r} ${h/2} L${-w/2+r} ${h/2} Q${-w/2} ${h/2} ${-w/2} ${h/2-r} L${-w/2} ${-h/2+r} Q${-w/2} ${-h/2} ${-w/2+r} ${-h/2} Z`}
// warning triangle with "!"
function warnTri(s=1,col=AMBER,fillO=.25){return `<g transform="scale(${s})"><path d="M0 -34 L34 26 L-34 26 Z" fill="${col}" fill-opacity="${fillO}" stroke="${col}" stroke-width="5" stroke-linejoin="round"/><path d="M0 -12 L0 8" stroke="${col}" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="17" r="3.6" fill="${col}"/></g>`}
// phone (portrait). lit 0..1 lights the screen with color col; inner drawn on top (coords centered)
function cel(p=1,{w=150,h=270,lit=0,col=AMBER,inner=''}={}){let s=PC(rr(w,h,24),p,5);
  if(p>.6){if(lit>0)s+=`<rect x="${-w/2+10}" y="${-h/2+26}" width="${w-20}" height="${h-52}" rx="10" fill="${col}" opacity="${(.22*lit).toFixed(3)}"/>`;
    s+=`<rect x="-20" y="${-h/2+11}" width="40" height="5" rx="2.5" fill="#888"/><circle cx="0" cy="${h/2-14}" r="5" fill="none" stroke="#888" stroke-width="2.5"/>`+inner}
  return s}
// vibration marks around a phone of half-width hw
function vib(t,a,hw=90,hh=120){if(a<=0)return '';const k=Math.sin(t*40)>0?1:.4;return `<g opacity="${(a*k).toFixed(2)}"><path d="M${-hw} ${-30} l-14 10 l14 10 l-14 10 M${hw} ${-30} l14 10 l-14 10 l14 10" stroke="${W}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`}
// nightstand
function nightstand(p=1){return PC('M-90 0 L-90 -120 L90 -120 L90 0 M-110 -120 L110 -120 M-80 -70 L80 -70 M-14 -96 L14 -96 M-14 -44 L14 -44',p,5,BROWN)}
// tree with crown; bend = degrees around base; leaves flying
function tree(t,p=1,bend=0){const tr=PC('M-14 0 L-10 -150 M14 0 L10 -150 M0 -110 L-40 -150 M2 -90 L40 -128',p,6,BROWN);
  const cr=p>.4?`<g opacity="${clamp((p-.4)*3).toFixed(2)}"><circle cx="0" cy="-205" r="70" fill="${GREEN}" fill-opacity=".22" stroke="${GREEN}" stroke-width="5"/><circle cx="-55" cy="-160" r="42" fill="${GREEN}" fill-opacity=".22" stroke="${GREEN}" stroke-width="5"/><circle cx="55" cy="-165" r="44" fill="${GREEN}" fill-opacity=".22" stroke="${GREEN}" stroke-width="5"/></g>`:'';
  return `<g transform="rotate(${bend.toFixed(2)})">${tr}${cr}</g>`}
function leaves(t,a,n=7){if(a<=0)return '';let h='';for(let i=0;i<n;i++){const q=((t*.7+i/n)%1);const x=-60+q*520,y=-200+Math.sin(t*3+i*2)*40+i*14-q*60;h+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(t*300+i*50)%360})" opacity="${(a*(1-q)).toFixed(2)}"><path d="M-10 0 Q0 -9 10 0 Q0 9 -10 0 Z" fill="${GREEN}" fill-opacity=".5" stroke="${GREEN}" stroke-width="2.5"/></g>`}return h}
// wind lines moving right
function windLines(t,a,n=5,w=520,col=BLUE){if(a<=0)return '';let h='';for(let i=0;i<n;i++){const q=((t*1.1+i/n)%1);const x=-w/2+q*w,y=-120+i*55;h+=`<path d="M${(x-70).toFixed(1)} ${y} Q${(x-20).toFixed(1)} ${y-14} ${(x+30).toFixed(1)} ${y} Q${(x+60).toFixed(1)} ${y+10} ${(x+55).toFixed(1)} ${y-12}" stroke="${col}" stroke-width="4" fill="none" stroke-linecap="round" opacity="${(a*Math.sin(q*Math.PI)).toFixed(2)}"/>`}return h}
// cup anemometer on a pole, spin angle
function anemo(t,p=1,spin=0){let h=PC('M0 0 L0 -170',p,5);if(p>.5){for(let i=0;i<3;i++){const a=spin+i*2*Math.PI/3;const x=Math.cos(a)*62,y=Math.sin(a)*16-180;h+=`<path d="M0 -180 L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${W}" stroke-width="4"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="#050505" stroke="${BLUE}" stroke-width="4"/>`}h+=`<circle cx="0" cy="-180" r="6" fill="${W}"/>`}return h}
// row of n little houses, lit = number still with light (from left)
function houses(t,p=1,lit=5,n=5){let h='';for(let i=0;i<n;i++){const x=(i-(n-1)/2)*112;const q=seg(p,i*.12,i*.12+.5);if(q<=0)continue;const on=i<lit;
  h+=`<g transform="translate(${x} 0)">`+PC('M-44 0 L-44 -70 L0 -112 L44 -70 L44 0 Z',q,4)+(q>.6?`<rect x="-26" y="-60" width="22" height="22" fill="${on?GOLD:'#050505'}" fill-opacity="${on?.55:1}" stroke="${on?GOLD:'#666'}" stroke-width="3"/><rect x="6" y="-60" width="22" height="22" fill="${on?GOLD:'#050505'}" fill-opacity="${on?.55:1}" stroke="${on?GOLD:'#666'}" stroke-width="3"/><rect x="-10" y="-30" width="20" height="30" fill="none" stroke="#AAA" stroke-width="3"/>`:'')+`</g>`}return h}
// cell tower: lattice mast with 3 panel antennas
function tower(t,p=1,col=W){let h=PC('M-40 0 L-8 -250 M40 0 L8 -250 M-40 0 L32 -60 M40 0 L-32 -60 M-32 -60 L24 -130 M32 -60 L-24 -130 M-24 -130 L16 -200 M24 -130 L-16 -200 M-16 -200 L8 -250',p,4,col);
  if(p>.6)h+=`<rect x="-30" y="-262" width="14" height="44" rx="3" fill="#050505" stroke="${col}" stroke-width="3.5"/><rect x="-7" y="-268" width="14" height="44" rx="3" fill="#050505" stroke="${col}" stroke-width="3.5"/><rect x="16" y="-262" width="14" height="44" rx="3" fill="#050505" stroke="${col}" stroke-width="3.5"/><circle cx="0" cy="-280" r="5" fill="${RED}"/>`;
  return h}
// expanding rings (signal) centered at 0, a=alpha
function rings(t,a,r0=20,r1=330,col=AMBER,n=3,sp=.8){if(a<=0)return '';let h='';for(let i=0;i<n;i++){const q=((t*sp+i/n)%1);h+=`<circle r="${(r0+q*(r1-r0)).toFixed(1)}" fill="none" stroke="${col}" stroke-width="4" opacity="${(a*(1-q)*.8).toFixed(2)}"/>`}return h}
// city map with street grid (w x h)
function cityMap(p=1,w=520,hh=340){let h=PC(`M${-w/2} ${-hh/2} L${w/2} ${-hh/2} L${w/2} ${hh/2} L${-w/2} ${hh/2} Z`,p,5);
  if(p>.4){const o=clamp((p-.4)*2);let d='';for(let i=1;i<6;i++)d+=`M${-w/2+i*w/6} ${-hh/2} L${-w/2+i*w/6+(i%2?14:-10)} ${hh/2} `;for(let j=1;j<4;j++)d+=`M${-w/2} ${-hh/2+j*hh/4} L${w/2} ${-hh/2+j*hh/4+(j%2?8:-6)} `;
    h+=`<path d="${d}" stroke="#7A7A7A" stroke-width="3" fill="none" opacity="${o}"/><path d="M${-w/2} ${hh/2-40} Q${-w/6} ${hh/2-110} ${w/2} ${-hh/2+60}" stroke="${BLUE}" stroke-width="7" fill="none" opacity="${o*.8}"/>`}
  return h}
// pencil
function pencil(s=1){return `<g transform="scale(${s}) rotate(35)"><rect x="-9" y="-70" width="18" height="60" fill="#050505" stroke="${GOLD}" stroke-width="4"/><path d="M-9 -10 L0 12 L9 -10 Z" fill="#050505" stroke="${GOLD}" stroke-width="4" stroke-linejoin="round"/><path d="M-9 -70 L9 -70 L9 -80 L-9 -80 Z" fill="${RED}" stroke="${RED}" stroke-width="2"/></g>`}
// envelope (message)
function msg(col=AMBER){return `<rect x="-46" y="-30" width="92" height="60" rx="6" fill="#050505" stroke="${col}" stroke-width="4"/><path d="M-46 -30 L0 6 L46 -30" stroke="${col}" stroke-width="4" fill="none" stroke-linejoin="round"/>`}
// phone number card with digits hidden
function numberCard(){return `<rect x="-150" y="-36" width="300" height="72" rx="14" fill="#050505" stroke="${W}" stroke-width="4"/>`+T(0,11,'(11) 9####-####',26,{w:800,ls:1,filt:''})}
// app grid icon
function appGrid(col=W){let h=PC(rr(76,76,16),1,4,col);for(let i=0;i<4;i++){const x=-16+(i%2)*32,y=-16+Math.floor(i/2)*32;h+=`<rect x="${x-10}" y="${y-10}" width="20" height="20" rx="5" fill="none" stroke="${col}" stroke-width="3.5"/>`}return h}
// clipboard form
function clipForm(col=W){return `<rect x="-34" y="-42" width="68" height="84" rx="8" fill="none" stroke="${col}" stroke-width="4"/><rect x="-16" y="-50" width="32" height="14" rx="4" fill="#050505" stroke="${col}" stroke-width="4"/><path d="M-20 -14 L20 -14 M-20 4 L20 4 M-20 22 L8 22" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`}
// wifi icon
function wifi(col=W){return `<path d="M-36 -10 Q0 -42 36 -10 M-24 4 Q0 -18 24 4 M-12 18 Q0 8 12 18" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="0" cy="30" r="5" fill="${col}"/>`}
// rotating siren dome with beams
function siren(t,a=1){const ang=t*5;const bx=Math.cos(ang)*120;let h=`<path d="M-40 0 L-40 -40 Q-40 -76 0 -76 Q40 -76 40 -40 L40 0 Z" fill="${RED}" fill-opacity=".3" stroke="${RED}" stroke-width="5"/><rect x="-56" y="0" width="112" height="22" rx="4" fill="#050505" stroke="${W}" stroke-width="4"/>`;
  if(a>0)h+=`<path d="M0 -40 L${(bx-30).toFixed(1)} -110 L${(bx+30).toFixed(1)} -110 Z" fill="${RED}" opacity="${(.25*a*Math.abs(Math.cos(ang))).toFixed(2)}"/>`;return h}
// speaker muted (silent mode) — crossed=1 shows slash
function muteIcon(col=W,crossed=1){return `<path d="M-30 -14 L-14 -14 L6 -32 L6 32 L-14 14 L-30 14 Z" fill="none" stroke="${col}" stroke-width="4.5" stroke-linejoin="round"/>`+(crossed?`<path d="M18 -16 L42 16 M42 -16 L18 16" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`:'')}
// small padlock
function padlock(col=W,open=0){return `<path d="M-16 -6 L-16 -24 Q-16 -42 0 -42 Q16 -42 16 -24 L16 ${-6-open*16}" transform="translate(0 ${-open*10})" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="-26" y="-8" width="52" height="40" rx="7" fill="#050505" stroke="${col}" stroke-width="5"/><circle cx="0" cy="10" r="5" fill="${col}"/>`}
// digital clock face card
function clockCard(txt,col=W,w=170){return `<rect x="${-w/2}" y="-38" width="${w}" height="76" rx="14" fill="#050505" stroke="${col}" stroke-width="4.5"/>`+T(0,14,txt,40,{w:900,ls:3,col,filt:''})}
// staircase of 4 steps (left→right rising). lit[i] 0..1 per step
function stairs(t,p=1,lit=[0,0,0,0]){let h='';const sw=150,sh=70;for(let i=0;i<4;i++){const q=seg(p,i*.15,i*.15+.4);if(q<=0)continue;const x=-300+i*sw,y=-i*sh;
  const L=lit[i]||0;const col=i===3?AMBER:W;h+=`<rect x="${x}" y="${y-sh}" width="${sw}" height="${sh*(i+1)}" fill="${col}" fill-opacity="${(.04+.1*L).toFixed(3)}" stroke="${L>0?col:'#9A9A9A'}" stroke-width="4" opacity="${clamp(q*2)}"/>`}return h}
function cloudSun(){return `<circle cx="14" cy="-14" r="18" fill="${GOLD}" fill-opacity=".3" stroke="${GOLD}" stroke-width="4"/><path d="M-30 18 Q-34 -4 -12 -4 Q-6 -22 14 -14 Q34 -14 32 6 Q44 8 40 18 Z" fill="#050505" stroke="${W}" stroke-width="4" stroke-linejoin="round"/>`}
function likeCard(){return `<rect x="-36" y="-30" width="72" height="60" rx="10" fill="#050505" stroke="${W}" stroke-width="4"/><path d="M0 16 C-18 2 -18 -14 -8 -14 C-3 -14 0 -9 0 -6 C0 -9 3 -14 8 -14 C18 -14 18 2 0 16 Z" fill="${RED}" fill-opacity=".4" stroke="${RED}" stroke-width="3"/>`}
function chatB(col=W){return `<path d="M-36 -26 L36 -26 Q46 -26 46 -16 L46 12 Q46 22 36 22 L-6 22 L-22 36 L-20 22 L-36 22 Q-46 22 -46 12 L-46 -16 Q-46 -26 -36 -26 Z" fill="#050505" stroke="${col}" stroke-width="4" stroke-linejoin="round"/>`+T(0,6,'SMS',16,{w:900,ls:1,col,filt:''})}
// security camera on a bracket
function secCam(t){const a=Math.sin(t*1.2)*8;return `<path d="M60 -40 L60 20 M60 -10 L30 -10" stroke="${W}" stroke-width="5" stroke-linecap="round"/><g transform="translate(30 -10) rotate(${a.toFixed(1)})"><rect x="-90" y="-22" width="90" height="44" rx="8" fill="#050505" stroke="${W}" stroke-width="5"/><circle cx="-90" cy="0" r="12" fill="#050505" stroke="${W}" stroke-width="4"/><circle cx="-14" cy="-10" r="4" fill="${RED}"/></g>`}
// rising sun (half) behind horizon
function sunRise(t,p=1){const r=70;let h=`<circle cx="0" cy="${(40-p*90).toFixed(1)}" r="${r}" fill="${GOLD}" fill-opacity=".28" stroke="${GOLD}" stroke-width="5"/>`;for(let i=0;i<9;i++){const a=Math.PI+i*Math.PI/8;const l=1+.15*Math.sin(t*3+i);h+=`<path d="M${(Math.cos(a)*(r+16)).toFixed(1)} ${(Math.sin(a)*(r+16)+40-p*90).toFixed(1)} L${(Math.cos(a)*(r+16+26*l)).toFixed(1)} ${(Math.sin(a)*(r+16+26*l)+40-p*90).toFixed(1)}" stroke="${GOLD}" stroke-width="4" stroke-linecap="round" opacity="${p.toFixed(2)}"/>`}
  return `<clipPath id="hz"><rect x="-300" y="-400" width="600" height="400"/></clipPath><g clip-path="url(#hz)">${h}</g>`}
function mini(x,y,s=.35,col=W){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0 L-40 -82 A40 40 0 0 1 40 -82 L40 0 Z" fill="${col}"/><circle cy="-160" r="31" fill="${col}"/></g>`}
function bang(s=1,col=W){return T(0,0,'!',60*s,{w:900,ls:0,col})}
