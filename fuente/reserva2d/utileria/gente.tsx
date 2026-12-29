// Personas del canal: cara de frente, perfil, mano y dedo. Un solo trazo (7) y una sombra suave para todas.
import React from 'react';
import {CAP} from '../../kit';
import {CREAM,CORAL,MINT,NIGHT,back} from './base';
export const W=7;
export type Tono={p:string;s:string;h:string;hs:string};
export const CLARA:Tono={p:'#F0BB95',s:'#D9966F',h:'#4A2E22',hs:'#6E4734'};
export const MORENA:Tono={p:'#C98A62',s:'#A9683F',h:'#241A1E',hs:'#433138'};
export const CANAS:Tono={p:'#F0BB95',s:'#D9966F',h:'#D8DADF',hs:'#F4F5F7'};
const LAB='#C4574F',LAB2='#DC766B',BOCA='#6B1F2B',LEN='#EE8088',LEN2='#C95864';
const st={stroke:NIGHT,strokeWidth:W,strokeLinejoin:'round',strokeLinecap:'round'} as const;
// lienzo de escena: tarjeta con recorte
export const lienzo=(id:string,fill:string,kids:React.ReactNode,x=-450,y=-320,w=900,h=600)=><g>
 <rect x={x+10} y={y+14} width={w} height={h} rx={44} fill={NIGHT} opacity={.45}/>
 <clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={44}/></clipPath>
 <g clipPath={`url(#${id})`}><rect x={x} y={y} width={w} height={h} fill={fill}/>{kids}</g>
 <rect x={x} y={y} width={w} height={h} rx={44} fill="none" stroke={NIGHT} strokeWidth={9}/></g>;
export const tinta=(x:number,y:number,t:string,s=46,c=NIGHT)=><text x={x} y={y} textAnchor="middle" fontFamily={CAP} fontSize={s} fill={c}>{t}</text>;
export const flecha=(x1:number,y1:number,x2:number,y2:number,c=CORAL,w=16)=>{const a=Math.atan2(y2-y1,x2-x1),h=w*2.1,q=(d:number)=>`${x2-h*Math.cos(a+d)} ${y2-h*Math.sin(a+d)}`;const d=`M${x1} ${y1}L${x2} ${y2}M${q(.65)}L${x2} ${y2}L${q(-.65)}`;return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={NIGHT} strokeWidth={w+12}/><path d={d} stroke={c} strokeWidth={w}/></g>;};
export const siNo=(f:number,at:number)=><g>{([['SÍ',MINT,60],['NO',CORAL,270]] as [string,string,number][]).map(([t,c,x],i)=><g key={t} transform={`translate(${x} 320) scale(${back(f,at+i*6)*(1+.05*Math.sin(f/6+i*3))})`}><rect x={-90} y={-54} width={180} height={108} rx={40} fill={c} stroke={NIGHT} strokeWidth={8}/>{tinta(0,24,t,68)}</g>)}</g>;
export const blink=(f:number,s=0)=>{const t=(f+s*31)%88;return t<6?Math.abs(t-3)/3:1;};

const ojo=(x:number,open:number,gx:number,gy:number,flip:boolean,iris:string,t:Tono)=><g transform={`translate(${x} -12) scale(${x<0?1:-1} 1) rotate(${flip?180:0})`}>
 {open<.25?<path d="M-29 2Q0 16 29 0" fill="none" {...st}/>:<g>
 <path d="M-31 5Q-12 -24 8 -22Q24 -18 31 3Q10 20 -8 18Q-24 15 -31 5Z" fill="#FFFDF7"/>
 <g transform={`translate(${gx*(x<0?1:-1)*(flip?-1:1)} ${gy*(flip?-1:1)-2})`}><circle r={14} fill={iris}/><circle r={7} fill={NIGHT}/><circle cx={-4} cy={-5} r={4} fill="#fff"/></g>
 <path d="M-31 5Q-24 15 -8 18Q10 20 31 3" fill="none" stroke={t.s} strokeWidth={5} strokeLinecap="round"/>
 <path d="M-34 8Q-12 -24 8 -22Q24 -18 31 3" fill="none" stroke={NIGHT} strokeWidth={8} strokeLinecap="round"/>
 <path d="M-32 -14Q-8 -36 22 -28" fill="none" stroke={t.s} strokeWidth={5} strokeLinecap="round"/></g>}</g>;
