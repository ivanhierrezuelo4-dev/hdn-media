import React from 'react';
import {PROPS} from '../props';
import {P} from './kit23';
import {ease,back,pill,gold,CREAM,CORAL,MINT,NIGHT} from './base';
import {Perfil,Mano,lienzo,flecha,tinta,blink,W} from './gente';
const FR='#4FB4F2',CA='#FF8A3D',BX=-88,HX=292; // boca -> mano
// chorro frío: líneas rápidas y delgadas; vaho: nubes lentas
const chorro=(f:number,y=0)=><g><path d={`M${BX} ${y-7}L${HX-70} ${y-40}V${y+44}L${BX} ${y+7}Z`} fill={FR} opacity={.28}/>{[-3,-2,-1,0,1,2,3].map(i=>{const t=((f*.075+i*.37)%1+1)%1,x=BX+10+t*(HX-BX-150);return <path key={i} d={`M${x} ${y+i*11*(.2+t)}l${50+30*t} ${i*4}`} stroke={i%2?'#fff':FR} strokeWidth={7} strokeLinecap="round"/>;})}</g>;
const vaho=(f:number,y=0,n=7)=><g>{Array.from({length:n},(_,i)=>{const t=(f*.011+i/n)%1;return <g key={i} opacity={Math.min(1,t*6)*(1-t*.45)}><circle cx={BX+14+t*(HX-BX-90)} cy={y+Math.sin(i*2.4+f/16)*(10+30*t)} r={22+48*t} fill={i%2?'#FFB07A':'#FFC79E'} opacity={.75}/></g>;})}{[-1,0,1].map(i=><path key={i} d={`M${BX+50} ${y+i*30}q35 ${-22+6*Math.sin(f/9)} 70 0t70 0t70 0`} stroke={CA} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="150 400" strokeDashoffset={-((f*3+i*60)%330)}/>)}</g>;
const copo=(x:number,y:number,r:number,a:number)=><g transform={`translate(${x} ${y}) rotate(${a})`} stroke="#fff" strokeWidth={6} strokeLinecap="round">{[0,60,120].map(q=><path key={q} transform={`rotate(${q})`} d={`M0 ${-r}V${r}M-7 ${-r+3}L0 ${-r+11}L7 ${-r+3}M-7 ${r-3}L0 ${r-11}L7 ${r-3}`}/>)}</g>;
const termo=(x:number,y:number,v:number,c:string)=><g transform={`translate(${x} ${y})`}><rect x={-17} y={-110} width={34} height={150} rx={17} fill={CREAM} stroke={NIGHT} strokeWidth={W}/><circle cy={48} r={30} fill={c} stroke={NIGHT} strokeWidth={W}/><rect x={-8} y={34-128*v} width={16} height={128*v+8} rx={8} fill={c}/>{[0,1,2].map(i=><path key={i} d={`M17 ${-78+i*34}H30`} stroke={NIGHT} strokeWidth={5}/>)}</g>;
const cara=(id:string,f:number,b:'cerrada'|'fina'|'abierta',infla=0)=><Perfil id={id} x={-236+Math.sin(f/14)*3} y={-62} s={1.12} b={b} infla={infla} eye={blink(f,1)} ropa="#5B6FD6"/>;
const mano=(f:number,c?:string,o=0,dx=0)=><Mano x={HX+dx+(c===FR?Math.sin(f*1.9)*2:0)} y={18} s={1.06} rot={-4+Math.sin(f/12)*1.5} tinte={c?(c===FR?['#A5DBFA',Math.min(.75,o*1.8)]:[c,o]):undefined} manga="#5B6FD6"/>;
const S:React.FC<P>=({p,f})=>{
 const m=p.mode,k=Math.round(p.k??0),y=18;
 if(m===0) return <g>{lienzo('c109-0','#D8EEF7',<g><circle cx={60} r={280} fill="#E9F7FC"/>{k>1&&chorro(f,y)}{cara('109a',f,k>0?'fina':'cerrada',k>0?1:0)}{mano(f,undefined,0,320*(1-ease(f,4,18)))}</g>)}{k>1&&pill(340,'LABIOS CASI CERRADOS',f,0,'#3C8FD0',44,155)}</g>;
 if(m===1){const c=k<1;return <g>{lienzo('c109-1',c?'#BFE3F5':'#FFE0C2',<g>{c?chorro(f,y):vaho(f,y)}{cara('109b',f,c?'fina':'abierta',c?1:0)}{mano(f,c?FR:'#F0502E',c?.35:k>1?.35:.12)}{c&&<g>{copo(130,-190,34,f)}{copo(30,-240,24,-f)}{copo(190,-260,20,f*1.4)}</g>}{k>1&&[0,1,2].map(i=><path key={i} d={`M${190+i*70} -210q-22 -26 0 -50t0 -50`} transform={`translate(0 ${-6*Math.sin(f/5+i)})`} stroke={CA} strokeWidth={13} fill="none" strokeLinecap="round"/>)}</g>)}
   {pill(340,c?'FRÍO':k>1?'¡CALIENTE!':'HAAAA…',f,c?6:0,c?'#3C8FD0':CORAL,58,150)}</g>;}
 if(m===2){const br=1+.05*Math.sin(f/9);const lob=(d:number)=><g transform={`scale(${d} 1)`}><path d="M18 -96C50 -150 112 -96 128 -6C138 58 132 98 104 98C72 98 50 74 24 70C14 30 14 -50 18 -96Z" fill="#F08C92" stroke={NIGHT} strokeWidth={W} strokeLinejoin="round"/><path d="M22 -50Q56 -40 70 0M48 -26Q76 -36 88 -26M60 -8Q62 26 88 48" fill="none" stroke="#C95864" strokeWidth={7} strokeLinecap="round"/></g>;
   return <g>{lienzo('c109-2','#E8E2F6',<g><g transform={`translate(0 130) scale(${br*1.1})`}>{lob(1)}{lob(-1)}<path d="M0 -190V-90M0 -92L-26 -50M0 -92L26 -50" stroke={NIGHT} strokeWidth={36} strokeLinecap="round"/><path d="M0 -190V-90M0 -92L-26 -50M0 -92L26 -50" stroke="#F6C6B8" strokeWidth={21} strokeLinecap="round"/></g>
    {k<2&&[0,1,2,3].map(i=>{const t=(f*.02+i/4)%1;return <circle key={i} cx={Math.sin(i*2+f/8)*12} cy={-40-t*90} r={9} fill={MINT} opacity={1-t}/>;})}
    {([[-1,FR,'FRÍO'],[1,CA,'CALIENTE']] as [number,string,string][]).map(([d,c,t],i)=><g key={t}>{flecha(d*40,-110,d*150,-160,c,14)}<g transform={`translate(${d*270} -200) scale(${back(f,10+i*6)})`}><rect x={-140} y={-56} width={280} height={104} rx={40} fill={c} stroke={NIGHT} strokeWidth={8}/>{tinta(0,16,t,54)}</g></g>)}
    {k>1&&[-290,290].map((x,i)=><g key={x} transform={`translate(${x} 60) scale(${back(f%60<0?0:99,0)*(1+.08*Math.sin(f/5+i))}) rotate(${6*Math.sin(f/7+i)})`}>{tinta(0,60,'?',190,'#6A4FC2')}</g>)}</g>)}{pill(340,'MISMO AIRE',f,14,MINT,54,150)}</g>;}
 if(m===3) return <g>{lienzo('c109-3','#CFEAF7',<g>{chorro(f,y)}
   {k>0&&Array.from({length:14},(_,i)=>{const t=(f*.017+i*.137)%1,s=i%2?1:-1,x0=-60+(i*53)%240,yy=y+s*(190*Math.pow(1-t,1.6)+16);return <g key={i} opacity={Math.min(1,t*5,(1-t)*5)}><circle cx={x0+130*t*t} cy={yy} r={13} fill={k>1?'#2F7FD6':'#8CCBEF'} stroke={NIGHT} strokeWidth={4}/></g>;})}
   {k>0&&[-1,1].map(d=><g key={d}>{flecha(-10,y+d*200,40,y+d*(96+6*Math.sin(f/5)),MINT,13)}</g>)}
   {cara('109c',f,'fina',1)}{mano(f,FR,k>2?.45:.15)}{k>1&&<g transform={`translate(140 -190) scale(${.95})`}>{termo(0,0,.28+.03*Math.sin(f/6),FR)}</g>}</g>)}
   {k===0&&pill(340,'¡RÁPIDO!',f,6,'#3C8FD0',56,150)}{k>0&&pill(340,k>2?'LLEGA FRÍO':'AIRE DEL CUARTO',f,0,'#3C8FD0',50,150)}</g>;
 if(m===4) return <g>{lienzo('c109-4','#FFE6CD',<g>{vaho(f,y,8)}{k>0&&Array.from({length:8},(_,i)=><circle key={i} cx={-20+(i%4)*62+8*Math.sin(f/14+i)} cy={(i<4?-190:200)+10*Math.cos(f/12+i*2)} r={13} fill="#8CCBEF" stroke={NIGHT} strokeWidth={4}/>)}
   {cara('109d',f,'abierta')}{mano(f,'#F0502E',k>1?.38:.12)}{k>1&&<g transform="translate(140 -190)">{termo(0,0,.82+.04*Math.sin(f/6),'#F0502E')}</g>}</g>)}{pill(340,k>1?'ALIENTO TIBIO':k>0?'CASI NO SE MEZCLA':'SALE LENTO',f,0,CORAL,k===1?46:52,150)}</g>;
 const c=f%50<25;return <g>{lienzo('c109-5',c?'#BFE3F5':'#FFE0C2',<g>{c?chorro(f,y):vaho(f,y)}{cara('109e',f,c?'fina':'abierta',c?1:0)}{mano(f,c?FR:'#F0502E',.35)}</g>)}{pill(340,c?'¿FRÍO?':'¿CALIENTE?',99,0,c?'#3C8FD0':CORAL,56,150)}</g>;
};
Object.assign(PROPS,{soplo109:S});
