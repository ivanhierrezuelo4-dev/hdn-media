import React from 'react';
import {PROPS} from '../props';
import {P,eye} from './kit23';
import {ease,back,pill,gold,CREAM,CORAL,MINT,NIGHT} from './base';
import {Dedo,Frente,una,lienzo,flecha,siNo,blink,CLARA,W} from './gente';
// Dedo-salchicha: al mirar lejos cada ojo ve la pareja de dedos corrida; lo que se encima es la "salchicha".
const pared=(foco:number)=><g><rect x={-450} y={-320} width={900} height={600} fill="#3E6C8F"/>{Array.from({length:10},(_,i)=><rect key={i} x={-450+i*96} y={-320} width={44} height={600} fill="#467799"/>)}
 <rect x={-450} y={206} width={900} height={80} fill="#7A5238"/><path d="M-450 206H450" stroke={NIGHT} strokeWidth={7}/>
 <g transform={`translate(0 -178) scale(${1+foco*.06})`}><rect x={-150} y={-100} width={300} height={196} rx={10} fill={gold} stroke={NIGHT} strokeWidth={W}/><rect x={-126} y={-76} width={252} height={148} fill="#9FDDF2" stroke={NIGHT} strokeWidth={5}/><circle cx={70} cy={-34} r={22} fill="#FFF3B8"/><path d="M-124 70V30L-60 -30L0 34L44 -4L124 60V70Z" fill="#3F9A78" stroke={NIGHT} strokeWidth={5} strokeLinejoin="round"/></g></g>;
