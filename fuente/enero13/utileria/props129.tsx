import React from 'react';
import {PROPS} from '../props';
import {P,txt,prog,CREAM,CORAL,MINT,NIGHT,gold} from './kit23';
import {spin} from './kit93';
import {fase,ink,at,dedo,cierre,ease} from './props122';
// Huevo acostado visto desde arriba: gira sobre la mesa como trompo. Punta hacia arriba en reposo.
const OV='M0 -165C72 -165 122 -50 122 38C122 116 68 160 0 160C-68 160 -122 116 -122 38C-122 -50 -72 -165 0 -165Z';
const CAS='#F2D3AE';
const huevo=<g><path d={OV} fill={CAS} {...ink}/><path d="M104 10C112 90 60 146 0 146C-40 146 -74 128 -96 98C-40 130 80 110 104 10Z" fill="#D9A777" opacity={.8}/><ellipse cx={-42} cy={-58} rx={18} ry={38} transform="rotate(22 -42 -58)" fill="#FFF3E0"/>{[[20,-90],[50,-20],[-20,20],[10,70],[-64,40],[60,50],[-10,-36]].map(([x,y])=><circle key={x} cx={x} cy={y} r={5} fill="#C08A5C"/>)}</g>;
const mesa=<g><rect x={-480} y={-375} width={960} height={720} rx={40} fill="#A8693A" {...ink}/>{[-195,-15,165].map(y=><path key={y} d={`M-474 ${y}H474`} stroke="#7E4A25" strokeWidth={8}/>)}{[[-300,-290],[200,-110],[-180,80],[300,260]].map(([x,y])=><path key={x} d={`M${x-70} ${y}Q${x} ${y-22} ${x+70} ${y}`} stroke="#8F5730" strokeWidth={7} fill="none" strokeLinecap="round"/>)}</g>;
const sombra=(x:number,y:number,s:number)=><circle cx={x+10} cy={y+16} r={140*s} fill={NIGHT} opacity={.28}/>;
const gira=(x:number,y:number,ang:number,s=1,c:React.ReactNode=huevo)=><g>{sombra(x,y,s)}{at(x,y,s,c,ang)}</g>;
const aro=(x:number,y:number,r:number,f:number,c=gold)=><g>{spin(x,y,r,f,1,NIGHT,11)}{spin(x,y-2,r,f,1,c,11)}</g>;
// huevo crudo cortado: cáscara gira con 'c', líquido con 'l'
const crudo=(c:number,l:number)=><g><g transform={`rotate(${c})`}><path d={OV} fill="#EAF3F5" stroke={NIGHT} strokeWidth={26}/><path d={OV} fill="none" stroke={CAS} strokeWidth={14}/>{[-100,-20,60].map(y=><path key={y} d={`M${y>0?-122:-104+Math.abs(y+20)*.1} ${y}h-1`} stroke="#C08A5C" strokeWidth={8} strokeLinecap="round"/>)}</g>
 <g transform={`rotate(${l})`}><g fill="none" stroke="#8CC6D8" strokeWidth={9} strokeLinecap="round"><path d="M-92 20A94 94 0 0 1 10 -92"/><path d="M92 -14A94 94 0 0 1 -14 93"/></g><circle cx={24} cy={14} r={55} fill="#FFB52E" stroke="#D98200" strokeWidth={7}/><ellipse cx={6} cy={-6} rx={14} ry={10} fill="#FFE6A0"/></g></g>;
