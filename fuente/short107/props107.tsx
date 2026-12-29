import React from 'react';
import {PROPS} from '../props';
import {P,txt,CREAM,CORAL,NIGHT,gold} from './kit23';
import {hdr,siNo} from './kit93';
// short107 «Vas a hacer crecer a Nodo»: espiral que se cierra (rotate +) -> al mirar a Nodo quieto, el posefecto lo hace "crecer".
const arm=Array.from({length:361},(_,i)=>{const a=i/360*Math.PI*10,r=a*10.5;return `${i?'L':'M'}${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`;}).join('');
const spiral=(f:number)=><g><circle r={345} fill={CREAM} stroke={NIGHT} strokeWidth={9}/>
 <g transform={`rotate(${f*7})`}>{[0,180].map(d=><path key={d} d={arm} transform={`rotate(${d})`} stroke={NIGHT} strokeWidth={17} fill="none"/>)}</g>
 <circle r={26} fill={CORAL} stroke={CREAM} strokeWidth={8}/></g>;
// regla de medida: Nodo mide lo mismo antes y después
const regla=(f:number,k:number)=>{const h=520;return <g>
 <rect x={-20} y={-h/2} width={40} height={h} rx={10} fill={gold} stroke={NIGHT} strokeWidth={7}/>
 {Array.from({length:11},(_,i)=><path key={i} d={`M-20 ${-h/2+i*h/10}H${i%5?0:12}`} stroke={NIGHT} strokeWidth={6}/>)}
 <g opacity={Math.min(1,f/8)}>{txt(-60,h/2+90,'0 PÍXELES',72,CORAL)}</g></g>;};
const Esp:React.FC<P>=({p,f})=>{
 const m=p.mode,k=p.k??0;
 if(m===0) return spiral(f);
 if(m===1) return regla(f,k);
 return siNo(f,'¿CRECIÓ?');
};
Object.assign(PROPS,{espiral107:Esp});
