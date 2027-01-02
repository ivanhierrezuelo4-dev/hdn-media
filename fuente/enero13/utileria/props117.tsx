import React from 'react';
import {PROPS} from '../props';
import {P,txt,CREAM,CORAL,MINT,NIGHT,gold} from './kit23';
import {ip,sp,mix} from '../../kit';
// Piezas compartidas por short117-121: persona de frente y de perfil, dedo que señala, cerebro y botones del cierre.
export const SKIN='#F0B08C',SKIN2='#D88F6C',HAIR='#5B3423';
export const clamp=(v:number,a=0,b=1)=>Math.min(b,Math.max(a,v));
const GORRO='#E8503A';
const L={stroke:NIGHT,strokeWidth:8,strokeLinejoin:'round',strokeLinecap:'round'} as const;
export const Me:React.FC<{x?:number;y?:number;s?:number;rot?:number;open?:number;blink?:boolean;sx?:number;gorro?:boolean}>=({x=0,y=0,s=1,rot=0,open=.3,blink,sx=1,gorro=true})=><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s*sx} ${s})`} {...L}>
 <path d="M-165 270Q-165 165 -50 145L50 145Q165 165 165 270Z" fill={gold}/>
 <path d="M-38 90V150Q0 185 38 150V90Z" fill={SKIN2}/>
 <circle cx={-104} cy={5} r={24} fill={SKIN}/><circle cx={104} cy={5} r={24} fill={SKIN}/>
 <path d="M0 -125C75 -125 105 -75 105 -10C105 70 55 122 0 122C-55 122 -105 70 -105 -10C-105 -75 -75 -125 0 -125Z" fill={SKIN}/>
 <path d="M-112 -5C-125 -95 -80 -155 -5 -150C20 -178 60 -160 58 -142C105 -125 122 -70 112 -5C98 -25 92 -45 88 -62C40 -50 -10 -58 -45 -82C-60 -55 -92 -45 -112 -5Z" fill={HAIR}/>
 {gorro&&<g><path d="M-112 -62C-112 -150 -60 -196 0 -196C60 -196 112 -150 112 -62Z" fill={GORRO}/><path d="M-50 -178Q-66 -130 -62 -80M50 -178Q66 -130 62 -80M0 -194V-80" fill="none" strokeWidth={5} opacity={.45}/><rect x={-122} y={-92} width={244} height={48} rx={22} fill={CREAM}/><circle cy={-208} r={32} fill={CREAM}/></g>}
 {[-40,40].map(e=>blink?<path key={e} d={`M${e-17} 5Q${e} 17 ${e+17} 5`} fill="none"/>:<g key={e}><ellipse cx={e} cy={3} rx={20} ry={24} fill="#fff" strokeWidth={6}/><circle cx={e} cy={5} r={10} fill={NIGHT} stroke="none"/></g>)}
 <path d="M0 15Q16 38 -4 40" fill="none" strokeWidth={6}/>
 <path d={`M-34 66Q0 ${78} 34 66Q28 ${78+open*50} 0 ${78+open*50}Q-28 ${78+open*50} -34 66Z`} fill="#8E2B33" strokeWidth={7}/></g>;
// Perfil mirando a la derecha; alto total ~440 (coronilla -190, cuello 250).
export const Perfil:React.FC<{x?:number;y?:number;s?:number;open?:number;eye?:number;children?:React.ReactNode}>=({x=0,y=0,s=1,open=0,eye=1,children})=><g transform={`translate(${x} ${y}) scale(${s})`} {...L}>
 <path d="M-215 262Q-200 190 -115 175L30 175Q95 195 110 262Z" fill={gold}/>
 <path d={`M-20 -190C55 -190 92 -150 97 -105C100 -80 90 -62 96 -48C106 -22 140 -2 138 14C136 26 116 26 108 30C120 42 122 52 102 58L${70-open*10} ${60+open*4}L${100-open*4} ${66+open*26}C118 ${74+open*26} 112 ${88+open*26} 102 ${96+open*20}C124 ${112+open*18} 108 ${160+open*12} 70 ${158+open*10}C40 158 25 150 12 138L14 190Q-50 225 -112 185L-108 80C-190 40 -185 -190 -20 -190Z`} fill={SKIN}/>
 {children??<path d="M100 -112C80 -125 40 -112 22 -90C10 -70 20 -40 0 -30C-20 -60 -62 -40 -48 -2C-40 22 -60 60 -108 82C-215 40 -210 -215 -20 -212C50 -212 92 -165 100 -112Z" fill={HAIR}/>}
 <path d="M-46 -2C-50 -40 -4 -44 -4 -8C-4 20 -32 36 -40 18" fill={SKIN} strokeWidth={6}/>
 <g transform={`translate(66 -38) scale(${eye})`}><path d="M-22 0Q4 -28 24 -4Q14 20 -22 0Z" fill="#fff" strokeWidth={5/eye+1}/><circle cx={10} cy={-3} r={8} fill={NIGHT} stroke="none"/></g>
 <path d="M44 -76Q66 -92 88 -80" fill="none"/></g>;
export const GorroP=()=><g><path d="M14 -96C10 -70 20 -40 0 -30C-20 -60 -62 -40 -48 -2C-40 22 -60 60 -108 82C-190 50 -200 -60 -170 -120Z" fill={HAIR}/><path d="M-178 -92C-190 -190 -110 -262 -30 -262C50 -258 106 -200 106 -118Z" fill={GORRO}/><path d="M-60 -256Q-96 -180 -92 -110M10 -256Q30 -190 26 -120" fill="none" strokeWidth={5} opacity={.45}/><path d="M-176 -76L106 -104" stroke={NIGHT} strokeWidth={60}/><path d="M-176 -76L106 -104" stroke={CREAM} strokeWidth={44}/><circle cx={-44} cy={-276} r={34} fill={CREAM}/></g>;
// Mano que señala: la yema está en (0,0) y la mano se extiende hacia +x.
export const Dedo:React.FC<{x:number;y:number;rot?:number;s?:number;c?:string}>=({x,y,rot=0,s=1,c=SKIN})=><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...L}>
 <path d="M18 -19L92 -21C100 -48 138 -56 165 -50C196 -44 206 -24 206 8C206 48 184 66 150 66L112 66C92 66 84 52 86 36L84 20L18 19A19 19 0 0 1 18 -19Z" fill={c}/>
 <path d="M86 20H122M90 42H124M100 -22Q126 -20 138 2" fill="none" strokeWidth={6}/><path d="M10 -11Q24 -14 26 -4" fill="none" strokeWidth={3} opacity={.5}/></g>;
export const Cerebro:React.FC<{x:number;y:number;s?:number;f?:number}>=({x,y,s=1,f=0})=><g transform={`translate(${x} ${y}) scale(${s*(1+.03*Math.sin(f/5))})`} {...L}>
 <path d="M20 78Q40 130 78 124L72 74Z" fill="#D9718C"/>
 <path d="M-118 46C-160 30 -152 -26 -118 -36C-118 -82 -66 -104 -36 -86C-14 -116 44 -112 58 -84C100 -92 136 -58 124 -22C158 2 142 56 104 58C90 92 30 96 10 74C-20 98 -66 90 -76 64C-94 70 -112 62 -118 46Z" fill="#F59BB0"/>
 <path d="M-36 -86C-58 -66 -46 -44 -22 -46M-118 -36C-92 -42 -78 -22 -88 -4M-76 64C-84 40 -62 22 -40 32M-4 -12C-34 -20 -48 8 -28 20M58 -84C42 -70 46 -50 64 -46M124 -22C100 -34 76 -20 82 0M10 74C0 50 22 32 44 42M20 -10C40 -24 60 -4 48 12M104 58C108 44 100 34 88 32" fill="none" strokeWidth={6}/></g>;
// Botones del cierre: [texto, color, icono]. Van a la derecha de Nodo.
export const Botones:React.FC<{f:number;y?:number;x?:number;w?:number;gap?:number;s?:number;it:[string,string,React.ReactNode?][]}>=({f,y=250,x=0,w=340,gap=380,s=1,it})=><g>{it.map(([l,c,ic],i)=>{const k=clamp(sp(f,i*5,11,170),0,1.15)*(1+.035*Math.sin(f/5+i*2.4))*s,h=ic?300:150;return <g key={l} transform={`translate(${x+(i?1:-1)*gap/2} ${y}) scale(${k})`}><rect x={-w/2} y={-h/2+10} width={w} height={h} rx={38} fill={NIGHT} opacity={.5}/><rect x={-w/2} y={-h/2} width={w} height={h} rx={38} fill={c} {...L}/>{ic&&<g transform="translate(0 -40)">{ic}</g>}{txt(0,ic?h/2-32:26,l,l.length>5?66:ic?74:92,CREAM)}</g>;})}</g>;

// ---- Cuchara ----
const BOWL='M0 -250C122 -250 188 -140 188 -20C188 112 100 215 0 238C-100 215 -188 112 -188 -20C-188 -140 -122 -250 0 -250Z';
const Cuchara:React.FC<{x:number;y:number;s?:number;rot?:number;flip?:number;refl?:number;frot?:number;back?:boolean;ask?:number;mano?:number;f:number;fx?:number}>=({x,y,s=1,rot=0,flip=1,refl=1,back,ask=0,mano=1,f,fx=0})=>{
 const id=back?'c117b':'c117a';
 return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
 <defs>
  <linearGradient id="c117h" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#8795AE"/><stop offset=".35" stopColor="#F5F9FF"/><stop offset=".65" stopColor="#C3CEDF"/><stop offset="1" stopColor="#76849E"/></linearGradient>
  <linearGradient id="c117a" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7C8CA8"/><stop offset=".45" stopColor="#B9C7DB"/><stop offset="1" stopColor="#EEF5FF"/></linearGradient>
  <radialGradient id="c117b" cx=".42" cy=".3" r=".8"><stop offset="0" stopColor="#FFFFFF"/><stop offset=".45" stopColor="#C5D1E3"/><stop offset="1" stopColor="#70809C"/></radialGradient>
  <clipPath id="c117k"><path d={BOWL} transform="translate(0 -1) scale(.93 .94)"/></clipPath>
 </defs>
 <g transform={`scale(${flip} 1)`}>
  <path d="M-46 205C-20 250 -15 290 -17 380L-44 640Q-40 690 0 692Q40 690 44 640L17 380C15 290 20 250 46 205Z" fill="url(#c117h)" {...L}/>
  <path d={BOWL} fill="url(#c117h)" {...L} strokeWidth={9}/>
  <path d={BOWL} transform="translate(0 -1) scale(.93 .94)" fill={`url(#${id})`} stroke={back?'none':'#5D6C88'} strokeWidth={6}/>
  <g clipPath="url(#c117k)">
   <g opacity={refl}>{back?<Me x={fx} y={25} s={.86} sx={.9} open={.5} blink={f%50>46}/>:<Me x={fx} y={-30} s={1.02} sx={.95} rot={180} open={.5} blink={f%50>46}/>}</g>
   {ask>0&&<g opacity={clamp(ask)}><rect x={-200} y={-260} width={400} height={520} fill="#B9C7DB"/><g transform={`scale(${1+.05*Math.sin(f/4)})`}>{txt(0,95,'?',330,CORAL)}</g></g>}
  </g>
  {back?<path d="M-118 -90Q-95 -185 -20 -208" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={.9}/>
   :<g fill="none" strokeLinecap="round" stroke="#fff"><path d="M148 20Q130 130 50 185" strokeWidth={13} opacity={.85}/><path d="M-150 -60Q-142 -130 -96 -180" strokeWidth={9} opacity={.5}/></g>}
 </g>
 {mano>0&&<g transform={`translate(${(1-mano)*260} ${(1-mano)*260+95})`} {...L}>
  <path d="M30 330L330 560L250 680L-20 470Z" fill={gold}/><path d="M-62 318Q-10 290 60 322L150 400L60 500L-30 470Q-80 440 -62 318Z" fill={SKIN}/>
  {[0,1,2,3].map(i=><rect key={i} x={-66+i*3} y={302+i*42} width={120-i*7} height={44} rx={22} fill={SKIN}/>)}
  <path d="M70 322Q36 280 -4 268Q-36 262 -38 288Q-36 306 -6 312Q20 322 40 350" fill={SKIN}/></g>}
 </g>;};
