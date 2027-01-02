import React from 'react';
import {PROPS} from '../props';
import {P,txt,prog,eye,CREAM,CORAL,MINT,NIGHT,gold} from './kit23';
import {fase,ink,at,retrato,comenta} from './props122';
// Cubo de Necker: cuadrado A (abajo-izq) y B (arriba-der) unidos. Mismas líneas, dos lecturas.
const A=[[-230,-90],[110,-90],[110,250],[-230,250]],B=A.map(([x,y])=>[x+120,y-130]);
const pg=(q:number[][])=>'M'+q.map(v=>v.join(' ')).join('L')+'Z';
const LINES=pg(A)+pg(B)+A.map((q,i)=>`M${q.join(' ')}L${B[i].join(' ')}`).join('');
const wire=(c=CREAM,w=15)=><g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={LINES} stroke={NIGHT} strokeWidth={w+14}/><path d={LINES} stroke={c} strokeWidth={w}/></g>;
// las dos lecturas en sólido: caras visibles opacas, líneas ocultas punteadas
const solido=(v:0|1,hid=true)=>{const F=v?B:A,C=v?MINT:CORAL;
 const s1=v?[A[0],B[0],B[3],A[3]]:[A[1],B[1],B[2],A[2]],s2=v?[A[3],B[3],B[2],A[2]]:[A[0],B[0],B[1],A[1]];
 return <g stroke={NIGHT} strokeWidth={13} strokeLinejoin="round"><path d={pg(s1)} fill={v?'#2F9C84':'#B8452C'}/><path d={pg(s2)} fill={v?'#1F6F60':'#FFA98F'}/><path d={pg(F)} fill={C}/>{hid&&<path d={(v?[A[0],A[2],B[1]]:[B[0],B[2],A[3]]).map(q=>`M${(v?A[1]:B[3]).join(' ')}L${q.join(' ')}`).join('')} fill="none" stroke={CREAM} strokeWidth={5} strokeDasharray="5 17" strokeLinecap="round" opacity={.55}/>}</g>;};
const ctr=(c:React.ReactNode,x=0,y=0,s=1,key?:React.Key)=>at(x,y,s,<g transform="translate(0 -15)">{c}</g>,0,key);
const Nec:React.FC<P>=({p,f,a})=>{
 const m=p.mode,k=fase(p,a);
 if(m===0) return <g>{ctr(<g>{wire()}<circle cy={15} r={13+3*Math.sin(f/5)} fill={CORAL} stroke={NIGHT} strokeWidth={5}/></g>,0,(p.k??0)*55,1.22-.16*(p.k??0))}{k>0&&at(0,-312,.58*(p.k??0),eye(0,0,1,34+5*Math.sin(f/6)))}</g>;
 if(m===1) return k<.5?<g>{ctr(<g>{wire()}{[[-172,205,'A',CORAL],[172,-165,'B',MINT]].map(([x,y,l,c]:any,i)=>at(x,y,prog(f,8,6+i*7)*(1+.06*Math.sin(f/5+i*3)),<g><circle r={48} fill={c} {...ink}/>{txt(0,23,l,66)}</g>,0,l))}</g>,0,0,1.22)}</g>
  :<g>{ctr(wire(),0,45,1.1)}{[0,1,2].map(i=><circle key={i} cx={-75+i*75} cy={-320-16*Math.max(0,Math.sin(a/5-i*.9))} r={24} fill={gold} {...ink} strokeWidth={7}/>)}</g>;
 if(m===2){const v=f>9?1:0,j=f>9?1+.14*Math.max(0,1-(f-9)/9):1;
  return <g>{f>9&&f<22&&Array.from({length:12},(_,i)=><path key={i} d={`M0 ${-330-(f-9)*5}V${-375-(f-9)*5}`} transform={`rotate(${i*30})`} stroke={gold} strokeWidth={14} strokeLinecap="round" opacity={1-(f-9)/13}/>)}{ctr(<g>{solido(v)}{k>.5&&at(60,-50,prog(a,8),<g>{txt(0,0,'AHORA',76,CREAM)}{txt(0,70,'ADELANTE',62,gold)}</g>)}</g>,0,0,1.22*j)}</g>;}
 if(m===3){
  if(k<.5) return <g><g transform="translate(0 -185)"><path d="M-250 -190H250V190H-250Z" fill={CREAM} {...ink}/><path d="M250 190H190L250 130Z" fill="#CFC5AE" {...ink} strokeWidth={6}/>{at(0,10,.62,<path d={LINES} fill="none" stroke={NIGHT} strokeWidth={18} strokeLinejoin="round"/>)}</g>{[0,1].map(i=>ctr(solido(i as 0|1),i?230:-170,205,.58*prog(f,9,14+i*12),i))}</g>;
  const v=Math.floor(f/(k<1.5?20:13))%2 as 0|1;
  if(k<1.5) return <g>{[0,1].map(i=><g key={i} opacity={v===i?1:.35}>{ctr(solido(i as 0|1),i?235:-235,-30,v===i?.95:.8)}</g>)}{txt(0,-290,'¿ESTE O ESTE?',82,gold)}</g>;
  return ctr(solido(v),0,0,1.22*(1+.07*Math.max(0,1-(f%13)/6)));
 }
 if(m===4) return <g>{at(-150,-10,1,retrato('LOUIS NECKER',<g fill="#5A3A26" {...ink} strokeWidth={6}><path d="M-98 -40Q-120 -190 0 -192Q120 -190 98 -40Q92 -100 62 -118Q0 -100 -40 -128Q-86 -110 -98 -40Z"/><path d="M-98 -50Q-96 20 -60 42Q-74 0 -78 -50ZM98 -50Q96 20 60 42Q74 0 78 -50Z"/></g>,<g {...ink} strokeWidth={7}><path d="M-190 190Q-180 80 -50 70H50Q180 80 190 190Z" fill="#2A2436"/><path d="M-60 66L0 170L60 66Z" fill={CREAM}/><path d="M-48 88Q0 60 48 88L26 118L46 150H-46L-26 118Z" fill="#FFFDF5"/></g>))}
  <g transform="translate(300 -120)">{at(0,0,.5+.02*Math.sin(f/5),wire(gold,20))}</g>{k>.5&&at(290,140,prog(a,8),<g transform="rotate(-6)"><rect x={-165} y={-80} width={330} height={160} rx={24} fill={CORAL} stroke={CREAM} strokeWidth={8}/>{txt(0,40,'1832',118)}</g>)}</g>;
 const v=Math.floor(f/14)%2 as 0|1;
 return <g>{ctr(solido(v),0,-130,.92*(1+.08*Math.max(0,1-(f%14)/6)))}{comenta(f,[1,2,3,4,5])}</g>;
};
Object.assign(PROPS,{necker124:Nec});
