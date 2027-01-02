import React from 'react';
import {PROPS} from '../props';
import {P,txt,prog,CREAM,CORAL,MINT,NIGHT,gold,skin} from './kit23';
import {spin,check} from './kit93';
import {fase,ink,at,dedo,cierre,ease} from './props122';
const JEAN='#3E63A8';
// zapato visto por su dueño (punta arriba), centrado en el tobillo
const zapato=(c=CORAL)=><g {...ink}><path d="M-62 60Q-78 -40 -58 -110Q-44 -168 4 -168Q54 -168 66 -108Q80 -30 60 60Z" fill={CREAM}/><path d="M-50 56Q-64 -36 -47 -100Q-36 -146 4 -146Q44 -146 53 -98Q66 -30 48 56Z" fill={c} strokeWidth={7}/><path d="M-40 -98Q4 -130 46 -98" fill="none" strokeWidth={7}/>{[-60,-28,4].map(y=><path key={y} d={`M-26 ${y}L28 ${y-14}M-26 ${y-14}L28 ${y}`} stroke={CREAM} strokeWidth={7}/>)}</g>;
const pierna=(x:number,px:number,py:number,c=CORAL)=><g><path d={`M${x-140} 1300L${px-48} ${py+40}H${px+48}L${x+150} 1300Z`} fill={JEAN} {...ink}/>{at(px,py,1,zapato(c),(px-x)*.25)}<rect x={px-56} y={py+30} width={112} height={34} rx={14} fill="#5C83CC" {...ink} strokeWidth={7}/></g>;
// pie derecho girando: dir 1 = como el reloj
const pieGira=(f:number,x:number,y:number,dir=1,col=MINT,fa=f)=>{const t=f*.2*dir,px=x+26*Math.cos(t),py=y+26*Math.sin(t);return <g>{pierna(x,px,py)}{col!=='none'&&<g>{spin(x,y-50,172,fa,dir,NIGHT,7)}{spin(x,y-52,172,fa,dir,col,7)}</g>}</g>;};
const SEIS='M70 -130C-30 -130 -90 -40 -84 50C-78 120 -30 140 6 140C60 140 88 100 86 56C82 6 50 -18 4 -18C-36 -18 -70 4 -82 42';
// posición de la punta del dedo sobre el seis (muestreo de las mismas curvas)
const B=[[70,-130,-30,-130,-90,-40,-84,50],[-84,50,-78,120,-30,140,6,140],[6,140,60,140,88,100,86,56],[86,56,82,6,50,-18,4,-18],[4,-18,-36,-18,-70,4,-82,42]];
const PTS=B.flatMap(b=>Array.from({length:24},(_,i)=>{const t=i/24,u=1-t;return [0,1].map(j=>u*u*u*b[j]+3*u*u*t*b[j+2]+3*u*t*t*b[j+4]+t*t*t*b[j+6]);}));
const LEN=PTS.map((q,i)=>i?Math.hypot(q[0]-PTS[i-1][0],q[1]-PTS[i-1][1]):0).reduce<number[]>((s,d)=>[...s,(s[s.length-1]??0)+d],[]);
const seis=(f:number,x:number,y:number,zurda=false,s=1,ciclo=44)=>{const t=Math.min(1,(f%ciclo)/(ciclo-10)),L=LEN[LEN.length-1]*t,n=Math.max(1,LEN.findIndex(l=>l>=L)),d='M'+PTS.slice(0,n+1).map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L');
 return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={SEIS} fill="none" stroke={CREAM} strokeWidth={12} strokeDasharray="4 24" strokeLinecap="round" opacity={.5}/><path d={d} fill="none" stroke={NIGHT} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round"/><path d={d} fill="none" stroke={gold} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round"/><g transform={`translate(${PTS[n][0]} ${PTS[n][1]}) rotate(${zurda?16:-16}) scale(${zurda?-.85:.85} .85)`}>{dedo()}</g></g>;};