// Esquema de lado: cara de perfil, cuchara como arco de circunferencia (R 560) y rayos paralelos al eje que pasan por el foco.
const H=95,HX=322,FX=54,EX=-226,EY=.355*(FX-EX);
const Lado:React.FC<{f:number;eye?:number;glow?:number}>=({f,eye=1,glow=0})=>{
 const arco='M297 -190A560 560 0 0 1 297 190';
 return <g><Perfil x={-312} y={4} s={.84} eye={eye}><GorroP/></Perfil>
  <path d="M297 -192A560 560 0 0 1 297 190L330 268L352 560L384 556L366 262C372 236 352 216 340 190C378 90 372 -110 297 -192Z" fill="url(#c117s)" {...L}/>
  <linearGradient id="c117s" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#FFFFFF"/><stop offset=".55" stopColor="#B7C4D8"/><stop offset="1" stopColor="#70809C"/></linearGradient>
  <g fill="none" strokeLinecap="round"><path d="M300 -176A560 560 0 0 1 300 176" stroke="#fff" strokeWidth={12} transform="translate(2 0)"/>
  <g transform="translate(362 262) rotate(-4) scale(.8)" {...L}><path d="M30 60L230 150L190 290L10 190Z" fill={gold}/><path d="M-50 40Q20 0 74 50L110 110L60 200L-20 190Q-70 160 -50 40Z" fill={SKIN}/>{[0,1,2,3].map(i=><rect key={i} x={-62+i*3} y={24+i*42} width={112-i*7} height={44} rx={22} fill={SKIN}/>)}</g>
  {glow>0&&<path d={arco} transform="translate(0 0)" stroke={gold} strokeWidth={14} opacity={glow*(.65+.35*Math.sin(f/4))}/>}</g></g>;};
