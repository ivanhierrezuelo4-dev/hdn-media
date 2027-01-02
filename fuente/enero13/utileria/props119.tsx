import React from 'react';
import {PROPS} from '../props';
import {P,txt,CREAM,CORAL,MINT,NIGHT,gold} from './kit23';
import {ip,sp,mix} from '../../kit';
import {Dedo,Botones,clamp,SKIN,SKIN2,HAIR} from './props117';
// Figura que obedece (nariz, oreja, cabeza)... y al decir "barbilla" se toca la mejilla.
const L={stroke:NIGHT,strokeWidth:9,strokeLinejoin:'round',strokeLinecap:'round'} as const;
type T=[number,number,number]; // x, y de la yema y giro de la mano
const LISTA:T=[250,-20,62],NARIZ:T=[10,-38,32],OREJA:T=[166,-66,14],CABEZA:T=[72,-232,-22],MEJILLA:T=[94,4,26],BARBILLA:T=[6,122,20];
const mz=(a:T,b:T,t:number):T=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const Palma:React.FC<{x:number;y:number;rot?:number;s?:number}>=({x,y,rot=0,s=1})=><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...L}>
 <path d="M-58 40L-62 -62A17 17 0 0 1 -28 -66L-24 -12L-22 -96A17 17 0 0 1 12 -96L10 -14L22 -88A17 17 0 0 1 54 -82L42 -4L62 -58A15 15 0 0 1 90 -46L66 46C62 100 40 118 6 118C-26 118 -44 104 -62 84L-104 34C-116 16 -92 -2 -78 14Z" fill={SKIN}/><path d="M-36 50Q0 24 40 46M-34 76Q-4 66 18 88" fill="none" strokeWidth={5} opacity={.6}/></g>;
const Figura:React.FC<{f:number;t:T;palma?:boolean;ojos?:number;boca?:'o'|'s'|'n';toque?:number;c?:string;flip?:boolean;hair?:string}>=({f,t,palma,ojos=0,boca='s',toque=0,c=MINT,flip,hair=HAIR})=>{
 const [x,y,r]=t,ar=r*Math.PI/180,wx=palma?330:x+185*Math.cos(ar),wy=palma?20:y+185*Math.sin(ar)+8,bl=f%62>58;
 const arm=`M185 330Q${Math.max(330,wx+70)} ${mix(330,wy,.35)+60} ${wx} ${wy}`;
 return <g transform={`scale(${flip?-1:1} 1)`}>
  <path d="M-250 400C-250 262 -180 226 -66 206L66 206C180 226 250 262 250 400Z" fill={c} {...L}/>
  <path d="M-54 120V214Q0 262 54 214V120Z" fill={SKIN2} {...L}/>
  {[-1,1].map(d=><g key={d} transform={`translate(${d*152} -62) scale(${d} 1)`}><path d="M-10 -38C34 -54 52 -8 34 22C22 46 2 44 -10 34Z" fill={SKIN} {...L}/><path d="M6 -18C24 -20 26 4 10 14" fill="none" {...L} strokeWidth={5}/></g>)}
  <path d="M0 -236C104 -236 150 -172 150 -74C150 10 124 74 66 112C34 134 -34 134 -66 112C-124 74 -150 10 -150 -74C-150 -172 -104 -236 0 -236Z" fill={SKIN} {...L}/>
  <path d="M-154 -80C-176 -200 -104 -272 -10 -264C10 -284 60 -276 62 -256C140 -236 176 -170 154 -80C138 -104 130 -128 126 -150C60 -134 -40 -140 -84 -176C-106 -146 -132 -120 -154 -80Z" fill={hair} {...L}/>
  {[-60,60].map(e=>bl?<path key={e} d={`M${e-24} -62Q${e} -46 ${e+24} -62`} fill="none" {...L}/>:<g key={e}><ellipse cx={e} cy={-64} rx={28} ry={33} fill="#fff" {...L} strokeWidth={7}/><circle cx={e+ojos*9} cy={-60} r={14} fill={NIGHT}/><circle cx={e+ojos*9-5} cy={-65} r={4.5} fill="#fff"/></g>)}
  <path d="M-88 -114Q-62 -130 -36 -118M36 -118Q62 -130 88 -114" fill="none" {...L}/>
  <path d="M-4 -44C-20 -22 -28 -12 -14 -6Q4 2 20 -8" fill="none" {...L} strokeWidth={7}/>
  {boca==='o'?<ellipse cy={62} rx={22} ry={26} fill="#8E2B33" {...L}/>:boca==='n'?<path d="M-34 60H34" fill="none" {...L}/>:<path d="M-46 46Q0 82 46 46" fill="none" {...L}/>}
  <path d="M-16 104Q0 112 16 104" fill="none" {...L} strokeWidth={5} opacity={.7}/>
  <path d={arm} fill="none" stroke={NIGHT} strokeWidth={92} strokeLinecap="round"/><path d={arm} fill="none" stroke={c} strokeWidth={74} strokeLinecap="round"/>
  <clipPath id="t119"><path d="M-250 400C-250 262 -180 226 -66 206L66 206C180 226 250 262 250 400Z" transform="translate(0 5)"/></clipPath><circle cx={182} cy={334} r={60} fill={c} clipPath="url(#t119)"/>
  {palma?<Palma x={330} y={-88} rot={Math.sin(f/5)*9} s={1.05}/>:<Dedo x={x} y={y} rot={r} s={1.02}/>}
  {toque>0&&toque<1&&<g fill="none" stroke={gold} strokeLinecap="round" opacity={1-toque}>{[-150,-110,-190,120,-70].map(q=><path key={q} transform={`translate(${x} ${y}) rotate(${q})`} d={`M${34+toque*26} 0H${58+toque*50}`} strokeWidth={13}/>)}</g>}
 </g>;};
