import React from 'react';
import {PROPS} from '../props';
import {P} from './kit23';
import {ease,back,pill,gold,CREAM,CORAL,MINT,NIGHT} from './base';
import {Frente,lienzo,siNo,tinta,CLARA,W} from './gente';
const cara=(id:string,rot:number,flip:number,x=0,s=1.42,f=0)=><g transform={`translate(${x} -20) rotate(${rot})`}><Frente id={id} s={s} pelo="largo" b="dientes" flip={flip} cuerpo={false} gx={flip===1&&f?2*Math.sin(f/16):0} t={CLARA}/></g>;
const fondo=<g><circle cy={-20} r={330} fill="#CDBBF5"/><circle cy={-20} r={250} fill="#DCCEFA"/></g>;
const aro=(x:number,y:number,rx:number,ry:number,f:number)=><g><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={NIGHT} strokeWidth={14}/><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={gold} strokeWidth={8} strokeDasharray="30 17" strokeDashoffset={-f*2}/></g>;
const S:React.FC<P>=({p,f})=>{
 const m=p.mode,k=Math.round(p.k??0);
 if(m===0) return <g>{lienzo('c115-0','#B9A2EE',<g>{fondo}{cara('115a',180+Math.sin(f/20)*2,1,0,1.42,f)}</g>)}{k>0&&pill(340,k>1?'NADA RARO…':'¿NORMAL?',f,0,MINT,56,150)}</g>;
 if(m===1){const t=Math.min(1,Math.max(0,(f-10)/28)),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;return <g>{lienzo('c115-1','#B9A2EE',<g>{fondo}{cara('115b',180*(1-e),1)}</g>)}{f>40&&pill(340,'¡¿QUÉ?!',f,40,CORAL,62,150)}</g>;}
 if(m===2){const t=ease(f,58,22),s=1.42;return <g>{lienzo('c115-2','#B9A2EE',<g>{fondo}{cara('115c',0,1-t)}{t<.95&&<g opacity={1-t}>{aro(-48*s,-20-12*s,64,52,f)}{aro(48*s,-20-12*s,64,52,f)}{aro(0,-20+88*s,112,72,f)}</g>}</g>)}{f>62?pill(340,'ASÍ VAN BIEN',f,62,MINT,54,150):pill(340,'VOLTEADOS',f,8,CORAL,56,150)}</g>;}
 if(m===3){const rev=k>1,s=1.42;const caja=(x:number,y:number,w:number,h:number,i:number)=><g key={i}><rect x={x-w/2} y={y-h/2} width={w} height={h} rx={18} fill="none" stroke={NIGHT} strokeWidth={16}/><rect x={x-w/2} y={y-h/2} width={w} height={h} rx={18} fill="none" stroke={gold} strokeWidth={8}/>{k>2&&<g transform={`translate(${x+(i===1?-1:1)*(w/2+16)} ${y-h/2}) scale(${1+.08*Math.sin(f/5+i)})`}><circle r={32} fill={MINT} stroke={NIGHT} strokeWidth={6}/><path d="M-13 1L-3 12L15 -10" stroke={NIGHT} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round"/></g>}</g>;
   const yy=-300+((f*7)%560);
   return <g>{lienzo('c115-3',rev?'#B9A2EE':'#A9DFCF',<g><circle cy={-20} r={330} fill={rev?'#CDBBF5':'#C4EDE0'}/>{cara('115d'+(rev?1:0),rev?180:0,rev?1:0)}
    {!rev&&<g><rect x={-232} y={-314} width={464} height={584} rx={60} fill="none" stroke={MINT} strokeWidth={11}/><path d={`M-232 ${yy}H232`} stroke={MINT} strokeWidth={10}/><rect x={-232} y={yy-60} width={464} height={60} fill={MINT} opacity={.25}/></g>}
    {rev&&[[48*s,-20+12*s,118,96],[-48*s,-20+12*s,118,96],[0,-20-88*s,206,120]].map(([a,b,c,d],i)=>caja(a,b,c,d,i))}</g>)}{pill(340,rev?'POR PIEZAS':'CARA ENTERA',f,rev?0:8,rev?CORAL:MINT,54,150)}</g>;}
 if(m===4) return <g>{lienzo('c115-4','#4A3A7E',<g>{Array.from({length:10},(_,i)=><rect key={i} x={-450+i*96} y={-320} width={44} height={600} fill="#54438C"/>)}
   <g transform={`translate(${k>1?0:-20} -30) rotate(${Math.sin(f/16)*1.5+180*ease(k>1?f:0,1e4,1)})`}><rect x={-170} y={-226} width={340} height={440} rx={14} fill={gold} stroke={NIGHT} strokeWidth={9}/><rect x={-138} y={-194} width={276} height={376} fill="#D9D3C4" stroke={NIGHT} strokeWidth={6}/>
    <clipPath id="f115"><rect x={-135} y={-191} width={270} height={370}/></clipPath><g clipPath="url(#f115)"><path d="M-130 190C-130 90 -84 66 -34 54V20H34V54C84 66 130 90 130 190Z" fill="#4A4F66"/><path d="M0 -150C-62 -150 -92 -104 -84 -56C-90 -10 -64 28 0 34C64 28 90 -10 84 -56C92 -104 62 -150 0 -150Z" fill="#363A4E"/>{[-40,-24,-8,8,24,40].map((x,i)=><circle key={i} cx={x} cy={70+12*(1-Math.abs(x)/40)} r={8} fill={CREAM}/>)}{tinta(0,-22,'?',110,'#8E93AD')}</g></g>
   <path d={`M${-60+Math.sin(f/14)*8} -320L-170 280H170L${60+Math.sin(f/14)*8} -320Z`} fill="#FFF3B8" opacity={.13}/></g>)}{pill(-318,'EFECTO THATCHER',f,4,NIGHT,48)}{k>0&&pill(340,'1980',f,0,CORAL,66,150)}</g>;
 return <g>{lienzo('c115-5','#B9A2EE',<g><circle cx={-222} cy={-20} r={210} fill="#CDBBF5"/><circle cx={222} cy={-20} r={210} fill="#CDBBF5"/>{cara('115e',180+Math.sin(f/14)*3,1,-222,.98)}{cara('115f',Math.sin(f/14)*3,1,222,.98)}<path d="M0 -320V280" stroke={NIGHT} strokeWidth={8}/></g>)}{siNo(f,8)}</g>;
};
Object.assign(PROPS,{cara115:S});
