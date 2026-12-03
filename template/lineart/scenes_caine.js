// ===== Kit: Michael Caine — o nome tirado de um letreiro =====
const GOLD='#F2B53A',RED='#E8604C',GREEN='#5CC97A',BLUE='#4DA6E8',ORANGE='#FF8A3D',NAVY='#3B6FD6';
function PC(d,p=1,sw=5,col=W,extra=''){if(p<=0)return '';return `<path d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${(1-clamp(p)).toFixed(4)}" stroke="${col}" fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`}
function sparkle(t,a,r=60,col=GOLD){if(a<=0)return '';let h='';for(let i=0;i<8;i++){const an=i*Math.PI/4+t;const rr=r*(.7+.3*Math.sin(t*6+i));h+=`<path d="M${(Math.cos(an)*rr).toFixed(1)} ${(Math.sin(an)*rr-8).toFixed(1)} l0 16 M${(Math.cos(an)*rr-8).toFixed(1)} ${(Math.sin(an)*rr).toFixed(1)} l16 0" stroke="${col}" stroke-width="3.5" stroke-linecap="round" opacity="${a.toFixed(2)}"/>`}return h}
function pillC(txt,col,{fill=false,size=20}={}){return I.pill(txt,{fill,size}).replace(/stroke="#FFFFFF" stroke-width="4"/,`stroke="${col}" stroke-width="4"`).replace(/fill="#FFFFFF" letter/,`fill="${col}" letter`)}
function xRed(s=1){return I.x(s).replace(/stroke="#FFFFFF"/g,`stroke="${RED}"`)}
function checkG(s=1){return I.check(s).replace(/stroke="#FFFFFF"/g,`stroke="${GREEN}"`)}
// "OLÁ, MEU NOME É" sticker. name may change; strike draws red line; cursor blinks; col = name color
function nameTag(t,p=1,name='',{strike=0,cursor=0,col=W,head='OLÁ, MEU NOME É',w=400,hgt=200}={}){
  const x0=-w/2,y0=-hgt/2;let h=`<rect x="${x0}" y="${y0}" width="${w}" height="${hgt}" rx="18" fill="#050505" stroke="${W}" stroke-width="5" opacity="${p}"/>`;
  if(p<.3)return h;
  h+=`<path d="M${x0+2.5} ${y0+62} L${x0+2.5} ${y0+18} Q${x0+2.5} ${y0+2.5} ${x0+18} ${y0+2.5} L${w/2-18} ${y0+2.5} Q${w/2-2.5} ${y0+2.5} ${w/2-2.5} ${y0+18} L${w/2-2.5} ${y0+62} Z" fill="${RED}"/>`;
  h+=T(0,y0+42,head,20,{w:900,ls:3,filt:''});
  h+=`<path d="M${x0+34} ${hgt/2-34} L${w/2-34} ${hgt/2-34}" stroke="#777" stroke-width="2.5"/>`;
  const size=Math.min(36,(w-60)/(Math.max(name.length,1)*.74));
  if(name)h+=T(0,y0+62+(hgt-62)/2+size*.3-8,name,size,{w:900,ls:2,col,filt:''});
  if(strike>0){const tw=name.length*size*.72;h+=PC(`M${-tw/2-8} ${y0+62+(hgt-62)/2-8} L${tw/2+8} ${y0+62+(hgt-62)/2-14}`,strike,6,RED)}
  if(cursor>0&&Math.sin(t*9)>0){const tw=name.length*size*.72;h+=`<rect x="${(tw/2+8).toFixed(1)}" y="${y0+62+(hgt-62)/2-24}" width="5" height="34" fill="${W}"/>`}
  return h}
