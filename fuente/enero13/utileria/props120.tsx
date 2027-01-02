import React from 'react';
import {PROPS} from '../props';
import {P,CREAM,CORAL,MINT,NIGHT,gold} from './kit23';
import {ip,sp} from '../../kit';
import {Cerebro,Dedo,Botones,clamp} from './props117';
// Fraser (1908): SOLO círculos concéntricos. Cada círculo es un cordón de pedacitos blancos y negros, todos inclinados hacia adentro.
const L={stroke:NIGHT,strokeWidth:9,strokeLinejoin:'round',strokeLinecap:'round'} as const;
const R0=318,Q=.8,NR=8,N=32,TILT=17;
const RS=Array.from({length:NR},(_,i)=>R0*Q**i);
const pt=(r:number,a:number)=>`${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`;
const DA=Math.PI*2/N;
// pedacito: lente inclinada respecto de la tangente, centrada en el círculo
const trozo=(r:number,j:number,i:number)=>{const a=j*DA+i*DA*.5,l=r*DA*.78,w=r*.046,x=r*Math.cos(a),y=r*Math.sin(a);
 return <path key={`${i}-${j}`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a*180/Math.PI+90+TILT).toFixed(2)})`} d={`M${-l} 0Q${-l*.5} ${-w} 0 ${-w}T${l} 0Q${l*.5} ${w} 0 ${w}T${-l} 0Z`} fill={j%2?'#0B0C18':'#FFFFFF'}/>;};
// fondo: casillas que giran de anillo en anillo
const casillas=Array.from({length:NR+1},(_,i)=>{const r1=R0*Q**(i-.5),r2=R0*Q**(i+.5);return Array.from({length:N/2},(_,j)=>{const a=j*DA*2+i*DA*.9,b=a+DA,t=-DA*.55;return <path key={`${i}-${j}`} d={`M${pt(r1,a)}A${r1} ${r1} 0 0 1 ${pt(r1,b)}L${pt(r2,b+t)}A${r2} ${r2} 0 0 0 ${pt(r2,a+t)}Z`} fill="#8C5A86"/>;});});
const discoR=R0*Q**-.5;
const FONDO=<g><circle r={discoR+4} fill="#C99AB8"/>{casillas}<circle r={RS[NR-1]*Q**.5} fill="#C99AB8"/></g>;
const ANILLOS=RS.map((r,i)=><g key={i}>{Array.from({length:N},(_,j)=>trozo(r,j,i))}</g>);
const BORDE=<circle r={discoR+4} fill="none" stroke={NIGHT} strokeWidth={12}/>;
export const Fraser:React.FC<{rot?:number;s?:number;x?:number;y?:number;op?:number}>=({rot=0,s=1,x=0,y=0,op=1})=><g transform={`translate(${x} ${y}) scale(${s})`} opacity={op}><g transform={`rotate(${rot})`}>{FONDO}{ANILLOS}</g>{BORDE}</g>;
const COL=[CORAL,gold,MINT,'#6FC3FF'];
const Huella:React.FC<{i:number;u:number}>=({i,u})=>{const r=RS[i];return <g transform="rotate(-90)" fill="none" strokeLinecap="round"><circle r={r} pathLength={1} strokeDasharray={`${clamp(u)} 2`} stroke={NIGHT} strokeWidth={30}/><circle r={r} pathLength={1} strokeDasharray={`${clamp(u)} 2`} stroke={CORAL} strokeWidth={18}/></g>;};
const IG=1;
const punta=(u:number):[number,number]=>{const a=(u-.25)*Math.PI*2;return [RS[IG]*Math.cos(a),RS[IG]*Math.sin(a)];};
const Salida=<g transform={`translate(0 ${-RS[IG]})`}><circle r={24} fill={gold} {...L}/></g>;
const Fr:React.FC<P>=({p,f,a})=>{
 const m=p.mode,k=p.k??0,K=clamp(k);
 if(m===0) return <Fraser s={1.06} rot={f*1.1}/>;
 if(m===1||m===2){
  const u=m===1?(k<.5?0:ip(a,0,78,0,.9)):ip(f,0,18,.9,1),[x,y]=punta(u),in0=m===1?ip(f,2,16,1,0):0,pulso=m===1&&k<.5?Math.sin(f/4)*6:0;
  const vis=m===1?1:1-K;
  return <g transform="scale(1.06)"><Fraser op={m===1?1:1-.72*K}/>
   {vis>0&&<g opacity={vis}><Huella i={IG} u={u}/>{Salida}{m===2&&f>17&&f<36&&<circle cy={-RS[IG]} r={30+(f-17)*4} fill="none" stroke={gold} strokeWidth={12} opacity={1-(f-17)/19}/>}
    <Dedo x={x+in0*260} y={y+in0*300+pulso} rot={38} s={1.05}/></g>}
   {m===2&&k>.3&&RS.map((r,i)=>{const t=clamp((a-i*4)/12);return t<=0?null:<g key={i} transform="rotate(-90)" fill="none" strokeLinecap="round"><circle r={r} pathLength={1} strokeDasharray={`${t} 2`} stroke={NIGHT} strokeWidth={Math.max(9,r*.085)}/><circle r={r} pathLength={1} strokeDasharray={`${t} 2`} stroke={COL[i%4]} strokeWidth={Math.max(5,r*.052)}/></g>;})}</g>;}
 if(m===3){
  if(k<.5){const z=ip(f,2,24,1.06,3.3);return <g><clipPath id="f120z"><circle r={352}/></clipPath><circle r={352} fill="#C99AB8"/><g clipPath="url(#f120z)"><g transform={`scale(${z}) translate(0 ${ip(f,2,24,0,RS[1]+2)})`}><g>{FONDO}{ANILLOS}</g>
     {f>26&&<g opacity={clamp((f-26)/6)} fill="none" strokeLinecap="round"><circle r={RS[1]} stroke={MINT} strokeWidth={4} strokeDasharray="1 9"/>{[-3,-2,-1,0,1,2,3].map(j=>{const g=j*DA-Math.PI/2+DA*.5,q=clamp((f-28-(j+3)*3)/6);return q<=0?null:<g key={j} transform={`translate(${RS[1]*Math.cos(g)} ${RS[1]*Math.sin(g)}) rotate(${g*180/Math.PI+90+TILT}) scale(${q})`}><path d="M-22 0H22" stroke={NIGHT} strokeWidth={9}/><path d="M-22 0H22" stroke={CORAL} strokeWidth={5}/></g>;})}</g>}</g></g>
     <circle r={352} fill="none" stroke={NIGHT} strokeWidth={30}/><circle r={352} fill="none" stroke={CREAM} strokeWidth={14}/></g>;}
  if(k<1.5){const t=clamp(a/24);let d='';for(let i=0;i<=120;i++){const g=i/120*Math.PI*5,r=185*(1-i/132);d+=`${i?'L':'M'}${(r*Math.cos(g)).toFixed(1)} ${(r*Math.sin(g)).toFixed(1)}`;}
   return <g><Fraser s={.66} x={-215} y={-110} /><path d="M35 -110H95M70 -138L98 -110L70 -82" fill="none" stroke={NIGHT} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round"/><path d="M35 -110H95M70 -138L98 -110L70 -82" fill="none" stroke={CREAM} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round"/>
    <Cerebro x={315} y={-100} s={1.12*clamp(sp(a,2,11,170),.01,1.1)} f={f}/><g transform="translate(315 -106) scale(.36)" fill="none" strokeLinecap="round"><path d={d} pathLength={1} strokeDasharray={`${t} 2`} stroke={NIGHT} strokeWidth={42}/><path d={d} pathLength={1} strokeDasharray={`${t} 2`} stroke={CREAM} strokeWidth={22}/></g></g>;}
  return <Fraser s={1.06} rot={f*2.2}/>;}
 if(m===4) return <g transform={`rotate(${Math.sin(f/14)*1.2})`}>
   <rect x={-356} y={-356} width={740} height={700} rx={14} fill={NIGHT} opacity={.45}/><rect x={-370} y={-372} width={740} height={700} rx={14} fill="#EBD9AE" {...L}/><path d="M-370 -300V-358Q-370 -372 -356 -372H-300ZM370 250V314Q370 328 356 328H290Z" fill="#CDB27A" opacity={.7}/>
   <g transform="translate(-195 -130)"><ellipse rx={138} ry={172} fill="#8A6A3C" {...L}/><ellipse rx={114} ry={148} fill="#F5E8C6" {...L} strokeWidth={6}/><clipPath id="f120o"><ellipse rx={111} ry={145}/></clipPath><g clipPath="url(#f120o)"><path d="M-130 160C-120 86 -60 78 -30 62L-34 26C-62 14 -74 -24 -66 -64C-58 -112 30 -116 46 -68C50 -54 46 -42 50 -30L66 -4C68 4 56 6 52 8L50 36C46 50 22 46 16 48L20 66C60 80 120 90 130 160Z" fill="#3A2B1C"/><path d="M-24 64L16 92L26 64L10 56Z" fill="#F5E8C6"/></g></g>
   <Fraser x={165} y={-125} s={.5}/>
   {[0,1,2,3].map(i=><path key={i} d={`M-320 ${104+i*50}H${[320,300,320,-40][i]}`} stroke="#8A6A3C" strokeWidth={13} strokeLinecap="round" opacity={.55}/>)}
   {k>.4&&<g transform={`translate(160 210) rotate(-8) scale(${ip(a,0,7,1.9,1)})`} opacity={clamp(a/4)}><rect x={-150} y={-74} width={300} height={148} rx={18} fill="#EBD9AE" stroke="#B8322A" strokeWidth={12}/><text y={42} textAnchor="middle" fontSize={122} fill="#B8322A" style={{fontFamily:'Lilita One, LilitaOne'}}>1908</text></g>}</g>;
 let es='';for(let i=0;i<=80;i++){const g=i/80*Math.PI*5,r=62*(1-i/88);es+=`${i?'L':'M'}${(r*Math.cos(g)).toFixed(1)} ${(r*Math.sin(g)).toFixed(1)}`;}
 return <g><Fraser s={.8*(1-.1*K)} y={-85-35*K} rot={f*.6}/>{k>.4&&<Botones f={a} x={110} y={235} w={300} gap={330} it={[['CÍRCULO',MINT,<g key="c" fill="none" stroke={NIGHT} strokeWidth={12}><circle r={62}/><circle r={38}/><circle r={14}/></g>],['ESPIRAL',CORAL,<path key="e" d={es} fill="none" stroke={NIGHT} strokeWidth={12} strokeLinecap="round"/>]]}/>}</g>;
};
Object.assign(PROPS,{fraser120:Fr});

