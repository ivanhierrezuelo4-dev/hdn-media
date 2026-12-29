import React from 'react';
import {txt,prog,gold,CREAM,CORAL,MINT,NIGHT} from './kit23';
export {txt,prog,gold,CREAM,CORAL,MINT,NIGHT};
export const ease=(f:number,s:number,d=18)=>{const t=prog(f,d,s);return 1-Math.pow(1-t,3);};
export const back=(f:number,s:number,d=14)=>{const t=prog(f,d,s)-1;return t<=-1?0:1+2.7*t*t*t+1.7*t*t;};
// tarjeta con sombra: fondo de casi todos los dibujos
export const card=(x:number,y:number,w:number,h:number,fill=CREAM)=><g><rect x={x+10} y={y+14} width={w} height={h} rx={44} fill={NIGHT} opacity={.45}/><rect x={x} y={y} width={w} height={h} rx={44} fill={fill} stroke={NIGHT} strokeWidth={9}/></g>;
export const pill=(y:number,t:string,f:number,at=0,c=CORAL,size=58,x=0)=>{const w=t.length*size*.56+80;return f>=at?<g transform={`translate(${x} ${y}) scale(${back(f,at)})`}><rect x={-w/2} y={-size*.85} width={w} height={size*1.7} rx={size*.7} fill={c} stroke={NIGHT} strokeWidth={8}/>{txt(0,size*.35,t,size,CREAM)}</g>:null;};
