import React from 'react';
import {PROPS} from '../props';
import {P,txt,prog,CREAM,CORAL,MINT,NIGHT,gold} from './kit23';
import {cross} from './kit93';
import {fase,ink,at,ease,dedo,retrato,comenta} from './props122';
const HOJA='#FFFDF5',SOMB='#D5CDBB',LIN='#9CB7D8';
const hoja=(w:number,h:number)=><g><rect x={-w/2+12} y={-h/2+14} width={w} height={h} fill={NIGHT} opacity={.3}/><rect x={-w/2} y={-h/2} width={w} height={h} fill={HOJA} {...ink}/>{Array.from({length:Math.floor(h/60)-1},(_,i)=><path key={i} d={`M${-w/2+34} ${-h/2+60+i*60}H${w/2-34}`} stroke={LIN} strokeWidth={5}/>)}</g>;
// hoja que se dobla por la mitad: la mitad derecha pasa sobre la izquierda
const dobla=(t:number,w:number,h:number)=>{const c=Math.cos(t*Math.PI),x=w/2*c,l=Math.sin(t*Math.PI)*46;return <g><rect x={-w/2} y={-h/2} width={w/2} height={h} fill={HOJA} {...ink}/>{Array.from({length:Math.floor(h/60)-1},(_,i)=><path key={i} d={`M${-w/2+30} ${-h/2+60+i*60}H-10`} stroke={LIN} strokeWidth={5}/>)}<path d={`M0 ${-h/2}L${x} ${-h/2-l}V${h/2-l}L0 ${h/2}Z`} fill={c>0?HOJA:SOMB} {...ink}/></g>;};
// fajo doblado n veces: cada vez más chico y más gordo (bloque isométrico con sus capas)
const fajo=(n:number)=>{const w=300*.87**n+10,d=190*.87**n+6,t=5*1.62**n,c=.55,L=Math.min(15,Math.max(1,2**n/2)),P=(x:number,y:number,z:number)=>`${(x+y).toFixed(1)} ${((y-x)*c-z).toFixed(1)}`;
 const X=w,Y=d,lay=(z:number)=>`M${P(-X,Y,z)}L${P(X,Y,z)}`,lay2=(z:number)=>`M${P(X,Y,z)}L${P(X,-Y,z)}`;
 return <g transform={`translate(0 ${t/2})`}><path transform="translate(14 22)" d={`M${P(-X,Y,0)}L${P(X,Y,0)}L${P(X,-Y,0)}L${P(-X,-Y,0)}Z`} fill={NIGHT} opacity={.35}/>
 <path d={`M${P(-X,Y,0)}L${P(X,Y,0)}L${P(X,Y,t)}L${P(-X,Y,t)}Z`} fill={SOMB} {...ink}/><path d={`M${P(X,Y,0)}L${P(X,-Y,0)}L${P(X,-Y,t)}L${P(X,Y,t)}Z`} fill="#B9AF9A" {...ink}/>
 {n>2&&Array.from({length:L-1},(_,i)=><path key={i} d={lay(t*(i+1)/L)+lay2(t*(i+1)/L)} stroke="#7E7564" strokeWidth={3.5} fill="none"/>)}
 <path d={`M${P(-X,-Y,t)}L${P(X,-Y,t)}L${P(X,Y,t)}L${P(-X,Y,t)}Z`} fill={HOJA} {...ink}/></g>;};
