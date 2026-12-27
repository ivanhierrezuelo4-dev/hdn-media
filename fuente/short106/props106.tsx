import React from 'react';
import {PROPS} from '../props';
import {P,txt,prog,stamp,gold,sky,skin,red,CREAM,CORAL,MINT,NIGHT} from './kit23';
import {hdr,siNo} from './kit93';
// Supresión sacádica: en el espejo no ves tus ojos saltar; grabado con el celular, sí.
// dx = mirada (-1 izq .. 1 der en pantalla). Saltos discretos: sin fotogramas intermedios, como una sacada.
const face=(x:number,y:number,s:number,dx:number)=><g transform={`translate(${x} ${y}) scale(${s})`}>
 <path d="M-150 -20Q-160 -190 0 -195Q160 -190 150 -20Q170 -120 120 -170Q40 -215 -60 -200Q-150 -175 -150 -20Z" fill="#3A2A20"/>
 <ellipse rx={140} ry={170} fill={skin} stroke={NIGHT} strokeWidth={9}/>
 <path d="M-150 -40Q-150 -185 0 -185Q150 -185 150 -40Q100 -130 0 -120Q-110 -120 -150 -40Z" fill="#3A2A20" stroke={NIGHT} strokeWidth={7}/>
 {[-58,58].map(ex=><g key={ex} transform={`translate(${ex} -5)`}><ellipse rx={40} ry={26} fill={CREAM} stroke={NIGHT} strokeWidth={6}/>
  <circle cx={dx*20} r={17} fill="#4B8FC4" stroke={NIGHT} strokeWidth={4}/><circle cx={dx*20} r={8} fill={NIGHT}/><circle cx={dx*20-5} cy={-6} r={4} fill={CREAM}/>
  <path d="M-42 -40Q0 -56 42 -40" stroke={NIGHT} strokeWidth={8} fill="none" strokeLinecap="round"/></g>)}
 <path d="M0 10Q-14 55 4 62" stroke={NIGHT} strokeWidth={6} fill="none" strokeLinecap="round"/>
 <path d="M-40 100Q0 120 40 100" stroke={NIGHT} strokeWidth={7} fill="none" strokeLinecap="round"/></g>;
const mirror=(x:number,y:number,rx:number,ry:number,inner:React.ReactNode)=><g transform={`translate(${x} ${y})`}>
 <ellipse rx={rx+26} ry={ry+26} fill={gold} stroke={NIGHT} strokeWidth={9}/>
 <ellipse rx={rx} ry={ry} fill="#BFE3F2" stroke={NIGHT} strokeWidth={7}/>
 <clipPath id={`mc${rx}`}><ellipse rx={rx} ry={ry}/></clipPath>
 <g clipPath={`url(#mc${rx})`}>{inner}<path d={`M${-rx} ${-ry*.2}L${-rx*.2} ${-ry}`} stroke={CREAM} strokeWidth={22} opacity={.45}/><path d={`M${-rx*.7} ${ry*.3}L${rx*.3} ${-ry*.9}`} stroke={CREAM} strokeWidth={10} opacity={.35}/></g></g>;
const jump=(f:number,p=10)=>Math.floor(f/p)%2?1:-1;
const mark=(x:number,y:number,t:string,on:boolean)=><g transform={`translate(${x} ${y}) scale(${on?1:.0001})`}><path d="M0 40L-26 0H26Z" fill={CORAL} stroke={NIGHT} strokeWidth={5}/><rect x={-70} y={-78} width={140} height={78} rx={18} fill={CORAL} stroke={NIGHT} strokeWidth={6}/>{txt(0,-22,t,48,CREAM)}</g>;
const land=(smear:boolean,f:number)=><g>
 <rect x={-360} y={-200} width={720} height={400} rx={20} fill="#6FC3FF" stroke={NIGHT} strokeWidth={8}/>
 {smear?<g>{[['#6FC3FF',-200,180],['#F6CD60',-130,40],['#E94756',-60,70],['#3FAF6A',20,90],['#8C5A3A',110,90]].map(([c,y,h]:any,i)=><rect key={i} x={-360} y={y} width={720} height={h} fill={c} opacity={.9}/>)}
  {Array.from({length:14},(_,i)=><path key={i} d={`M${-340+((i*97+f*40)%640)} ${-170+i*26}h${120+(i%3)*60}`} stroke={CREAM} strokeWidth={6} opacity={.7} strokeLinecap="round"/>)}</g>
 :<g><circle cx={230} cy={-110} r={50} fill={gold} stroke={NIGHT} strokeWidth={6}/><rect x={-360} y={60} width={720} height={140} fill="#3FAF6A"/>
  <g transform="translate(-150 60)"><rect x={-80} y={-110} width={160} height={110} fill={red} stroke={NIGHT} strokeWidth={6}/><path d="M-100 -110L0 -190L100 -110Z" fill="#8C5A3A" stroke={NIGHT} strokeWidth={6}/><rect x={-20} y={-60} width={40} height={60} fill={NIGHT}/></g>
  <g transform="translate(130 60)"><rect x={-14} y={-90} width={28} height={90} fill="#8C5A3A" stroke={NIGHT} strokeWidth={5}/><circle cy={-130} r={70} fill="#2E8A4A" stroke={NIGHT} strokeWidth={6}/></g></g>}
 <rect x={-360} y={-200} width={720} height={400} rx={20} fill="none" stroke={NIGHT} strokeWidth={8}/></g>;