// lengua fuera: r=0 plana, r=1 tubo
export const lengua=(r:number)=>{const w=46-12*r,l=64-6*r;if(r>=.5){const q=Math.min(1,r*2-1),R=44-8*q,H=52;return <g>
 <path d={`M${-R} 0V${H}A${R} 25 0 0 0 ${R} ${H}V0Z`} fill={LEN} {...st}/><path d={`M${-R+10} 8V${H-14}`} stroke="#F9B3B5" strokeWidth={7} strokeLinecap="round"/><path d={`M${R-10} 8V${H-14}`} stroke={LEN2} strokeWidth={7} strokeLinecap="round"/>
 <path d={`M0 4V${H-20}`} stroke={BOCA} strokeWidth={5+10*(1-q)} strokeLinecap="round"/>
 <ellipse cy={H} rx={R} ry={25} fill="#F7A3A8" {...st}/><ellipse cy={H+1} rx={R-15} ry={14} fill={BOCA}/><path d={`M-5 ${H-24}L0 ${H-12}L5 ${H-24}`} fill={BOCA} stroke={BOCA} strokeWidth={4} strokeLinejoin="round"/></g>;}
 return <g>
 <path d={`M${-w+6} 0C${-w-4} 24 ${-w-2} ${l-16} ${-w*.62} ${l}Q0 ${l+16+r*6} ${w*.62} ${l}C${w+2} ${l-16} ${w+4} 24 ${w-6} 0Z`} fill={LEN} {...st}/>
 <g opacity={1-r*2}><path d={`M0 6V${l-10}`} stroke={LEN2} strokeWidth={6} strokeLinecap="round"/><path d={`M${-w*.55} 22Q${-w*.6} 38 ${-w*.45} 50`} stroke="#F9B3B5" strokeWidth={6} fill="none" strokeLinecap="round"/></g></g>;};
export type Boca='sonrisa'|'seria'|'dientes'|'lengua'|'o'|'triste';
const boca=(b:Boca,roll:number,flip:boolean)=><g transform={`translate(0 88) rotate(${flip?180:0})`}>
 {b==='sonrisa'&&<path d="M-38 -6Q0 24 38 -6" fill="none" {...st}/>}
 {b==='triste'&&<path d="M-30 10Q0 -12 30 10" fill="none" {...st}/>}
 {b==='seria'&&<path d="M-28 2Q0 6 28 2" fill="none" {...st}/>}
 {b==='o'&&<ellipse cy={4} rx={17} ry={21} fill={BOCA} {...st}/>}
 {b==='lengua'&&<g><path d="M-54 -14Q0 -24 54 -14Q46 32 0 34Q-46 32 -54 -14Z" fill={BOCA} {...st}/><path d="M-46 -13Q0 -21 46 -13L42 -2Q0 -8 -42 -2Z" fill="#FFFDF7"/><g transform="translate(0 4)">{lengua(roll)}</g></g>}
 {b==='dientes'&&<g><path d="M-58 -10Q-30 -24 -12 -25Q0 -19 12 -25Q30 -24 58 -10Q40 32 0 34Q-40 32 -58 -10Z" fill={LAB} {...st}/>
  <path d="M-45 -8Q0 -16 45 -8Q30 15 0 16Q-30 15 -45 -8Z" fill="#FFFDF7" stroke={BOCA} strokeWidth={4} strokeLinejoin="round"/>
  <path d="M0 -12V15M-16 -11V13M16 -11V13M-30 -10V8M30 -10V8" stroke="#CFC6BC" strokeWidth={2.5}/><path d="M-20 25Q0 30 20 25" stroke="#F0A298" strokeWidth={5} fill="none" strokeLinecap="round"/></g>}</g>;
