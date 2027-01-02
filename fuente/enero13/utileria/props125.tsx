import React from 'react';
import {PROPS} from '../props';
import {P,txt,prog,person,CREAM,CORAL,MINT,NIGHT,gold,skin} from './kit23';
import {cross} from './kit93';
import {fase,ink,at,ease,dedo,flecha} from './props122';
// Tu número = caja sorpresa; los números que se suman = bolas. La cuenta se ve sola.
const caja=(s=1)=><g transform={`scale(${s})`} {...ink}><rect x={-88} y={-62} width={176} height={150} rx={14} fill={CORAL}/><rect x={-102} y={-98} width={204} height={56} rx={14} fill="#FF9B80"/><path d="M0 -98Q-80 -170 -66 -112Q-50 -90 0 -98Q80 -170 66 -112Q50 -90 0 -98Z" fill={gold}/>{txt(0,66,'?',120,CREAM)}</g>;
const bola=(x:number,y:number,s=1,key?:React.Key,o=1)=><g key={key} opacity={o} transform={`translate(${x} ${y}) scale(${s})`}><circle r={42} fill={gold} {...ink} strokeWidth={8}/><ellipse cx={-14} cy={-16} rx={11} ry={8} fill="#fff" opacity={.75}/></g>;
const op=(t:string,f:number,c=MINT,y=-300)=>at(0,y,prog(f,7),<g><rect x={-180} y={-72} width={360} height={144} rx={36} fill={c} {...ink}/>{txt(0,t.length>4?34:42,t,t.length>4?88:120)}</g>);
const cara=(shh:boolean,f:number)=><g><path d="M-190 300Q-180 190 0 185Q180 190 190 300Z" fill={MINT} {...ink}/><circle r={200} fill={skin} {...ink}/><path d="M-202 -20Q-220 -226 0 -228Q220 -226 202 -20Q150 -130 40 -140Q-90 -130 -130 -90Q-180 -70 -202 -20Z" fill="#3A2A20" {...ink}/><ellipse cx={-72} cy={-10} rx={17} ry={f%50<4?2:24} fill={NIGHT}/><ellipse cx={72} cy={-10} rx={17} ry={f%50<4?2:24} fill={NIGHT}/><path d="M-104 -58Q-72 -76 -42 -58M42 -58Q72 -76 104 -58" fill="none" {...ink}/>{shh?<ellipse cy={96} rx={17} ry={17} fill="#8C2F35" {...ink} strokeWidth={7}/>:<path d="M-52 82Q0 122 52 82" fill="none" {...ink}/>}</g>;
const ocho=Array.from({length:8},(_,i)=>[(i%4-1.5)*100,Math.floor(i/4)*100]);
const Num:React.FC<P>=({p,f,a})=>{
 const m=p.mode,k=fase(p,a);
 if(m===0){
  if(k<.5) return <g>{Array.from({length:10},(_,i)=>{const on=Math.floor(f/5)%10===i;return at(-340+(i%5)*170,-250+Math.floor(i/5)*165,(.8+.2*prog(f,7,i))*(on?1.16:1),<g><rect x={-70} y={-70} width={140} height={140} rx={28} fill={on?CORAL:CREAM} {...ink}/>{txt(0,34,String(i+1),94,on?CREAM:gold)}</g>,0,i);})}{at(90,205,.68,cara(false,f))}</g>;
  return <g>{at(0,-60,1.25,cara(true,f))}{at(-12,-8+90*(1-prog(a,9)),1.05,dedo())}{txt(300,-270+6*Math.sin(f/5),'¡SHHH!',88,gold)}</g>;
 }
 if(m===1){const e=ease(f/16);return k<.5?<g>{op('× 2',f)}{at(-210*e,90,1.75,caja())}{at(210*e,90,1.75*Math.min(1,.6+e),caja())}</g>
  :<g>{op('+ 8',a,'#3E7FD0')}{at(-150,-70,1,caja())}{at(150,-70,1,caja())}{ocho.map(([x,y],i)=>{const t=prog(a,7,3+i*2);return bola(x*1.15,120+y-200*(1-ease(t)),1.05*Math.min(1,t*2),i);})}</g>;}
 if(m===2){
  if(k<.5){const e=ease((f-8)/16);return <g>{op('÷ 2',f)}<path d="M0 -190V330" stroke={CREAM} strokeWidth={12} strokeDasharray="26 20" opacity={e}/>{[-1,1].map(s=><g key={s} opacity={s>0?1-.65*ease((f-34)/12):1} transform={`translate(${s*(150+85*e)} 0)`}>{at(0,-50,1.05,caja())}{[0,1,2,3].map(i=>bola((i%2-.5)*100,125+Math.floor(i/2)*100,1.05,i))}</g>)}</g>;}
  const e=ease((a-8)/20);return <g>{op('− TU Nº',a,CORAL)}{at(-190+620*e*e,70-500*e,1.5*(1-.5*e),<g opacity={1-e*e}>{caja()}</g>,60*e)}{[0,1,2,3].map(i=>bola(110-110*e+(i%2-.5)*(120+40*e),70+(Math.floor(i/2)-.5)*(120+40*e),1.3+.35*e,i))}</g>;
 }
 if(m===3){const s=f<7?.3+f/7*.95:1.25-.25*prog(f,6,7);return <g>{Array.from({length:14},(_,i)=><path key={i} d="M0 -300L-26 -430H26Z" transform={`rotate(${i*360/14+f*.8})`} fill={gold} opacity={.35}/>)}<circle r={275} fill={CORAL} stroke={CREAM} strokeWidth={14}/>{at(0,0,s*(1+.03*Math.sin(f/5)),txt(0,165,'4',470))}
  {k>.3&&Array.from({length:30},(_,i)=>{const r=i*137.5*Math.PI/180,d=180+a*(7+i%5),x=Math.cos(r)*Math.min(d,470),y=Math.sin(r)*Math.min(d,420)+a*a*.06;return <rect key={i} x={-13} y={-8} width={26} height={16} rx={4} transform={`translate(${x} ${y}) rotate(${a*9+i*40})`} fill={[MINT,gold,CREAM,'#6FC3FF'][i%4]} stroke={NIGHT} strokeWidth={3}/>;})}</g>;}
 if(m===4){
  if(k<.5) return <g>{at(0,70,1.2,cara(false,f))}<g fill="none" stroke={MINT} strokeWidth={14} strokeLinecap="round">{[0,1,2].map(i=><path key={i} d={`M${-90-i*55} ${-235-i*38}Q0 ${-320-i*50} ${90+i*55} ${-235-i*38}`} opacity={.35+.65*Math.max(0,Math.sin(f/4-i))}/>)}</g>{at(0,20,prog(f,7,12),<g>{<path d="M-230 -230L230 230M230 -230L-230 230" stroke={NIGHT} strokeWidth={66} strokeLinecap="round"/>}{cross(0,0,7,CORAL)}</g>)}</g>;
  if(k<1.5){const e=ease((a-10)/14);return <g>{ocho.map(([x,y],i)=>{const keep=i%4<2;return bola(x*(1.25)+(keep?-60*e*0:0),-250+y*1.15,1.15,i,keep?1:1-.78*e);})}<path d="M0 -320V-70" stroke={CORAL} strokeWidth={14} strokeDasharray="24 18" opacity={prog(a,8,4)}/>{txt(-250,200,'8',230,gold)}{flecha(-130,125,110,125,CREAM,26)}{txt(-10,70,'÷ 2',70,CREAM)}{at(250,125,e,txt(0,75,'4',250,CORAL))}</g>;}
  const e=ease((a-6)/18);return <g>{at(-200-40*e,-60-60*e,1.6,<g opacity={1-.75*e}>{caja()}</g>)}{txt(-200-40*e,160,'TU NÚMERO',62,CREAM)}{at(-240,-90,e*3.4,cross(0,0))}{txt(215,130,'4',400,gold)}</g>;
 }
 return <g>{at(-225,140,1.9,person(0,0,1,skin,'#3A2A20'))}{at(225,140,1.9,person(0,0,1,'#B97850','#1E1A22'))}
  {at(-205,-215,prog(f,8),<g><path d="M-215 -115H215V85H-10L-40 135L-70 85H-215Z" fill={CREAM} {...ink}/>{txt(0,-30,'PIENSA UN',66,gold)}{txt(0,48,'NÚMERO',74,CORAL)}</g>)}
  {k>.5?at(250,-205,prog(a,7)*(1+.05*Math.sin(f/4)),<g><path d="M-130 -130H130V90H60L30 140L0 90H-130Z" fill={MINT} {...ink}/>{txt(0,32,'¡4!',140)}</g>):at(250,-195,prog(f,8,14),<g><circle r={95} fill={CREAM} {...ink}/><circle cx={-6} cy={122} r={17} fill={CREAM} {...ink}/>{txt(0,44,'?',130,gold)}</g>)}</g>;
};
Object.assign(PROPS,{numero125:Num});