const Ins:React.FC<{x:number;y:number;k:number;ok:boolean;children:React.ReactNode}>=({x,y,k,ok,children})=>k<=0?null:<g transform={`translate(${x} ${y}) scale(${clamp(k,0,1.12)})`}><circle r={104} fill={CREAM} {...L}/>{children}<g transform="translate(76 76)"><circle r={44} fill={ok?MINT:CORAL} {...L}/><path d={ok?'M-19 1L-5 16L21 -14':'M-16 -16L16 16M16 -16L-16 16'} fill="none" {...L} strokeWidth={12}/></g></g>;
export const Oido=<g {...L}><path d="M-34 26C-52 -6 -50 -62 0 -64C48 -64 56 -14 34 10C16 30 20 56 -4 62C-22 66 -34 54 -32 40" fill={SKIN}/><path d="M-20 -8C-22 -36 20 -42 20 -14C20 4 0 2 2 22" fill="none" strokeWidth={7}/></g>;
export const Ojo=<g {...L}><path d="M-76 0Q0 -74 76 0Q0 74 -76 0Z" fill="#fff"/><circle r={29} fill="#4B8FC4"/><circle r={13} fill={NIGHT} stroke="none"/></g>;
const Rotulo=(x:number,y:number,t:string,c:string,tx:number,ty:number,k:number)=>k<=0?null:<g opacity={clamp(k)}><path d={`M${x} ${y}L${tx} ${ty}`} stroke={NIGHT} strokeWidth={22} strokeLinecap="round"/><path d={`M${x} ${y}L${tx} ${ty}`} stroke={c} strokeWidth={11} strokeLinecap="round"/><g transform={`translate(${x} ${y}) scale(${clamp(k,0,1.1)})`}><rect x={-150} y={-46} width={300} height={92} rx={28} fill={c} {...L}/>{txt(0,20,t,58,CREAM)}</g></g>;
const Or:React.FC<P>=({p,f,a})=>{
 const m=p.mode,k=p.k??0,bob=Math.sin(f/10)*4;
 if(m===0){const fin=clamp((k-1.15)/.8);return <g><g transform={`translate(${10} ${-10+bob}) scale(1.04)`}><Figura f={f} t={LISTA} palma boca="s" ojos={k<1.5?-.6:.6}/></g>
   <Ins x={-350} y={-235} k={sp(f,6,11,170)*(1-fin)} ok>{Oido}</Ins><Ins x={-350} y={15} k={k>.5&&k<1.6?clamp(sp(a,2,11,170)*(1-fin),0,1.1):0} ok={false}>{Ojo}</Ins></g>;}
 if(m===1){const t=k<=1?mz(k<.02?mz(LISTA,NARIZ,ip(f,2,11,0,1)):NARIZ,OREJA,k<.02?0:k):mz(OREJA,CABEZA,k-1);
  return <g transform={`translate(-20 ${10+bob*.5}) scale(1.14)`}><Figura f={f} t={t} ojos={k>.5&&k<1.5?.7:.15} toque={clamp((k<.5?f-12:a-6)/16)}/></g>;}
 if(m===2){const t=mz([LISTA[0]+Math.sin(f/2)*8,LISTA[1]+Math.cos(f/2.3)*6,44],MEJILLA,clamp(k,0,1.04));
  return <g transform={`translate(-20 ${10+bob*.5}) scale(1.14)`}><Figura f={f} t={t} boca={k>.5?'s':'n'} toque={clamp((a-5)/16)*(k>.5?1:0)}/></g>;}
 if(m===3){const q=.5+.5*Math.sin(f/4);return <g transform={`translate(20 ${10+bob*.5}) scale(1.1)`}><Figura f={f} t={MEJILLA} boca={k>.5?'n':'o'} ojos={k>.5?.5:-.3}/>
   {k<.5?<g transform={`translate(-262 -190) rotate(${-10+Math.sin(f/5)*7}) scale(${clamp(sp(f,4,10,170),0,1.15)})`}>{txt(0,60,'?',250,gold)}</g>
   :<g><circle cx={88} cy={2} r={46+q*9} fill="none" stroke={NIGHT} strokeWidth={22}/><circle cx={88} cy={2} r={46+q*9} fill="none" stroke={CORAL} strokeWidth={13}/>
     <circle cx={0} cy={112} r={32} fill="none" stroke={NIGHT} strokeWidth={17}/><circle cx={0} cy={112} r={32} fill="none" stroke={MINT} strokeWidth={10} strokeDasharray="18 12"/>
     {Rotulo(238,-262,'MEJILLA',CORAL,106,-50,sp(a,2,11,170))}{Rotulo(-270,20,'BARBILLA','#239A80',-36,110,sp(a,14,11,170))}</g>}</g>;}
 if(m===4){
  if(k<.5){const c=(f%56)/28,u=c<1?ip(c,.1,.5,0,1):1-ip(c-1,.1,.5,0,1),g=((f+50)%56)/28,v=g<1?ip(g,.1,.5,0,1):1-ip(g-1,.1,.5,0,1);return <g>
   <g transform="translate(-215 -110) scale(.66)"><Figura f={f} t={mz(NARIZ,CABEZA,u)} c={gold} ojos={.8} flip hair="#2C2344"/></g><g transform="translate(225 -110) scale(.66)"><Figura f={f+20} t={mz(NARIZ,CABEZA,v)} ojos={-.8}/></g>
   <g transform={`translate(5 245) scale(${clamp(sp(f,8,11,170),0,1.1)})`} fill="none" strokeLinecap="round" strokeLinejoin="round">{[[NIGHT,34],[CREAM,18]].map(([c2,w])=><path key={w} d="M-120 0H112M72 -38L114 0L72 38" stroke={c2 as string} strokeWidth={w as number}/>)}</g></g>;}
  const r=-15*clamp(sp(a,4,7,70),0,1.3),b=(d:number)=>{const q=(d*300),z=r*Math.PI/180;return [q*Math.cos(z),-170+q*Math.sin(z)*-1];};
  // la balanza baja del lado del ojo (derecha)
  const [lx,ly]=b(-1),[rx,ry]=b(1),plato=(x:number,y:number,ic:React.ReactNode)=><g transform={`translate(${x} ${y})`}><path d="M0 0L-105 190M0 0L105 190" {...L} strokeWidth={8} fill="none" stroke={CREAM}/><g transform="translate(0 118)">{ic}</g><path d="M-130 190H130C120 244 -120 244 -130 190Z" fill={gold} {...L}/></g>;
  return <g transform="translate(20 -60)"><path d="M0 -190V330" stroke={NIGHT} strokeWidth={42} strokeLinecap="round"/><path d="M0 -190V330" stroke={gold} strokeWidth={24} strokeLinecap="round"/><path d="M-110 360Q0 290 110 360Z" fill={gold} {...L}/>
   <path d={`M${lx} ${ly}L${rx} ${ry}`} stroke={NIGHT} strokeWidth={42} strokeLinecap="round"/><path d={`M${lx} ${ly}L${rx} ${ry}`} stroke={gold} strokeWidth={24} strokeLinecap="round"/><circle cy={-170} r={30} fill={CORAL} {...L}/>
   {plato(lx,ly,<g {...L}><path d="M-84 -52H84Q100 -52 100 -36V22Q100 38 84 38H6L-34 74L-28 38H-84Q-100 38 -100 22V-36Q-100 -52 -84 -52Z" fill={CREAM}/><path d="M-62 -24H62M-62 8H24" fill="none" strokeWidth={13}/></g>)}
   {plato(rx,ry,<g transform="translate(0 -6) scale(1.45)">{Ojo}</g>)}</g>;}
 const u=.5-.5*Math.cos(clamp((f%70-10)/25)*Math.PI),w=f%140<70?u:1-u;
 return <g><g transform={`translate(20 -115) scale(.83)`}><Figura f={f} t={mz(MEJILLA,BARBILLA,w)} ojos={Math.sin(f/14)*.8}/></g>{k>.4&&<Botones f={a} x={105} y={285} w={320} gap={345} it={[['MEJILLA',CORAL],['BARBILLA','#239A80']]}/>}</g>;
};
Object.assign(PROPS,{orden119:Or});