const Rayo:React.FC<{up:boolean;t:number;f:number;c:string;from?:number}>=({up,t,f,c})=>{
 const q=up?-1:1,d1=HX-EX-20,d2=Math.hypot(HX-EX,H+EY),T=d1+d2,pos=(u:number):[number,number]=>{const l=clamp(u)*T;return l<d1?[EX+20+l,q*H]:[HX-(HX-EX)*(l-d1)/d2,q*(H-(H+EY)*(l-d1)/d2)];};
 const d=`M${EX+20} ${q*H}L${HX} ${q*H}L${EX} ${-q*EY}`,[x,y]=pos(t),back=t*T>d1,ang=back?Math.atan2(-q*(H+EY),-(HX-EX))*180/Math.PI:0;
 return t<=0?<circle cx={EX} cy={q*H} r={17} fill={c} stroke={NIGHT} strokeWidth={6}/>:<g fill="none" strokeLinecap="round" strokeLinejoin="round">
  <path d={d} pathLength={1} strokeDasharray={`${clamp(t)} 2`} stroke={NIGHT} strokeWidth={24}/><path d={d} pathLength={1} strokeDasharray={`${clamp(t)} 2`} stroke={c} strokeWidth={13}/>
  <circle cx={EX} cy={q*H} r={17} fill={c} stroke={NIGHT} strokeWidth={6}/>
  {t>=1&&[0,.5].map(o=>{const [a,b]=pos((f/45+o)%1);return <circle key={o} cx={a} cy={b} r={11} fill="#fff"/>;})}
  <path transform={`translate(${x} ${y}) rotate(${ang})`} d="M26 0L-16 -25V25Z" fill={c} stroke={NIGHT} strokeWidth={6}/></g>;};
