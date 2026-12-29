import React from 'react';
import {PROPS} from '../props';
import {P} from './kit23';
import {txt,prog,ease,back,card,pill,gold,CREAM,CORAL,MINT,NIGHT} from './base';
const RC=60,AX=-203,BX=262;
const disc=(x:number,y:number,r:number,c:string)=>r<2?null:<g><circle cx={x+6} cy={y+9} r={r} fill={NIGHT} opacity={.25}/><circle cx={x} cy={y} r={r} fill={c} stroke={NIGHT} strokeWidth={7}/><ellipse cx={x-r*.35} cy={y-r*.4} rx={r*.26} ry={r*.16} fill="#fff" opacity={.5} transform={`rotate(-35 ${x-r*.35} ${y-r*.4})`}/></g>;
const ring=(f:number,out:number)=><g>
 {Array.from({length:6},(_,i)=>{const t=i*Math.PI/3+f/90,d=163,r=Math.max(0,74*(1-out));return <g key={i}>{disc(AX+Math.cos(t)*d,Math.sin(t)*d,r,'#6C7FE0')}</g>;})}
 {Array.from({length:8},(_,i)=>{const t=i*Math.PI/4-f/60,d=98,r=Math.max(0,24*(1-out));return <g key={'b'+i}>{disc(BX+Math.cos(t)*d,Math.sin(t)*d,r,'#6C7FE0')}</g>;})}</g>;
const labels=(hi:number)=>([['A',AX],['B',BX]] as [string,number][]).map(([l,x],i)=><g key={l} transform={`translate(${x} 292) scale(${hi===i?1.2:.95})`}><circle r={54} fill={hi===i?CORAL:NIGHT} stroke={CREAM} strokeWidth={8}/>{txt(0,24,l,70)}</g>);
const S:React.FC<P>=({p,f})=>{
 const m=p.mode,k=p.k??0;
 const bg=card(-455,-295,910,565);
 const both=(out:number,hi=-1,xa=AX,xb=BX)=><g>{bg}{ring(f,out)}{disc(xa,0,RC,'#FF8A2A')}{disc(xb,0,RC,'#FF8A2A')}{labels(hi)}</g>;
 if(m===0) return both(0);
 if(m===1) return both(0,Math.round(k)<1?0:Math.round(k)<2?1:-1);
 if(m===2){const out=ease(f,6,22),mv=ease(f,40,20);const xa=AX+(-RC-AX)*mv*.99,xb=BX+(RC-BX)*mv*.99;
   return <g>{both(out,-1,xa,xb)}{mv>.9&&<g><path d={`M-300 ${-RC}H300M-300 ${RC}H300`} stroke={CORAL} strokeWidth={8} strokeDasharray="22 14"/></g>}{pill(-180,'IGUALES',f,58,MINT,66)}</g>;}
 if(m===3) return <g>{both(1-ease(f,8,20))}<g opacity={k>1.5?1:0}>{[[AX,246],[BX,140]].map(([x,r])=><circle key={x} cx={x} r={r+4*Math.sin(f/6)} fill="none" stroke={CORAL} strokeWidth={9} strokeDasharray="26 18" strokeDashoffset={-f*1.5}/>)}{pill(-322,'COMPARA',f,0,CORAL,54,60)}</g></g>;
 if(m===4){const h=Math.round(k)<1?0:1;return <g>{both(0,h)}{pill(h?-215:-318,h?'SE VE GRANDE':'SE VE CHICO',f,8,h?MINT:CORAL,h?46:50,h?244:AX)}</g>;}
 if(m===5) return <g>{both(0)}{pill(-318,'EBBINGHAUS',f,6,NIGHT,52,-180)}{pill(-318,'+100 AÑOS',f,Math.round(k)>0?0:999,CORAL,52,240)}</g>;
 return <g>{both(0)}{pill(-318,'¿A O B?',f,4,CORAL,62)}</g>;
};
Object.assign(PROPS,{circ113:S});
