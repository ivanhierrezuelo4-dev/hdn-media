import React from 'react';
import {PROPS} from '../props';
import {P,txt,CREAM,CORAL,MINT,NIGHT,gold} from './kit23';
import {ip,sp} from '../../kit';
import {Perfil,Cerebro,Botones,clamp} from './props117';
// Pato-conejo de Jastrow: un solo trazo; pico a la izquierda = orejas, muesca a la derecha = boca del conejo.
const L={stroke:NIGHT,strokeWidth:9,strokeLinejoin:'round',strokeLinecap:'round'} as const;
const TR='M18 -152C-70 -178 -205 -222 -312 -196C-352 -184 -350 -146 -310 -137C-225 -122 -135 -108 -62 -78C-145 -82 -250 -78 -322 -46C-354 -28 -338 4 -298 6C-205 12 -118 8 -52 22C-34 62 -52 130 -96 210L-130 350H250L214 214C186 160 188 108 204 72C236 58 246 30 226 8C218 0 206 -2 196 2C214 -4 236 -10 238 -34C240 -74 214 -112 176 -134C130 -160 74 -166 18 -152Z';
const PICO='M-400 -260H-60C0 -150 -10 -20 -60 60H-400Z';
export const PatoConejo:React.FC<{x?:number;y?:number;s?:number;rot?:number;pato?:number;conejo?:number}>=({x=0,y=0,s=1,rot=0,pato=0,conejo=0})=><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
 <defs><clipPath id="pc118"><path d={TR}/></clipPath></defs>
 <path d={TR} fill="#FBF3DF"/>
 <g clipPath="url(#pc118)">
  {pato>0&&<g opacity={clamp(pato)}><rect x={-400} y={-260} width={700} height={640} fill={gold}/><path d={PICO} fill="#FF9A3D"/></g>}
  {conejo>0&&<g opacity={clamp(conejo)}><rect x={-400} y={-260} width={700} height={640} fill="#E9DCCB"/><g fill="none" stroke="#FF9FB2" strokeWidth={26} strokeLinecap="round"><path d="M-298 -166C-210 -174 -130 -148 -60 -122M-296 -22C-220 -42 -150 -36 -70 -28"/></g></g>}
  <g fill="none" stroke={NIGHT} strokeWidth={4} strokeLinecap="round" opacity={.38}><path d="M-60 210Q-20 150 -16 90M-20 226Q16 160 20 104M24 236Q56 170 56 116M70 236Q96 180 96 126M118 228Q134 180 136 130M160 214Q164 176 168 136M110 -130Q150 -118 176 -84M74 -134Q110 -128 130 -112M-10 -128Q30 -140 52 -130"/></g>
 </g>
 <path d={TR} fill="none" {...L} strokeWidth={11}/>
 <circle cx={84} cy={-62} r={25} fill="#fff" {...L} strokeWidth={8}/><circle cx={84} cy={-62} r={13} fill={NIGHT}/><circle cx={79} cy={-67} r={4.5} fill="#fff"/></g>;