const ladrillo=<g {...ink}><path d="M-210 -40L-130 -110H240L160 -40Z" fill="#F08A66"/><path d="M160 -40L240 -110V40L160 120Z" fill="#9C3A22"/><path d="M-210 -40H160V120H-210Z" fill="#CF5636"/><path d="M-150 -76H-60M0 -76H90" strokeWidth={14} stroke="#9C3A22"/></g>;
const num=(n:number|string,s=1,c=CORAL)=><g transform={`scale(${s})`}><circle r={92} fill={c} {...ink}/>{txt(0,46,String(n),String(n).length>1?104:134)}</g>;
const rollo=(f:number,s=1)=><g transform={`scale(${s})`}><path d="M-10 -150H150V150H-10Z" fill={HOJA} stroke="none"/><path d="M0 -150H140M0 150H140" {...ink}/><ellipse cx={140} rx={62} ry={150} fill={SOMB} {...ink}/><ellipse cx={0} rx={62} ry={150} fill={HOJA} {...ink}/><ellipse rx={44} ry={108} fill="none" stroke={SOMB} strokeWidth={6}/><ellipse rx={22} ry={54} fill="#A8693A" {...ink} strokeWidth={7}/><path d="M0 -40V-52" transform={`rotate(${f*9})`} stroke={NIGHT} strokeWidth={5}/></g>;
const Pap:React.FC<P>=({p,f,a})=>{
 const m=p.mode,k=fase(p,a);
 if(m===0){if(k<.5) return at(0,0,.85+.15*prog(f,8),hoja(520,690),3*Math.sin(f/14));
  const c=Math.min(4,Math.floor(a/15)),t=a>=75?1:ease((a%15)/11);let w=520,h=690;for(let i=0;i<c;i++){if(h>=w)h/=2;else w/=2;}const v=h>=w,A=v?h:w,B=v?w:h;return <g>{at(0,20,1+.3*(c+t),<g transform={`translate(${A/4*t} 0)`}>{dobla(t,A,B)}</g>,v?90:0)}{at(330,-280,prog(a,7)*(1+.05*Math.sin(f/4)),<g><rect x={-130} y={-80} width={260} height={160} rx={36} fill={CORAL} {...ink}/>{txt(0,42,'× 8',120)}</g>)}</g>;}
 if(m===1){const base=k<.5?0:3,n=base+Math.min(3,Math.floor(a/13)+1),u=(a%13)/5,b=a<39?Math.max(0,1-u):0;return <g>{at(0,100,1.06*(1+.06*b),fajo(n))}{at(0,-280,1*(1+.3*b),num(n))}</g>;}
 if(m===2){if(k<.5) return <g>{at(-240,40,1,fajo(7))}{at(265,40,.9*prog(f,8,6),ladrillo)}{txt(18,75,'=',150,gold)}{at(0,-270,1.2,num(7))}</g>;
  const q=6*Math.sin(f*1.3)*prog(a,8,8);return <g>{at(q,150,1.7,fajo(7))}{[-1,1].map(s=>at(s*(265-prog(a,10)*35)+q,40,.72,dedo(s<0?MINT:gold),s*-70,s))}{at(-90,-280,1.05,num(8))}{at(100,-280,prog(a,7,12)*2.1,<g><path d="M-32 -32L32 32M32 -32L-32 32" stroke={NIGHT} strokeWidth={28} strokeLinecap="round"/>{cross(0,0)}</g>)}</g>;}
 if(m===3){if(k<.5){const st=Math.min(5,Math.floor(f/9));return <g><path d="M-460 300H460" stroke={CREAM} strokeWidth={10} strokeLinecap="round"/>{[1,2,4,8,16,32].map((n,i)=>{const h=n*15,s=i<=st?Math.min(1,prog(f,5,i*9)):0;return <g key={n} transform={`translate(${-385+i*154} 295) scale(1 ${s})`} opacity={s?1:0}>{Array.from({length:n},(_,j)=><rect key={j} x={-58} y={-15*(j+1)} width={116} height={15} fill={HOJA} stroke={NIGHT} strokeWidth={4}/>)}{txt(0,-h-24,String(n),72,i===st?CORAL:gold)}</g>;})}</g>;}
  const n=Math.round(Math.min(256,2**(prog(a,18)*8))),h=n/256*640;return <g><g transform="translate(-235 330)"><rect x={-130} y={-h} width={260} height={h} fill={HOJA} {...ink}/>{Array.from({length:Math.floor(h/10)},(_,i)=><path key={i} d={`M-126 ${-10*(i+1)}H126`} stroke="#A79D88" strokeWidth={2.5}/>)}</g>{txt(200,40,String(n),250,CORAL)}{txt(200,140,'CAPAS',110,CREAM)}</g>;}
 if(m===4){if(k<.5) return <g>{at(-150,-10,1,retrato('B. GALLIVAN',<g fill="#7A4526" {...ink} strokeWidth={6}><path d="M-100 -60Q-116 -196 0 -196Q116 -196 100 -60Q92 -118 30 -138Q-60 -122 -100 -60Z"/><path d="M-96 -80Q-150 40 -120 150H-76Q-96 40 -88 -20ZM96 -80Q150 40 120 150H76Q96 40 88 -20Z"/></g>,<path d="M-190 190Q-180 86 -50 74Q0 120 50 74Q180 86 190 190Z" fill="#7D5BD0" {...ink} strokeWidth={7}/>))}{at(295,-20,1.55*prog(f,8,8)*(1+.04*Math.sin(f/5)),num(12))}{at(295,190,prog(f,8,16),txt(0,0,'DOBLECES',74,CREAM))}</g>;
  const e=ease(a/34);return <g>{at(-290+500*e,-150,1.05,rollo(f))}{(()=>{const x=-290+500*e;return <g><path d={`M-480 ${8}H${x}Q${x+10} 30 ${x-20} 62H-480Z`} fill={HOJA} {...ink}/>{Array.from({length:Math.floor((x+470)/90)},(_,i)=><path key={i} d={`M${-400+i*90} 14V56`} stroke="#A79D88" strokeWidth={5} strokeDasharray="8 8"/>)}</g>;})()}{[0,1].map(i=><g key={i} transform={`translate(0 ${130+i*90})`}><path d={`M-480 0H${1000*prog(a,16,10+i*9)-480}V54H-480Z`} fill={HOJA} {...ink}/>{Array.from({length:Math.floor(1000*prog(a,16,10+i*9)/90)},(_,j)=><path key={j} d={`M${-400+j*90} 6V48`} stroke="#A79D88" strokeWidth={5} strokeDasharray="8 8"/>)}</g>)}</g>;}
 return <g>{at(20,-90,1.25,fajo(3+Math.floor(f/9)%5))}{comenta(f,[3,4,5,6,7])}</g>;
};
Object.assign(PROPS,{papel127:Pap});