const reloj=(x:number,y:number,s:number,f:number)=><g transform={`translate(${x} ${y}) scale(${s})`}><circle r={150} fill={CREAM} {...ink} strokeWidth={14}/>{Array.from({length:12},(_,i)=><path key={i} d={`M0 -128V${i%3?-112:-100}`} transform={`rotate(${i*30})`} stroke={NIGHT} strokeWidth={i%3?7:12} strokeLinecap="round"/>)}<path d="M0 16V-66" transform={`rotate(${f*.5+60})`} stroke={NIGHT} strokeWidth={16} strokeLinecap="round"/><path d="M0 22V-100" transform={`rotate(${f*7})`} stroke={CORAL} strokeWidth={12} strokeLinecap="round"/><circle r={14} fill={NIGHT}/></g>;
// persona sentada de perfil levantando la pierna
const sentado=(f:number)=>{const u=ease((f-6)/22),r=62*(1-u),w=u*10;return <g transform="translate(-60 20)">
 <path d="M-190 -130V330M-190 130H30V330" stroke={NIGHT} strokeWidth={44} fill="none" strokeLinecap="round" strokeLinejoin="round"/><path d="M-190 -130V330M-190 130H30V330" stroke="#A8693A" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round"/>
 <path d="M-90 80H60V300" fill="none" stroke={NIGHT} strokeWidth={82} strokeLinejoin="round" strokeLinecap="round"/><path d="M-90 80H60V300" fill="none" stroke="#2F4C84" strokeWidth={64} strokeLinejoin="round" strokeLinecap="round"/><path d="M30 290H100Q150 300 148 335H30Z" fill={CREAM} {...ink}/>
 <path d="M-155 100Q-165 -120 -95 -130Q-20 -130 -25 100Z" fill={MINT} {...ink}/>
 <circle cx={-80} cy={-215} r={84} fill={skin} {...ink}/><path d="M-160 -190Q-180 -310 -80 -312Q0 -312 4 -240Q-60 -262 -90 -236Q-100 -190 -130 -180Z" fill="#3A2A20" {...ink}/><circle cx={-28} cy={-214} r={9} fill={NIGHT}/><path d="M-40 -172Q-22 -164 -8 -176" fill="none" {...ink} strokeWidth={7}/>
 <g transform="translate(-90 70)"><path d="M0 0H170" stroke={NIGHT} strokeWidth={90} strokeLinecap="round"/><path d="M0 0H170" stroke={JEAN} strokeWidth={72} strokeLinecap="round"/><g transform={`translate(170 0) rotate(${r})`}><path d="M0 0H190" stroke={NIGHT} strokeWidth={82} strokeLinecap="round"/><path d="M0 0H190" stroke={JEAN} strokeWidth={64} strokeLinecap="round"/>
  <g transform={`translate(212 0) rotate(${w*Math.sin(f*.3)})`}><path d="M-22 42V-80Q-18 -124 22 -120Q56 -112 46 -60L48 42Z" fill={CORAL} {...ink}/><path d="M48 42L46 -60Q50 -90 42 -106" fill="none" stroke={CREAM} strokeWidth={10}/></g></g></g>
 <path d="M-95 -70L-60 30L10 50" fill="none" stroke={NIGHT} strokeWidth={56} strokeLinecap="round" strokeLinejoin="round"/><path d="M-95 -70L-60 30" fill="none" stroke="#49C2A2" strokeWidth={38} strokeLinecap="round"/><path d="M-60 30L10 50" stroke={skin} strokeWidth={38} strokeLinecap="round"/></g>;};
