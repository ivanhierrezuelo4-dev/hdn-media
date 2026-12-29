import React from 'react';
import {PROPS} from '../props';
import {P} from './kit23';
import {txt,ease,back,card,pill,gold,CREAM,CORAL,MINT,NIGHT} from './base';
const OFF=[0,28,56,28,0,28,56];
// pared del café: hileras desplazadas + junta gris. Las juntas son rectas y paralelas de verdad.
const wall=(m=9,off=1,T=88)=>{const n=Math.ceil(900/T)+4,rows=7,h=rows*T+(rows-1)*m,y0=-h/2,id=`w${m.toFixed(2)}-${off}`;return <g>
 <clipPath id={id}><rect x={-435} y={y0} width={870} height={h} rx={14}/></clipPath>
 <rect x={-445} y={y0-10} width={890} height={h+20} rx={22} fill={NIGHT}/>
 <g clipPath={`url(#${id})`}><rect x={-465} y={y0} width={930} height={h} fill="#8d8d8d"/>
 {OFF.map((o,r)=><g key={r}>{Array.from({length:n},(_,c)=><rect key={c} x={-465-2*T+o*off*T/110+c*T} y={y0+r*(T+m)} width={T} height={T} fill={c%2?'#F7F4EC':'#141414'}/>)}</g>)}</g></g>;};
const lineY=(i:number,m=9,T=88)=>-(7*T+6*m)/2+i*(T+m)-m/2;
const ruler=(y:number,t:number,dir=1)=><g transform={`translate(${dir*1100*(1-t)} ${y})`}><rect x={-500} y={-22} width={1000} height={44} rx={12} fill={gold} fillOpacity={.93} stroke={NIGHT} strokeWidth={6}/>{Array.from({length:25},(_,i)=><path key={i} d={`M${-480+i*40} -22V${i%2?-8:2}`} stroke={NIGHT} strokeWidth={4}/>)}</g>;
const S:React.FC<P>=({p,f})=>{
 const m=p.mode,k=p.k??0;
 if(m===0||m===5) return <g transform="translate(0 -20)">{wall()}{[1,3,5].map((r,i)=><g key={r} transform={`translate(388 ${lineY(r)}) scale(${back(f,14+i*6)})`}><circle r={38} fill={CORAL} stroke={CREAM} strokeWidth={8}/>{txt(0,18,String(i+1),50)}</g>)}{pill(375,m===5?'¿CUÁL DIJISTE?':'¿CUÁL ESTÁ CHUECA?',f,m===5?4:30,CORAL,50,155)}</g>;
 if(m===1) return <g transform="translate(0 -20)">{wall()}{ruler(lineY(2)+27,ease(f,18,16))}{ruler(lineY(4)+27,ease(f,34,16),-1)}{ruler(lineY(6)+27,ease(f,50,16))}{pill(375,'PARALELAS',f,64,MINT,58,150)}</g>;
 if(m===2) return <g>{card(-442,-335,884,620,'#B7644A')}
   {Array.from({length:9},(_,r)=>Array.from({length:7},(_,c)=>{const x=-425+c*128+(r%2)*62,y=-150+r*47;return x<340?<rect key={r+'-'+c} x={x} y={y} width={112} height={33} rx={6} fill={(r*3+c*5)%4?'#A9563E':'#C9765A'}/>:null;}))}
   <rect x={-318} y={-172} width={636} height={436} rx={16} fill="#5A3324" stroke={NIGHT} strokeWidth={8}/>
   <g transform="translate(0 54) scale(.6)">{wall()}</g>
   {Array.from({length:8},(_,i)=><path key={i} d={`M${-452+i*113} -262H${-452+(i+1)*113}V-196Q${-452+i*113+56} -140 ${-452+i*113} -196Z`} fill={i%2?CREAM:CORAL} stroke={NIGHT} strokeWidth={7}/>)}
   <rect x={-200} y={-362} width={400} height={92} rx={18} fill={NIGHT} stroke={gold} strokeWidth={7}/>{txt(0,-294,'CAFÉ',66,gold)}{pill(340,'BRISTOL, INGLATERRA',f,30,NIGHT,48,155)}</g>;
 if(m===3){const g=.5+.5*Math.sin(f/5);return <g>{card(-440,-326,880,600,'#8d8d8d')}<clipPath id="z112"><rect x={-436} y={-322} width={872} height={592} rx={40}/></clipPath><g clipPath="url(#z112)"><g transform="translate(0 -26)">
   <rect x={-450} y={-326} width={450} height={292} fill="#141414"/><rect x={0} y={-326} width={446} height={292} fill="#F7F4EC"/>
   <rect x={-450} y={34} width={228} height={292} fill="#F7F4EC"/><rect x={-222} y={34} width={450} height={292} fill="#141414"/><rect x={228} y={34} width={218} height={292} fill="#F7F4EC"/></g></g><rect x={-440} y={-326} width={880} height={600} rx={44} fill="none" stroke={NIGHT} strokeWidth={9}/>
   {[[-222,0],[0,0],[228,0]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y-26}) scale(${back(f,30+i*12)})`}><circle r={72+g*14} fill="none" stroke={CORAL} strokeWidth={13}/><circle r={16} fill={CORAL}/></g>)}
   {pill(340,'AQUÍ SE CONFUNDE',f,60,CORAL,52,150)}</g>;}
 const t=ease(f,14,40),mm=9+33*t,T=88-28*t;
 return <g transform="translate(0 -20)">{wall(mm,1,T)}{pill(375,t>.8?'YA SE VEN RECTAS':'JUNTA MÁS GRUESA',f,6,t>.8?MINT:CORAL,50,150)}</g>;
};
Object.assign(PROPS,{cafe112:S});
