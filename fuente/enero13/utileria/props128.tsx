import React from 'react';
import {PROPS} from '../props';
import {P,txt,prog,CREAM,CORAL,NIGHT,gold} from './kit23';
import {fase,ink,at,ease,cierre,retrato} from './props122';
// Triángulo de Kanizsa: NUNCA se dibuja el triángulo; solo tres círculos con boca de 60° y el papel del mismo color.
const PAPEL='#D9D3C4',R=128,L=470,h=L*Math.sqrt(3)/2;
const VX=[[0,-h*2/3],[L/2,h/3],[-L/2,h/3]];           // vértices
const DIR=[90,210,330];                               // hacia el centro
const pac=(i:number,giro:number,boca=30,c='#15173A')=>{const r=(d:number)=>d*Math.PI/180,b=Math.max(.01,boca);return <path key={i} transform={`translate(${VX[i][0]} ${VX[i][1]}) rotate(${DIR[i]+giro})`} d={`M0 0L${R*Math.cos(r(b))} ${R*Math.sin(r(b))}A${R} ${R} 0 1 1 ${R*Math.cos(r(-b))} ${-R*Math.sin(r(b))}Z`} fill={c}/>;};
const panel=(giro:number,boca=30,extra:React.ReactNode=null)=><g><rect x={-460} y={-375} width={920} height={750} rx={46} fill={PAPEL} {...ink}/><g transform="translate(0 67)">{[0,1,2].map(i=>pac(i,giro,boca))}{extra}</g></g>;
const Kan:React.FC<P>=({p,f,a})=>{
 const m=p.mode,k=fase(p,a);
 if(m===0) return panel(0,30*ease((f-2)/12));
 if(m===1) return panel(0,30,k>.5?<g opacity={prog(a,8)}>{txt(-325,-335,'FONDO',66,CORAL)}</g>:null);
 if(m===2) return panel(k<.3?0:180*ease((a-4)/24));
 if(m===3){if(k<.5) return panel(180,30,<g>{[0,1,2].map(i=>{const [x,y]=VX[i],c=DIR[i]*Math.PI/180;return at(x+48*Math.cos(c),y+48*Math.sin(c),prog(f,7,6+i*8),txt(0,34,String(i+1),100,gold),0,i);})}</g>);
  const g=180*(1-ease(a/16)),e=prog(a,18,18);return panel(g,30,<g stroke={CORAL} strokeWidth={13} strokeLinecap="round" strokeDasharray="2 25">{[0,1,2].map(i=>{const A=VX[i],B=VX[(i+1)%3],q=(t:number)=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],s=q(R/L),t=q(R/L+(1-2*R/L)*e);return e>0&&<path key={i} d={`M${s.join(' ')}L${t.join(' ')}`}/>;})}</g>);}
 if(m===4) return <g>{at(-150,-10,1,retrato('G. KANIZSA',<g fill="#B9B4AC" {...ink} strokeWidth={6}><path d="M-98 -60Q-116 -176 -30 -186Q100 -200 98 -60Q86 -120 50 -134Q-30 -120 -70 -130Q-90 -110 -98 -60Z"/></g>,<g {...ink} strokeWidth={7}><path d="M-190 190Q-180 86 -50 74H50Q180 86 190 190Z" fill="#4A4F63"/><path d="M-52 72L0 165L52 72Z" fill={CREAM}/><path d="M-14 100H14L20 176H-20Z" fill={CORAL}/></g>,<g fill="none" stroke={NIGHT} strokeWidth={7}><circle cx={-37} cy={-58} r={28}/><circle cx={37} cy={-58} r={28}/><path d="M-9 -60H9"/></g>))}{at(290,-140,.38,panel(0))}{k>.5&&at(290,130,prog(a,8),<g transform="rotate(-6)"><rect x={-165} y={-80} width={330} height={160} rx={24} fill={CORAL} stroke={CREAM} strokeWidth={8}/>{txt(0,40,'1955',118)}</g>)}</g>;
 return cierre(f,at(0,-115,.68,panel(180*(1-ease((f-4)/14)))));
};
Object.assign(PROPS,{kanizsa128:Kan});