const cocido=<g><path d={OV} fill="#FFFDF5" stroke={NIGHT} strokeWidth={26}/><path d={OV} fill="none" stroke={CAS} strokeWidth={14}/><circle cy={22} r={66} fill="#F2A71B" stroke="#FFDf8a" strokeWidth={9}/><ellipse cx={-20} cy={2} rx={17} ry={11} fill="#FFD774"/></g>;
const plato=(c:React.ReactNode)=><g><ellipse rx={150} ry={92} fill={CREAM} {...ink}/><ellipse rx={112} ry={64} fill="#DDD5C2"/>{c}</g>;
const frito=<g><path d="M-80 0Q-90 -44 -40 -40Q0 -66 46 -42Q96 -36 80 6Q84 46 30 42Q-20 60 -50 36Q-84 36 -80 0Z" fill="#EAF6FA" stroke={NIGHT} strokeWidth={6}/><circle cx={4} cy={-6} r={28} fill="#FFB52E" stroke={NIGHT} strokeWidth={6}/></g>;
const mano=(x:number,y:number,up:number,s=1)=>at(x,y-up*700,s,dedo(MINT,undefined,1000),180);
const Hue:React.FC<P>=({p,f,a})=>{
 const m=p.mode,k=fase(p,a);
 if(m===0) return <g>{mesa}{[-230,230].map((x,i)=><g key={x}>{gira(x,k<.5?-20:-130,4*Math.sin(f/7+i*2),(k<.5?1.35:1.05)*(.85+.15*prog(f,8,i*4)))}{k>.5&&txt(x,-95,'?',130,CORAL)}</g>)}{k>.5&&<g>{at(-230,165,prog(a,8),<g>{plato(frito)}{txt(0,148,'CRUDO',66,gold)}</g>)}{at(230,165,prog(a,8,8),<g>{plato(at(0,-2,.42,cocido,90))}{txt(0,148,'COCIDO',66,MINT)}</g>)}</g>}</g>;
 if(m===1){const V=22,stop=k>0,g0=V*(f-a),ang=!stop?V*f:k===1?g0+(360*Math.ceil(g0/360)-g0)*(1-(1-prog(a,11))**2):0;
  const up=!stop?1:k===1?1-ease(a/5):ease(a/10);
  return <g>{mesa}{[-230,230].map(x=><g key={x}>{gira(x,60,ang,1.2)}{!stop&&aro(x,60,218,f)}{stop&&mano(x,-40,up,.95)}</g>)}</g>;}
 if(m===2){const w=6*f+.07*f*f;return <g>{mesa}{gira(-230,40,0,1.2)}{gira(230,40,w,1.2)}{k<.5?<g>{txt(-230,-250,'QUIETO',84,MINT)}</g>:<g opacity={1}>{aro(230,40,218,f,CORAL)}<g opacity={.45}>{txt(-230,-250,'QUIETO',70,MINT)}</g>{at(230,-265,prog(a,7)*(1+.05*Math.sin(f/4)),txt(0,15,'¡GIRA!',104,CORAL))}</g>}</g>;}
 if(m===3){if(k<.5) return <g>{mesa}{gira(0,30,9*f,1.75)}{aro(0,30,315,f,CORAL)}{at(0,30,prog(f,8,8),txt(0,40,'CRUDO',150,CORAL))}</g>;
  const drag=k>1,c=drag?a<14?.28*a*a:8*a-57:0;
  return <g>{mesa}{at(0,40,1.85,crudo(c,10*f))}{!drag&&mano(0,-235,1-ease(a/6),.9)}{drag?aro(0,40,325,f,CORAL):null}{!drag&&<g>{txt(345,-215,'LÍQUIDO',56,CREAM)}{txt(345,-155,'GIRANDO',56,gold)}</g>}</g>;}
 if(m===4){const stop=k>0,g0=16*(f-a),ang=stop?g0+(360*Math.ceil(g0/360)-g0)*(1-(1-prog(a,11))**2):16*f;
  return <g>{mesa}{at(0,40,1.85,cocido,ang)}{!stop&&aro(0,40,325,f,MINT)}{stop&&mano(0,-235,1-ease(a/6),.9)}{stop&&a>8&&at(345,-200,prog(a,7,8),<g>{txt(0,0,'TODO',62,gold)}{txt(0,62,'QUIETO',62,gold)}</g>)}</g>;}
 return cierre(f,<g transform="translate(0 -125)">{at(-210,0,1,<g>{huevo}</g>,0)}{at(210,0,1,huevo,11*f)}{aro(210,0,190,f,CORAL)}</g>);
};
Object.assign(PROPS,{huevo129:Hue});