const Hoja:React.FC<{x?:number;y?:number;s?:number;rot?:number;w?:number;h?:number;children:React.ReactNode}>=({x=0,y=0,s=1,rot=0,w=860,h=620,children})=><g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-w/2+14} y={-h/2+16} width={w} height={h} rx={36} fill={NIGHT} opacity={.45}/><rect x={-w/2} y={-h/2} width={w} height={h} rx={36} fill="#CFE6EF"/><clipPath id={`h118${w}${h}`}><rect x={-w/2} y={-h/2} width={w} height={h} rx={36}/></clipPath><g clipPath={`url(#h118${w}${h})`}>{children}</g><rect x={-w/2} y={-h/2} width={w} height={h} rx={36} fill="none" {...L}/></g>;
// Animales de verdad (caricatura) para lo que "decide" el cerebro
export const Pato:React.FC<{x?:number;y?:number;s?:number}>=({x=0,y=0,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`} {...L}>
 <path d="M-70 20C-60 90 110 100 128 0C132 -24 150 -30 140 -46C110 -44 90 -14 40 -14L-16 -16Z" fill={gold}/><circle cx={-46} cy={-44} r={54} fill={gold}/><path d="M-94 -56C-130 -58 -152 -44 -150 -32C-148 -20 -120 -18 -92 -26Z" fill="#FF8A33"/><path d="M10 22C30 62 86 54 96 16C66 26 36 24 10 22Z" fill="#E8AE2E" strokeWidth={7}/><circle cx={-60} cy={-58} r={8} fill={NIGHT} stroke="none"/></g>;
export const Conejo:React.FC<{x?:number;y?:number;s?:number}>=({x=0,y=0,s=1})=><g transform={`translate(${x} ${y}) scale(${s})`} {...L}>
 {[-1,1].map(d=><g key={d} transform={`translate(${d*32} -66) rotate(${d*9})`}><ellipse cy={-48} rx={25} ry={72} fill="#F4EBDD"/><ellipse cy={-44} rx={10} ry={48} fill="#FF9FB2" stroke="none"/></g>)}
 <path d="M0 -76C58 -76 84 -36 84 8C84 62 44 84 0 84C-44 84 -84 62 -84 8C-84 -36 -58 -76 0 -76Z" fill="#F4EBDD"/><circle cx={-32} cy={-8} r={10} fill={NIGHT} stroke="none"/><circle cx={32} cy={-8} r={10} fill={NIGHT} stroke="none"/><path d="M-13 18H13L0 32Z" fill="#FF7F98" strokeWidth={5}/><path d="M-11 46V66H11V46" fill="#fff" strokeWidth={5}/><path d="M0 32V42M-26 40Q-12 54 0 42Q12 54 26 40M-48 24L-92 16M-48 36L-90 44M48 24L92 16M48 36L90 44" fill="none" strokeWidth={5}/></g>;
const Nube:React.FC<{x:number;y:number;s?:number;children:React.ReactNode}>=({x,y,s=1,children})=><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-150 70C-205 60 -205 -20 -150 -30C-150 -100 -70 -130 -30 -98C10 -150 110 -130 118 -76C180 -76 200 10 150 44C140 104 60 116 24 92C-20 124 -110 118 -150 70Z" fill={CREAM} {...L}/>{children}</g>;
const Huevo=(x:number,y:number,c:string,d:string,r=0,s=1)=><g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...L} strokeWidth={7}><path d="M0 -62C34 -62 48 -14 48 12C48 42 26 58 0 58C-26 58 -48 42 -48 12C-48 -14 -34 -62 0 -62Z" fill={c}/><path d="M-43 -8L-26 6L-9 -8L9 6L26 -8L43 6" fill="none" stroke={d} strokeWidth={10}/><path d="M-38 30H38" stroke={d} strokeWidth={9}/></g>;
const Calendario:React.FC<{x:number;c:string;t:string;k:number;h:number;n:number;children:React.ReactNode}>=({x,c,t,k,h,n,children})=><g transform={`translate(${x} 0) scale(${clamp(k,0,1.1)})`}>
 <rect x={-205} y={-360} width={410} height={290} rx={30} fill={CREAM} {...L}/><path d="M-205 -280V-330Q-205 -360 -175 -360H175Q205 -360 205 -330V-280Z" fill={c} {...L}/>{[-110,110].map(a=><path key={a} d={`M${a} -385V-335`} stroke={NIGHT} strokeWidth={18} strokeLinecap="round"/>)}{txt(0,-298,t,58,CREAM)}<g transform="translate(0 -172)">{children}</g>
 {Array.from({length:n},(_,i)=>{const q=clamp(sp(h,i*3,11,170),0,1.1);return <Conejo key={i} x={-156+(i%4)*104+(n<4?104:0)} y={52+Math.floor(i/4)*172} s={Math.max(.001,.57*q)}/>;})}</g>;
const Hoja2=(x:number,y:number,r:number,c:string,s=1)=><g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...L} strokeWidth={6}><path d="M0 -50C34 -30 36 22 0 48C-36 22 -34 -30 0 -50Z" fill={c}/><path d="M0 -26V72" fill="none"/></g>;
const PC:React.FC<P>=({p,f,a})=>{
 const m=p.mode,k=p.k??0,K=clamp(k,0,1.1),sw=Math.sin(f/11)*1.6;
 if(m===0) return <Hoja rot={sw}><PatoConejo x={35} y={0} s={1.24+.05*K} rot={-sw}/></Hoja>;
 if(m===1){const c=clamp((k-1.15)/.8),q=clamp(k)*(1-c);return <Hoja rot={sw*.5}>
  <PatoConejo x={35} y={10} s={1.22} pato={1-c} conejo={c}/>
  {k>.5&&k<1.5&&<g opacity={clamp(q*2)}><ellipse cx={-235} cy={-105} rx={185} ry={165} fill="none" stroke={CREAM} strokeWidth={26}/><ellipse cx={-235} cy={-105} rx={185} ry={165} fill="none" stroke={CORAL} strokeWidth={15} strokeDasharray="40 22" strokeDashoffset={-f*3}/></g>}
  {k>1.5&&[[-300,-255,8],[-310,45,-172]].map(([x,y,r],i)=><g key={i} transform={`translate(${x} ${y+(i?-1:1)*Math.sin(f/4)*9}) rotate(${i?180:0}) scale(${clamp(sp(a,i*6,11,170),0,1.1)})`}><path d="M-17 -46H17V2H44L0 50L-44 2H-17Z" fill={CORAL} {...L}/></g>)}</Hoja>;}
 if(m===2){const t=clamp(k)*1,on=Math.floor(f/16)%2;return <g>
  <Hoja x={-130} y={-165} w={600} h={400}><PatoConejo x={25} y={5} s={.84}/></Hoja>
  <g transform={`translate(${225-30*t} 190)`}><Cerebro x={0} y={30} s={1.25} f={f*(1+t)}/></g>
  {t>.2?<g transform={`scale(1)`}><circle cx={250} cy={40} r={13} fill={CREAM} {...L}/><Nube x={285} y={-95} s={.92*clamp(t,0,1)}>{on?<Conejo y={22} s={.72}/>:<Pato x={8} y={8} s={.84}/>}</Nube></g>
   :<g transform={`translate(215 -330) scale(${clamp(sp(f,6,11,170),0,1.1)})`}><path d="M-34 -6V-38A34 34 0 0 1 34 -38V-6" fill="none" stroke={NIGHT} strokeWidth={32}/><path d="M-34 -6V-38A34 34 0 0 1 34 -38V-6" fill="none" stroke="#C9D3E2" strokeWidth={17}/><rect x={-56} y={-10} width={112} height={88} rx={18} fill={gold} {...L}/><circle cy={26} r={12} fill={NIGHT}/><path d="M0 28V52" stroke={NIGHT} strokeWidth={10} strokeLinecap="round"/></g>}</g>;}
 if(m===3){const o=clamp((k-1.15)/.8);return <g>
  <Calendario x={-225} c={CORAL} t="PASCUA" k={sp(f,-4,13,170)} n={8} h={k<.5?-9:k>1.5?99:a}><g>{Huevo(-98,8,MINT,CREAM,-8)}{Huevo(0,0,gold,CORAL,0,1.1)}{Huevo(98,8,'#B48CF2',CREAM,8)}</g></Calendario>
  <Calendario x={225} c="#C9762B" t="OCTUBRE" k={o} n={2} h={k>1.5?a-4:-9}><g>{Hoja2(-90,0,-25,'#E0702A')}{Hoja2(0,-4,10,gold,1.15)}{Hoja2(90,4,32,'#B5472C')}</g></Calendario></g>;}
 if(m===4){const t=clamp(k),h=t<.02?0:ip(a,0,16,0,1),hx=-60+h*205;return <g>
  <Hoja x={235} y={-120} w={430} h={400}><PatoConejo x={15} y={10} s={.6} conejo={ip(a,10,20,0,1)*(t>.02?1:0)}/></Hoja>
  <Perfil x={-212} y={-70} s={1.14}><g><path d="M20 -196C-60 -236 -222 -190 -206 -60C-196 30 -150 70 -108 82C-60 60 -40 22 -48 -2C-62 -40 -20 -60 0 -30C14 -50 20 -66 50 -72C80 -78 100 -90 97 -112C92 -170 60 -192 20 -196Z" fill="#33265E"/><Conejo x={-72} y={-76} s={.62*(1+.06*Math.sin(f/5))}/></g></Perfil>
  {h>0&&<g><path d={`M-250 -150C-170 -330 ${hx-160} -330 ${hx-20} -215`} fill="none" stroke={NIGHT} strokeWidth={62} strokeLinecap="round"/><path d={`M-250 -150C-170 -330 ${hx-160} -330 ${hx-20} -215`} fill="none" stroke="#F59BB0" strokeWidth={45} strokeLinecap="round"/>
   <g transform={`translate(${hx-10} -205) rotate(${38+Math.sin(f/3)*8})`} fill="#F59BB0" {...L}><path d="M-30 -32C0 -50 40 -44 56 -36L112 -40A15 15 0 0 1 114 -10L70 -6L122 0A15 15 0 0 1 120 30L66 22L106 40A14 14 0 0 1 94 66L40 44C10 50 -20 40 -30 32Z"/></g></g>}</g>;}
 return <g><Hoja y={-165} w={640} h={400} rot={sw}><PatoConejo x={25} y={5} s={.84}/></Hoja>{k>.4&&<Botones f={a} x={110} y={215} w={300} gap={330} it={[['PATO','#3E8FD0',<Pato key="p" x={8} y={4} s={.82}/>],['CONEJO',CORAL,<Conejo key="c" y={22} s={.7}/>]]}/>}</g>;
};
Object.assign(PROPS,{pato118:PC});