const Esp:React.FC<P>=({p,f})=>{
 const m=p.mode,k=p.k??0;
 if(m===0) return <g>{hdr('EN EL ESPEJO',66)}{mirror(0,20,250,320,face(0,40,1.25,0))}</g>;
 if(m===1){const st=Math.round(k);const side=st===1?-1:st===2?1:st>=3?jump(f,12):0;
  return <g>{hdr(st===0?'ACÉRCATE':st===3?'OTRA VEZ':'MIRA TU OJO',66)}{mirror(0,20,300,330,face(0,60,2.1,0))}
   {mark(-122,-120,'IZQ',side===-1)}{mark(122,-120,'DER',side===1)}</g>;}
 if(m===2){const st=Math.round(k);return <g>{hdr('¿SE MOVIERON?',66)}{mirror(0,20,300,330,face(0,60,2.1,0))}{st>0&&stamp(st===1?'NO':'QUIETOS',f,0,CORAL,250)}</g>;}
 if(m===3){const rec=Math.floor(f/15)%2===0;return <g>{hdr(k>.5?'AQUÍ SÍ SE MUEVEN':'ESPEJO VS CELULAR',k>.5?58:56,k>.5?CORAL:gold)}
   <g transform="translate(-205 40)">{mirror(0,0,160,230,face(0,20,.95,0))}{txt(0,310,'ESPEJO',46,CREAM)}{txt(0,-275,'QUIETOS',40,sky)}</g>
   <g transform="translate(205 40)"><rect x={-175} y={-280} width={350} height={560} rx={44} fill={NIGHT} stroke={CREAM} strokeWidth={8}/>
    <rect x={-150} y={-230} width={300} height={460} rx={18} fill="#BFE3F2"/>{face(0,20,.95,jump(f,9))}
    <circle cx={-105} cy={-200} r={13} fill={red} opacity={rec?1:.25}/>{txt(-45,-187,'REC',34,red)}{txt(0,310,'CELULAR',46,CREAM)}
    {k>.5&&<g>{txt(0,-275,'¡SE MUEVEN!',40,CORAL)}<path d="M-75 -40L-115 -40M75 -40L115 -40" stroke={CORAL} strokeWidth={8} strokeLinecap="round"/></g>}</g></g>;}
 if(m===4){const st=Math.round(k);const j=jump(f,14);const inJump=(f%14)<4;
  return <g>{hdr(st===0?'TU OJO SALTA':st===1?'SUPRESIÓN SACÁDICA':'SIN ESE CORTE…',st===1?54:62,st===1?CORAL:gold)}
   {st===0&&<g><g transform={`translate(0 0)`}>{face(0,30,1.45,j)}</g>{txt(0,300,'3 SALTOS POR SEGUNDO',46,CREAM)}</g>}
   {st===1&&<g>{land(false,f)}{inJump&&<g><rect x={-360} y={-200} width={720} height={400} rx={20} fill={NIGHT} stroke={CREAM} strokeWidth={6}/>{txt(0,20,'TAPADO',80,CORAL)}</g>}{txt(0,300,'EL CEREBRO CORTA',50,CREAM)}</g>}
   {st>=2&&<g>{land(true,f)}{txt(0,300,'VERÍAS TODO BARRIDO',50,CORAL)}</g>}</g>;}
 return siNo(f,'¿LOS VISTE?');
};
Object.assign(PROPS,{espejo106:Esp});