// ojo que se cierra con párpado curvo y pestañas
const ojoC=(x:number,y:number,c:number)=>c<.5?<g transform={`translate(0 ${y}) scale(1 ${1-c}) translate(0 ${-y})`}>{eye(x,y,.95,32,0)}</g>:<g transform={`translate(${x} ${y})`}><path d="M-162 -6Q0 -120 162 -6Q0 118 -162 -6Z" fill={CLARA.p} stroke={CLARA.s} strokeWidth={7}/><path d="M-162 -6Q0 118 162 -6M-104 40L-122 66M-54 56L-64 84M0 62V92M54 56L64 84M104 40L122 66" fill="none" stroke={NIGHT} strokeWidth={10} strokeLinecap="round"/><path d="M-100 -30Q0 -76 100 -30" fill="none" stroke={CLARA.s} strokeWidth={6} strokeLinecap="round"/></g>;
const par=(id:string,gap:number,y=60,s=.8,o=1,dx=0)=><g opacity={o}><Dedo id={id+'a'} x={dx-gap} y={y} s={s}/><Dedo id={id+'b'} x={dx+gap} y={y} s={s} m={-1}/></g>;
const salchi=(y:number,s:number,h=98)=><g transform={`translate(0 ${y}) scale(${s})`}><rect x={-h} y={-54} width={h*2} height={108} rx={52} fill={CLARA.p}/><path d={`M${-h+22} 26Q0 40 ${h-22} 26Q${h-34} 50 ${h-54} 50H${-h+54}Q${-h+34} 50 ${-h+22} 26Z`} fill={CLARA.s} opacity={.45}/><g transform={`translate(${h} 0) scale(.82)`}>{una()}</g><g transform={`translate(${-h} 0) scale(.82)`}>{una(0,-1)}</g><rect x={-h} y={-54} width={h*2} height={108} rx={52} fill="none" stroke={NIGHT} strokeWidth={W+1}/></g>;
const fantasma=(id:string,f:number,on:number,y=60,s=.8)=><g>{par(id+'1',30,y,s,.5,-54)}{par(id+'2',30,y,s,.5,54)}{on>.02&&<g transform={`translate(0 ${Math.sin(f/7)*6}) rotate(${Math.sin(f/11)*2} 0 ${y})`} opacity={on}><ellipse cy={y} rx={150} ry={86} fill="#FFF3B8" opacity={.3+.12*Math.sin(f/5)}/>{salchi(y,s)}</g>}</g>;
const S:React.FC<P>=({p,f})=>{
 const m=p.mode,k=Math.round(p.k??0),w=Math.sin(f/9)*3;
 if(m===0){const j=ease(f,4,26);return <g>{lienzo('c108-0','#F6D9A8',<g>
   <circle cy={-60} r={300} fill="#FBE8C4"/>
   <Frente id="108a" y={-66} s={1.12} eyes={blink(f)} gy={5} b="seria" ropa="#4F78D8"/>
   {par('0',2+260*(1-j),110+w,k<1?.86:.72)}</g>)}
   {k>1&&pill(340,'A 20 CENTÍMETROS',f,0,MINT,48,150)}{k<2&&pill(340,'PUNTA CON PUNTA',f,26,CORAL,48,150)}</g>;}
 if(m===1){const sep=k>1?1:0,g=2+sep*(26+5*Math.sin(f/8));return <g>{lienzo('c108-1','#3E6C8F',<g>{pared(k)}
   {k>0&&<g><circle cy={-178} r={168+6*Math.sin(f/5)} fill="none" stroke={gold} strokeWidth={10} strokeDasharray="34 20" strokeDashoffset={-f*2}/></g>}
   <g opacity={k===1?.55:1}>{par('1',g,110+w)}</g>
   {k<1&&<g transform={`translate(0 110) scale(${back(f,10)})`}><circle r={104} fill="none" stroke={NIGHT} strokeWidth={34}/><circle r={104} fill="none" stroke={CORAL} strokeWidth={20}/><path d="M-72 -72L72 72" stroke={CORAL} strokeWidth={20}/></g>}
   {k>1&&<g>{flecha(-60,212,-190-6*Math.sin(f/5),212,gold)}{flecha(60,212,190+6*Math.sin(f/5),212,gold)}</g>}</g>)}
   {k===1&&pill(340,'MIRA AL FONDO',f,0,MINT,52,150)}</g>;}
 if(m===2) return <g>{lienzo('c108-2','#3E6C8F',<g>{pared(1)}{fantasma('2',f,ease(f,6,16),60,.95)}
   {k>0&&k<3&&flecha(0,-70+8*Math.sin(f/4),0,-14+8*Math.sin(f/4),CORAL)}</g>)}{k>2&&pill(340,'ES UNA ILUSIÓN',f,0,CORAL,52,150)}</g>;
 if(m===3){const j=k>0?1-Math.pow(1-Math.min(1,Math.max(0,(p.k??0))),2):0,x=215*(1-j);
   const vista=(id:string,X:number,d:number,c:string)=><g transform={`translate(${X} 0)`} opacity={j>.5?.5:1}>{par(id,16,120,.42,1,d)}<rect x={-190} y={20} width={380} height={200} rx={24} fill="none" stroke={c} strokeWidth={9}/></g>;
   return <g>{lienzo('c108-3','#2A3A6E',<g>
    {[-1,1].map(d=><g key={d}><path d={`M${d*215} -70L${d*x-120} 20H${d*x+120}Z`} fill={d<0?MINT:CORAL} opacity={.22}/>{eye(d*215,-160,.85,30,0)}</g>)}
    <g transform={`translate(0 ${120-10*j}) scale(${1+.5*j}) translate(0 -120)`}><clipPath id={`v108l${k}`}><rect x={-190-x} y={20} width={380} height={200} rx={24}/></clipPath><clipPath id={`v108r${k}`}><rect x={-190+x} y={20} width={380} height={200} rx={24}/></clipPath>
    <rect x={-190-x} y={20} width={380} height={200} rx={24} fill="#4A7DA1"/><rect x={-190+x} y={20} width={380} height={200} rx={24} fill="#4A7DA1"/>
    <g clipPath={`url(#v108l${k})`}>{vista('3a',-x,26,MINT)}</g><g clipPath={`url(#v108r${k})`}>{vista('3b',x,-26,CORAL)}</g>
    {j>.9&&salchi(120+Math.sin(f/7)*4,.46)}</g></g>)}
    {pill(340,k>0?'SE ENCIMAN':'DOS VISTAS',f,k>0?0:10,k>0?CORAL:MINT,52,150)}</g>;}
 if(m===4){const c=ease(f,8,8),van=1-ease(f,18,8);return <g>{lienzo('c108-4','#3E6C8F',<g>{pared(0)}<rect x={-450} y={-320} width={900} height={270} fill="#22305E"/><path d="M-450 -50H450" stroke={NIGHT} strokeWidth={7}/>
   {ojoC(-200,-184,0)}{ojoC(200,-184,c)}{van>.02?fantasma('4',f,van,100,.8):par('4c',30,100+w)}</g>)}{pill(340,'¡ADIÓS, SALCHICHA!',f,24,CORAL,48,155)}</g>;}
 return <g>{lienzo('c108-5','#3E6C8F',<g>{pared(0)}{fantasma('5',f,1,60,.95)}</g>)}{siNo(f,8)}</g>;
};
Object.assign(PROPS,{dedo108:S});