const Flecha=(x:number,y:number,r:number,s=1,c=CORAL)=><path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M-70 -18H10V-50L75 0L10 50V18H-70Z" fill={c} {...L}/>;
const Cu:React.FC<P>=({p,f,a})=>{
 const m=p.mode,k=clamp(p.k??0,0,1.1),sway=Math.sin(f/9)*3;
 if(m===0) return <g><Me x={-285} y={-95} s={.95} rot={sway*.7} open={k*.5} blink={f%50>46}/><Cuchara f={f} x={mix(215,195,k)} y={mix(-90,-150,k)} s={mix(.74,.88,k)} rot={mix(14,3,k)+sway*.6} refl={clamp(k)} mano={clamp(sp(f,2,13,150),.0,1)}/></g>;
 if(m===1) return <g><Me x={-285} y={-95} s={.95} rot={sway*1.3} open={.9} blink={f%50>46}/><Cuchara f={f} x={195} y={-150} s={.88+.04*k} rot={2} fx={sway*2}/>
  {k>.3&&<g transform={`translate(195 -155) rotate(${ip(a,0,14,-80,0)}) scale(.9)`} opacity={clamp(k)} fill="none" strokeLinecap="round">{[0,180].map(r=><g key={r} transform={`rotate(${r})`}><path d="M238 -130A275 290 0 0 1 238 130" stroke={NIGHT} strokeWidth={30}/><path d="M238 -130A275 290 0 0 1 238 130" stroke={gold} strokeWidth={16}/><path d="M204 120L262 108L232 172Z" fill={gold} stroke={NIGHT} strokeWidth={7} strokeLinejoin="round"/></g>)}</g>}</g>;
 if(m===2){const t=ip(f,10,34,0,1),c=Math.cos(t*Math.PI);return <g><Me x={-285} y={-95} s={.95} rot={sway*.8} open={.3+k*.6} blink={f%50>46}/><Cuchara f={f} x={195} y={-150} s={.88+.04*k} rot={2} flip={Math.max(.04,Math.abs(c))} back={c<0} fx={sway*1.5}/>
  {k>.3&&<g transform={`translate(395 -290) scale(${clamp(k,0,1.1)})`}><circle r={62} fill={MINT} {...L}/><path d="M-28 2L-7 24L31 -20" fill="none" stroke={NIGHT} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round"/></g>}</g>;}
 if(m===3) return <g><Lado f={f} glow={1-clamp(k)}/>{p.k<.5&&<path d="M297 -190A560 560 0 0 1 297 190" transform={`translate(${-24-ip(f%30,0,30,0,60)} 0)`} fill="none" stroke={gold} strokeWidth={8} strokeDasharray="4 24" strokeLinecap="round" opacity={1-(f%30)/30}/>}
  <Rayo up f={f} c={gold} t={p.k<.5?0:p.k>1.5?1:ip(a,0,38,.01,1)}/><Rayo up={false} f={f} c={CORAL} t={p.k<1.5?0:ip(a,0,38,.01,1)}/></g>;
 if(m===4){const t=k>.5?ip(a,0,18,.76,1):ip(f,0,22,.3,.76),z=k>.5?1:ip(f,16,26,0,1);return <g><Lado f={f} eye={1+.55*clamp(k)}/>
  <Rayo up f={f} c={gold} t={t}/><Rayo up={false} f={f} c={CORAL} t={t}/>
  <g transform={`translate(${FX} 0) scale(${z})`} fill="none"><circle r={46+5*Math.sin(f/4)} stroke={NIGHT} strokeWidth={18}/><circle r={46+5*Math.sin(f/4)} stroke={MINT} strokeWidth={10}/></g>
  {z>.9&&<g opacity={1-clamp(k)}>{Flecha(FX,-165+6*Math.sin(f/4),90,.9,MINT)}</g>}</g>;}
 const u=ip(f,8,110,0,1),q=clamp(k);
 return <g><g transform="translate(-170 -60)"><Me s={1.2} open={.2}/></g>
  <Cuchara f={f} x={mix(330,55,u)} y={mix(-60,-75,u)} s={mix(.72,.6,u)} rot={mix(8,-8,u)} mano={1} ask={q*1.01} refl={1}/>
  {q>.4&&<Botones f={a} x={215} y={330} w={210} gap={236} s={.95} it={[['SÍ',MINT],['NO',CORAL]]}/>}</g>;
};
Object.assign(PROPS,{cuchara117:Cu});
