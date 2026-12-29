import React from 'react';
import {PROPS} from '../props';
import {P} from './kit23';
import {txt,prog,ease,back,card,pill,gold,CREAM,CORAL,MINT,NIGHT} from './base';
// Mesas de Shepard: B es la MISMA tabla de A girada 90°.
const Z=.88;
const TOP=([[-12,-232],[140,-184],[12,232],[-140,184]] as [number,number][]).map(([x,y])=>[x*Z,y*Z] as [number,number]);
const rot=(a:number)=>TOP.map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)] as [number,number]);
const pts=(q:[number,number][])=>q.map(p=>p.join(',')).join(' ');
const AX=-262,BX=205,AY=-58,BY=-40;
const mix=(a:[number,number],b:[number,number],t:number)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t] as [number,number];
// veta: va a lo largo de la tabla y gira con ella (misma tabla en A y B)
const grain=(q:[number,number][])=>[.2,.4,.6,.8].map((u,i)=>{const s=mix(mix(q[0],q[1],u),mix(q[3],q[2],u),.05+i%2*.05),e=mix(mix(q[0],q[1],u),mix(q[3],q[2],u),.95-i%3*.08);return <path key={i} d={`M${s}L${e}`} stroke="#C4853F" strokeWidth={4} strokeLinecap="round" opacity={.75}/>;});
const table=(x:number,y:number,a:number)=>{const q=rot(a);
 const front=[...q].sort((u,v)=>v[1]-u[1]).slice(0,2),L=98,cx=(front[0][0]+front[1][0])/2;
 return <g transform={`translate(${x} ${y})`}>
  <ellipse cx={cx} cy={(front[0][1]+front[1][1])/2+L+4} rx={Math.abs(front[0][0]-front[1][0])/2+34} ry={20} fill={NIGHT} opacity={.2}/>
  {front.map(([px,py],i)=>{const s=px<cx?1:-1,x0=px+s*8;return <g key={i}><path d={`M${x0} ${py}V${py+L}Q${x0+s*10} ${py+L+7} ${x0+s*18} ${py+L}L${x0+s*27} ${py}Z`} fill="#8A4E26" stroke={NIGHT} strokeWidth={7} strokeLinejoin="round"/><path d={`M${x0+s*9} ${py+34}V${py+L-12}`} stroke="#B26C38" strokeWidth={5} strokeLinecap="round"/></g>;})}
  {q.map((p,i)=>{const r=q[(i+1)%4];return <polygon key={i} points={pts([p,r,[r[0],r[1]+24],[p[0],p[1]+24]])} fill="#A9652E" stroke={NIGHT} strokeWidth={7} strokeLinejoin="round"/>;})}
  <polygon points={pts(q)} fill="#E9AE66" stroke={NIGHT} strokeWidth={8} strokeLinejoin="round"/>{grain(q)}</g>;};
const lab=(x:number,l:string,f:number)=><g transform={`translate(${x} -318) scale(${back(f,6)})`}><circle r={44} fill={NIGHT} stroke={CREAM} strokeWidth={7}/>{txt(0,21,l,60)}</g>;
const both=(f:number)=><g>{card(-450,-315,900,590,'#F3E6CE')}{table(AX,AY,0)}{table(BX,BY,Math.PI/2)}{lab(AX,'A',f)}{lab(BX,'B',f)}</g>;
const move=(t:number)=><g transform={`translate(${AX+(BX-AX)*t} ${AY+(BY-AY)*t-Math.sin(t*Math.PI)*110})`}><polygon points={pts(rot(Math.PI/2*t))} fill={CORAL} fillOpacity={.72} stroke={CREAM} strokeWidth={10} strokeLinejoin="round"/></g>;
const S:React.FC<P>=({p,f})=>{
 const m=p.mode,k=p.k??0;
 if(m===0) return both(f);
 if(m===1){const t=ease(f,38,34);return <g>{both(99)}{move(t)}</g>;}
 if(m===2) return <g>{both(99)}{move(1)}{pill(335,'IDÉNTICAS',f,6,MINT,60,150)}</g>;
 if(m===3){return <g>{card(-450,-330,900,605,'#2B2A63')}{Array.from({length:9},(_,i)=><path key={i} d={`M${(i-4)*60} -220L${(i-4)*105} 268`} stroke={MINT} strokeWidth={4} opacity={.35}/>)}{[0,1,2,3,4].map(i=>{const t=((i+f/45)%5)/5;return <path key={'h'+i} d={`M-444 ${-220+485*t*t}H444`} stroke={MINT} strokeWidth={4} opacity={.35}/>;})}
   {table(-60,-40,0)}<g transform={`translate(170 -30) scale(${back(f,30)})`}><path d="M0 190V-170M-42 -122L0 -175L42 -122" stroke={CORAL} strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>{pill(335,'TU CEREBRO LA ESTIRA',f,45,CORAL,46,155)}</g>;}
 if(m===4) return <g>{both(99)}{pill(335,'ROGER SHEPARD',f,6,NIGHT,52,150)}</g>;
 return <g>{both(99)}{pill(335,'¿CUÁL DIJISTE?',f,4,CORAL,54,150)}</g>;
};
Object.assign(PROPS,{mesa114:S});