const HEAD='M-108 -40C-110 -132 -62 -166 0 -166C62 -166 110 -132 108 -40C108 34 98 84 62 122C40 146 20 154 0 154C-20 154 -40 146 -62 122C-98 84 -108 34 -108 -40Z';
type FP={id:string;x?:number;y?:number;s?:number;rot?:number;t?:Tono;pelo?:'corto'|'largo'|'nino'|'canas';b?:Boca;roll?:number;eyes?:number;gx?:number;gy?:number;flip?:number;ropa?:string;lentes?:boolean;ceja?:number;bata?:boolean;cuerpo?:boolean};
// flip 0..1: gira ojos y boca (ilusión de Thatcher)
export const Frente=({id,x=0,y=0,s=1,rot=0,t=CLARA,pelo='corto',b='sonrisa',roll=0,eyes=1,gx=0,gy=0,flip=0,ropa=MINT,lentes,ceja=0,bata,cuerpo=true}:FP)=>{
 const largo=pelo==='largo';
 const giro=(cx:number,cy:number,n:React.ReactNode)=><g transform={`rotate(${180*flip} ${cx} ${cy})`}>{n}</g>;
 return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
 {largo&&<path d="M0 -206C-110 -206 -152 -130 -146 -30C-144 50 -164 110 -150 186Q-90 214 -40 190H40Q90 214 150 186C164 110 144 50 146 -30C152 -130 110 -206 0 -206Z" fill={t.h} {...st}/>}
 {cuerpo&&<g><path d="M-196 330C-196 236 -150 212 -60 194H60C150 212 196 236 196 330Z" fill={bata?'#F7F9FC':ropa} {...st}/>
  <path d="M-46 100V190Q0 236 46 190V100Z" fill={t.p} {...st}/><path d="M-43 128Q0 176 43 128V160Q0 196 -43 160Z" fill={t.s} opacity={.75}/>
  {bata&&<g><path d="M-52 196L0 260L52 196L76 330H-76Z" fill={ropa} {...st}/><path d="M-60 192L-96 262L-34 330M60 192L96 262L34 330" fill="none" {...st}/></g>}</g>}
 {[-1,1].map(d=><g key={d} transform={`translate(${d*110} -2) scale(${d} 1)`}><path d="M-6 -28C16 -44 34 -28 26 0C22 22 12 36 -6 30Z" fill={t.p} {...st}/><path d="M4 -14Q16 -14 12 4Q8 10 4 14" fill="none" stroke={t.s} strokeWidth={5} strokeLinecap="round"/></g>)}
 <clipPath id={`h${id}`}><path d={HEAD}/></clipPath>
 <path d={HEAD} fill={t.p}/>
 <g clipPath={`url(#h${id})`}><path d="M64 -170C98 -60 92 50 34 156H130V-170Z" fill={t.s} opacity={.38}/>
  {[-1,1].map(d=><ellipse key={d} cx={d*70} cy={44} rx={25} ry={16} fill="#E8685C" opacity={.28}/>)}
  {!largo&&<path d="M-112 -20Q-96 -92 -60 -100Q20 -82 92 -98L112 -20V-60L90 -120H-90Z" fill={t.s} opacity={.45}/>}</g>
 <path d={HEAD} fill="none" {...st}/>
 {[-1,1].map(d=><path key={d} transform={`translate(${d*48} ${-54+ceja*4}) scale(${d} 1) rotate(${ceja*8})`} d="M-30 4Q0 -18 32 0Q30 8 26 9Q0 -4 -28 12Q-34 9 -30 4Z" fill={pelo==='canas'?'#A9ACB5':t.h}/>)}
 {giro(-48,-12,ojo(-48,eyes,gx,gy,false,'#6A4A32',t))}{giro(48,-12,ojo(48,eyes,gx,gy,false,'#6A4A32',t))}
 <path d="M8 -6Q14 22 21 33Q23 48 8 45Q0 51 -8 45Q-20 47 -20 36" fill="none" stroke={t.s} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"/>
 {giro(0,88,boca(b,roll,false))}
 {lentes&&<g fill="#DFF3FF" fillOpacity={.25} {...st}><rect x={-88} y={-42} width={76} height={60} rx={24}/><rect x={12} y={-42} width={76} height={60} rx={24}/><path d="M-12 -16Q0 -24 12 -16M-88 -20L-108 -26M88 -20L108 -26" fill="none"/></g>}
 {pelo==='corto'&&<g><path d="M-112 -14C-140 -130 -88 -196 -6 -204C60 -210 90 -196 98 -178C138 -156 128 -70 112 -14C108 -46 104 -72 90 -94C46 -82 -10 -88 -44 -114C-56 -92 -84 -84 -96 -66C-106 -50 -108 -30 -112 -14Z" fill={t.h} {...st}/><path d="M-34 -136Q20 -108 76 -122M-88 -120Q-74 -164 -30 -178" fill="none" stroke={t.hs} strokeWidth={8} strokeLinecap="round"/></g>}
 {pelo==='nino'&&<g><path d="M-112 -24C-134 -130 -84 -200 0 -200C84 -200 134 -130 112 -24C108 -48 104 -58 98 -70L74 -90L58 -72L34 -94L12 -74L-14 -94L-36 -74L-60 -92L-78 -72L-98 -68C-106 -54 -108 -40 -112 -24Z" fill={t.h} {...st}/><path d="M-70 -148Q-30 -180 30 -172" fill="none" stroke={t.hs} strokeWidth={9} strokeLinecap="round"/></g>}
 {pelo==='canas'&&<g><path d="M-108 6C-142 -16 -146 -92 -112 -116C-92 -176 -30 -196 0 -192C30 -196 92 -176 112 -116C146 -92 142 -16 108 6C108 -36 104 -76 84 -104C50 -136 -50 -136 -84 -104C-104 -76 -108 -36 -108 6Z" fill={t.h} {...st}/><path d="M-88 -128Q-50 -168 0 -168M-126 -60Q-126 -84 -112 -92M126 -60Q126 -84 112 -92" fill="none" stroke="#B4B8C2" strokeWidth={6} strokeLinecap="round"/></g>}
 {largo&&<g><path d="M-112 20C-138 -90 -108 -186 6 -190C112 -190 138 -90 112 20C110 -30 94 -84 24 -134C-10 -96 -86 -80 -112 20Z" fill={t.h} {...st}/><path d="M12 -152C-40 -120 -86 -100 -106 -46M48 -140Q92 -108 108 -56" fill="none" stroke={t.hs} strokeWidth={8} strokeLinecap="round"/></g>}
 </g>;};