// cuerpo de espaldas: su derecha queda a la derecha de la pantalla
const cuerpo=(f:number,op:number)=>{const gl=.6+.4*Math.sin(f/5);return <g>
 {[[NIGHT,0],['#8FA0C8',16]].map(([c,d]:any)=><g key={c} stroke={c} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M-70 -120L-170 10L-190 130" strokeWidth={66-d}/><path d="M-48 120L-60 350" strokeWidth={80-d}/></g>)}
 {[[NIGHT,0],[gold,16]].map(([c,d]:any)=><g key={c} stroke={c} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M70 -120L170 -30L215 -140" strokeWidth={66-d}/><path d="M48 120L90 350" strokeWidth={80-d}/></g>)}
 <path d="M0 -160Q-100 -160 -104 -100L-84 150H0Z" fill="#8FA0C8" {...ink}/><path d="M0 -160Q100 -160 104 -100L84 150H0Z" fill={gold} {...ink}/><circle cy={-245} r={78} fill="#3A2A20" {...ink}/>
 <path d="M0 -150V150" stroke={NIGHT} strokeWidth={7} strokeDasharray="16 14"/>
 <circle cx={215} cy={-155} r={40} fill={skin} {...ink}/><path d="M60 340H130Q160 345 158 380H56Z" fill={CORAL} {...ink}/>
 <circle cx={215} cy={-155} r={62} fill="none" stroke={CORAL} strokeWidth={10} opacity={gl*(1-op)}/><circle cx={105} cy={350} r={72} fill="none" stroke={CORAL} strokeWidth={10} opacity={gl*(1-op)}/></g>;};
const Pie:React.FC<P>=({p,f,a})=>{
 const m=p.mode,k=fase(p,a);
 if(m===0) return k<.5?sentado(f):<g>{pierna(-170,-170,110,'#8FA0C8')}{pieGira(f,150,90)}{reloj(-235,-215,.95*prog(a,9),f)}</g>;
 if(m===1) return k<.5?<g>{pierna(-190,-190,110,'#8FA0C8')}{pieGira(f,120,90)}</g>:<g>{pieGira(f,-110,120)}{seis(a,270,-130,false,1.1)}</g>;
 if(m===2){
  if(k<.5){const flip=f>16,g=flip?f-16:f;return <g>{pieGira(flip?16-g:f,-110,120,1,flip?'none':MINT)}{flip&&<g>{spin(-110,68,172,g,-1,NIGHT,7)}{spin(-110,66,172,g,-1,CORAL,7)}</g>}{seis(f+18,270,-130,false,1.1)}{flip&&at(-130,-270,prog(g,6),txt(0,0,'¡AL REVÉS!',84,CORAL))}</g>;}
  return <g>{Array.from({length:6},(_,i)=>{const x=-300+(i%3)*300,y=-165+Math.floor(i/3)*350,d=i===4?1:-1,t=f*.2*d;return at(x,y,prog(a,7,i*2)*.86,<g>{at(14*Math.cos(t),40+14*Math.sin(t),.95,zapato(d>0?'#8FA0C8':CORAL))}{spin(0,0,162,f+i*5,d,NIGHT,7)}{spin(0,-2,162,f+i*5,d,d>0?MINT:CORAL,7)}</g>,0,i);})}</g>;
 }
 if(m===3) return <g>{at(-70,-10,1,cuerpo(f,Math.min(1,k)))}{k<.5?<g>{txt(325,60,'MISMO',62,gold)}{txt(325,130,'LADO',62,gold)}</g>:<g>{spin(145,-165,105,f,-1,NIGHT,7)}{spin(145,-167,105,f,-1,CORAL,7)}{spin(35,330,98,f,1,NIGHT,7)}{spin(35,328,98,f,1,MINT,7)}{at(285,90,prog(a,8)*(1+.06*Math.sin(f/4)),<path d="M30 -90L-50 15H0L-25 95L60 -20H10Z" fill={gold} {...ink}/>)}</g>}</g>;
 if(m===4) return <g>{pieGira(f,190,110)}{seis(f,-215,-190,true,1.05)}{k>.5&&at(190,-270,prog(a,8)*1.5,<g><circle r={66} fill={CREAM} {...ink}/>{check(0,4,.95,'#1FA37F')}</g>)}</g>;
 return cierre(f,<g transform="translate(0 -130) scale(.95)">{at(18*Math.cos(-f*.2),40+18*Math.sin(-f*.2),1.1,zapato())}{spin(0,-10,195,f,-1,NIGHT,7)}{spin(0,-12,195,f,-1,CORAL,7)}</g>);
};
Object.assign(PROPS,{pie123:Pie});