// cinema marquee with blinking bulbs; words = lines; hi index word in gold
function marquee(t,p=1,lines=['THE CAINE','MUTINY'],hi=0,{w=420,posts=true}={}){const hh=170;let h='';
  h+=PC(`M${-w/2} ${-hh} L${w/2} ${-hh} L${w/2} 0 L${-w/2} 0 Z`,p,5);
  h+=PC(`M${-w/2-30} ${-hh-40} L${w/2+30} ${-hh-40} L${w/2} ${-hh} M${-w/2-30} ${-hh-40} L${-w/2} ${-hh}`,seg(p,.2,.8),4);
  if(p>.5){h+=T(0,-hh-12,'CINEMA',22,{w:900,ls:10,col:GOLD,filt:''});
    const n=14;for(let i=0;i<n;i++){const x=-w/2+12+i*(w-24)/(n-1);const on=(Math.floor(t*6)+i)%2==0;[-hh+12,-12].forEach(y=>h+=`<circle cx="${x.toFixed(1)}" cy="${y}" r="5" fill="${on?GOLD:'#5a4a20'}"/>`)}
    lines.forEach((ln,j)=>{const y=-hh+70+j*56;if(typeof ln==='string'){h+=T(0,y,ln,38,{w:900,ls:4,filt:''})}else{ // [pre, word, post]
        const [a,b,c]=ln;const s=38;const ca=a.length*s*.74,cb=b.length*s*.74,cc=c.length*s*.74;const tot=ca+cb+cc;let x=-tot/2;
        if(a){h+=T(x,y,a,s,{w:900,ls:4,anchor:'start',filt:''});x+=ca}
        h+=T(x,y,b,s,{w:900,ls:4,anchor:'start',col:hi>0?GOLD:W,filt:hi>0?'tg':''});if(hi>0)h+=`<rect x="${(x-6).toFixed(1)}" y="${y-40}" width="${(cb+6).toFixed(1)}" height="50" rx="6" fill="none" stroke="${GOLD}" stroke-width="3" opacity="${hi}"/>`;x+=cb;
        if(c)h+=T(x,y,c,s,{w:900,ls:4,anchor:'start',filt:''})}})}
  if(posts)h+=PC(`M${-w/2+40} 0 L${-w/2+40} 220 M${w/2-40} 0 L${w/2-40} 220`,seg(p,.4,1),4,'#888');
  return h}
// red London phone booth, feet at 0
function booth(t,p=1,{ins=''}={}){const w=150,hh=330;let h='';
  h+=PC(`M${-w/2} 0 L${-w/2} ${-hh+30} Q0 ${-hh-14} ${w/2} ${-hh+30} L${w/2} 0 Z`,p,5,RED);
  if(p>.5){h+=`<rect x="${-w/2+10}" y="${-hh+40}" width="${w-20}" height="28" fill="${RED}" opacity=".9"/>`+T(0,-hh+60,'TELEPHONE',15,{w:900,ls:2,filt:''});
    for(let i=0;i<3;i++)for(let j=0;j<5;j++){h+=`<rect x="${-w/2+18+i*40}" y="${-hh+82+j*42}" width="32" height="34" fill="none" stroke="${RED}" stroke-width="2.5" opacity=".55"/>`}
    h+=ins;
    h+=`<path d="M${-w/2-8} 0 L${w/2+8} 0" stroke="${RED}" stroke-width="6"/>`}
  return h}
function handset(s=1,col=W){return `<g transform="scale(${s})"><path d="M-30 -14 Q-36 -24 -24 -28 L-16 -30 Q-10 -30 -10 -22 L-12 -14 Q-12 -8 -18 -8 Q-16 6 -6 14 Q0 10 6 12 L12 18 Q16 26 8 30 L0 32 Q-30 20 -30 -14 Z" fill="${col}" fill-opacity=".2" stroke="${col}" stroke-width="3.5" stroke-linejoin="round"/></g>`}
function bubble(txt,{w=340,size=22,col=W,tail='left'}={}){const lines=txt.split('|');const hh=26+lines.length*size*1.35;let h=`<rect x="${-w/2}" y="${-hh/2}" width="${w}" height="${hh}" rx="22" fill="#050505" stroke="${col}" stroke-width="4"/>`;
  const tx=tail==='left'?-w/2+40:w/2-40;h+=`<path d="M${tx-12} ${hh/2-2} L${tx+(tail==='left'?-26:26)} ${hh/2+28} L${tx+12} ${hh/2-2}" fill="#050505" stroke="${col}" stroke-width="4" stroke-linejoin="round"/><path d="M${tx-10} ${hh/2-2} L${tx+10} ${hh/2-2}" stroke="#050505" stroke-width="6"/>`;
  lines.forEach((l,i)=>h+=T(0,-hh/2+13+size*1.1+i*size*1.35,l,size,{w:900,ls:2,col,filt:''}));return h}
