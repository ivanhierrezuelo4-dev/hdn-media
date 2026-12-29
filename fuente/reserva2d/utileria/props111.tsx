import React from 'react';
import {PROPS} from '../props';
import {P} from './kit23';
import {CAP} from '../../kit';
import {txt,prog,ease,back,card,pill,gold,CREAM,CORAL,MINT,NIGHT} from './base';
const R='#F0443A',B='#2F7BF5',G='#22B455',Y='#FFC414';
const W:[string,string][]=[['ROJO',B],['VERDE',R],['AZUL',Y],['AMARILLO',G],['ROJO',G],['AZUL',R],['VERDE',B],['AMARILLO',R],['VERDE',Y]];
const word=(x:number,y:number,t:string,c:string,s=64)=><text x={x} y={y} textAnchor="middle" fontFamily={CAP} fontSize={s} fill={c} stroke={NIGHT} strokeWidth={10} strokeLinejoin="round" paintOrder="stroke">{t}</text>;
const ink=(x:number,y:number,t:string,s:number)=><text x={x} y={y} textAnchor="middle" fontFamily={CAP} fontSize={s} fill={NIGHT}>{t}</text>;
const pos=(i:number)=>[(i%3-1)*284,-200+Math.floor(i/3)*180] as const;
const grid=(f:number,hi:number)=><g>{card(-442,-320,884,580)}{W.map(([t,c],i)=>{const [x,y]=pos(i),on=i===hi;return <g key={i} transform={`translate(${x} ${y}) scale(${back(f,i*2)*(on?1.08:1)})`}>{on&&<rect x={-132} y={-62} width={264} height={108} rx={28} fill="#FFF1B8" stroke={CORAL} strokeWidth={9}/>}{word(0,18,t,c,t.length>6?47:66)}</g>;})}</g>;
const squares=(f:number)=><g>{Array.from({length:100},(_,i)=><rect key={i} x={-305+(i%10)*62} y={-190+Math.floor(i/10)*44} width={50} height={33} rx={9} fill={[R,B,G,Y][(i*7+Math.floor(i/10)*3)%4]} stroke={NIGHT} strokeWidth={4} opacity={prog(f,6,i*.35)}/>)}</g>;
const S:React.FC<P>=({p,f})=>{
 const m=p.mode,k=p.k??0;
 if(m===0) return <g>{grid(f,-1)}{pill(340,'DI EL COLOR',f,20,MINT,58,140)}</g>;
 if(m===1){const i=Math.min(8,Math.floor(Math.max(0,f-18)/14));const t=Math.max(0,(f-6)/30);
   return <g>{grid(99,f>6?i:-1)}<g transform="translate(340 330)"><circle r={74} fill={NIGHT} stroke={CREAM} strokeWidth={8}/><circle r={56} fill="none" stroke={CORAL} strokeWidth={16} strokeDasharray={`${352*Math.min(1,t/1.5)} 352`} transform="rotate(-90)"/>{txt(0,22,String(Math.floor(t)),64)}</g></g>;}
 if(m===2){const fast=ease(f,10,22),slow=ease(f,10,110);
   return <g>{card(-442,-320,884,580)}{word(0,-150,'ROJO',B,132)}
   {([['LEER',fast,CORAL,0],['VER EL COLOR',slow,MINT,190]] as [string,number,string,number][]).map(([l,v,c,y])=><g key={l} transform={`translate(0 ${y-20})`}><text x={-385} y={-22} fontFamily={CAP} fontSize={46} fill={NIGHT}>{l}</text><rect x={-400} y={0} width={800} height={60} rx={30} fill="#D9D3C4" stroke={NIGHT} strokeWidth={7}/><rect x={-400} y={0} width={Math.max(60,800*v)} height={60} rx={30} fill={c} stroke={NIGHT} strokeWidth={7}/></g>)}
   {k>2.5&&pill(340,'LA PALABRA GANA',a2(f),0,CORAL,54,140)}</g>;}
 if(m===3) return <g>{card(-360,-262,720,540)}{squares(f)}{pill(-282,'1935',f,4,CORAL,66)}{pill(340,'J. R. STROOP',f,26,NIGHT,54,140)}</g>;
 if(m===4){const h1=ease(f,8,28),h2=ease(f,36,30);
   const bar=(x:number,s:number,v:number,c:string,l:string)=><g><rect x={x-110} y={170-s*3.3*v} width={220} height={Math.max(8,s*3.3*v)} rx={22} fill={c} stroke={NIGHT} strokeWidth={9}/>{ink(x,146-s*3.3*v,`${Math.round(s*v)} s`,66)}{ink(x,234,l,44)}</g>;
   return <g>{card(-442,-320,884,585)}{h2>.95&&<path d={`M-80 ${170-63*3.3}H86`} stroke={NIGHT} strokeWidth={6} strokeDasharray="16 12"/>}<rect x={-400} y={170} width={800} height={10} rx={5} fill={NIGHT}/>{bar(-200,63,h1,MINT,'CUADROS')}{bar(200,110,h2,CORAL,'PALABRAS')}{pill(-235,'+47 SEGUNDOS',f,64,CORAL,52,-195)}</g>;}
 return <g>{grid(99,-1)}{pill(340,'¿CUÁNTOS FALLASTE?',f,6,CORAL,50,150)}</g>;
};
const a2=(f:number)=>Math.max(0,f-60);
Object.assign(PROPS,{stroop111:S});
