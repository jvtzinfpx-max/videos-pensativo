// ===== Kit: Mega da Virada 2026 (bilhete de R$ 1 bilhão) =====
const GOLD='#F2B53A',RED='#E8604C',GREEN='#5CC97A',BLUE='#4DA6E8',ORANGE='#FF8A3D',PURPLE='#B07CE8',MEGA='#2FA866';
function PC(d,p=1,sw=5,col=W,extra=''){if(p<=0)return '';return `<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-clamp(p)).toFixed(4)}" stroke="${col}" fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`}
function sparkle(t,a,r=60,col=GOLD){if(a<=0)return '';let h='';for(let i=0;i<8;i++){const an=i*Math.PI/4+t;const rr=r*(.7+.3*Math.sin(t*6+i));h+=`<path d="M${(Math.cos(an)*rr).toFixed(1)} ${(Math.sin(an)*rr-8).toFixed(1)} l0 16 M${(Math.cos(an)*rr-8).toFixed(1)} ${(Math.sin(an)*rr).toFixed(1)} l16 0" stroke="${col}" stroke-width="3.5" stroke-linecap="round" opacity="${a.toFixed(2)}"/>`}return h}
function pillC(txt,col,{fill=false,size=20}={}){return I.pill(txt,{fill,size}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${col}" stroke-width="4"`).replace(/fill="#FFFFFF" letter/,`fill="${col}" letter`)}
function dpillC(txt,col,size=24){return I.dpill(txt,size).replace(/stroke="#FFFFFF" stroke-width="4" stroke-dasharray/,`stroke="${col}" stroke-width="4" stroke-dasharray`).replace(/fill="#FFFFFF" letter/,`fill="${col}" letter`)}
function xRed(s=1){return I.x(s).replace(/stroke="#FFFFFF"/g,`stroke="${RED}"`)}
function checkG(s=1){return I.check(s).replace(/stroke="#FFFFFF"/g,`stroke="${GREEN}"`)}
function qMark(s=1,col=W){return T(0,0,'?',40*s,{w:900,ls:0,col})}
function mini(x,y,s=.35,col=W){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-40 0 L-40 -82 A40 40 0 0 1 40 -82 L40 0 Z" fill="${col}"/><circle cy="-160" r="31" fill="${col}"/></g>`}
// Mega-Sena betting slip (volante): green header + 6x10 number grid; marked = array of numbers 1..60
function ticket(t,p=1,marked=[],{head='MEGA DA VIRADA',gray=0,glow=0}={}){const col=gray>0?'#8A8A8A':MEGA;
  let h=PC('M-160 -110 L160 -110 L160 110 L-160 110 Z',p,4.5,gray>0?'#9A9A9A':W);
  if(p>.55){const q=clamp((p-.55)*3);h+=`<g opacity="${q.toFixed(2)}"><rect x="-150" y="-100" width="300" height="38" rx="6" fill="${col}" opacity=".95"/>`+T(0,-74,head,18,{w:900,ls:3,col:'#FFFFFF',filt:''});
    for(let i=0;i<60;i++){const r=Math.floor(i/10),c=i%10;const x=-135+c*30,y=-44+r*24;const n=i+1;const mk=marked.includes(n);
      h+=`<rect x="${x-12}" y="${y-9}" width="24" height="19" rx="3" fill="${mk?GOLD:'none'}" fill-opacity="${mk?.9:0}" stroke="${mk?GOLD:(gray>0?'#555':'#9A9A9A')}" stroke-width="1.6"/>`+T(x,y+5,String(n).padStart(2,'0'),10,{w:800,ls:0,col:mk?'#050505':(gray>0?'#666':'#CFCFCF'),filt:''})}
    h+='</g>'}
  if(glow>0)h+=`<rect x="-168" y="-118" width="336" height="236" rx="10" fill="none" stroke="${GOLD}" stroke-width="3" opacity="${(glow*(.5+.5*Math.sin(t*5))).toFixed(2)}"/>`;
  return h}
// back of the ticket with NOME / CPF lines; write 0..1 each
function ticketBack(t,p=1,wn=0,wc=0){let h=PC('M-160 -110 L160 -110 L160 110 L-160 110 Z',p,4.5);
  if(p>.55){h+=T(-130,-40,'NOME:',20,{w:900,ls:2,anchor:'start',filt:'',col:'#CFCFCF'})+`<path d="M-50 -36 L135 -36" stroke="#777" stroke-width="2.5"/>`+T(-130,40,'CPF:',20,{w:900,ls:2,anchor:'start',filt:'',col:'#CFCFCF'})+`<path d="M-50 44 L135 44" stroke="#777" stroke-width="2.5"/>`;
    // handwriting squiggles
    const sq=(y,len)=>{let d=`M-44 ${y}`;for(let k=0;k<14;k++){d+=` q6 ${k%2?-14:-4} 13 ${k%2?0:-2}`}return d};
    h+=PC(sq(-42),wn,3.5,BLUE)+PC(sq(38),wc,3.5,BLUE)}
  return h}
// blue ballpoint pen (tip at 0,0) pointing down-left
function pen(){return `<g transform="rotate(35)"><path d="M0 0 L-7 -18 L-7 -120 L7 -120 L7 -18 Z" fill="#050505" stroke="${W}" stroke-width="4" stroke-linejoin="round"/><path d="M-7 -120 L7 -120 L7 -134 Q0 -140 -7 -134 Z" fill="${BLUE}"/><path d="M7 -112 L13 -112 L13 -70" stroke="${BLUE}" stroke-width="4" fill="none"/><circle r="3" fill="${BLUE}"/></g>`}
// giant prize check
function cheque(t,p=1,amount='R$ 1 BILHÃO',{w=360,hh=170,gray=0}={}){const c=gray?'#8A8A8A':GOLD;let h=PC(`M${-w/2} ${-hh/2} L${w/2} ${-hh/2} L${w/2} ${hh/2} L${-w/2} ${hh/2} Z`,p,5,gray?'#9A9A9A':W);
  if(p>.55){const q=clamp((p-.55)*3);h+=`<g opacity="${q.toFixed(2)}"><rect x="${-w/2+8}" y="${-hh/2+8}" width="${w-16}" height="${hh-16}" fill="${c}" opacity=".10"/>`+T(-w/2+22,-hh/2+36,'PRÊMIO',15,{w:800,ls:4,col:'#A8A8A8',anchor:'start',filt:''})+T(0,10,amount,amount.length>12?32:38,{w:900,ls:1,col:c,filt:''})+`<path d="M${-w/2+22} ${hh/2-30} L${w/2-120} ${hh/2-30}" stroke="#777" stroke-width="2.5"/><path d="M${w/2-100} ${hh/2-34} q10 -14 20 0 t20 0 t20 0" stroke="${c}" stroke-width="3" fill="none"/></g>`}
  return h}
// fireworks burst
function firework(t,t0,col=GOLD,r=90){const q=t-t0;if(q<0||q>1.6)return '';const e=ease(q/1.1),a=1-seg(q,.7,1.6);let h='';
  for(let i=0;i<12;i++){const an=i*Math.PI/6;const r1=r*e*.55,r2=r*e;h+=`<path d="M${(Math.cos(an)*r1).toFixed(1)} ${(Math.sin(an)*r1+q*14).toFixed(1)} L${(Math.cos(an)*r2).toFixed(1)} ${(Math.sin(an)*r2+q*22).toFixed(1)}" stroke="${col}" stroke-width="4" stroke-linecap="round" opacity="${a.toFixed(2)}"/>`}
  return h}
// tear-off calendar block
function calBlock(top,big,p=1,col=RED){let h=PC('M-110 -120 L110 -120 L110 120 L-110 120 Z',p,5);
  if(p>.55){h+=`<rect x="-104" y="-114" width="208" height="58" rx="4" fill="${col}"/>`+T(0,-74,top,26,{w:900,ls:5,col:'#FFFFFF',filt:''})+T(0,52,big,big.length>2?78:96,{w:900,ls:0,filt:''})+`<circle cx="-60" cy="-120" r="9" fill="#050505" stroke="${W}" stroke-width="4"/><circle cx="60" cy="-120" r="9" fill="#050505" stroke="${W}" stroke-width="4"/>`}
  return h}
// analog clock with sun rays (morning)
function clockSun(t,p=1,h11=1){let h='';const rays=clamp((p-.5)*2);for(let i=0;i<12;i++){const a=i*Math.PI/6+t*.3;h+=`<path d="M${(Math.cos(a)*78).toFixed(1)} ${(Math.sin(a)*78).toFixed(1)} L${(Math.cos(a)*98).toFixed(1)} ${(Math.sin(a)*98).toFixed(1)}" stroke="${GOLD}" stroke-width="5" stroke-linecap="round" opacity="${rays.toFixed(2)}"/>`}
  h+=PC('M0 -64 A64 64 0 1 1 -0.1 -64 Z',p,5);if(p>.55){for(let i=0;i<12;i++){const a=i*Math.PI/6;h+=`<circle cx="${(Math.cos(a)*52).toFixed(1)}" cy="${(Math.sin(a)*52).toFixed(1)}" r="3" fill="#BBB"/>`}
    const hr=lerp(0,-30,h11)*Math.PI/180; // hour hand from 12 to 11
    h+=`<path d="M0 0 L${(Math.sin(hr)*30).toFixed(1)} ${(-Math.cos(hr)*30).toFixed(1)}" stroke="${GOLD}" stroke-width="7" stroke-linecap="round"/><path d="M0 0 L0 -46" stroke="${W}" stroke-width="5" stroke-linecap="round"/><circle r="6" fill="${W}"/>`}
  return h}
// lottery globe (cage with balls) on a stand; spin = rotation angle
function globe(t,p=1,spin=0,bounce=1){let h=PC('M-60 120 L60 120 M0 120 L0 90 M-40 120 L0 90 L40 120',p,5);
  h+=PC('M0 -90 A90 90 0 1 1 -0.1 -90 Z',p,5);
  if(p>.55){h+=`<g transform="rotate(${spin.toFixed(1)})"><path d="M-90 0 L90 0 M0 -90 L0 90 M-64 -64 L64 64 M64 -64 L-64 64" stroke="#777" stroke-width="2.5"/></g>`;
    const cols=[GOLD,W,GREEN,W,GOLD,W,BLUE,W];for(let i=0;i<8;i++){const a=i*.8+t*2.2*bounce;const rr=48+12*Math.sin(t*3+i);const x=Math.cos(a)*rr*.9,y=Math.sin(a*1.3)*rr*.6+20;
      h+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="${cols[i]}" fill-opacity=".85"/>`}
    h+=`<path d="M90 0 L118 0 L118 26" stroke="${W}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="118" cy="30" r="7" fill="${W}"/>`}
  return h}
function spinner(t,col=W){let h='';for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.floor(t*10)*Math.PI/4;h+=`<circle cx="${(Math.cos(a)*30).toFixed(1)}" cy="${(Math.sin(a)*30).toFixed(1)}" r="6" fill="${col}" opacity="${(.15+.85*i/8).toFixed(2)}"/>`}return h}
// state of São Paulo outline (approx) filled with dots; pick = gold dot grows into person
const SPP=[[-270,-10],[-215,-55],[-150,-75],[-70,-110],[10,-140],[95,-140],[170,-110],[235,-70],[260,-20],[235,25],[180,55],[110,92],[40,125],[-5,100],[-60,60],[-140,42],[-215,25]];
function inPoly(x,y){let c=false;for(let i=0,j=SPP.length-1;i<SPP.length;j=i++){const [xi,yi]=SPP[i],[xj,yj]=SPP[j];if(((yi>y)!=(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
const SPDOTS=(()=>{const a=[];for(let y=-135;y<125;y+=13)for(let x=-265;x<260;x+=13){const jx=x+((y/13)%2?6:0);if(inPoly(jx,y))a.push([jx,y])}return a})();
function spState(t,p=1,dots=0,pick=0){let d='M'+SPP.map(q=>q.join(' ')).join(' L')+' Z';let h=PC(d,p,5);
  const n=Math.floor(SPDOTS.length*dots);for(let i=0;i<n;i++){const [x,y]=SPDOTS[(i*37)%SPDOTS.length];h+=`<circle cx="${x}" cy="${y}" r="2.6" fill="#BDBDBD" opacity=".75"/>`}
  if(pick>0){const [x,y]=[60,-20];h+=`<circle cx="${x}" cy="${y}" r="${(4+30*pick).toFixed(1)}" fill="none" stroke="${GOLD}" stroke-width="4" opacity="${(1-pick*.3).toFixed(2)}"/>`+mini(x,y+18,.22*pick,GOLD)}
  return h}
// prize stairs (faixas 6/5/4)
function stairs(p=1){let h=PC('M-260 0 L-260 -70 L-90 -70 L-90 -140 L80 -140 L80 -210 L260 -210 L260 0 Z',p,5);
  if(p>.55){const q=clamp((p-.55)*3);h+=`<g opacity="${q.toFixed(2)}">`+T(170,-170,'6 ACERTOS',20,{w:900,ls:2,filt:''})+T(-5,-100,'5 ACERTOS',20,{w:900,ls:2,filt:''})+T(-175,-30,'4 ACERTOS',20,{w:900,ls:2,filt:'',col:'#AAA'})+'</g>'}
  return h}
// graduation cap (FIES)
function capelo(p=1){return PC('M-110 -10 L0 -55 L110 -10 L0 35 Z M-62 10 L-62 55 Q0 85 62 55 L62 10 M110 -10 L110 50',p,5,W)+(p>.6?`<circle cx="110" cy="56" r="8" fill="${GOLD}"/><path d="M-110 -10 L0 -55 L110 -10 L0 35 Z" fill="${BLUE}" opacity=".25"/>`:'')}
// countdown box of days
function dayBox(v,p=1,col=W){return PC('M-120 -80 L120 -80 L120 80 L-120 80 Z',p,5,col)+(p>.55?T(0,18,String(v),78,{w:900,ls:0,col,filt:''})+T(0,60,'DIAS',20,{w:800,ls:6,col:'#AAA',filt:''}):'')}
// receipt printing (len 0..1)
function receipt(t,len=1,amount='R$ 232.560'){const H=260*len;let h=`<path d="M-120 -10 L120 -10" stroke="${W}" stroke-width="6" stroke-linecap="round"/><rect x="-140" y="-36" width="280" height="30" rx="8" fill="#050505" stroke="${W}" stroke-width="4"/>`;
  if(H>4){let zig='';for(let x=-100;x<=100;x+=20)zig+=` L${x+10} ${H+10} L${x+20} ${H}`;
    h+=`<path d="M-100 -6 L-100 ${H.toFixed(1)}${zig} L100 -6" fill="#0d0d0d" stroke="${W}" stroke-width="4" stroke-linejoin="round"/>`;
    const lines=[[40,'1 JOGO','#BBB',18],[80,'20 NÚMEROS','#BBB',18],[130,'TOTAL',W,18],[180,amount,GOLD,30]];lines.forEach(([y,s,c,sz])=>{if(H>y+10)h+=T(0,y,s,sz,{w:900,ls:2,col:c,filt:''})});
    if(H>100)h+=`<path d="M-80 100 L80 100" stroke="#666" stroke-width="2" stroke-dasharray="6 6"/>`}
  return h}
function comment(p=1){return PC('M-60 -40 L60 -40 Q74 -40 74 -26 L74 16 Q74 30 60 30 L-10 30 L-34 52 L-30 30 L-60 30 Q-74 30 -74 16 L-74 -26 Q-74 -40 -60 -40 Z',p,5)+(p>.6?`<circle cx="-30" cy="-6" r="5" fill="${W}"/><circle cx="0" cy="-6" r="5" fill="${W}"/><circle cx="30" cy="-6" r="5" fill="${W}"/>`:'')}
function note(p=1,col=GREEN){return PC('M-70 -36 L70 -36 L70 36 L-70 36 Z',p,4,col)+(p>.6?`<rect x="-70" y="-36" width="140" height="72" fill="${col}" opacity=".18"/><circle r="18" fill="none" stroke="${col}" stroke-width="3"/>`+T(0,7,'R$',17,{w:900,ls:0,col,filt:''}):'')}
// dashed-outline person (stranger)
function ghostP(x,y,t,o=1){const b=Math.sin(t*2.4)*2;return `<g transform="translate(${x.toFixed(1)} ${y}) " opacity="${o.toFixed(2)}"><path d="M-40 0 L-40 -82 A40 40 0 0 1 40 -82 L40 0 Z" fill="none" stroke="#CFCFCF" stroke-width="4" stroke-dasharray="10 8"/><circle cy="${-160+b}" r="31" fill="none" stroke="#CFCFCF" stroke-width="4" stroke-dasharray="10 8"/></g>`}