const SEG={cerrada:'C114 52 116 64 102 70L80 72L102 75C113 79 110 92 97 95C91 99 94 105 97 111C104 124 98 142 72 147',
 fina:'C110 50 130 54 134 66L112 69L133 73C130 87 108 90 98 97C93 102 95 107 98 113C104 126 98 143 72 148',
 abierta:'C114 48 118 58 106 66Q78 66 60 88Q74 112 98 116C112 120 106 134 92 138C87 142 90 148 92 154C94 168 84 180 60 182'};
const LIPS={cerrada:'M104 46C114 52 116 64 102 70L80 72L102 75C113 79 110 92 97 95Q92 80 80 73Q94 62 104 46Z',fina:'M106 50Q130 54 134 66L112 69L133 73Q128 87 104 91Q104 76 98 69Q104 62 106 50Z',abierta:'M104 48C114 48 118 58 106 66Q92 65 80 70Q90 56 104 48ZM98 116C112 120 106 134 94 137Q84 126 78 110Q86 114 98 116Z'};
// Perfil mirando a la derecha; boca en ~(120,70)
export const Perfil=({id,x=0,y=0,s=1,t=CLARA,b='cerrada',eye=1,ropa=MINT,infla=0,torso}:{id:string;x?:number;y?:number;s?:number;t?:Tono;b?:keyof typeof SEG;eye?:number;ropa?:string;infla?:number;torso?:React.ReactNode})=>{
 const jaw=b==='abierta'?'C36 186 6 160 -14 128':'C40 151 8 140 -14 116';
 const d=`M48 -152C80 -136 94 -104 93 -70C92 -56 86 -46 89 -36C97 -14 114 4 123 16C129 28 118 37 100 37C96 40 98 44 100 49${SEG[b]}${jaw}L-60 110C-120 60 -140 -40 -110 -100C-80 -160 0 -176 48 -152Z`;
 return <g transform={`translate(${x} ${y}) scale(${s})`}>
 <path d="M-206 400C-214 270 -160 220 -96 206H20C84 226 104 300 100 400Z" fill={ropa} {...st}/>
 <path d="M-88 60C-84 130 -92 170 -104 206Q-40 258 30 208C18 180 14 160 20 110Z" fill={t.p} {...st}/>
 <path d="M-50 120Q-10 158 18 140Q14 166 16 178Q-30 176 -50 120Z" fill={t.s} opacity={.7}/>
 {torso}
 {b==='abierta'&&<g><path d="M108 62L58 84Q66 118 100 120Z" fill={BOCA}/><path d="M104 64L78 70L82 80L102 76Z" fill="#FFFDF7"/><path d="M66 100Q82 88 100 112L98 120Q74 118 66 100Z" fill={LEN}/></g>}
 <path d={d} fill={t.p}/>
 <clipPath id={`p${id}`}><path d={d}/></clipPath>
 <g clipPath={`url(#p${id})`}><path d="M-60 40Q-10 118 76 124L100 190H-80Z" fill={t.s} opacity={.4}/><ellipse cx={48} cy={36} rx={26+infla*8} ry={18+infla*8} fill="#E8685C" opacity={.3}/></g>
 <path d={LIPS[b]} fill={LAB2}/>
 <path d={d} fill="none" {...st}/>
 {infla>0&&<path d="M20 60Q28 92 62 94" fill="none" stroke={t.s} strokeWidth={6} strokeLinecap="round" opacity={infla}/>}
 {eye<.25?<path d="M42 -22Q62 -10 78 -24" fill="none" {...st}/>:<g><path d="M40 -22Q58 -46 80 -38Q84 -24 76 -12Q54 -8 40 -22Z" fill="#FFFDF7"/><ellipse cx={71} cy={-26} rx={9} ry={13} fill="#6A4A32"/><ellipse cx={74} cy={-26} rx={5} ry={7} fill={NIGHT}/><path d="M36 -18Q58 -48 82 -38" fill="none" stroke={NIGHT} strokeWidth={8} strokeLinecap="round"/></g>}
 <path d="M30 -58Q58 -82 90 -66Q88 -58 84 -58Q58 -68 32 -50Q26 -53 30 -58Z" fill={t.h}/>
 <path d="M100 30Q92 24 96 16" fill="none" stroke={t.s} strokeWidth={6} strokeLinecap="round"/>
 <path d="M56 -152C84 -178 20 -210 -40 -204C-130 -196 -160 -110 -146 -30C-138 30 -112 78 -78 104C-62 84 -56 60 -58 34C-50 14 -34 6 -22 30C-14 14 -8 -12 -4 -40C14 -62 24 -92 24 -112C40 -118 52 -132 56 -152Z" fill={t.h} {...st}/>
 <path d="M-112 -40C-122 -110 -84 -166 -18 -172M-72 -40Q-76 -100 -20 -126" fill="none" stroke={t.hs} strokeWidth={8} strokeLinecap="round"/>
 <path d="M-34 -18C-54 -30 -66 -6 -54 14C-48 26 -46 40 -32 40C-18 38 -22 24 -16 12C-10 -2 -18 -16 -34 -18Z" fill={t.p} {...st}/><path d="M-42 -2Q-32 -10 -28 2Q-30 14 -38 18" fill="none" stroke={t.s} strokeWidth={5} strokeLinecap="round"/>
 </g>;};