function bowtie(){return `<path d="M-22 -120 L0 -112 L-22 -104 Z M22 -120 L0 -112 L22 -104 Z" fill="#050505" stroke="#050505" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="-112" r="5" fill="#050505"/>`}
function cloche(t,p=1){return PC('M-60 0 L60 0 M-50 0 Q-50 -64 0 -64 Q50 -64 50 0 M-6 -64 L-6 -74 L6 -74 L6 -64',p,5,'#CFCFCF')+(p>.7?`<path d="M-30 -40 Q-22 -52 -10 -54" stroke="#fff" stroke-width="3" opacity=".7" fill="none"/>`:'')}
function ribbon(){return `<path d="M0 0 L-22 46 L-10 44 L-4 56 L0 10 L4 56 L10 44 L22 46 Z" fill="#050505" stroke="${W}" stroke-width="3.5" stroke-linejoin="round"/><circle cy="0" r="12" fill="#050505" stroke="${W}" stroke-width="3.5"/>`}
// poster 101 dalmatians (generic spotted dog shape)
function poster101(t,p=1){let h=PC('M-90 -150 L90 -150 L90 150 L-90 150 Z',p,5);if(p>.6){
  h+=`<path d="M-50 40 Q-56 -10 -30 -20 L20 -20 Q38 -40 54 -30 Q64 -20 56 -6 L44 -2 L40 40 M-40 40 L-40 70 M-20 40 L-20 70 M20 40 L20 70 M36 40 L36 70 M-50 6 Q-66 0 -70 -14" stroke="${W}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  [[-30,0],[-8,14],[12,-4],[28,18],[-18,28],[48,-18]].forEach(([x,y])=>h+=`<circle cx="${x}" cy="${y}" r="5" fill="${W}"/>`);
  h+=T(0,-100,'101',44,{w:900,ls:2,filt:''})+T(0,118,'DÁLMATAS',20,{w:900,ls:3,filt:''})}return h}
function clapper(t,p=1,open=0){const a=-28*open;let h=PC('M-70 -40 L70 -40 L70 50 L-70 50 Z',p,5);
  h+=`<g transform="translate(-70 -40) rotate(${a.toFixed(1)})" opacity="${p}"><rect x="0" y="-22" width="140" height="22" fill="#050505" stroke="${W}" stroke-width="4"/>${[0,1,2,3].map(i=>`<path d="M${12+i*34} -22 L${28+i*34} 0" stroke="${W}" stroke-width="7"/>`).join('')}</g>`;
  if(p>.6)h+=`<path d="M-54 -14 L54 -14 M-54 12 L54 12" stroke="${W}" stroke-width="2.5" opacity=".6"/>`+T(0,40,'CENA 1',14,{w:800,ls:3,col:'#BBB',filt:''}).replace('CENA 1','TAKE 1');return h}
function filmStrip(t,w=600,off=0){let h=`<rect x="${-w/2}" y="-40" width="${w}" height="80" fill="none" stroke="#888" stroke-width="3"/>`;
  for(let x=-w/2+((off%40)+40)%40;x<w/2-10;x+=40){h+=`<rect x="${x.toFixed(1)}" y="-34" width="14" height="10" fill="#888"/><rect x="${x.toFixed(1)}" y="24" width="14" height="10" fill="#888"/>`}
  for(let x=-w/2+((off%120)+120)%120;x<w/2-90;x+=120)h+=`<rect x="${(x+10).toFixed(1)}" y="-18" width="90" height="36" fill="none" stroke="#666" stroke-width="2.5"/>`;return h}
function statue(p=1){return `<g opacity="${p}"><rect x="-28" y="-10" width="56" height="26" fill="${GOLD}" fill-opacity=".25" stroke="${GOLD}" stroke-width="4"/><path d="M-8 -10 L-10 -80 Q-18 -84 -12 -96 L-4 -100 L-4 -110 Q0 -122 4 -110 L4 -100 L12 -96 Q18 -84 10 -80 L8 -10 Z" fill="${GOLD}" fill-opacity=".35" stroke="${GOLD}" stroke-width="4" stroke-linejoin="round"/><circle cy="-120" r="9" fill="${GOLD}" fill-opacity=".35" stroke="${GOLD}" stroke-width="4"/></g>`}
// passport: closed (open=0) or open page with photo + name
function passport(t,p=1,open=0,name='MAURICE|MICKLEWHITE',col=W){let h='';
  if(open<.5){const sx=1-2*open;h+=`<g transform="scale(${sx.toFixed(3)} 1)"><rect x="-80" y="-110" width="160" height="220" rx="12" fill="${NAVY}" fill-opacity=".35" stroke="${NAVY}" stroke-width="5" opacity="${p}"/>`;
    if(p>.5)h+=T(0,-60,'PASSAPORTE',17,{w:900,ls:2,col:GOLD,filt:''})+`<circle cx="0" cy="10" r="34" fill="none" stroke="${GOLD}" stroke-width="3.5"/><path d="M-34 10 L34 10 M0 -24 Q-20 10 0 44 Q20 10 0 -24" stroke="${GOLD}" stroke-width="2.5" fill="none"/>`;h+='</g>'}
  else{const sx=2*open-1;h+=`<g transform="scale(${sx.toFixed(3)} 1)"><rect x="-180" y="-110" width="360" height="220" rx="12" fill="#050505" stroke="${NAVY}" stroke-width="5"/><path d="M0 -110 L0 110" stroke="${NAVY}" stroke-width="3"/>`;
    h+=`<rect x="-150" y="-70" width="110" height="130" rx="6" fill="none" stroke="${W}" stroke-width="3.5"/><circle cx="-95" cy="-22" r="22" fill="${W}" opacity=".8"/><path d="M-135 56 Q-135 14 -95 14 Q-55 14 -55 56" fill="${W}" opacity=".8"/>`;
    const ls=name.split('|');h+=T(14,-70,'NOME',13,{w:800,ls:4,col:'#999',anchor:'start',filt:''});ls.forEach((l,i)=>h+=T(14,-38+i*34,l,l.length>9?22:26,{w:900,ls:1,col,anchor:'start',filt:''}));
    h+=`<path d="M14 50 L150 50 M14 74 L120 74" stroke="#666" stroke-width="2.5"/></g>`}
  return h}
// airport metal-detector arch with light (state: 0 off, 1 red)
function arch(t,p=1,alarm=0){let h=PC('M-90 0 L-90 -260 L90 -260 L90 0 M-70 0 L-70 -240 L70 -240 L70 0',p,5);
  if(p>.6){const on=alarm>0&&Math.sin(t*14)>0;h+=`<rect x="-24" y="-290" width="48" height="24" rx="6" fill="${on?RED:'#333'}" stroke="${W}" stroke-width="3"/>`;if(on)h+=`<circle cx="0" cy="-278" r="40" fill="${RED}" opacity=".18"/>`}return h}
function guardCap(){return `<path d="M-34 -184 Q0 -214 34 -184 L44 -180 L-34 -180 Z" fill="#050505" stroke="#050505" stroke-width="3"/><path d="M-10 -86 L0 -96 L10 -86 L6 -74 L-6 -74 Z" fill="${GOLD}"/>`}
function pen(p=1){return `<g opacity="${p}"><path d="M-6 -60 L6 -60 L6 30 L0 46 L-6 30 Z" fill="${GOLD}" fill-opacity=".3" stroke="${GOLD}" stroke-width="4" stroke-linejoin="round"/><path d="M-6 -40 L6 -40" stroke="${GOLD}" stroke-width="3"/></g>`}
function docName(t,p=1,sig=0){let h=PC('M-110 -140 L80 -140 L110 -110 L110 140 L-110 140 Z',p,5);if(p>.6){h+=T(0,-100,'MUDANÇA',18,{w:900,ls:3,filt:''})+T(0,-74,'DE NOME',18,{w:900,ls:3,filt:''});[-30,-6,18].forEach(y=>h+=`<path d="M-80 ${y} L80 ${y}" stroke="#777" stroke-width="2.5"/>`);
  h+=`<path d="M-80 100 L80 100" stroke="#999" stroke-width="2.5"/>`;if(sig>0)h+=PC('M-70 90 Q-50 50 -40 86 Q-30 110 -14 70 Q0 46 6 88 Q14 104 30 76 L60 80',sig,4,GOLD)}return h}
function laugh(t,o){return [[-60,-10,0],[60,-40,.3],[0,-80,.6]].map(([x,y,d])=>{const q=((t*1.2+d)%1);return `<g transform="translate(${x} ${(y-q*30).toFixed(1)})" opacity="${(o*(1-q)).toFixed(2)}">${T(0,0,'HA',30,{w:900,ls:2,filt:''})}</g>`}).join('')}
function comment(p=1){return PC('M-60 -40 L60 -40 Q74 -40 74 -26 L74 16 Q74 30 60 30 L-10 30 L-34 52 L-30 30 L-60 30 Q-74 30 -74 16 L-74 -26 Q-74 -40 -60 -40 Z',p,5)+(p>.6?`<circle cx="-30" cy="-6" r="5" fill="${W}"/><circle cx="0" cy="-6" r="5" fill="${W}"/><circle cx="30" cy="-6" r="5" fill="${W}"/>`:'')}
function mini(x,y,s=.35,col=W,dash=false){return `<g transform="translate(${x} ${y}) scale(${s})">${dash?`<path d="M-40 0 L-40 -82 A40 40 0 0 1 40 -82 L40 0 Z M31 -160 A31 31 0 1 1 -31 -160 A31 31 0 1 1 31 -160" fill="none" stroke="${col}" stroke-width="7" stroke-dasharray="14 10"/>`:`<path d="M-40 0 L-40 -82 A40 40 0 0 1 40 -82 L40 0 Z" fill="${col}"/><circle cy="-160" r="31" fill="${col}"/>`}</g>`}
// small word labels around (final test): sign with word
function wordSign(txt,col=W,p=1){const w=txt.length*17+36;return `<rect x="${-w/2}" y="-24" width="${w}" height="48" rx="6" fill="#050505" stroke="${col}" stroke-width="3.5" opacity="${p}"/>`+T(0,8,txt,22,{w:900,ls:3,col,filt:'',op:p})}