// Mano abierta (palma a la izquierda en 3/4). Contorno y relleno en dos pasadas: sin costuras.
const DED:[number,number,number,number,number][]=[[-52,-14,-74,-128,36],[-16,-22,-22,-168,38],[22,-20,32,-158,37],[56,-6,82,-112,32]];
const PUL='M-46 74Q-100 44 -120 -14';
export const Mano=({x=0,y=0,s=1,rot=0,sx=.86,t=CLARA,tinte,manga=MINT}:{x?:number;y?:number;s?:number;rot?:number;sx?:number;t?:Tono;tinte?:[string,number];manga?:string})=>{
 const forma=(c:string,g:number)=><g stroke={c} fill={c} strokeLinecap="round" strokeLinejoin="round">{DED.map(([a,b,q,r,w],i)=><path key={i} d={`M${a} ${b+40}L${a} ${b}L${q} ${r}`} fill="none" strokeWidth={w+g}/>)}<path d={PUL} fill="none" strokeWidth={40+g}/><path d="M-66 6Q0 -26 68 6Q76 70 46 118Q0 140 -42 118Q-70 76 -66 6Z" strokeWidth={g}/><path d="M-6 100L-4 190" fill="none" strokeWidth={76+g}/></g>;
 return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s*sx} ${s})`}>{forma(NIGHT,W*2)}{forma(t.p,0)}
 {tinte&&<g opacity={tinte[1]}>{forma(tinte[0],0)}</g>}
 <g fill="none" stroke={t.s} strokeWidth={5} strokeLinecap="round">{DED.map(([a,b,q,r],i)=><g key={i}>{[.34,.66].map(u=>{const X=a+(q-a)*u,Y=b+(r-b)*u;return <path key={u} d={`M${X-10} ${Y+2}Q${X} ${Y+6} ${X+10} ${Y}`}/>;})}</g>)}
  <path d="M-30 98Q-34 40 -62 34M-54 24Q0 46 44 16M-40 6Q16 22 62 4M-112 16L-94 8"/></g>
 <path d="M52 20Q58 74 34 112" fill="none" stroke={t.s} strokeWidth={14} strokeLinecap="round" opacity={.45}/>
 <rect x={-60} y={166} width={112} height={130} rx={16} fill={manga} {...st}/><path d="M-56 192H48" stroke={NIGHT} strokeWidth={5} opacity={.5}/></g>;};

// Índice horizontal con puño: la punta está en (0,0) y apunta a la derecha.
const DEDO='M-900 -58C-460 -64 -400 -62 -352 -64C-318 -68 -290 -66 -262 -60C-220 -55 -190 -56 -162 -58C-130 -60 -86 -58 -50 -48C-16 -38 0 -18 0 2C0 28 -20 46 -56 54C-96 61 -130 60 -162 57C-196 54 -226 56 -262 61C-296 65 -330 64 -352 62C-420 58 -480 62 -900 60Z';
export const una=(x=0,m=1)=><g transform={`translate(${x} 0) scale(${m} 1)`}><path d="M-96 -6C-98 -32 -78 -40 -46 -38C-20 -36 -7 -22 -8 -5C-8 12 -24 24 -48 26C-78 27 -95 16 -96 -6Z" fill="#FBD9CB" stroke={NIGHT} strokeWidth={5}/><path d="M-94 -8C-94 -28 -84 -34 -72 -36Q-62 -6 -74 22C-88 18 -94 8 -94 -8Z" fill="#FFF1EA"/><path d="M-20 -26Q-10 -16 -11 -3Q-12 10 -24 18Q-16 -4 -20 -26Z" fill="#FFF8F2"/><path d="M-60 -27Q-44 -30 -30 -25" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round"/></g>;
export const Dedo=({id,x=0,y=0,s=1,m=1,o=1,t=CLARA,puno=true}:{id:string;x?:number;y?:number;s?:number;m?:1|-1;o?:number;t?:Tono;puno?:boolean})=><g transform={`translate(${x} ${y}) scale(${s*m} ${s})`} opacity={o}>
 {puno&&<g><path d="M-820 -60C-700 -96 -560 -100 -470 -72C-430 -58 -420 -20 -430 20L-430 190C-440 236 -500 250 -560 246L-820 230Z" fill={t.p} {...st}/>
  {[52,116,180].map((yy,i)=><g key={yy}><path d={`M-640 ${yy}H${-440+i*-8}C${-396-i*8} ${yy} ${-396-i*8} ${yy+62} ${-440-i*8} ${yy+62}H-640`} fill={t.p} {...st}/><path d={`M${-470-i*8} ${yy+18}Q${-462-i*8} ${yy+32} ${-470-i*8} ${yy+46}`} fill="none" stroke={t.s} strokeWidth={5} strokeLinecap="round"/></g>)}</g>}
 <clipPath id={`d${id}`}><path d={DEDO}/></clipPath><path d={DEDO} fill={t.p}/>
 <g clipPath={`url(#d${id})`}><path d="M-900 34C-400 26 -300 38 -160 30C-90 28 -30 26 10 -10V80H-900Z" fill={t.s} opacity={.42}/><path d="M-330 -44Q-250 -50 -140 -42" stroke="#fff" strokeWidth={9} opacity={.35} fill="none" strokeLinecap="round"/></g>
 <path d={DEDO} fill="none" {...st}/>
 <g fill="none" stroke={t.s} strokeWidth={5} strokeLinecap="round"><path d="M-156 -34Q-146 -8 -156 20M-172 -28Q-164 -8 -172 14M-330 -40Q-316 -6 -330 28M-348 -34Q-336 -6 -348 22M-312 -30Q-300 -6 -312 18"/></g>
 {una()}</g>;
